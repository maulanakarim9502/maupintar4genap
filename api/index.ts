import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express, { type Express, type NextFunction, type Request, type Response } from 'express';
import { GoogleGenAI, ThinkingLevel, Type } from '@google/genai';

const __filename = typeof import.meta?.url === 'string' ? fileURLToPath(import.meta.url) : process.cwd();
const __dirname = path.dirname(__filename);

function resolveDataDir(): { dir: string; found: boolean } {
  const candidates = [
    path.resolve(process.cwd(), 'src', 'data'),
    path.resolve(__dirname, '..', 'src', 'data'),
    path.resolve(__dirname, 'src', 'data'),
    path.resolve(__dirname, '..', '..', 'src', 'data'),
    '/var/task/src/data',
  ];
  for (const dir of candidates) {
    if (fs.existsSync(path.join(dir, 'kurikulum.json'))) {
      return { dir, found: true };
    }
  }
  return { dir: candidates[0], found: false };
}

// Salted scrypt verifier for default teacher passcode (can be overridden via process.env.TEACHER_PASSCODE)
const INITIAL_TEACHER_HASH =
  '2435719f74c47be7f14816c296264dfc:aae43d765ac20c3ee7c93f725f07387b45cabacebaec20f4b07ab2e79c193cb352b88c5a030090594cf97a734be69840f25a67267099741655de9e0213c6c5e3';

let activeTeacherHash = INITIAL_TEACHER_HASH;

// Load optional persisted rotated teacher hash on writable servers
const HASH_STORE_PATH = path.resolve(process.cwd(), '.teacher-auth.hash');
if (!process.env.VERCEL && fs.existsSync(HASH_STORE_PATH)) {
  try {
    const saved = fs.readFileSync(HASH_STORE_PATH, 'utf8').trim();
    if (/^[a-f0-9]{32}:[a-f0-9]{128}$/.test(saved)) {
      activeTeacherHash = saved;
    }
  } catch {
    // ignore unreadable hash file
  }
}

// Deterministic HMAC signing key across serverless cold starts when SESSION_SECRET env var is unset
function getSessionSecret(): string {
  const envSecret = process.env.SESSION_SECRET?.trim();
  if (envSecret) return envSecret;
  const seed = `${INITIAL_TEACHER_HASH}:${process.env.TEACHER_PASSCODE?.trim() || 'default'}:dunia-belajar-kotak-v2`;
  return crypto.createHmac('sha256', INITIAL_TEACHER_HASH).update(seed).digest('hex');
}

function hashPasscode(passcode: string): string {
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(passcode, salt, 64).toString('hex');
  return `${salt}:${derived}`;
}

function verifyPasscode(candidate: string): boolean {
  if (typeof candidate !== 'string' || candidate.length === 0 || candidate.length > 128) {
    return false;
  }
  const envPass = process.env.TEACHER_PASSCODE?.trim();
  if (envPass) {
    const a = crypto.createHash('sha256').update(candidate).digest();
    const b = crypto.createHash('sha256').update(envPass).digest();
    return crypto.timingSafeEqual(a, b);
  }
  const [salt, storedHex] = activeTeacherHash.split(':');
  if (!salt || !storedHex) return false;
  const derived = crypto.scryptSync(candidate, salt, 64);
  const stored = Buffer.from(storedHex, 'hex');
  if (derived.length !== stored.length) return false;
  return crypto.timingSafeEqual(derived, stored);
}

export const AUTHORIZED_TEACHER_EMAIL = (process.env.TEACHER_EMAIL || 'maulanakarim9502@gmail.com')
  .toLowerCase()
  .trim();

