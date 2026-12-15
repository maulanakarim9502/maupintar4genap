import { initializeApp, getApps, getApp } from 'firebase/app';
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
  onAuthStateChanged,
  type User,
} from 'firebase/auth';
import { doc, getDocFromServer, getFirestore } from 'firebase/firestore';
import firebaseConfig from '../../firebase-applet-config.json';

export const AUTHORIZED_TEACHER_EMAIL = 'maulanakarim9502@gmail.com';
export const FIREBASE_PROJECT_ID = firebaseConfig.projectId;

// Initialize Firebase App
const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);

// Initialize Auth & Firestore
export const auth = getAuth(app);
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);

const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({
  prompt: 'select_account',
});

// Test connection on boot
export async function testConnection() {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.warn('Firestore offline status check:', error.message);
    }
  }
}
testConnection();

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export function handleFirestoreError(error: unknown, operationType: OperationType, path: string | null): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo:
        auth.currentUser?.providerData?.map((p: { providerId?: string | null; email?: string | null }) => ({
          providerId: p.providerId,
          email: p.email,
        })) || [],
    },
    operationType,
    path,
  };
  console.error('Firestore Error:', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

export interface TeacherProfileInfo {
  email: string;
  name: string;
  photoURL?: string;
  method: 'google' | 'passcode';
}

export interface TeacherSessionResult {
  ok: boolean;
  token: string;
  teacher: TeacherProfileInfo;
}

export class TeacherAuthError extends Error {
  code?: string;
  suggestFallback?: boolean;
  constructor(message: string, code?: string, suggestFallback = false) {
    super(message);
    this.code = code;
    this.suggestFallback = suggestFallback;
  }
}

async function exchangeGoogleIdToken(user: User): Promise<TeacherSessionResult> {
  const email = (user.email || '').trim().toLowerCase();
  if (email !== AUTHORIZED_TEACHER_EMAIL.toLowerCase()) {
    await signOut(auth);
    throw new TeacherAuthError(
      `Akses Ditolak: Akun "${user.email}" bukan akun guru terdaftar. Login wajib menggunakan "${AUTHORIZED_TEACHER_EMAIL}".`,
      'auth/wrong-teacher-email',
      false
    );
  }

  const idToken = await user.getIdToken(true);
  const res = await fetch('/api/teacher/google-auth', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ idToken }),
  });

  const contentType = res.headers.get('content-type') || '';
  if (!contentType.includes('application/json')) {
    throw new TeacherAuthError(
      `Layanan verifikasi server belum merespons JSON (kode ${res.status}). Pastikan deployment Vercel menyertakan folder api/ dan vercel.json.`,
      'server/non-json',
      true
    );
  }

  const data = await res.json();
  if (!res.ok || !data.token) {
    if (res.status === 403 || res.status === 401) {
      await signOut(auth).catch(() => {});
    }
    throw new TeacherAuthError(
      data.error || 'Verifikasi akun Google gagal di server.',
      `server/${res.status}`,
      res.status >= 500
    );
  }

  return {
    ok: true,
    token: data.token,
    teacher: {
      email: user.email || AUTHORIZED_TEACHER_EMAIL,
      name: user.displayName || 'Guru Mau Pintar',
      photoURL: user.photoURL || undefined,
      method: 'google',
    },
  };
}

/**
 * Sign in using Google Popup and exchange the verified ID token with the server.
 * Strict check: Only maulanakarim9502@gmail.com is granted teacher access.
 */
export async function loginWithGoogleAsTeacher(): Promise<TeacherSessionResult> {
  try {
    const result = await signInWithPopup(auth, googleProvider);
    return await exchangeGoogleIdToken(result.user);
  } catch (err: unknown) {
    if (err instanceof TeacherAuthError) throw err;
    const code = typeof (err as { code?: unknown })?.code === 'string' ? (err as { code: string }).code : '';
    const host = typeof window !== 'undefined' ? window.location.hostname : 'domain ini';
    if (code === 'auth/unauthorized-domain') {
      throw new TeacherAuthError(
        `Domain "${host}" belum terdaftar di Firebase Authorized Domains (proyek ${FIREBASE_PROJECT_ID}). Silakan login memakai Kode Akses Cadangan di bawah, atau tambahkan "${host}" di Firebase Console → Authentication → Settings → Authorized domains.`,
        code,
        true
      );
    }
    if (code === 'auth/popup-blocked') {
      throw new TeacherAuthError(
        'Jendela popup login Google diblokir oleh browser. Izinkan popup di browser atau gunakan Kode Akses Cadangan di bawah.',
        code,
        true
      );
    }
    if (code === 'auth/popup-closed-by-user' || code === 'auth/cancelled-popup-request') {
      throw new TeacherAuthError('Jendela login Google ditutup sebelum proses masuk selesai.', code, false);
    }
    if (code === 'auth/network-request-failed') {
      throw new TeacherAuthError(
        'Gagal terhubung ke layanan Google. Periksa internet Anda atau gunakan Kode Akses Cadangan.',
        code,
        true
      );
    }
    const rawMsg = err instanceof Error ? err.message : 'Gagal masuk dengan akun Google.';
    throw new TeacherAuthError(rawMsg, code, true);
  }
}

/**
 * Silently restore an existing Firebase Google session into a server Bearer token.
 */
export async function restoreGoogleTeacherSession(user: User): Promise<TeacherSessionResult | null> {
  const email = (user.email || '').trim().toLowerCase();
  if (email !== AUTHORIZED_TEACHER_EMAIL.toLowerCase()) return null;
  try {
    return await exchangeGoogleIdToken(user);
  } catch {
    return null;
  }
}

/**
 * Fallback server-verified teacher access code login (useful on new Vercel domains before Firebase domain allowlisting).
 */
export async function loginWithPasscodeAsTeacher(passcode: string): Promise<TeacherSessionResult> {
  const trimmed = passcode.trim();
  if (!trimmed) {
    throw new TeacherAuthError('Masukkan kode akses guru.', 'auth/empty-passcode');
  }
  const res = await fetch('/api/teacher/auth', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ passcode: trimmed }),
  });

  const contentType = res.headers.get('content-type') || '';
  if (!contentType.includes('application/json')) {
    throw new TeacherAuthError(
      `Layanan verifikasi server belum aktif (kode ${res.status}). Pastikan deployment Vercel menyertakan folder api/ dan vercel.json.`,
      'server/non-json'
    );
  }

  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data.token) {
    throw new TeacherAuthError(data.error || 'Kode akses guru tidak sesuai.', `server/${res.status}`);
  }

  return {
    ok: true,
    token: data.token,
    teacher: {
      email: data.teacher?.email || AUTHORIZED_TEACHER_EMAIL,
      name: data.teacher?.name || 'Guru Mau Pintar',
      method: 'passcode',
    },
  };
}

/**
 * Log out teacher from both Firebase and the server session.
 */
export async function logoutTeacher(token?: string | null): Promise<void> {
  if (token) {
    try {
      await fetch('/api/teacher/logout', {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
      });
    } catch {
      // ignore server logout failure
    }
  }
  try {
    await signOut(auth);
  } catch {
    // ignore
  }
}

/**
 * Listen to Firebase Auth state for automatic session recovery.
 */
export function subscribeTeacherAuth(callback: (user: User | null) => void) {
  return onAuthStateChanged(auth, callback);
}
