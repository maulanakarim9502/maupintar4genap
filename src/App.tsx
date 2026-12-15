import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  Trophy,
  Printer,
  Settings,
  Info,
  Search,
  Star,
  Lock,
  ShieldCheck,
  Volume2,
  Moon,
  Sun,
  ChevronRight,
  ArrowLeft,
  Calculator,
  Globe,
  Activity,
  Palette,
  Languages,
  ScrollText,
  Feather,
  Sparkles,
  CheckCircle2,
  Play,
  BookMarked,
  Music,
  LogIn,
} from 'lucide-react';
import kurikulumRaw from './data/kurikulum.json';
import suaraRaw from './data/suara.json';
import {
  DEFAULT_SETTINGS,
  KONTEKS_DAERAH,
  LOGO_URL,
  NAMA_APLIKASI,
  NAMA_LEMBAGA,
  NAMA_PEMANDU,
  REGULASI_CP,
  STORAGE_KEYS,
} from './config';
import type {
  ActiveExamSession,
  AppSettings,
  ExamReport,
  KurikulumData,
  MapelMeta,
  PrintDocType,
  StudentProgress,
  SuaraData,
} from './types';
import { voiceGuide } from './lib/voice';
import { playSfx } from './lib/sound';
import {
  AUTHORIZED_TEACHER_EMAIL,
  logoutTeacher,
  restoreGoogleTeacherSession,
  subscribeTeacherAuth,
  type TeacherProfileInfo,
} from './lib/firebase';
import { VoiceBar } from './components/VoiceBar';
import { TeacherAuthModal } from './components/TeacherAuthModal';
import { TeacherLoginView } from './components/TeacherLoginView';
import { ChapterView } from './components/ChapterView';
import { ExamMode } from './components/ExamMode';
import { PrintCenter } from './components/PrintCenter';
import { TeacherPanel } from './components/TeacherPanel';

const kurikulum = kurikulumRaw as unknown as KurikulumData;
const suara = suaraRaw as unknown as SuaraData;

type ViewName =
  | 'home'
  | 'mapel'
  | 'bab'
  | 'chapter'
  | 'exam'
  | 'progress'
  | 'print'
  | 'teacher'
  | 'login'
  | 'settings'
  | 'about';

const EMPTY_PROGRESS: StudentProgress = {
  xp: 0,
  materiDibaca: [],
  hafalanDicentang: {},
  bestScores: {},
  reshufflePending: {},
};

function loadJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return { ...fallback, ...JSON.parse(raw) };
  } catch {
    return fallback;
  }
}

function loadArray<T>(key: string): T[] {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function loadActiveExam(): ActiveExamSession | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.ACTIVE_EXAM);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return parsed && parsed.sessionId ? parsed : null;
  } catch {
    return null;
  }
}

function MapelIcon({ slug, className = 'h-6 w-6' }: { slug: string; className?: string }) {
  switch (slug) {
    case 'pai':
      return <BookOpen className={className} />;
    case 'pancasila':
      return <ShieldCheck className={className} />;
    case 'bahasa-indonesia':
      return <Feather className={className} />;
    case 'matematika':
      return <Calculator className={className} />;
    case 'ipas':
      return <Globe className={className} />;
    case 'pjok':
      return <Activity className={className} />;
    case 'seni-rupa':
      return <Palette className={className} />;
    case 'bahasa-inggris':
      return <Languages className={className} />;
    case 'bahasa-jawa':
      return <ScrollText className={className} />;
    case 'btq':
      return <BookMarked className={className} />;
    case 'seni-musik':
      return <Music className={className} />;
    case 'seni-tari':
      return <Sparkles className={className} />;
    default:
      return <BookOpen className={className} />;
  }
}