function readFirebaseClientConfig(): { projectId: string; apiKey?: string } {
  const candidates = [
    path.resolve(process.cwd(), 'firebase-applet-config.json'),
    path.resolve(__dirname, '..', 'firebase-applet-config.json'),
    '/var/task/firebase-applet-config.json',
  ];
  for (const p of candidates) {
    try {
      if (fs.existsSync(p)) {
        const parsed = JSON.parse(fs.readFileSync(p, 'utf8'));
        if (parsed?.projectId) {
          return {
            projectId: String(parsed.projectId),
            apiKey: typeof parsed.apiKey === 'string' ? parsed.apiKey : undefined,
          };
        }
      }
    } catch {
      // try next candidate
    }
  }
  return {
    projectId: process.env.FIREBASE_PROJECT_ID?.trim() || 'future-campaign-hc62s',
    apiKey: process.env.FIREBASE_WEB_API_KEY?.trim() || process.env.VITE_FIREBASE_API_KEY?.trim(),
  };
}

let cachedCerts: { certs: Record<string, string>; expiresAt: number } | null = null;

async function getFirebasePublicCerts(): Promise<Record<string, string>> {
  const now = Date.now();
  if (cachedCerts && cachedCerts.expiresAt > now) {
    return cachedCerts.certs;
  }
  const res = await fetch(
    'https://www.googleapis.com/robot/v1/metadata/x509/securetoken@system.gserviceaccount.com'
  );
  if (!res.ok) {
    throw new Error(`Failed to fetch Google certificates (${res.status})`);
  }
  const certs = (await res.json()) as Record<string, string>;
  const cc = res.headers.get('cache-control') || '';
  const match = cc.match(/max-age=(\d+)/i);
  const maxAgeMs = match ? Math.max(60, Number(match[1])) * 1000 : 3600 * 1000;
  cachedCerts = { certs, expiresAt: now + maxAgeMs };
  return certs;
}

const revokedTokens = new Set<string>();
const TOKEN_TTL_MS = 8 * 60 * 60 * 1000; // 8 hours