export default function App() {
  const [activeExam, setActiveExam] = useState<ActiveExamSession | null>(() => loadActiveExam());
  const [entered, setEntered] = useState<boolean>(() => Boolean(loadActiveExam()));
  const [view, setView] = useState<ViewName>(() => (loadActiveExam() ? 'exam' : 'home'));

  const [selectedMapelSlug, setSelectedMapelSlug] = useState<string>('pai');
  const [selectedBabNo, setSelectedBabNo] = useState<number>(6);
  const [selectedSubBabId, setSelectedSubBabId] = useState<string>('');
  const [examTarget, setExamTarget] = useState<{
    mapelSlug: string;
    mapelNama: string;
    babNo: number;
    babJudul: string;
    subBabNo: number;
    subBabJudul: string;
    subBabId: string;
  } | null>(() => {
    const ex = loadActiveExam();
    if (!ex) return null;
    return {
      mapelSlug: ex.mapelSlug,
      mapelNama: ex.mapelNama,
      babNo: ex.babNo,
      babJudul: ex.babJudul,
      subBabNo: ex.subBabNo,
      subBabJudul: ex.subBabJudul,
      subBabId: ex.subBabId,
    };
  });

  const [printInit, setPrintInit] = useState<{
    mapelSlug?: string;
    subBabIds?: string[];
    jenis?: PrintDocType;
  }>({});

  const [searchQuery, setSearchQuery] = useState('');
  const [settings, setSettings] = useState<AppSettings>(() =>
    loadJson<AppSettings>(STORAGE_KEYS.SETTINGS, DEFAULT_SETTINGS)
  );
  const [progress, setProgress] = useState<StudentProgress>(() =>
    loadJson<StudentProgress>(STORAGE_KEYS.PROGRESS, EMPTY_PROGRESS)
  );
  const [reports, setReports] = useState<ExamReport[]>(() =>
    loadArray<ExamReport>(STORAGE_KEYS.EXAM_REPORTS)
  );

  // Teacher session token held strictly in React memory (NEVER localStorage)
  const [teacherToken, setTeacherToken] = useState<string | null>(null);
  const [teacherProfile, setTeacherProfile] = useState<TeacherProfileInfo | null>(null);
  const [authModal, setAuthModal] = useState<{
    open: boolean;
    title?: string;
    desc?: string;
    onDone?: (token: string) => void;
  }>({ open: false });

  // Auto-restore verified Google session into a server Bearer token
  useEffect(() => {
    const unsub = subscribeTeacherAuth((user) => {
      if (!user) return;
      if ((user.email || '').trim().toLowerCase() !== AUTHORIZED_TEACHER_EMAIL.toLowerCase()) {
        return;
      }
      if (!teacherToken) {
        restoreGoogleTeacherSession(user).then((session) => {
          if (session) {
            setTeacherToken((prev) => prev || session.token);
            setTeacherProfile((prev) => prev || session.teacher);
          }
        });
      }
    });
    return () => unsub();
  }, [teacherToken]);

  // Sync dark class on <html>
  useEffect(() => {
    document.documentElement.classList.toggle('dark', settings.darkMode);
    try {
      localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(settings));
    } catch {
      // ignore
    }
    voiceGuide.setConfig(settings.voiceEnabled, settings.voiceSpeed);
  }, [settings]);

  // Persist progress & reports
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.PROGRESS, JSON.stringify(progress));
    } catch {
      // ignore
    }
  }, [progress]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.EXAM_REPORTS, JSON.stringify(reports));
    } catch {
      // ignore
    }
  }, [reports]);

  const handleSessionChange = useCallback((sess: ActiveExamSession | null) => {
    setActiveExam(sess);
    try {
      if (sess) localStorage.setItem(STORAGE_KEYS.ACTIVE_EXAM, JSON.stringify(sess));
      else localStorage.removeItem(STORAGE_KEYS.ACTIVE_EXAM);
    } catch {
      // ignore
    }
  }, []);

  const updateSettings = useCallback((patch: Partial<AppSettings>) => {
    setSettings((prev) => ({ ...prev, ...patch }));
  }, []);

  const requestTeacherAuth = useCallback(
    (onDone: (token: string) => void, desc?: string, title?: string) => {
      if (teacherToken) {
        onDone(teacherToken);
        return;
      }
      setAuthModal({
        open: true,
        title: title || 'Akses Khusus Guru',
        desc:
          desc ||
          'Masuk dengan Akun Google resmi guru (atau kode akses cadangan) untuk membuka fitur ini.',
        onDone,
      });
    },
    [teacherToken]
  );

  function navigate(next: ViewName) {
    // Prevent escaping active exam lockdown!
    if (activeExam) {
      setView('exam');
      return;
    }
    playSfx('click', settings.sfxEnabled);
    setView(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    const voiceLine = suara.layar[next === 'print' ? 'cetak' : next === 'about' ? 'tentang' : next];
    if (voiceLine && entered) {
      voiceGuide.speak(voiceLine, `layar-${next === 'print' ? 'cetak' : next === 'about' ? 'tentang' : next}`);
    }
  }

  function handleEnterApp() {
    setEntered(true);
    playSfx('success', settings.sfxEnabled);
    voiceGuide.setConfig(settings.voiceEnabled, settings.voiceSpeed);
    voiceGuide.speak(
      suara.sambutan.map((text, i) => ({ text, audioId: `sambutan-${i + 1}` }))
    );
  }

  function handlePlayCaraBelajar() {
    playSfx('click', settings.sfxEnabled);
    voiceGuide.speak(
      suara.caraBelajar.map((text, i) => ({ text, audioId: `cara-${i + 1}` }))
    );
  }

  const totalStats = useMemo(() => {
    let bab = 0;
    let sub = 0;
    let pg = 0;
    let ur = 0;
    for (const m of kurikulum.mapel) {
      bab += m.bab.length;
      for (const b of m.bab) {
        sub += b.subBab.length;
        for (const s of b.subBab) {
          pg += s.jumlahPilgan;
          ur += s.jumlahUraian;
        }
      }
    }
    const starsEarned = Object.values(progress.bestScores).reduce((a, b) => a + b.bintang, 0);
    return { mapel: kurikulum.mapel.length, bab, sub, pg, ur, starsEarned, maxStars: sub * 3 };
  }, [progress.bestScores]);

  const activeMapel: MapelMeta = useMemo(
    () => kurikulum.mapel.find((m) => m.slug === selectedMapelSlug) || kurikulum.mapel[0],
    [selectedMapelSlug]
  );

  const activeBab = useMemo(
    () => activeMapel.bab.find((b) => b.babNo === selectedBabNo) || activeMapel.bab[0],
    [activeMapel, selectedBabNo]
  );

  // Instant search across all 9 mapel / 35 bab / 70 sub bab
  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (q.length < 2) return [];
    const hits: Array<{
      mapelSlug: string;
      mapelNama: string;
      babNo: number;
      babJudul: string;
      subBabId: string;
      subBabNo: number;
      subBabJudul: string;
    }> = [];
    for (const m of kurikulum.mapel) {
      for (const b of m.bab) {
        for (const s of b.subBab) {
          const hay = `${m.nama} ${b.babJudul} ${s.subBabJudul} ${s.atp}`.toLowerCase();
          if (hay.includes(q)) {
            hits.push({
              mapelSlug: m.slug,
              mapelNama: m.namaPendek,
              babNo: b.babNo,
              babJudul: b.babJudul,
              subBabId: s.id,
              subBabNo: s.subBabNo,
              subBabJudul: s.subBabJudul,
            });
          }
        }
      }
    }
    return hits.slice(0, 12);
  }, [searchQuery]);

  function getMapelProgress(m: MapelMeta) {
    const subIds = m.bab.flatMap((b) => b.subBab.map((s) => s.id));
    const readCount = subIds.filter((id) => progress.materiDibaca.includes(id)).length;
    const examDone = subIds.filter((id) => progress.bestScores[id]).length;
    const pct = subIds.length > 0 ? Math.round(((readCount + examDone) / (subIds.length * 2)) * 100) : 0;
    const stars = subIds.reduce((acc, id) => acc + (progress.bestScores[id]?.bintang || 0), 0);
    return { total: subIds.length, readCount, examDone, pct, stars };
  }

  function handleMarkRead(subBabId: string) {
    setProgress((prev) => {
      if (prev.materiDibaca.includes(subBabId)) return prev;
      playSfx('success', settings.sfxEnabled);
      return {
        ...prev,
        xp: prev.xp + 25,
        materiDibaca: [...prev.materiDibaca, subBabId],
      };
    });
  }

  function handleToggleHafalan(subBabId: string, idx: number) {
    playSfx('click', settings.sfxEnabled);
    setProgress((prev) => {
      const cur = prev.hafalanDicentang[subBabId] || [];
      const exists = cur.includes(idx);
      const nextList = exists ? cur.filter((x) => x !== idx) : [...cur, idx];
      return {
        ...prev,
        xp: Math.max(0, prev.xp + (exists ? -5 : 5)),
        hafalanDicentang: { ...prev.hafalanDicentang, [subBabId]: nextList },
      };
    });
  }

  function handleStartExam(subBabId: string, subBabNo: number, subBabJudul: string) {
    setExamTarget({
      mapelSlug: activeMapel.slug,
      mapelNama: activeMapel.namaPendek,
      babNo: activeBab.babNo,
      babJudul: activeBab.babJudul,
      subBabNo,
      subBabJudul,
      subBabId,
    });
    setView('exam');
    window.scrollTo({ top: 0 });
  }

  function handleExamComplete(rep: ExamReport, mustReshuffleNext: boolean) {
    setReports((prev) => [rep, ...prev].slice(0, 200));
    setProgress((prev) => {
      const old = prev.bestScores[rep.subBabId];
      const nextBest =
        !old || rep.skor > old.skor
          ? { skor: rep.skor, bintang: rep.bintang, attempts: (old?.attempts || 0) + 1 }
          : { ...old, attempts: old.attempts + 1 };
      const xpGain = Math.max(10, Math.round(rep.skor / 2));
      return {
        ...prev,
        xp: prev.xp + xpGain,
        bestScores: { ...prev.bestScores, [rep.subBabId]: nextBest },
        reshufflePending: {
          ...prev.reshufflePending,
          [rep.subBabId]: (prev.reshufflePending[rep.subBabId] || 0) + (mustReshuffleNext ? 2 : 1),
        },
      };
    });
  }

  async function handleTeacherLogout() {
    await logoutTeacher(teacherToken);
    setTeacherToken(null);
    setTeacherProfile(null);
    if (view === 'teacher' || view === 'print') {
      setView('home');
    }
  }

  function openProtectedPrint(mapelSlug?: string, subBabIds?: string[], jenis: PrintDocType = 'paket-hafalan') {
    requestTeacherAuth(
      () => {
        setPrintInit({ mapelSlug, subBabIds, jenis });
        setView('print');
        window.scrollTo({ top: 0 });
      },
      'Pusat Cetak A4 dilindungi akses guru (Akun Google resmi atau kode akses cadangan) agar lembar soal dan kunci jawaban tetap aman.',
      'Buka Pusat Cetak (Khusus Guru)'
    );
  }

  // ── WELCOME SPLASH GATE (Unlocks Web Audio / MauPintar Voice) ────────────
  if (!entered && !activeExam) {
    return (
      <div className="min-h-screen bg-voxel-sky flex flex-col justify-between">
        <div className="voxel-grass-strip" />
        <main className="flex-1 flex items-center justify-center p-5">
          <div className="paper-board max-w-lg w-full p-7 sm:p-10 text-center space-y-5">
            <img
              src={LOGO_URL}
              alt={NAMA_LEMBAGA}
              referrerPolicy="no-referrer"
              className="mx-auto h-32 w-32 sm:h-36 sm:w-36 object-contain"
            />
            <div className="space-y-2">
              <p className="text-xs font-bold text-emerald-700 dark:text-emerald-400">
                SD/MI Kelas IV · Semester Genap · Kurikulum Merdeka
              </p>
              <h1 className="font-pixel text-2xl sm:text-3xl text-slate-900 dark:text-white text-balance leading-tight">
                {NAMA_APLIKASI}
              </h1>
              <p className="text-sm text-slate-600 dark:text-slate-300">
                {totalStats.mapel} Mata Pelajaran · {totalStats.bab} Bab · {totalStats.sub} Sub Bab · {totalStats.pg.toLocaleString('id-ID')} Soal PG · {totalStats.ur} Soal Uraian
              </p>
            </div>

            <button
              type="button"
              onClick={handleEnterApp}
              className="btn-block btn-block-primary w-full py-3.5 text-base"
            >
              <Play className="h-5 w-5 fill-current" />
              <span>Ketuk untuk Mulai Petualangan!</span>
            </button>

            <p className="text-xs text-slate-500 dark:text-slate-400">
              Mengetuk tombol di atas akan mengaktifkan pemandu suara <strong>{NAMA_PEMANDU}</strong>. Konteks lokal: {KONTEKS_DAERAH}.
            </p>
          </div>
        </main>
        <div className="voxel-grass-strip" />
      </div>
    );
  }

  // ── FULL-SCREEN EXAM OVERRIDE (Cannot exit if activeExam exists!) ─────────
  if (view === 'exam' && examTarget) {
    return (
      <div className="min-h-screen bg-voxel-sky flex flex-col">
        {!activeExam && (
          <>
            <div className="voxel-grass-strip" />
            <div className="mx-auto w-full max-w-5xl px-4 py-6 flex-1">
              <ExamMode
                target={examTarget}
                existingSession={activeExam}
                reshuffleCounter={progress.reshufflePending[examTarget.subBabId] || 0}
                settings={settings}
                teacherToken={teacherToken}
                onSessionChange={handleSessionChange}
                onComplete={handleExamComplete}
                onExit={() => setView('chapter')}
                onTeacherTokenEarned={(tok) => setTeacherToken(tok)}
              />
            </div>
            <VoiceBar
              enabled={settings.voiceEnabled}
              speed={settings.voiceSpeed}
              onToggleEnabled={() => updateSettings({ voiceEnabled: !settings.voiceEnabled })}
              onToggleSpeed={() =>
                updateSettings({ voiceSpeed: settings.voiceSpeed === 'normal' ? 'lambat' : 'normal' })
              }
            />
          </>
        )}
        {activeExam && (
          <ExamMode
            target={examTarget}
            existingSession={activeExam}
            reshuffleCounter={progress.reshufflePending[examTarget.subBabId] || 0}
            settings={settings}
            teacherToken={teacherToken}
            onSessionChange={handleSessionChange}
            onComplete={handleExamComplete}
            onExit={() => setView('chapter')}
            onTeacherTokenEarned={(tok) => setTeacherToken(tok)}
          />
        )}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-voxel-sky flex flex-col">
      {/* Strict 3-Zone Top Navigation Bar */}
      <header className="no-print sticky top-0 z-30 border-b-2 border-slate-300 dark:border-slate-700 bg-white/95 dark:bg-[#15202b]/95 backdrop-blur-xs">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-4 py-3">
          {/* Zone 1: Single-line Brand Wordmark */}
          <button
            type="button"
            onClick={() => navigate('home')}
            className="flex items-center gap-2.5 font-pixel text-sm sm:text-base font-bold text-slate-900 dark:text-white whitespace-nowrap shrink-0 cursor-pointer"
          >
            <img src={LOGO_URL} alt="" referrerPolicy="no-referrer" className="h-7 w-7 object-contain" />
            <span>{NAMA_APLIKASI}</span>
          </button>

          {/* Zone 2: Concise single-line text nav links */}
          <nav className="hidden md:flex items-center gap-5 text-sm font-bold text-slate-600 dark:text-slate-300">
            {(
              [
                ['home', 'Beranda'],
                ['mapel', 'Mapel'],
                ['progress', 'Progres'],
                ['settings', 'Pengaturan'],
                ['about', 'Tentang'],
                ['login', teacherToken ? 'Akun Guru' : 'Login'],
              ] as Array<[ViewName, string]>
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => navigate(id)}
                className={`whitespace-nowrap shrink-0 transition-colors hover:text-emerald-700 dark:hover:text-emerald-400 cursor-pointer ${
                  view === id ? 'text-emerald-700 dark:text-emerald-400 underline underline-offset-8 decoration-2' : ''
                }`}
              >
                {label}
              </button>
            ))}
          </nav>

          {/* Zone 3: 1 Primary Action (Teacher / Print Protected) */}
          <div className="shrink-0">
            <button
              type="button"
              onClick={() =>
                requestTeacherAuth(
                  () => setView('teacher'),
                  'Masuk dengan Akun Google resmi guru (atau kode akses cadangan) untuk membuka laporan integritas ujian, kunci jawaban, dan pengaturan lockdown.'
                )
              }
              className="btn-block btn-block-primary text-xs min-h-[38px] px-3.5"
            >
              <Lock className="h-3.5 w-3.5" />
              <span>{teacherToken ? 'Panel Guru' : 'Mode Guru'}</span>
            </button>
          </div>
        </div>
        <div className="voxel-grass-strip" />
      </header>

      {/* Main Content */}
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:py-8">
        {/* ── HOME SCREEN ───────────────────────────────────────────────── */}
        {view === 'home' && (
          <div className="space-y-8">
            <section className="paper-board p-6 sm:p-10">
              <div className="grid gap-8 lg:grid-cols-12 items-center">
                <div className="lg:col-span-7 space-y-5">
                  <div className="text-xs font-bold text-slate-600 dark:text-slate-400">
                    SD/MI Kelas IV · Semester Genap · {KONTEKS_DAERAH}
                  </div>
                  <h1 className="font-pixel text-2xl sm:text-4xl text-slate-900 dark:text-white leading-snug text-balance">
                    Belajar, Hafalkan, Tulis Ulang &amp; Ujian Jujur
                  </h1>
                  <p className="text-base text-slate-700 dark:text-slate-300 max-w-2xl">
                    Seluruh <strong>{totalStats.mapel} mata pelajaran</strong> dan <strong>{totalStats.bab} bab</strong> semester genap Kurikulum Merdeka lengkap dengan kotak Hafalkan, 10 soal uraian cetak A4, pemandu suara {NAMA_PEMANDU}, dan Mode Ujian Aman terkunci berdeteksi AI.
                  </p>

                  {/* Primary & Secondary Game Block Menu */}
                  <div className="grid gap-3 sm:grid-cols-2 pt-2">
                    <button
                      type="button"
                      onClick={() => navigate('mapel')}
                      className="btn-block btn-block-primary py-3 text-sm sm:col-span-2"
                    >
                      <BookOpen className="h-5 w-5" />
                      <span>Mulai Belajar ({totalStats.mapel} Mata Pelajaran)</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => navigate('progress')}
                      className="btn-block btn-block-stone text-sm"
                    >
                      <Trophy className="h-4 w-4 text-amber-600" />
                      <span>Dunia Saya ({progress.xp} XP)</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => openProtectedPrint()}
                      className="btn-block btn-block-stone text-sm"
                    >
                      <Printer className="h-4 w-4 text-emerald-700 dark:text-emerald-400" />
                      <span>Pusat Cetak A4 (Guru)</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => navigate('settings')}
                      className="btn-block btn-block-stone text-sm"
                    >
                      <Settings className="h-4 w-4" />
                      <span>Pengaturan</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => navigate('about')}
                      className="btn-block btn-block-stone text-sm"
                    >
                      <Info className="h-4 w-4" />
                      <span>Tentang &amp; Sumber</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => navigate('login')}
                      className="btn-block btn-block-stone text-sm sm:col-span-2"
                    >
                      <LogIn className="h-4 w-4 text-emerald-700 dark:text-emerald-400" />
                      <span>{teacherToken ? 'Akun Guru (Login Aktif)' : 'Menu Login Guru (Google / Kode Akses)'}</span>
                    </button>
                  </div>
                </div>

                {/* Right: Brand Emblem & Quick Search */}
                <div className="lg:col-span-5 flex flex-col items-center text-center space-y-4">
                  <img
                    src={LOGO_URL}
                    alt={NAMA_LEMBAGA}
                    referrerPolicy="no-referrer"
                    className="h-44 w-44 sm:h-52 sm:w-52 object-contain"
                  />
                  <button
                    type="button"
                    onClick={handlePlayCaraBelajar}
                    className="btn-block btn-block-amber text-xs"
                  >
                    <Volume2 className="h-4 w-4" />
                    <span>Dengarkan 6 Cara Belajar {NAMA_PEMANDU}</span>
                  </button>
                  <p className="text-xs text-slate-600 dark:text-slate-400 font-mono-num">
                    {totalStats.starsEarned}/{totalStats.maxStars} Bintang · {progress.materiDibaca.length}/{totalStats.sub} Sub Bab Dibaca
                  </p>
                </div>
              </div>
            </section>

            {/* Full-width 4-column summary strip */}
            <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { val: String(totalStats.mapel), label: 'Mata Pelajaran Lengkap' },
                { val: `${totalStats.bab} Bab`, label: `${totalStats.sub} Sub Bab Genap` },
                { val: totalStats.pg.toLocaleString('id-ID'), label: 'Soal PG (Ujian Aman)' },
                { val: String(totalStats.ur), label: 'Soal Uraian Cetak A4' },
              ].map((stat) => (
                <div key={stat.label} className="paper-board p-4 text-center">
                  <div className="font-mono-num text-2xl font-extrabold text-emerald-700 dark:text-emerald-400">
                    {stat.val}
                  </div>
                  <div className="mt-1 text-xs font-bold text-slate-600 dark:text-slate-400">{stat.label}</div>
                </div>
              ))}
            </section>

            {/* Instant Search Bar */}
            <section className="paper-board p-5 space-y-3">
              <label htmlFor="global-search" className="block text-sm font-extrabold text-slate-900 dark:text-white">
                Cari Materi, Bab, atau Topik Pelajaran
              </label>
              <div className="relative">
                <Search className="h-4 w-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  id="global-search"
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Contoh: Candi Pari, luas, At-Tin, Gambuh, quarter past, gotong royong..."
                  className="w-full rounded border-2 border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 pl-9 pr-4 py-2.5 text-sm text-slate-900 dark:text-white focus:border-emerald-600 focus:outline-none"
                />
              </div>
              {searchResults.length > 0 && (
                <div className="divide-y divide-slate-200 dark:divide-slate-700 rounded border border-slate-200 dark:border-slate-700">
                  {searchResults.map((hit) => (
                    <button
                      key={hit.subBabId}
                      type="button"
                      onClick={() => {
                        setSelectedMapelSlug(hit.mapelSlug);
                        setSelectedBabNo(hit.babNo);
                        setSelectedSubBabId(hit.subBabId);
                        setSearchQuery('');
                        setView('chapter');
                      }}
                      className="w-full flex items-center justify-between gap-3 px-4 py-2.5 text-left text-sm hover:bg-emerald-50 dark:hover:bg-emerald-950/40 cursor-pointer"
                    >
                      <div>
                        <div className="font-bold text-slate-900 dark:text-white">{hit.subBabJudul}</div>
                        <div className="text-xs text-slate-500">
                          {hit.mapelNama} · Bab {hit.babNo}.{hit.subBabNo}: {hit.babJudul}
                        </div>
                      </div>
                      <ChevronRight className="h-4 w-4 text-slate-400 shrink-0" />
                    </button>
                  ))}
                </div>
              )}
            </section>
          </div>
        )}

        {/* ── PILIH DUNIA (9 MATA PELAJARAN) ────────────────────────────── */}
        {view === 'mapel' && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <h1 className="font-pixel text-xl sm:text-2xl text-slate-900 dark:text-white">
                  Pilih Dunia (Mata Pelajaran)
                </h1>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                  {totalStats.mapel} mata pelajaran Kelas IV Semester Genap · Kurikulum Merdeka Fase B &amp; Mulok Sidoarjo
                </p>
              </div>
              <span className="text-xs font-mono-num font-bold text-slate-700 dark:text-slate-300">
                Total XP: {progress.xp}
              </span>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {kurikulum.mapel.map((m) => {
                const p = getMapelProgress(m);
                return (
                  <button
                    key={m.slug}
                    type="button"
                    onClick={() => {
                      setSelectedMapelSlug(m.slug);
                      setSelectedBabNo(m.bab[0]?.babNo || 1);
                      navigate('bab');
                    }}
                    className="paper-board p-5 text-left flex flex-col justify-between gap-4 hover:-translate-y-0.5 transition-transform cursor-pointer"
                  >
                    <div className="space-y-3">
                      <div className="flex items-start justify-between gap-3">
                        <div
                          className="flex h-12 w-12 items-center justify-center rounded border-2 border-black/25 text-white shrink-0"
                          style={{ backgroundColor: m.warnaBlok }}
                        >
                          <MapelIcon slug={m.slug} className="h-6 w-6" />
                        </div>
                        <div className="text-right font-mono-num text-xs text-slate-500 dark:text-slate-400">
                          <div>{m.bab.length} Bab · {p.total} Sub Bab</div>
                          <div className="inline-flex items-center gap-1 font-bold text-amber-600 dark:text-amber-400">
                            <Star className="h-3.5 w-3.5 fill-amber-400" /> {p.stars}/{p.total * 3}
                          </div>
                        </div>
                      </div>
                      <div>
                        <h2 className="text-base font-extrabold text-slate-900 dark:text-white">
                          {m.namaPendek}
                        </h2>
                        <p className="mt-1 text-xs text-slate-600 dark:text-slate-400 line-clamp-2">
                          {m.deskripsi}
                        </p>
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between text-[11px] font-bold text-slate-600 dark:text-slate-400">
                        <span>{m.opsional ? 'Opsional' : m.agama ? 'Agama Islam' : 'Wajib'}</span>
                        <span className="font-mono-num">{p.pct}%</span>
                      </div>
                      <div className="xp-bar-track">
                        <div className="xp-bar-fill" style={{ width: `${p.pct}%` }} />
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* ── PILIH BAB (PETA LEVEL) ────────────────────────────────────── */}
        {view === 'bab' && (
          <div className="space-y-6">
            <div className="paper-board p-6 flex flex-wrap items-center justify-between gap-4">
              <div className="space-y-1">
                <button
                  type="button"
                  onClick={() => navigate('mapel')}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 dark:text-emerald-400 hover:underline"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  <span>Semua Mata Pelajaran</span>
                </button>
                <h1 className="font-pixel text-lg sm:text-2xl text-slate-900 dark:text-white">
                  {activeMapel.nama}
                </h1>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  Buku utama: {activeMapel.bukuUtama} · {activeMapel.bab.length} Bab Semester Genap
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  openProtectedPrint(
                    activeMapel.slug,
                    activeMapel.bab.flatMap((b) => b.subBab.map((s) => s.id)),
                    'paket-hafalan'
                  )
                }
                className="btn-block btn-block-stone text-xs"
              >
                <Printer className="h-4 w-4" />
                <span>Cetak Paket Mapel (Guru)</span>
              </button>
            </div>

            <div className="space-y-4">
              {activeMapel.bab.map((b) => {
                const babStars = b.subBab.reduce(
                  (acc, s) => acc + (progress.bestScores[s.id]?.bintang || 0),
                  0
                );
                return (
                  <div key={b.babNo} className="paper-board p-5 sm:p-6 space-y-4">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="space-y-1">
                        <div className="text-xs font-bold text-slate-500 dark:text-slate-400">
                          Bab {b.babNo} · Hlm. {b.halaman} · {b.subBab.length} Sub Bab
                        </div>
                        <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
                          {b.babJudul}
                        </h2>
                        <p className="text-sm text-slate-600 dark:text-slate-300">{b.deskripsi}</p>
                      </div>
                      <div className="flex items-center gap-1 font-mono-num text-xs font-bold text-amber-600 dark:text-amber-400">
                        <Star className="h-4 w-4 fill-amber-400" />
                        <span>{babStars}/{b.subBab.length * 3}</span>
                      </div>
                    </div>

                    <div className="grid gap-3 sm:grid-cols-2">
                      {b.subBab.map((s) => {
                        const best = progress.bestScores[s.id];
                        const read = progress.materiDibaca.includes(s.id);
                        return (
                          <div
                            key={s.id}
                            className="rounded border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/50 p-4 flex flex-col justify-between gap-3"
                          >
                            <div>
                              <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                                <span className="font-mono-num font-bold">
                                  Sub Bab {s.subBabNo} · {s.jumlahPilgan} PG · {s.jumlahUraian} Uraian
                                </span>
                                {read && (
                                  <span className="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-400 font-bold">
                                    <CheckCircle2 className="h-3.5 w-3.5" /> Dibaca
                                  </span>
                                )}
                              </div>
                              <h3 className="mt-1 text-sm font-extrabold text-slate-900 dark:text-white">
                                {s.subBabJudul}
                              </h3>
                              {best && (
                                <div className="mt-1 text-xs font-mono-num text-amber-700 dark:text-amber-400 font-bold">
                                  Nilai terbaik: {best.skor}/100 ({best.attempts}× percobaan)
                                </div>
                              )}
                            </div>
                            <div className="flex flex-wrap gap-2">
                              <button
                                type="button"
                                onClick={() => {
                                  setSelectedBabNo(b.babNo);
                                  setSelectedSubBabId(s.id);
                                  setView('chapter');
                                  window.scrollTo({ top: 0 });
                                }}
                                className="btn-block btn-block-primary text-xs min-h-[36px] px-3 flex-1"
                              >
                                <BookOpen className="h-3.5 w-3.5" />
                                <span>Baca &amp; Hafalkan</span>
                              </button>
                              <button
                                type="button"
                                onClick={() => {
                                  setSelectedBabNo(b.babNo);
                                  setSelectedSubBabId(s.id);
                                  setExamTarget({
                                    mapelSlug: activeMapel.slug,
                                    mapelNama: activeMapel.namaPendek,
                                    babNo: b.babNo,
                                    babJudul: b.babJudul,
                                    subBabNo: s.subBabNo,
                                    subBabJudul: s.subBabJudul,
                                    subBabId: s.id,
                                  });
                                  setView('exam');
                                  window.scrollTo({ top: 0 });
                                }}
                                className="btn-block btn-block-amber text-xs min-h-[36px] px-3"
                              >
                                <ShieldCheck className="h-3.5 w-3.5" />
                                <span>Ujian</span>
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ── CHAPTER READER ────────────────────────────────────────────── */}
        {view === 'chapter' && (
          <ChapterView
            mapel={activeMapel}
            bab={activeBab}
            initialSubBabId={selectedSubBabId}
            progress={progress}
            fontSize={settings.fontSize}
            teacherToken={teacherToken}
            onBack={() => navigate('bab')}
            onMarkRead={handleMarkRead}
            onToggleHafalan={handleToggleHafalan}
            onStartExam={handleStartExam}
            onRequestTeacherAuth={(cb, desc) => requestTeacherAuth(cb, desc)}
            onOpenPrint={(slug, ids, jenis) => openProtectedPrint(slug, ids, jenis)}
          />
        )}

        {/* ── PROGRESS (DUNIA SAYA) ─────────────────────────────────────── */}
        {view === 'progress' && (
          <div className="space-y-6">
            <div className="paper-board p-6 flex flex-wrap items-center justify-between gap-4">
              <div>
                <h1 className="font-pixel text-xl text-slate-900 dark:text-white">Dunia Saya (Progres)</h1>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  Skor, bintang, dan XP tersimpan lokal di perangkatmu.
                </p>
              </div>
              <div className="text-right font-mono-num">
                <div className="text-2xl font-extrabold text-emerald-700 dark:text-emerald-400">
                  {progress.xp} XP
                </div>
                <div className="text-xs font-bold text-amber-600 dark:text-amber-400">
                  {totalStats.starsEarned}/{totalStats.maxStars} Bintang
                </div>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {kurikulum.mapel.map((m) => {
                const p = getMapelProgress(m);
                return (
                  <div key={m.slug} className="paper-board p-4 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-extrabold text-sm text-slate-900 dark:text-white">{m.namaPendek}</span>
                      <span className="font-mono-num text-xs font-bold text-emerald-700 dark:text-emerald-400">
                        {p.pct}%
                      </span>
                    </div>
                    <div className="xp-bar-track">
                      <div className="xp-bar-fill" style={{ width: `${p.pct}%` }} />
                    </div>
                    <div className="text-xs text-slate-500 dark:text-slate-400 font-mono-num">
                      Dibaca {p.readCount}/{p.total} · Ujian {p.examDone}/{p.total} · {p.stars} bintang
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ── PRINT CENTER (TEACHER PROTECTED) ──────────────────────────── */}
        {view === 'print' && teacherToken && (
          <PrintCenter
            kurikulum={kurikulum}
            teacherToken={teacherToken}
            initialMapelSlug={printInit.mapelSlug}
            initialSubBabIds={printInit.subBabIds}
            initialJenis={printInit.jenis}
            reports={reports}
            onBack={() => navigate('home')}
          />
        )}

        {/* ── TEACHER PANEL (TEACHER PROTECTED) ─────────────────────────── */}
        {view === 'teacher' && teacherToken && (
          <TeacherPanel
            teacherToken={teacherToken}
            reports={reports}
            settings={settings}
            onUpdateSettings={updateSettings}
            onClearReports={() => setReports([])}
            onOpenPrintReports={() => {
              setPrintInit({});
              setView('print');
            }}
            onLogout={handleTeacherLogout}
          />
        )}

        {/* ── TEACHER LOGIN MENU ────────────────────────────────────────── */}
        {view === 'login' && (
          <TeacherLoginView
            teacherToken={teacherToken}
            teacherProfile={teacherProfile}
            onLoginSuccess={(session) => {
              setTeacherToken(session.token);
              setTeacherProfile(session.teacher);
              setView('teacher');
            }}
            onOpenPanel={() => setView('teacher')}
            onOpenPrint={() => openProtectedPrint()}
            onLogout={handleTeacherLogout}
          />
        )}

        {/* ── SETTINGS ──────────────────────────────────────────────────── */}
        {view === 'settings' && (
          <div className="mx-auto max-w-2xl paper-board p-6 sm:p-8 space-y-6">
            <h1 className="font-pixel text-xl text-slate-900 dark:text-white">Pengaturan Tampilan &amp; Suara</h1>

            <div className="space-y-4 divide-y divide-slate-200 dark:divide-slate-700">
              <div className="flex items-center justify-between gap-4 pt-2">
                <div>
                  <div className="font-bold text-sm text-slate-900 dark:text-white">Mode Gelap / Terang</div>
                  <div className="text-xs text-slate-500">Tidak memengaruhi hasil cetak A4 (tetap putih polos).</div>
                </div>
                <button
                  type="button"
                  onClick={() => updateSettings({ darkMode: !settings.darkMode })}
                  className="btn-block btn-block-stone text-xs"
                >
                  {settings.darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
                  <span>{settings.darkMode ? 'Mode Terang' : 'Mode Gelap'}</span>
                </button>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-4">
                <div>
                  <div className="font-bold text-sm text-slate-900 dark:text-white">Ukuran Huruf Bacaan</div>
                  <div className="text-xs text-slate-500">Hanya untuk layar; cetak selalu Times New Roman 11 pt.</div>
                </div>
                <div className="flex gap-1.5">
                  {(['kecil', 'sedang', 'besar'] as const).map((sz) => (
                    <button
                      key={sz}
                      type="button"
                      onClick={() => updateSettings({ fontSize: sz })}
                      className={`btn-block text-xs min-h-[36px] px-3 capitalize ${
                        settings.fontSize === sz ? 'btn-block-primary' : 'btn-block-stone'
                      }`}
                    >
                      {sz}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between gap-4 pt-4">
                <div>
                  <div className="font-bold text-sm text-slate-900 dark:text-white">
                    Pemandu Suara {NAMA_PEMANDU}
                  </div>
                  <div className="text-xs text-slate-500">Otomatis mati saat siswa mengerjakan soal ujian.</div>
                </div>
                <button
                  type="button"
                  onClick={() => updateSettings({ voiceEnabled: !settings.voiceEnabled })}
                  className={`btn-block text-xs ${settings.voiceEnabled ? 'btn-block-primary' : 'btn-block-stone'}`}
                >
                  {settings.voiceEnabled ? 'Aktif' : 'Nonaktif'}
                </button>
              </div>

              <div className="flex items-center justify-between gap-4 pt-4">
                <div>
                  <div className="font-bold text-sm text-slate-900 dark:text-white">Efek Suara Tombol</div>
                  <div className="text-xs text-slate-500">Bunyi klik ringan bergaya game blok.</div>
                </div>
                <button
                  type="button"
                  onClick={() => updateSettings({ sfxEnabled: !settings.sfxEnabled })}
                  className={`btn-block text-xs ${settings.sfxEnabled ? 'btn-block-primary' : 'btn-block-stone'}`}
                >
                  {settings.sfxEnabled ? 'Aktif' : 'Nonaktif'}
                </button>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-4">
                <div>
                  <div className="font-bold text-sm text-slate-900 dark:text-white">Menu Login &amp; Akses Guru</div>
                  <div className="text-xs text-slate-500">
                    Masuk lewat Akun Google terdaftar atau kode akses cadangan untuk membuka Panel Guru &amp; Pusat Cetak.
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => navigate('login')}
                  className="btn-block btn-block-primary text-xs"
                >
                  <LogIn className="h-4 w-4" />
                  <span>{teacherToken ? 'Kelola Akun Guru' : 'Buka Menu Login'}</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ── ABOUT, SOURCES, AI IMAGES & EXAM SECURITY INFO ────────────── */}
        {view === 'about' && (
          <div className="space-y-6">
            <div className="paper-board p-6 sm:p-8 space-y-4">
              <div className="flex items-center gap-4">
                <img src={LOGO_URL} alt={NAMA_LEMBAGA} referrerPolicy="no-referrer" className="h-16 w-16 object-contain" />
                <div>
                  <h1 className="font-pixel text-xl text-slate-900 dark:text-white">
                    Tentang {NAMA_APLIKASI}
                  </h1>
                  <p className="text-xs text-slate-600 dark:text-slate-400">
                    {NAMA_LEMBAGA} · {REGULASI_CP}
                  </p>
                </div>
              </div>
              <p className="text-sm text-slate-700 dark:text-slate-300">
                Aplikasi ini dirancang khusus untuk mendukung metode belajar <strong>Menghafal lalu Menulis Ulang</strong> bagi siswa SD/MI Kelas IV Semester Genap di {KONTEKS_DAERAH}. Tema blok pixel dibuat orisinal dengan CSS/SVG tanpa meniru merek dagang pihak lain.
              </p>
              <div className="rounded border border-amber-300 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/40 p-3.5 text-xs text-amber-950 dark:text-amber-200">
                <strong>Catatan Modul Lokal Porong:</strong> {kurikulum.catatanModulLokal}
              </div>
            </div>

            <div className="paper-board p-6 space-y-3">
              <h2 className="text-base font-extrabold text-slate-900 dark:text-white">
                Daftar Buku Resmi &amp; Rujukan ({totalStats.mapel} Mata Pelajaran)
              </h2>
              <ul className="space-y-1.5 text-sm text-slate-700 dark:text-slate-300">
                {kurikulum.mapel.map((m) => (
                  <li key={m.slug}>
                    <strong>{m.nama}:</strong> {m.bukuUtama} ({m.bab.length} Bab semester genap).
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
              <div className="paper-board p-6 space-y-2 text-sm text-slate-700 dark:text-slate-300">
                <div className="flex items-center gap-2 font-extrabold text-slate-900 dark:text-white">
                  <Sparkles className="h-4 w-4 text-emerald-600" />
                  <span>Tentang Gambar &amp; Suara AI</span>
                </div>
                <p className="text-xs leading-relaxed">
                  Seluruh ilustrasi kartun flat-vector tanpa teks dibuat menggunakan model gambar AI <strong>Gemini Nano Banana</strong> (<code>gemini-3.1-flash-lite-image</code>) dan disimpan sebagai berkas statis agar siswa tidak memanggil API gambar. Untuk topik presisi seperti petak luas, kubus volume, bangun datar, piktogram, diagram batang, dan jam analog, digunakan <strong>diagram vektor SVG presisi</strong>.
                </p>
                <p className="text-xs leading-relaxed">
                  Pemandu suara <strong>{NAMA_PEMANDU}</strong> siap memuat berkas audio prarekam dari skrip Gemini TTS (<code>gemini-3.8-flash-lite-tts</code>) dengan cadangan suara sintesis Bahasa Indonesia otomatis.
                </p>
              </div>

              <div className="paper-board p-6 space-y-2 text-sm text-slate-700 dark:text-slate-300">
                <div className="flex items-center gap-2 font-extrabold text-slate-900 dark:text-white">
                  <ShieldCheck className="h-4 w-4 text-emerald-600" />
                  <span>Tentang Mode Ujian Aman &amp; Batas Teknis</span>
                </div>
                <p className="text-xs leading-relaxed">
                  Aplikasi melindungi ujian dengan: kunci jawaban disimpan &amp; dinilai di server, layar penuh wajib, deteksi pindah tab/blur/split-screen/refresh/Back, blokir salin/tempel/klik kanan/DevTools, watermark nama siswa, kunci otomatis saat pelanggaran + acak ulang soal, dan analisis perilaku berbasis <strong>Gemini AI</strong> (<code>gemini-4-hydrogen</code>).
                </p>
                <p className="text-xs leading-relaxed">
                  <strong>Keterbukaan teknis:</strong> Browser web tidak dapat memblokir tombol Home fisik, notifikasi sistem operasi, atau perangkat kedua. Untuk penguncian perangkat penuh, aktifkan <em>Screen Pinning</em> (Android), <em>Guided Access</em> (iPad/iPhone), atau <em>Mode Kiosk</em> bersama pengawasan guru.
                </p>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Bottom Mobile Quick Nav (compact, <= 15% viewport height) */}
      <nav className="no-print md:hidden border-t border-slate-300 dark:border-slate-700 bg-white dark:bg-[#15202b] grid grid-cols-5 text-[11px] font-bold">
        {(
          [
            ['home', 'Beranda', BookOpen],
            ['mapel', 'Mapel', Globe],
            ['progress', 'Progres', Trophy],
            ['settings', 'Setelan', Settings],
            ['about', 'Info', Info],
          ] as const
        ).map(([id, label, Icon]) => (
          <button
            key={id}
            type="button"
            onClick={() => navigate(id)}
            className={`flex flex-col items-center justify-center py-2 gap-0.5 ${
              view === id ? 'text-emerald-700 dark:text-emerald-400' : 'text-slate-500 dark:text-slate-400'
            }`}
          >
            <Icon className="h-4 w-4" />
            <span>{label}</span>
          </button>
        ))}
      </nav>

      {/* Compact MauPintar Voice Subtitle Bar */}
      <VoiceBar
        enabled={settings.voiceEnabled}
        speed={settings.voiceSpeed}
        onToggleEnabled={() => updateSettings({ voiceEnabled: !settings.voiceEnabled })}
        onToggleSpeed={() =>
          updateSettings({ voiceSpeed: settings.voiceSpeed === 'normal' ? 'lambat' : 'normal' })
        }
        hidden={view === 'print'}
      />

      {/* Teacher Dual-Auth Modal (Google Identity + Backup Server Passcode) */}
      <TeacherAuthModal
        open={authModal.open}
        title={authModal.title}
        description={authModal.desc}
        onClose={() => setAuthModal({ open: false })}
        onSuccess={(session) => {
          setTeacherToken(session.token);
          setTeacherProfile(session.teacher);
          const cb = authModal.onDone;
          setAuthModal({ open: false });
          cb?.(session.token);
        }}
      />
    </div>
  );
}