async function verifyGoogleIdToken(
  idToken: string
): Promise<{ email: string; name?: string; picture?: string } | null> {
  if (!idToken || typeof idToken !== 'string' || idToken.length > 8192) return null;
  const { projectId, apiKey } = readFirebaseClientConfig();

  // 1. Cryptographic RS256 verification against Google's official Firebase public X.509 certificates
  try {
    const parts = idToken.split('.');
    if (parts.length === 3) {
      const [headerB64, payloadB64, sigB64] = parts;
      const header = JSON.parse(Buffer.from(headerB64, 'base64url').toString('utf8')) as {
        alg?: string;
        kid?: string;
      };
      const payload = JSON.parse(Buffer.from(payloadB64, 'base64url').toString('utf8')) as {
        exp?: number;
        iat?: number;
        aud?: string;
        iss?: string;
        sub?: string;
        email?: string;
        email_verified?: boolean;
        name?: string;
        picture?: string;
      };
      const nowSec = Math.floor(Date.now() / 1000);
      const expectedIss = `https://securetoken.google.com/${projectId}`;
      if (
        header.alg === 'RS256' &&
        typeof header.kid === 'string' &&
        typeof payload.exp === 'number' &&
        payload.exp > nowSec &&
        typeof payload.iat === 'number' &&
        payload.iat <= nowSec + 300 &&
        payload.aud === projectId &&
        payload.iss === expectedIss &&
        typeof payload.sub === 'string' &&
        payload.sub.length > 0 &&
        typeof payload.email === 'string' &&
        payload.email_verified === true
      ) {
        const certs = await getFirebasePublicCerts();
        const certPem = certs[header.kid];
        if (certPem) {
          const ok = crypto
            .createVerify('RSA-SHA256')
            .update(`${headerB64}.${payloadB64}`)
            .verify(certPem, sigB64, 'base64url');
          if (ok) {
            return {
              email: payload.email.toLowerCase().trim(),
              name: typeof payload.name === 'string' ? payload.name : undefined,
              picture: typeof payload.picture === 'string' ? payload.picture : undefined,
            };
          }
        }
      }
    }
  } catch {
    // fallback to Google Identity Toolkit lookup if key is available
  }

  // 2. Fallback via Identity Toolkit lookup (using key from firebase-applet-config.json / env)
  if (apiKey) {
    try {
      const res = await fetch(`https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=${encodeURIComponent(apiKey)}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ idToken }),
      });
      if (res.ok) {
        const data = await res.json();
        const user = data.users?.[0];
        if (user?.email && user?.emailVerified === true) {
          return {
            email: String(user.email).toLowerCase().trim(),
            name: user.displayName,
            picture: user.photoUrl,
          };
        }
      }
    } catch {
      // ignore
    }
  }

  return null;
}

function issueToken(
  email: string = AUTHORIZED_TEACHER_EMAIL,
  method: 'google' | 'passcode' = 'google'
): { token: string; expiresAt: number } {
  const jti = crypto.randomBytes(16).toString('hex');
  const expiresAt = Date.now() + TOKEN_TTL_MS;
  const payload = Buffer.from(
    JSON.stringify({ role: 'teacher', email, method, jti, exp: expiresAt })
  ).toString('base64url');
  const sig = crypto.createHmac('sha256', getSessionSecret()).update(payload).digest('base64url');
  return { token: `${payload}.${sig}`, expiresAt };
}

function getTokenPayload(token: string): { role?: string; email?: string; method?: string; exp?: number } | null {
  try {
    const [payload] = token.split('.');
    return JSON.parse(Buffer.from(payload, 'base64url').toString('utf8'));
  } catch {
    return null;
  }
}

function verifyToken(token: string): boolean {
  if (!token || revokedTokens.has(token)) return false;
  const parts = token.split('.');
  if (parts.length !== 2) return false;
  const [payload, sig] = parts;
  const expected = crypto.createHmac('sha256', getSessionSecret()).update(payload).digest('base64url');
  const a = Buffer.from(sig);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return false;
  try {
    const parsed = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8'));
    return parsed.role === 'teacher' && typeof parsed.exp === 'number' && parsed.exp > Date.now();
  } catch {
    return false;
  }
}

function requireTeacher(req: Request, res: Response, next: NextFunction): void {
  const authHeader = req.headers.authorization || '';
  const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';
  if (!verifyToken(token)) {
    res.status(401).json({
      error: `Akses ditolak. Masuk menggunakan Akun Google resmi (${AUTHORIZED_TEACHER_EMAIL}) atau kode akses guru.`,
    });
    return;
  }
  next();
}

const authAttempts = new Map<string, { count: number; resetAt: number }>();
const AUTH_WINDOW_MS = 5 * 60 * 1000;
const AUTH_MAX_ATTEMPTS = 10;

function checkAuthRateLimit(ip: string): { allowed: boolean; retryAfterSec?: number } {
  const now = Date.now();
  const entry = authAttempts.get(ip);
  if (!entry || entry.resetAt <= now) {
    authAttempts.set(ip, { count: 1, resetAt: now + AUTH_WINDOW_MS });
    return { allowed: true };
  }
  if (entry.count >= AUTH_MAX_ATTEMPTS) {
    return { allowed: false, retryAfterSec: Math.ceil((entry.resetAt - now) / 1000) };
  }
  entry.count++;
  return { allowed: true };
}

function hashSeed(str: string): number {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffleWithRng<T>(arr: T[], rng: () => number): T[] {
  const out = [...arr];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') return null;
  return new GoogleGenAI({
    apiKey,
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
  });
}

export interface CreateApiAppOptions {
  mountRootRouter?: boolean;
}

export function createApiApp(options: CreateApiAppOptions = {}): Express {
  const { mountRootRouter = false } = options;
  const { dir: DATA_DIR, found: dataDirFound } = resolveDataDir();
  const subBabPathIndex = new Map<string, { id: string; fullPath: string }>();

  const kurikulumPath = path.join(DATA_DIR, 'kurikulum.json');
  if (fs.existsSync(kurikulumPath)) {
    const kurikulumRaw = JSON.parse(fs.readFileSync(kurikulumPath, 'utf8'));
    for (const m of kurikulumRaw.mapel) {
      for (const b of m.bab) {
        for (const s of b.subBab) {
          const resolved = path.resolve(DATA_DIR, s.dataPath);
          if (resolved.startsWith(DATA_DIR + path.sep) && fs.existsSync(resolved)) {
            subBabPathIndex.set(s.id, { id: s.id, fullPath: resolved });
          }
        }
      }
    }
  }

  function readSubBab(id: string) {
    const entry = subBabPathIndex.get(id);
    if (!entry) return null;
    return JSON.parse(fs.readFileSync(entry.fullPath, 'utf8'));
  }

  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '1mb' }));

  // Normalize Vercel rewrite URL formats (/api?__path=..., /api/index?__path=..., or header fallbacks)
  app.use((req, _res, next) => {
    try {
      const parsed = new URL(req.url || '/', 'http://localhost');
      const vpath = parsed.searchParams.get('__path');
      if (vpath && vpath.length > 0) {
        const cleanPath = vpath.replace(/^\/+/, '').replace(/^api\/+/, '');
        parsed.searchParams.delete('__path');
        const rest = parsed.searchParams.toString();
        req.url = `/api/${cleanPath}${rest ? `?${rest}` : ''}`;
      } else if (
        parsed.pathname === '/' ||
        parsed.pathname === '/api' ||
        parsed.pathname === '/api/index' ||
        parsed.pathname === '/api/index.ts'
      ) {
        const origHeader =
          req.headers['x-vercel-original-url'] ||
          req.headers['x-forwarded-uri'] ||
          req.headers['x-original-url'] ||
          req.headers['x-rewrite-url'];
        const rawOrig = Array.isArray(origHeader) ? origHeader[0] : origHeader;
        if (typeof rawOrig === 'string' && rawOrig.startsWith('/api/') && !rawOrig.startsWith('/api/index')) {
          req.url = rawOrig;
        }
      }
    } catch {
      // keep req.url untouched on malformed URL
    }
    next();
  });

  app.use((_req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    next();
  });

  const api = express.Router();

  api.get('/', (_req, res) => {
    res.json({
      ok: true,
      service: 'maupintar-api',
      subBabs: subBabPathIndex.size,
      dataDirFound,
      runtime: process.env.VERCEL ? 'vercel' : 'node',
    });
  });

  api.get('/health', (_req, res) => {
    res.json({
      ok: true,
      subBabs: subBabPathIndex.size,
      dataDirFound,
      runtime: process.env.VERCEL ? 'vercel' : 'node',
    });
  });

  // ── Teacher Authentication ────────────────────────────────────────────────
  // ── Teacher Authentication via Google Sign-In ───────────────────────────
  api.post('/teacher/google-auth', async (req, res) => {
    const idToken = typeof req.body?.idToken === 'string' ? req.body.idToken.trim() : '';
    if (!idToken) {
      res.status(400).json({ error: 'Token akun Google tidak ditemukan.' });
      return;
    }

    const verified = await verifyGoogleIdToken(idToken);
    if (!verified) {
      res.status(401).json({
        error: 'Sesi Google tidak valid atau telah kedaluwarsa. Silakan masuk ulang dengan akun Google Anda.',
      });
      return;
    }

    if (verified.email !== AUTHORIZED_TEACHER_EMAIL) {
      res.status(403).json({
        error: `Akses ditolak: Akun "${verified.email}" bukan akun guru terdaftar. Anda harus masuk menggunakan akun resmi: "${AUTHORIZED_TEACHER_EMAIL}".`,
      });
      return;
    }

    const { token, expiresAt } = issueToken(verified.email, 'google');
    res.json({
      ok: true,
      token,
      expiresAt,
      method: 'google',
      teacher: {
        email: verified.email,
        name: verified.name || 'Guru Mau Pintar',
        photoURL: verified.picture,
      },
    });
  });

  // Backup server-verified passcode login (essential fallback on Vercel domains not yet allowlisted in Firebase)
  api.post('/teacher/auth', (req, res) => {
    const ip = req.ip || req.socket?.remoteAddress || 'unknown';
    const limit = checkAuthRateLimit(ip);
    if (!limit.allowed) {
      res.status(429).json({
        error: `Terlalu banyak percobaan kode akses salah. Coba lagi dalam ${limit.retryAfterSec} detik.`,
      });
      return;
    }

    const passcode = typeof req.body?.passcode === 'string' ? req.body.passcode.trim() : '';
    if (!passcode) {
      res.status(400).json({ error: 'Masukkan kode akses guru.' });
      return;
    }

    if (!verifyPasscode(passcode)) {
      res.status(401).json({ error: 'Kode akses guru tidak sesuai.' });
      return;
    }

    authAttempts.delete(ip);
    const { token, expiresAt } = issueToken(AUTHORIZED_TEACHER_EMAIL, 'passcode');
    res.json({
      ok: true,
      token,
      expiresAt,
      method: 'passcode',
      teacher: {
        email: AUTHORIZED_TEACHER_EMAIL,
        name: 'Guru Mau Pintar',
      },
    });
  });

  api.post('/teacher/verify', requireTeacher, (req, res) => {
    const authHeader = req.headers.authorization || '';
    const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';
    const payload = getTokenPayload(token);
    res.json({
      ok: true,
      email: payload?.email || AUTHORIZED_TEACHER_EMAIL,
      method: payload?.method || 'google',
    });
  });

  api.post('/teacher/logout', (req, res) => {
    const authHeader = req.headers.authorization || '';
    const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';
    if (token) revokedTokens.add(token);
    res.json({ ok: true });
  });

  api.post('/teacher/change-passcode', requireTeacher, (req, res) => {
    if (process.env.TEACHER_PASSCODE?.trim()) {
      res.status(400).json({
        error: 'Kode akses dikunci oleh konfigurasi server (TEACHER_PASSCODE). Ubah melalui Environment Variables.',
      });
      return;
    }
    if (process.env.VERCEL) {
      res.status(400).json({
        error: 'Pada deployment Vercel, ubah kode akses cadangan melalui Environment Variable TEACHER_PASSCODE di dashboard Vercel.',
      });
      return;
    }
    const currentPasscode = typeof req.body?.currentPasscode === 'string' ? req.body.currentPasscode.trim() : '';
    const newPasscode = typeof req.body?.newPasscode === 'string' ? req.body.newPasscode.trim() : '';
    if (!verifyPasscode(currentPasscode)) {
      res.status(401).json({ error: 'Kode akses lama tidak sesuai.' });
      return;
    }
    if (newPasscode.length < 6 || newPasscode.length > 64) {
      res.status(400).json({ error: 'Kode akses baru harus terdiri dari 6–64 karakter.' });
      return;
    }
    const nextHash = hashPasscode(newPasscode);
    activeTeacherHash = nextHash;
    try {
      fs.writeFileSync(HASH_STORE_PATH, nextHash, { mode: 0o600 });
    } catch {
      // keep in memory if filesystem is read-only
    }
    res.json({ ok: true });
  });

  // ── Public Student Sub-Bab Content (NO answer keys!) ──────────────────────
  api.get('/subbab/:id', (req, res) => {
    const data = readSubBab(req.params.id);
    if (!data) {
      res.status(404).json({ error: 'Sub bab tidak ditemukan.' });
      return;
    }
    const safeUraian = data.uraian.map((u: Record<string, unknown>) => ({
      id: u.id,
      indikator: u.indikator,
      soal: u.soal,
      ...(u.bacaan ? { bacaan: u.bacaan } : {}),
      ...(u.tabel ? { tabel: u.tabel } : {}),
      ...(u.gambar ? { gambar: u.gambar } : {}),
      ...(u.svgVisual ? { svgVisual: u.svgVisual } : {}),
      ...(u.hots !== undefined ? { hots: u.hots } : {}),
      ...(u.kognitif ? { kognitif: u.kognitif } : {}),
      skor: u.skor,
      barisJawaban: u.barisJawaban,
      tulisKembali: u.tulisKembali,
    }));
    res.json({
      ...data,
      pilgan: [],
      pilganCount: data.pilgan.length,
      uraian: safeUraian,
    });
  });

  // ── Secure Exam Start & Server-Side Grading ───────────────────────────────
  api.post('/exam/start', (req, res) => {
    const subBabId = typeof req.body?.subBabId === 'string' ? req.body.subBabId : '';
    const rawSeed =
      typeof req.body?.seed === 'string' && req.body.seed.length > 0
        ? req.body.seed
        : crypto.randomBytes(8).toString('hex');

    const data = readSubBab(subBabId);
    if (!data) {
      res.status(404).json({ error: 'Sub bab tidak ditemukan.' });
      return;
    }

    const rng = mulberry32(hashSeed(`${subBabId}:${rawSeed}`));
    const shuffledQuestions = shuffleWithRng(
      data.pilgan as Array<{
        id: string;
        indikator: string;
        soal: string;
        bacaan?: unknown;
        tabel?: unknown;
        gambar?: unknown;
        svgVisual?: unknown;
        pilihan: Record<'A' | 'B' | 'C' | 'D', string>;
        level: string;
        hots?: boolean;
        kognitif?: string;
      }>,
      rng
    );

    const keys: Array<'A' | 'B' | 'C' | 'D'> = ['A', 'B', 'C', 'D'];
    const optionMaps: Record<string, Record<'A' | 'B' | 'C' | 'D', 'A' | 'B' | 'C' | 'D'>> = {};

    const publicQuestions = shuffledQuestions.map((q) => {
      const origKeys = shuffleWithRng(keys, rng);
      const pilihan: Record<'A' | 'B' | 'C' | 'D', string> = { A: '', B: '', C: '', D: '' };
      const map: Record<'A' | 'B' | 'C' | 'D', 'A' | 'B' | 'C' | 'D'> = {
        A: 'A',
        B: 'B',
        C: 'C',
        D: 'D',
      };
      keys.forEach((dispKey, i) => {
        const origKey = origKeys[i];
        pilihan[dispKey] = q.pilihan[origKey];
        map[dispKey] = origKey;
      });
      optionMaps[q.id] = map;
      return {
        id: q.id,
        indikator: q.indikator,
        soal: q.soal,
        ...(q.bacaan ? { bacaan: q.bacaan } : {}),
        ...(q.tabel ? { tabel: q.tabel } : {}),
        ...(q.gambar ? { gambar: q.gambar } : {}),
        ...(q.svgVisual ? { svgVisual: q.svgVisual } : {}),
        pilihan,
        level: q.level,
        ...(q.hots !== undefined ? { hots: q.hots } : {}),
        ...(q.kognitif ? { kognitif: q.kognitif } : {}),
      };
    });

    res.json({
      shuffleSeed: rawSeed,
      questionOrder: publicQuestions.map((q) => q.id),
      optionMaps,
      questions: publicQuestions,
    });
  });

  api.post('/exam/submit', (req, res) => {
    const subBabId = typeof req.body?.subBabId === 'string' ? req.body.subBabId : '';
    const answers = req.body?.answers && typeof req.body.answers === 'object' ? req.body.answers : {};
    const optionMaps = req.body?.optionMaps && typeof req.body.optionMaps === 'object' ? req.body.optionMaps : {};
    const timings = req.body?.timings && typeof req.body.timings === 'object' ? req.body.timings : {};
    const questionOrder: string[] = Array.isArray(req.body?.questionOrder) ? req.body.questionOrder : [];

    const data = readSubBab(subBabId);
    if (!data) {
      res.status(404).json({ error: 'Sub bab tidak ditemukan.' });
      return;
    }

    const byId = new Map<
      string,
      {
        id: string;
        soal: string;
        bacaan?: unknown;
        tabel?: unknown;
        gambar?: unknown;
        svgVisual?: unknown;
        pilihan: Record<'A' | 'B' | 'C' | 'D', string>;
        kunci: 'A' | 'B' | 'C' | 'D';
        pembahasan: string;
        level: string;
        hots?: boolean;
        kognitif?: string;
      }
    >();
    for (const q of data.pilgan) byId.set(q.id, q);

    const orderedIds: string[] =
      questionOrder.length > 0
        ? questionOrder.filter((id) => byId.has(id))
        : data.pilgan.map((q: { id: string }) => q.id);

    let benar = 0;
    let salah = 0;
    let kosong = 0;

    const details = orderedIds.map((id) => {
      const q = byId.get(id)!;
      const dispChoice = answers[id] as 'A' | 'B' | 'C' | 'D' | undefined;
      const optMap = optionMaps[id] as Record<'A' | 'B' | 'C' | 'D', 'A' | 'B' | 'C' | 'D'> | undefined;
      const origChoice = dispChoice && optMap ? optMap[dispChoice] : dispChoice || null;

      let isCorrect = false;
      if (!origChoice) {
        kosong++;
      } else if (origChoice === q.kunci) {
        benar++;
        isCorrect = true;
      } else {
        salah++;
      }

      const tMs = Number(timings[id]?.totalMs || 0);
      return {
        id: q.id,
        soal: q.soal,
        ...(q.bacaan ? { bacaan: q.bacaan } : {}),
        ...(q.tabel ? { tabel: q.tabel } : {}),
        ...(q.gambar ? { gambar: q.gambar } : {}),
        ...(q.svgVisual ? { svgVisual: q.svgVisual } : {}),
        pilihan: q.pilihan,
        jawabanSiswa: origChoice,
        kunci: q.kunci,
        benar: isCorrect,
        pembahasan: q.pembahasan,
        level: q.level,
        ...(q.hots !== undefined ? { hots: q.hots } : {}),
        ...(q.kognitif ? { kognitif: q.kognitif } : {}),
        waktuDetik: Math.round(tMs / 1000),
      };
    });

    const totalSoal = orderedIds.length || data.pilgan.length || 25;
    const skor = Math.round((benar / totalSoal) * 100);
    const bintang = skor >= 85 ? 3 : skor >= 70 ? 2 : skor >= 50 ? 1 : 0;

    res.json({
      skor,
      benar,
      salah,
      kosong,
      totalSoal,
      bintang,
      details,
    });
  });

  // ── Teacher-Only Full Content (with Answer Keys & Rubrics for Print) ──────
  api.get('/teacher/subbab/:id', requireTeacher, (req, res) => {
    const data = readSubBab(String(req.params.id));
    if (!data) {
      res.status(404).json({ error: 'Sub bab tidak ditemukan.' });
      return;
    }
    res.json(data);
  });

  api.post('/teacher/subbabs-batch', requireTeacher, (req, res) => {
    const ids: unknown = req.body?.ids;
    if (!Array.isArray(ids) || ids.length === 0 || ids.length > 150) {
      res.status(400).json({ error: 'Daftar sub bab tidak valid (1–150 item).' });
      return;
    }
    const items = [];
    for (const rawId of ids) {
      if (typeof rawId !== 'string') continue;
      const data = readSubBab(rawId);
      if (data) items.push(data);
    }
    res.json({ items });
  });

  // ── Gemini AI Real-Time Behavioral Integrity Analysis ─────────────────────
  api.post('/ai/analyze-integrity', async (req, res) => {
    const ai = getGeminiClient();
    if (!ai) {
      res.status(503).json({
        error: 'Layanan AI Gemini belum dikonfigurasi pada server.',
      });
      return;
    }

    const body = req.body || {};
    const mapelNama = String(body.mapelNama || '').slice(0, 80);
    const subBabJudul = String(body.subBabJudul || '').slice(0, 120);
    const skor = Number(body.skor || 0);
    const durasiDetik = Number(body.durasiDetik || 0);
    const totalSoal = Number(body.totalSoal || 25);
    const violations = Array.isArray(body.violations) ? body.violations.slice(0, 30) : [];
    const avgSecPerQuestion = Number(body.avgSecPerQuestion || 0);
    const fastAnswersCount = Number(body.fastAnswersCount || 0);
    const answerChangesCount = Number(body.answerChangesCount || 0);
    const localRiskScore = Number(body.localRiskScore || 0);

    try {
      const prompt = `Analisis perilaku pengerjaan ujian siswa SD kelas 4 berikut secara objektif, adil, mendidik, dan TIDAK menuduh secara kasar (gunakan bahasa Bahasa Indonesia santun untuk laporan guru).

Data sesi (anonim):
- Mata pelajaran: ${mapelNama} (${subBabJudul})
- Skor: ${skor}/100 (${totalSoal} soal)
- Durasi total: ${durasiDetik} detik (rata-rata ${avgSecPerQuestion.toFixed(1)} detik/soal)
- Jumlah soal dijawab sangat cepat (< 3 detik): ${fastAnswersCount}
- Total perubahan jawaban: ${answerChangesCount}
- Skor risiko heuristik awal: ${localRiskScore}/100
- Jumlah kejadian pelanggaran layar/fokus: ${violations.length}
- Ringkasan kejadian: ${violations.map((v: { jenis?: string; keterangan?: string }) => `${v.jenis}: ${v.keterangan}`).join('; ') || 'Tidak ada pelanggaran tercatat'}

Berikan penilaian integritas sesi ujian, daftar 2–4 temuan singkat, dan 1 rekomendasi tindakan bijak untuk guru.`;

      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: prompt,
        config: {
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              skorRisiko: { type: Type.INTEGER, description: '0 sampai 100, semakin tinggi semakin mencurigakan' },
              kategori: { type: Type.STRING, description: 'Harus salah satu: Wajar, Perlu Perhatian, atau Risiko Tinggi' },
              ringkasan: { type: Type.STRING, description: '1-2 kalimat ringkas kondisi integritas ujian' },
              temuan: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: '2-4 poin temuan faktual',
              },
              rekomendasiGuru: { type: Type.STRING, description: '1-2 kalimat saran tindak lanjut untuk guru' },
            },
            required: ['skorRisiko', 'kategori', 'ringkasan', 'temuan', 'rekomendasiGuru'],
          },
        },
      });

      const parsed = JSON.parse((response.text || '{}').trim());
      const boundedRisk = Math.max(0, Math.min(100, Number(parsed.skorRisiko ?? localRiskScore)));
      const kategori =
        parsed.kategori === 'Risiko Tinggi' || parsed.kategori === 'Perlu Perhatian' || parsed.kategori === 'Wajar'
          ? parsed.kategori
          : boundedRisk >= 60
          ? 'Risiko Tinggi'
          : boundedRisk >= 25
          ? 'Perlu Perhatian'
          : 'Wajar';

      res.json({
        skorRisiko: boundedRisk,
        skorIntegritas: 100 - boundedRisk,
        kategori,
        ringkasan: String(parsed.ringkasan || ''),
        temuan: Array.isArray(parsed.temuan) ? parsed.temuan.slice(0, 5).map(String) : [],
        rekomendasiGuru: String(parsed.rekomendasiGuru || ''),
        sumberAnalisis: 'gemini-ai',
        model: 'gemini-4-hydrogen',
      });
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Gagal menganalisis dengan Gemini AI';
      res.status(502).json({ error: msg });
    }
  });

  app.use('/api', api);
  if (mountRootRouter) {
    app.use('/', api);
  }

  app.use('/api', (_req, res) => {
    res.status(404).json({ error: 'Endpoint API tidak ditemukan.' });
  });

  app.use((err: unknown, _req: Request, res: Response, _next: NextFunction) => {
    const msg = err instanceof Error ? err.message : 'Kesalahan server internal.';
    res.status(500).json({ error: msg });
  });

  return app;
}

const app = createApiApp({ mountRootRouter: true });
export default app;
