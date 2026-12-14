import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ShieldAlert,
  ShieldCheck,
  Lock,
  Maximize2,
  Clock,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  XCircle,
  Star,
  Shuffle,
  AlertTriangle,
  Sparkles,
  RotateCcw,
  BellOff,
  ArrowLeft,
} from 'lucide-react';
import type {
  ActiveExamSession,
  AppSettings,
  ChoiceKey,
  ExamReport,
  ExamViolation,
  IntegrityAnalysis,
  PublicPilganItem,
  ViolationType,
} from '../types';
import { computeLocalIntegrity, requestGeminiIntegrity } from '../lib/integrity';
import { playSfx } from '../lib/sound';
import { voiceGuide } from '../lib/voice';
import { STORAGE_KEYS } from '../config';
import suaraData from '../data/suara.json';
import { SvgVisual } from './SvgVisual';
import { loginWithGoogleAsTeacher, AUTHORIZED_TEACHER_EMAIL } from '../lib/firebase';

interface ExamModeProps {
  target: {
    mapelSlug: string;
    mapelNama: string;
    babNo: number;
    babJudul: string;
    subBabNo: number;
    subBabJudul: string;
    subBabId: string;
  };
  existingSession: ActiveExamSession | null;
  reshuffleCounter: number;
  settings: AppSettings;
  teacherToken: string | null;
  onSessionChange: (session: ActiveExamSession | null) => void;
  onComplete: (report: ExamReport, mustReshuffleNext: boolean) => void;
  onExit: () => void;
  onTeacherTokenEarned: (token: string) => void;
}

function makeSeed(counter: number): string {
  const rand = typeof crypto !== 'undefined' && crypto.getRandomValues
    ? Array.from(crypto.getRandomValues(new Uint8Array(6)))
        .map((b) => b.toString(16).padStart(2, '0'))
        .join('')
    : Math.random().toString(36).slice(2, 10);
  return `att-${counter}-${Date.now()}-${rand}`;
}

function formatClock(sec: number): string {
  const s = Math.max(0, Math.floor(sec));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
}

export function ExamMode({
  target,
  existingSession,
  reshuffleCounter,
  settings,
  onSessionChange,
  onComplete,
  onExit,
  onTeacherTokenEarned,
}: ExamModeProps) {
  const savedProfile = useMemo(() => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEYS.STUDENT_PROFILE) || '{}');
    } catch {
      return {};
    }
  }, []);

  const [studentName, setStudentName] = useState<string>(existingSession?.studentName || savedProfile.name || '');
  const [studentClass, setStudentClass] = useState<string>(existingSession?.studentClass || savedProfile.kelas || '4A');
  const [session, setSession] = useState<ActiveExamSession | null>(existingSession);
  const [questions, setQuestions] = useState<PublicPilganItem[]>([]);
  const [loadingQ, setLoadingQ] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [nowMs, setNowMs] = useState(Date.now());
  const [confirmSubmit, setConfirmSubmit] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [report, setReport] = useState<ExamReport | null>(null);
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState('');
  const [warningToast, setWarningToast] = useState<string | null>(null);

  // Teacher unlock inline passcode state (never shows hints!)
  const [unlockErr, setUnlockErr] = useState('');
  const [unlockBusy, setUnlockBusy] = useState(false);
  const [teacherUnlockedOverlay, setTeacherUnlockedOverlay] = useState(false);

  const questionStartRef = useRef<number>(Date.now());
  const baselineSizeRef = useRef<{ w: number; h: number }>({
    w: typeof window !== 'undefined' ? window.innerWidth : 1024,
    h: typeof window !== 'undefined' ? window.innerHeight : 768,
  });
  const lastViolationAtRef = useRef<number>(0);
  const mouseLeaveTimesRef = useRef<number[]>([]);
  const wakeLockRef = useRef<{ release: () => Promise<void> } | null>(null);
  const sessionRef = useRef<ActiveExamSession | null>(session);
  sessionRef.current = session;

  // Persist session changes to parent & localStorage
  const updateSession = useCallback(
    (updater: ActiveExamSession | null | ((prev: ActiveExamSession | null) => ActiveExamSession | null)) => {
      setSession((prev) => {
        const next = typeof updater === 'function' ? updater(prev) : updater;
        onSessionChange(next);
        return next;
      });
    },
    [onSessionChange]
  );

  // Fetch shuffled questions from server (NEVER includes kunci/pembahasan)
  const loadQuestionsFromServer = useCallback(async (subBabId: string, seed: string) => {
    setLoadingQ(true);
    setErrorMsg('');
    try {
      const res = await fetch('/api/exam/start', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ subBabId, seed }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Gagal memuat soal ujian.');
      setQuestions(data.questions || []);
      return data as {
        shuffleSeed: string;
        questionOrder: string[];
        optionMaps: Record<string, Record<ChoiceKey, ChoiceKey>>;
        questions: PublicPilganItem[];
      };
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Gagal memuat soal.');
      return null;
    } finally {
      setLoadingQ(false);
    }
  }, []);

  // Rehydrate an existing in-progress/locked session after page reload!
  useEffect(() => {
    if (existingSession && questions.length === 0 && !report) {
      loadQuestionsFromServer(existingSession.subBabId, existingSession.shuffleSeed);
      // Mark reload as a tracked integrity event if not already locked
      if (!existingSession.isLocked) {
        const reloadV: ExamViolation = {
          id: `v-${Date.now()}`,
          waktu: new Date().toISOString(),
          jenis: 'page_reload',
          keterangan: 'Halaman dimuat ulang saat ujian sedang berlangsung.',
          nomorSoal: existingSession.currentIndex + 1,
          bobotRisiko: 25,
        };
        const nextViolations = [...existingSession.violations, reloadV];
        const shouldLock =
          existingSession.instantLockOnViolation || nextViolations.length >= existingSession.maxViolations;
        updateSession({
          ...existingSession,
          violations: nextViolations,
          isLocked: shouldLock,
          lockReason: shouldLock
            ? 'Sistem mengunci layar otomatis karena halaman dimuat ulang saat ujian aktif. Soal akan diacak ulang untuk pengerjaan selanjutnya.'
            : existingSession.lockReason,
          mustReshuffleOnNext: true,
        });
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Read exam rules on intro screen only (silenced once exam starts!)
  useEffect(() => {
    if (!session && !report) {
      voiceGuide.speak(suaraData.ujian.aturan, 'ujian-aturan');
    } else if (session && !session.isLocked) {
      voiceGuide.stop(false); // Never speak during active exam questions
    }
  }, [session?.sessionId, session?.isLocked, report]);

  // Request Fullscreen + WakeLock + KeyboardLock
  const enterLockdownDisplay = useCallback(async () => {
    try {
      const el = document.documentElement;
      if (!document.fullscreenElement && el.requestFullscreen) {
        await el.requestFullscreen();
      }
    } catch {
      // Some embedded sandboxes restrict fullscreen; continue with strict focus/blur lock
    }
    try {
      const nav = navigator as Navigator & {
        wakeLock?: { request: (type: 'screen') => Promise<{ release: () => Promise<void> }> };
        keyboard?: { lock: (keys?: string[]) => Promise<void> };
      };
      if (nav.wakeLock) {
        wakeLockRef.current = await nav.wakeLock.request('screen');
      }
      if (nav.keyboard?.lock) {
        await nav.keyboard.lock(['Escape']);
      }
    } catch {
      // Progressive enhancement only
    }
    setTimeout(() => {
      baselineSizeRef.current = { w: window.innerWidth, h: window.innerHeight };
    }, 350);
  }, []);

  const releaseLockdownDisplay = useCallback(() => {
    try {
      if (document.fullscreenElement && document.exitFullscreen) {
        document.exitFullscreen().catch(() => {});
      }
    } catch {
      // ignore
    }
    try {
      wakeLockRef.current?.release().catch(() => {});
      wakeLockRef.current = null;
    } catch {
      // ignore
    }
  }, []);

  // Accumulate timing spent on current question
  const flushCurrentTiming = useCallback((sess: ActiveExamSession): ActiveExamSession => {
    const qId = sess.questionOrder[sess.currentIndex];
    if (!qId) return sess;
    const elapsed = Math.max(0, Date.now() - questionStartRef.current);
    questionStartRef.current = Date.now();
    const prevT = sess.timings[qId] || { questionId: qId, totalMs: 0, changes: 0 };
    return {
      ...sess,
      timings: {
        ...sess.timings,
        [qId]: { ...prevT, totalMs: prevT.totalMs + elapsed },
      },
    };
  }, []);

  // Submit & grade strictly on server
  const submitExam = useCallback(
    async (forcedByViolation = false, customSession?: ActiveExamSession) => {
      const active = customSession || sessionRef.current;
      if (!active || submitting) return;
      setSubmitting(true);
      setConfirmSubmit(false);
      const finalized = flushCurrentTiming(active);
      const durasiDetik = Math.max(1, Math.round((Date.now() - finalized.startedAt) / 1000));

      try {
        const res = await fetch('/api/exam/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            subBabId: finalized.subBabId,
            answers: finalized.answers,
            optionMaps: finalized.optionMaps,
            timings: finalized.timings,
            questionOrder: finalized.questionOrder,
          }),
        });
        const graded = await res.json();
        if (!res.ok) throw new Error(graded.error || 'Gagal menilai ujian.');

        const localIntegrity = computeLocalIntegrity({
          violations: finalized.violations,
          timings: finalized.timings,
          totalSoal: graded.totalSoal,
          durasiDetik,
          skor: graded.skor,
        });

        const builtReport: ExamReport = {
          id: `rep-${Date.now()}`,
          sessionId: finalized.sessionId,
          studentName: finalized.studentName,
          studentClass: finalized.studentClass,
          mapelSlug: finalized.mapelSlug,
          mapelNama: finalized.mapelNama,
          babNo: finalized.babNo,
          subBabNo: finalized.subBabNo,
          subBabJudul: finalized.subBabJudul,
          subBabId: finalized.subBabId,
          attemptNumber: finalized.attemptNumber,
          submittedAt: new Date().toISOString(),
          durasiDetik,
          skor: graded.skor,
          benar: graded.benar,
          salah: graded.salah,
          kosong: graded.kosong,
          totalSoal: graded.totalSoal,
          bintang: graded.bintang,
          dihentikanPelanggaran: forcedByViolation,
          jumlahPelanggaran: finalized.violations.length,
          violations: finalized.violations,
          integrity: localIntegrity,
          details: graded.details,
        };

        releaseLockdownDisplay();
        updateSession(null);
        setReport(builtReport);
        onComplete(builtReport, finalized.mustReshuffleOnNext || finalized.violations.length > 0);
        playSfx(graded.skor >= 70 ? 'star' : 'success', settings.sfxEnabled);

        if (graded.skor >= 85) voiceGuide.speak(suaraData.ujian.selesaiTinggi, 'ujian-selesaiTinggi');
        else if (graded.skor >= 65) voiceGuide.speak(suaraData.ujian.selesaiSedang, 'ujian-selesaiSedang');
        else voiceGuide.speak(suaraData.ujian.selesaiRendah, 'ujian-selesaiRendah');

        // Trigger async Gemini AI integrity evaluation on server
        setAiLoading(true);
        setAiError('');
        requestGeminiIntegrity({
          mapelNama: finalized.mapelNama,
          subBabJudul: finalized.subBabJudul,
          skor: graded.skor,
          durasiDetik,
          totalSoal: graded.totalSoal,
          violations: finalized.violations,
          timings: finalized.timings,
          localRiskScore: localIntegrity.skorRisiko,
        })
          .then((aiResult: IntegrityAnalysis) => {
            setReport((prev) => (prev ? { ...prev, integrity: aiResult } : prev));
          })
          .catch((e) => {
            setAiError(e instanceof Error ? e.message : 'Analisis AI tidak tersedia.');
          })
          .finally(() => setAiLoading(false));
      } catch (err) {
        setErrorMsg(err instanceof Error ? err.message : 'Gagal mengumpulkan ujian.');
      } finally {
        setSubmitting(false);
      }
    },
    [flushCurrentTiming, onComplete, releaseLockdownDisplay, settings.sfxEnabled, submitting, updateSession]
  );

  // Record violation -> auto-lock & mark reshuffle!
  const recordViolation = useCallback(
    (jenis: ViolationType, keterangan: string, bobotRisiko: number, major = true) => {
      const current = sessionRef.current;
      if (!current || current.isLocked || report) return;

      // Debounce duplicate simultaneous events (e.g., blur + visibilitychange within 900ms)
      const now = Date.now();
      if (major && now - lastViolationAtRef.current < 900) return;
      if (major) lastViolationAtRef.current = now;

      const v: ExamViolation = {
        id: `v-${now}-${Math.random().toString(36).slice(2, 6)}`,
        waktu: new Date().toISOString(),
        jenis,
        keterangan,
        nomorSoal: current.currentIndex + 1,
        bobotRisiko,
      };

      const nextViolations = [...current.violations, v];
      const integrity = computeLocalIntegrity({
        violations: nextViolations,
        timings: current.timings,
        totalSoal: current.questionOrder.length || 25,
        durasiDetik: Math.round((now - current.startedAt) / 1000),
      });

      const triggerLock =
        (major && current.instantLockOnViolation) ||
        nextViolations.length >= current.maxViolations;

      if (triggerLock) {
        playSfx('lock', settings.sfxEnabled);
        voiceGuide.speak(suaraData.ujian.terkunci, 'ujian-terkunci');
        setTeacherUnlockedOverlay(false);
        setUnlockPass('');
        setUnlockErr('');
      } else {
        playSfx('warn', settings.sfxEnabled);
        setWarningToast(
          `Peringatan ${nextViolations.length}/${current.maxViolations}: ${keterangan}`
        );
        setTimeout(() => setWarningToast(null), 4000);
      }

      updateSession({
        ...current,
        violations: nextViolations,
        isLocked: triggerLock,
        lockReason: triggerLock
          ? `${keterangan} Akses ujian dikunci otomatis dan urutan soal akan diacak ulang untuk pengerjaan selanjutnya.`
          : current.lockReason,
        mustReshuffleOnNext: true,
        aiRiskScore: integrity.skorRisiko,
        aiFlags: integrity.temuan,
      });
    },
    [report, settings.sfxEnabled, updateSession]
  );

  // Active Exam Lockdown Event Listeners
  useEffect(() => {
    if (!session || report) return;

    // Trap Back button
    window.history.pushState({ examLock: true }, '', window.location.href);
    const onPopState = () => {
      window.history.pushState({ examLock: true }, '', window.location.href);
      recordViolation('back_button', 'Percobaan menekan tombol Kembali (Back) diblokir.', 18, true);
    };

    const onVisibility = () => {
      if (document.hidden) {
        recordViolation('tab_switch', 'Terdeteksi pindah tab, meminimalkan layar, atau membuka aplikasi lain.', 35, true);
      }
    };

    const onBlur = () => {
      recordViolation('window_blur', 'Fokus jendela ujian hilang (kemungkinan membuka notifikasi atau aplikasi lain).', 30, true);
    };

    const onFullscreenChange = () => {
      if (!document.fullscreenElement && sessionRef.current && !sessionRef.current.isLocked) {
        recordViolation('fullscreen_exit', 'Keluar dari mode layar penuh (Fullscreen) sebelum ujian selesai.', 35, true);
      }
    };

    const onResize = () => {
      const bw = baselineSizeRef.current.w;
      const bh = baselineSizeRef.current.h;
      const dw = Math.abs(window.innerWidth - bw);
      const dh = Math.abs(window.innerHeight - bh);
      // Detect split-screen / floating window / DevTools dock shrink > 22%
      if (
        (bw > 500 && dw > bw * 0.22) ||
        (bh > 500 && window.innerHeight < bh * 0.72)
      ) {
        recordViolation('split_screen', 'Ukuran layar berubah drastis (indikasi split-screen, floating app, atau DevTools).', 32, true);
      }
    };

    const onBeforeUnload = (e: BeforeUnloadEvent) => {
      e.preventDefault();
      e.returnValue = '';
    };

    const onContextMenu = (e: MouseEvent) => {
      e.preventDefault();
      recordViolation('context_menu', 'Klik kanan / tekan lama diblokir saat ujian.', 10, false);
    };

    const onClipboard = (e: ClipboardEvent) => {
      e.preventDefault();
      recordViolation('copy_paste_attempt', `Aksi ${e.type} teks diblokir selama ujian.`, 25, true);
    };

    const onDrag = (e: DragEvent) => e.preventDefault();

    const onKeyDown = (e: KeyboardEvent) => {
      const k = e.key.toLowerCase();
      const ctrl = e.ctrlKey || e.metaKey;
      const isDevTools =
        e.key === 'F12' || (ctrl && e.shiftKey && ['i', 'j', 'c', 'k'].includes(k));
      const isBlockedShortcut =
        isDevTools ||
        e.key === 'F5' ||
        e.key === 'PrintScreen' ||
        (ctrl && ['c', 'v', 'x', 'a', 'p', 's', 'u', 'f', 'r', 't', 'w', 'n'].includes(k));

      if (isBlockedShortcut) {
        e.preventDefault();
        e.stopPropagation();
        if (isDevTools) {
          recordViolation('devtools_attempt', 'Percobaan membuka alat pengembang (DevTools) terdeteksi.', 45, true);
        } else {
          recordViolation('shortcut_blocked', `Pintasan keyboard (${e.key.toUpperCase()}) diblokir saat ujian.`, 18, true);
        }
      }
    };

    const onMouseLeave = () => {
      const now = Date.now();
      mouseLeaveTimesRef.current = [...mouseLeaveTimesRef.current.filter((t) => now - t < 15000), now];
      if (mouseLeaveTimesRef.current.length >= 4) {
        mouseLeaveTimesRef.current = [];
        recordViolation('pointer_leave_burst', 'Kursor keluar area layar ujian berulang kali dalam 15 detik.', 12, false);
      }
    };

    window.addEventListener('popstate', onPopState);
    document.addEventListener('visibilitychange', onVisibility);
    window.addEventListener('blur', onBlur);
    document.addEventListener('fullscreenchange', onFullscreenChange);
    window.addEventListener('resize', onResize);
    window.addEventListener('beforeunload', onBeforeUnload);
    document.addEventListener('contextmenu', onContextMenu);
    document.addEventListener('copy', onClipboard);
    document.addEventListener('cut', onClipboard);
    document.addEventListener('paste', onClipboard);
    document.addEventListener('dragstart', onDrag);
    window.addEventListener('keydown', onKeyDown, true);
    document.addEventListener('mouseleave', onMouseLeave);

    return () => {
      window.removeEventListener('popstate', onPopState);
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('blur', onBlur);
      document.removeEventListener('fullscreenchange', onFullscreenChange);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('beforeunload', onBeforeUnload);
      document.removeEventListener('contextmenu', onContextMenu);
      document.removeEventListener('copy', onClipboard);
      document.removeEventListener('cut', onClipboard);
      document.removeEventListener('paste', onClipboard);
      document.removeEventListener('dragstart', onDrag);
      window.removeEventListener('keydown', onKeyDown, true);
      document.removeEventListener('mouseleave', onMouseLeave);
    };
  }, [session?.sessionId, report, recordViolation]);

  // Live countdown timer (continues running across refresh!)
  useEffect(() => {
    if (!session || report) return;
    const id = window.setInterval(() => {
      const now = Date.now();
      setNowMs(now);
      const elapsed = Math.floor((now - session.startedAt) / 1000);
      if (elapsed >= session.durationSec && !submitting) {
        submitExam(false, session);
      }
    }, 1000);
    return () => window.clearInterval(id);
  }, [session, report, submitting, submitExam]);

  // Start a brand-new shuffled lockdown session
  async function handleStartExam() {
    const cleanName = studentName.trim();
    const cleanClass = studentClass.trim() || '4A';
    if (cleanName.length < 2) {
      setErrorMsg('Tuliskan nama lengkapmu terlebih dahulu (minimal 2 huruf).');
      return;
    }
    try {
      localStorage.setItem(STORAGE_KEYS.STUDENT_PROFILE, JSON.stringify({ name: cleanName, kelas: cleanClass }));
    } catch {
      // ignore
    }

    const attemptNumber = reshuffleCounter + 1;
    const seed = makeSeed(attemptNumber);
    const loaded = await loadQuestionsFromServer(target.subBabId, seed);
    if (!loaded) return;

    await enterLockdownDisplay();
    questionStartRef.current = Date.now();

    const newSess: ActiveExamSession = {
      sessionId: `sess-${Date.now()}`,
      studentName: cleanName,
      studentClass: cleanClass,
      mapelSlug: target.mapelSlug,
      mapelNama: target.mapelNama,
      babNo: target.babNo,
      babJudul: target.babJudul,
      subBabNo: target.subBabNo,
      subBabJudul: target.subBabJudul,
      subBabId: target.subBabId,
      attemptNumber,
      shuffleSeed: loaded.shuffleSeed,
      questionOrder: loaded.questionOrder,
      optionMaps: loaded.optionMaps,
      answers: {},
      timings: {},
      currentIndex: 0,
      startedAt: Date.now(),
      durationSec: Math.max(5, settings.examTimerMinutes) * 60,
      violations: [],
      maxViolations: Math.max(1, settings.examMaxViolations),
      instantLockOnViolation: settings.examInstantLock,
      isLocked: false,
      mustReshuffleOnNext: false,
      aiRiskScore: 0,
      aiFlags: [],
    };
    setReport(null);
    updateSession(newSess);
    playSfx('click', settings.sfxEnabled);
  }

  function handleSelectOption(qId: string, key: ChoiceKey) {
    if (!session || session.isLocked) return;
    playSfx('click', settings.sfxEnabled);
    const flushed = flushCurrentTiming(session);
    const prevChoice = flushed.answers[qId];
    const prevT = flushed.timings[qId] || { questionId: qId, totalMs: 0, changes: 0 };
    const nextTimings = {
      ...flushed.timings,
      [qId]: {
        ...prevT,
        changes: prevChoice && prevChoice !== key ? prevT.changes + 1 : prevT.changes,
        answeredAt: Date.now(),
      },
    };
    const integrity = computeLocalIntegrity({
      violations: flushed.violations,
      timings: nextTimings,
      totalSoal: flushed.questionOrder.length || 25,
      durasiDetik: Math.round((Date.now() - flushed.startedAt) / 1000),
    });

    updateSession({
      ...flushed,
      answers: { ...flushed.answers, [qId]: key },
      timings: nextTimings,
      aiRiskScore: integrity.skorRisiko,
      aiFlags: integrity.temuan,
    });
  }

  function handleJump(idx: number) {
    if (!session || session.isLocked) return;
    const bounded = Math.max(0, Math.min(questions.length - 1, idx));
    const flushed = flushCurrentTiming(session);
    updateSession({ ...flushed, currentIndex: bounded });
    playSfx('click', settings.sfxEnabled);
  }

  // Verify teacher identity via Google Sign-In inside Lockdown Overlay
  async function handleTeacherGoogleUnlock() {
    setUnlockBusy(true);
    setUnlockErr('');
    try {
      const res = await loginWithGoogleAsTeacher();
      onTeacherTokenEarned(res.token);
      setTeacherUnlockedOverlay(true);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Gagal memverifikasi Akun Google guru.';
      setUnlockErr(msg);
    } finally {
      setUnlockBusy(false);
    }
  }

  // Teacher action: Resume & Reshuffle fresh seed
  async function handleTeacherResumeReshuffle(resetAnswers: boolean) {
    if (!session) return;
    const nextAttempt = session.attemptNumber + 1;
    const freshSeed = makeSeed(nextAttempt);
    const loaded = await loadQuestionsFromServer(session.subBabId, freshSeed);
    if (!loaded) return;

    await enterLockdownDisplay();
    questionStartRef.current = Date.now();
    setTeacherUnlockedOverlay(false);

    // Remap kept answers from old displayed key -> original key -> new displayed key
    const remappedAnswers: Record<string, ChoiceKey> = {};
    if (!resetAnswers) {
      for (const [qId, oldDisp] of Object.entries(session.answers)) {
        const origKey = session.optionMaps[qId]?.[oldDisp];
        const newMap = loaded.optionMaps[qId];
        if (origKey && newMap) {
          const found = (['A', 'B', 'C', 'D'] as ChoiceKey[]).find((dk) => newMap[dk] === origKey);
          if (found) remappedAnswers[qId] = found;
        }
      }
    }

    updateSession({
      ...session,
      attemptNumber: nextAttempt,
      shuffleSeed: loaded.shuffleSeed,
      questionOrder: loaded.questionOrder,
      optionMaps: loaded.optionMaps,
      answers: resetAnswers ? {} : remappedAnswers,
      timings: resetAnswers ? {} : session.timings,
      currentIndex: 0,
      startedAt: resetAnswers ? Date.now() : session.startedAt,
      isLocked: false,
      lockReason: undefined,
      mustReshuffleOnNext: true,
    });
  }

  // ── 1. RESULT SCREEN ─────────────────────────────────────────────────────
  if (report) {
    const riskColor =
      report.integrity.kategori === 'Wajar'
        ? 'text-emerald-800 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/40 border-emerald-300 dark:border-emerald-800'
        : report.integrity.kategori === 'Perlu Perhatian'
        ? 'text-amber-800 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/40 border-amber-300 dark:border-amber-800'
        : 'text-red-800 dark:text-red-300 bg-red-50 dark:bg-red-950/40 border-red-300 dark:border-red-800';

    return (
      <div className="mx-auto max-w-4xl space-y-6 pb-10">
        <div className="paper-board p-6 sm:p-8 text-center">
          <div className="flex justify-center gap-2 mb-3">
            {[1, 2, 3].map((s) => (
              <Star
                key={s}
                className={`h-10 w-10 ${
                  s <= report.bintang
                    ? 'fill-amber-400 text-amber-600'
                    : 'text-slate-300 dark:text-slate-600'
                }`}
              />
            ))}
          </div>
          <h2 className="font-pixel text-xl sm:text-2xl text-slate-900 dark:text-white">
            Nilai Ujian: {report.skor}
          </h2>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            {report.studentName} · Kelas {report.studentClass} · Percobaan #{report.attemptNumber} · Durasi{' '}
            {Math.floor(report.durasiDetik / 60)}m {report.durasiDetik % 60}d
          </p>

          {report.dihentikanPelanggaran && (
            <div className="mt-4 inline-flex items-center gap-2 rounded border border-red-400 bg-red-50 dark:bg-red-950/50 px-4 py-2 text-xs font-bold text-red-700 dark:text-red-300">
              <ShieldAlert className="h-4 w-4" />
              <span>Dihentikan karena pelanggaran mode ujian aman</span>
            </div>
          )}

          <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
            <div className="rounded border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 p-3">
              <div className="font-mono-num text-2xl font-bold text-emerald-700 dark:text-emerald-400">{report.benar}</div>
              <div className="text-xs font-semibold text-slate-600 dark:text-slate-400">Benar</div>
            </div>
            <div className="rounded border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 p-3">
              <div className="font-mono-num text-2xl font-bold text-red-600 dark:text-red-400">{report.salah}</div>
              <div className="text-xs font-semibold text-slate-600 dark:text-slate-400">Salah</div>
            </div>
            <div className="rounded border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 p-3">
              <div className="font-mono-num text-2xl font-bold text-slate-700 dark:text-slate-300">{report.kosong}</div>
              <div className="text-xs font-semibold text-slate-600 dark:text-slate-400">Kosong</div>
            </div>
            <div className="rounded border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 p-3">
              <div className="font-mono-num text-2xl font-bold text-amber-600 dark:text-amber-400">{report.jumlahPelanggaran}</div>
              <div className="text-xs font-semibold text-slate-600 dark:text-slate-400">Pelanggaran</div>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button type="button" onClick={onExit} className="btn-block btn-block-stone text-sm">
              <ArrowLeft className="h-4 w-4" />
              <span>Kembali ke Materi</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setReport(null);
                setQuestions([]);
              }}
              className="btn-block btn-block-primary text-sm"
            >
              <Shuffle className="h-4 w-4" />
              <span>Ulangi &amp; Acak Soal Baru</span>
            </button>
          </div>
        </div>

        {/* AI Integrity Analysis Card */}
        <div className={`rounded-md border-2 p-5 ${riskColor}`}>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 font-extrabold text-sm">
              <Sparkles className="h-4 w-4" />
              <span>
                Analisis Integritas Ujian ({report.integrity.sumberAnalisis === 'gemini-ai' ? 'Gemini AI' : 'Deteksi Real-Time'})
              </span>
            </div>
            <span className="font-mono-num text-xs font-bold">
              Integritas {report.integrity.skorIntegritas}/100 · {report.integrity.kategori}
            </span>
          </div>
          {aiLoading && (
            <p className="mt-2 text-xs font-semibold opacity-80">
              Menjalankan evaluasi pola perilaku lanjutan dengan Gemini AI...
            </p>
          )}
          <p className="mt-2 text-sm font-semibold">{report.integrity.ringkasan}</p>
          <ul className="mt-2 list-disc pl-5 text-xs space-y-1">
            {report.integrity.temuan.map((t, i) => (
              <li key={i}>{t}</li>
            ))}
          </ul>
          <p className="mt-3 text-xs">
            <strong>Catatan untuk Guru:</strong> {report.integrity.rekomendasiGuru}
          </p>
          {aiError && (
            <p className="mt-2 text-xs opacity-75">
              Info AI server: {aiError} (menampilkan analisis heuristik real-time lokal).
            </p>
          )}
        </div>

        {/* Full Discussion (unlocked ONLY after submission!) */}
        <div className="paper-board p-6">
          <h3 className="text-lg font-extrabold text-slate-900 dark:text-white mb-4">
            Pembahasan {report.totalSoal} Soal Pilihan Ganda
          </h3>
          <div className="space-y-4">
            {report.details.map((d, idx) => (
              <div
                key={d.id}
                className="rounded border border-slate-200 dark:border-slate-700 p-4 bg-slate-50/60 dark:bg-slate-900/40"
              >
                <div className="flex items-start justify-between gap-3">
                  <p className="text-sm font-bold text-slate-900 dark:text-slate-100">
                    {idx + 1}. {d.soal}{' '}
                    {(d.hots || d.level === 'sulit') && (
                      <span className="ml-1 text-[11px] font-extrabold text-amber-700 dark:text-amber-400">
                        [{d.kognitif || 'HOTS'}]
                      </span>
                    )}
                  </p>
                  {d.benar ? (
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 dark:text-emerald-400 shrink-0">
                      <CheckCircle2 className="h-4 w-4" /> Benar
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-red-600 dark:text-red-400 shrink-0">
                      <XCircle className="h-4 w-4" /> {d.jawabanSiswa ? 'Salah' : 'Kosong'}
                    </span>
                  )}
                </div>
                {d.bacaan && (
                  <div className="mt-2 rounded border border-sky-200 dark:border-sky-800 bg-sky-50/70 dark:bg-sky-950/30 p-3 text-xs text-slate-800 dark:text-slate-200 space-y-1.5">
                    {(d.bacaan.judul || d.bacaan.panjang) && (
                      <div className="font-extrabold text-sky-900 dark:text-sky-300">
                        {d.bacaan.judul || 'Teks Bacaan'}
                        {d.bacaan.panjang ? ' · Bacaan Panjang' : ''}
                      </div>
                    )}
                    <p className="leading-relaxed whitespace-pre-line">{d.bacaan.teks}</p>
                  </div>
                )}
                {d.gambar && (
                  <figure className="mt-2 rounded border border-slate-200 dark:border-slate-700 bg-white p-2 text-center">
                    <img
                      src={d.gambar.file}
                      alt={d.gambar.alt}
                      referrerPolicy="no-referrer"
                      className="mx-auto max-h-36 w-auto rounded object-contain"
                    />
                    {d.gambar.caption && (
                      <figcaption className="mt-1 text-[11px] text-slate-600">{d.gambar.caption}</figcaption>
                    )}
                  </figure>
                )}
                {d.svgVisual && <SvgVisual config={d.svgVisual} compact />}
                {d.tabel && (
                  <div className="mt-2 overflow-x-auto rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900">
                    <div className="bg-slate-100 dark:bg-slate-800 px-3 py-1 text-xs font-extrabold text-slate-800 dark:text-slate-200">
                      {d.tabel.judul}
                    </div>
                    <table className="w-full text-left text-xs border-collapse">
                      <thead>
                        <tr className="border-b border-slate-200 dark:border-slate-700">
                          {d.tabel.kolom.map((col, ci) => (
                            <th key={ci} className="px-2.5 py-1.5 font-bold text-slate-700 dark:text-slate-200">{col}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
                        {d.tabel.baris.map((row, ri) => (
                          <tr key={ri}>
                            {row.map((cell, ci) => (
                              <td key={ci} className="px-2.5 py-1.5 text-slate-700 dark:text-slate-300">{cell}</td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
                <div className="mt-2 grid gap-1 text-xs text-slate-700 dark:text-slate-300">
                  {(['A', 'B', 'C', 'D'] as ChoiceKey[]).map((k) => {
                    const isKey = k === d.kunci;
                    const isUser = k === d.jawabanSiswa;
                    return (
                      <div
                        key={k}
                        className={`rounded px-2.5 py-1.5 ${
                          isKey
                            ? 'bg-emerald-100 dark:bg-emerald-900/40 font-bold text-emerald-900 dark:text-emerald-200'
                            : isUser
                            ? 'bg-red-100 dark:bg-red-900/40 font-semibold text-red-900 dark:text-red-200'
                            : ''
                        }`}
                      >
                        {k}. {d.pilihan[k]} {isKey ? '(Kunci)' : isUser ? '(Jawabanmu)' : ''}
                      </div>
                    );
                  })}
                </div>
                <p className="mt-2 text-xs text-slate-600 dark:text-slate-400">
                  <strong>Pembahasan:</strong> {d.pembahasan}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // ── 2. INTRO / PRE-EXAM SCREEN ───────────────────────────────────────────
  if (!session) {
    return (
      <div className="mx-auto max-w-2xl paper-board p-6 sm:p-8">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded border-2 border-emerald-900 bg-emerald-700 text-white">
            <ShieldCheck className="h-6 w-6" />
          </div>
          <div>
            <h2 className="font-pixel text-lg sm:text-xl text-slate-900 dark:text-white">
              Mode Ujian Aman (Lockdown)
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              {target.mapelNama} · Bab {target.babNo} · Sub Bab {target.subBabNo}
            </p>
          </div>
        </div>

        <h3 className="mt-5 text-base font-extrabold text-slate-900 dark:text-slate-100">
          {target.subBabJudul}
        </h3>
        <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
          25 soal pilihan ganda (termasuk bacaan panjang &amp; HOTS) · Waktu {settings.examTimerMinutes} menit · Urutan soal &amp; pilihan diacak · Kunci jawaban disimpan di server
        </p>

        {reshuffleCounter > 0 && (
          <div className="mt-4 flex items-start gap-2 rounded border border-amber-300 dark:border-amber-700 bg-amber-50 dark:bg-amber-950/40 p-3 text-xs font-semibold text-amber-900 dark:text-amber-200">
            <Shuffle className="h-4 w-4 shrink-0 mt-0.5" />
            <span>
              Urutan soal dan pilihan jawaban akan otomatis diacak baru (Percobaan #{reshuffleCounter + 1}).
            </span>
          </div>
        )}

        <div className="mt-5 grid gap-4 sm:grid-cols-3">
          <div className="sm:col-span-2">
            <label htmlFor="exam-student-name" className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
              Nama Lengkap Siswa
            </label>
            <input
              id="exam-student-name"
              type="text"
              value={studentName}
              onChange={(e) => setStudentName(e.target.value)}
              placeholder="Contoh: Raka Pratama"
              className="w-full rounded border-2 border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 px-3 py-2 text-sm font-semibold text-slate-900 dark:text-white focus:border-emerald-600 focus:outline-none"
            />
          </div>
          <div>
            <label htmlFor="exam-student-class" className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
              Kelas
            </label>
            <input
              id="exam-student-class"
              type="text"
              value={studentClass}
              onChange={(e) => setStudentClass(e.target.value)}
              placeholder="4A"
              className="w-full rounded border-2 border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 px-3 py-2 text-sm font-semibold text-slate-900 dark:text-white focus:border-emerald-600 focus:outline-none"
            />
          </div>
        </div>

        <div className="mt-5 rounded border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/50 p-4 space-y-2 text-xs text-slate-700 dark:text-slate-300">
          <div className="font-extrabold text-slate-900 dark:text-white text-sm">
            Aturan Pengamanan &amp; Lockdown Ujian:
          </div>
          <ul className="list-disc pl-5 space-y-1.5">
            <li>Ujian berjalan wajib dalam <strong>layar penuh (Fullscreen)</strong> dan siswa tidak dapat keluar sebelum menekan <strong>Selesai</strong>.</li>
            <li>Notifikasi dalam aplikasi serta pembacaan soal suara <strong>dinonaktifkan otomatis</strong>. Untuk memblokir notifikasi/aplikasi HP secara penuh, aktifkan <em>Jangan Ganggu (DND)</em> dan <em>Sematkan Layar / Screen Pinning</em> (Android) atau <em>Guided Access</em> (iPhone/iPad).</li>
            <li>Dilarang pindah tab, keluar layar penuh, split-screen, refresh halaman, salin/tempel, klik kanan, atau membuka DevTools.</li>
            <li><strong>Kunci Otomatis &amp; Acak Ulang:</strong> Jika terjadi pelanggaran, sistem langsung <strong>mengunci akses perangkat/ujian</strong> hingga dibuka dengan sandi guru, dan soal otomatis diacak ulang untuk pengerjaan berikutnya.</li>
            <li><strong>Deteksi Kecurangan Berbasis AI:</strong> Aktivitas layar, fokus jendela, dan tempo menjawab dipantau secara real-time untuk menjaga kejujuran (tanpa mengakses kamera/mikrofon/file pribadi).</li>
          </ul>
        </div>

        {errorMsg && (
          <div className="mt-4 rounded border border-red-300 bg-red-50 dark:bg-red-950/50 p-3 text-xs font-bold text-red-700 dark:text-red-300">
            {errorMsg}
          </div>
        )}

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
          <button type="button" onClick={onExit} className="btn-block btn-block-stone text-sm">
            <ArrowLeft className="h-4 w-4" />
            <span>Kembali</span>
          </button>
          <button
            type="button"
            onClick={handleStartExam}
            disabled={loadingQ}
            className="btn-block btn-block-primary text-sm"
          >
            <Maximize2 className="h-4 w-4" />
            <span>{loadingQ ? 'Menyiapkan Soal...' : 'Saya Siap — Mulai Ujian'}</span>
          </button>
        </div>
      </div>
    );
  }

  // ── 3. ACTIVE STRICT LOCKDOWN EXAM SCREEN ────────────────────────────────
  const elapsedSec = Math.floor((nowMs - session.startedAt) / 1000);
  const remainSec = Math.max(0, session.durationSec - elapsedSec);
  const answeredCount = Object.keys(session.answers).length;
  const currentQ = questions[session.currentIndex];
  const watermarkText = `${session.studentName} · ${session.studentClass} · ${new Date(session.startedAt).toLocaleDateString('id-ID')}`;

  return (
    <div className="exam-lockdown-surface fixed inset-0 z-50 flex flex-col bg-[#f4f6f4] dark:bg-[#0e151d] text-slate-900 dark:text-slate-100 overflow-hidden">
      {/* Subtle repeating anti-screenshot watermark */}
      <div
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden opacity-[0.045] dark:opacity-[0.06] select-none"
        aria-hidden="true"
      >
        <div className="grid grid-cols-3 gap-16 -rotate-12 scale-125 p-10 text-xs font-bold tracking-wider">
          {Array.from({ length: 18 }).map((_, i) => (
            <div key={i} className="whitespace-nowrap">{watermarkText}</div>
          ))}
        </div>
      </div>

      {/* Top Locked Exam Header */}
      <header className="relative z-10 flex flex-wrap items-center justify-between gap-3 border-b-2 border-slate-300 dark:border-slate-700 bg-white dark:bg-[#15202b] px-4 py-2.5">
        <div className="flex items-center gap-2.5 min-w-0">
          <Lock className="h-4 w-4 text-emerald-700 dark:text-emerald-400 shrink-0" />
          <div className="truncate text-xs sm:text-sm font-extrabold">
            {session.mapelNama} — Sub Bab {session.subBabNo}
          </div>
          <span className="hidden md:inline text-xs text-slate-500">· {session.studentName} ({session.studentClass})</span>
        </div>

        <div className="flex items-center gap-4 text-xs font-bold shrink-0">
          <span className="hidden sm:inline-flex items-center gap-1 text-slate-600 dark:text-slate-300" title="Notifikasi in-app dibisukan">
            <BellOff className="h-3.5 w-3.5" /> DND Aktif
          </span>
          <span
            className={`inline-flex items-center gap-1 ${
              session.aiRiskScore >= 50
                ? 'text-red-600 dark:text-red-400'
                : session.aiRiskScore >= 20
                ? 'text-amber-600 dark:text-amber-400'
                : 'text-emerald-700 dark:text-emerald-400'
            }`}
          >
            <Sparkles className="h-3.5 w-3.5" />
            AI Pantau: {session.aiRiskScore >= 50 ? 'Tinggi' : session.aiRiskScore >= 20 ? 'Waspada' : 'Aman'}
          </span>
          <span className="inline-flex items-center gap-1 font-mono-num text-red-600 dark:text-red-400">
            <ShieldAlert className="h-3.5 w-3.5" />
            {session.violations.length}/{session.maxViolations}
          </span>
          <span
            className={`inline-flex items-center gap-1 font-mono-num text-sm ${
              remainSec <= 180 ? 'text-red-600 dark:text-red-400' : 'text-slate-900 dark:text-white'
            }`}
          >
            <Clock className="h-4 w-4" />
            {formatClock(remainSec)}
          </span>
        </div>
      </header>

      {/* Transient warning banner (if non-instant violation) */}
      {warningToast && (
        <div className="relative z-20 flex items-center justify-center gap-2 bg-amber-600 px-4 py-2 text-xs font-bold text-white">
          <AlertTriangle className="h-4 w-4 shrink-0" />
          <span>{warningToast}</span>
        </div>
      )}

      {/* Main Question Body */}
      <main className="relative z-10 flex-1 overflow-y-auto px-4 py-6">
        <div className="mx-auto max-w-3xl space-y-5">
          {/* Number Navigator Strip */}
          <div className="paper-board p-3">
            <div className="flex items-center justify-between text-xs text-slate-600 dark:text-slate-400 mb-2">
              <span className="font-bold">Nomor Soal</span>
              <span className="font-mono-num">
                Terjawab: {answeredCount}/{questions.length || 25}
              </span>
            </div>
            <div className="grid grid-cols-5 sm:grid-cols-10 gap-1.5">
              {questions.map((q, idx) => {
                const isCurrent = idx === session.currentIndex;
                const isAnswered = Boolean(session.answers[q.id]);
                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => handleJump(idx)}
                    className={`h-8 rounded border text-xs font-mono-num font-bold transition-colors ${
                      isCurrent
                        ? 'border-emerald-900 bg-emerald-700 text-white'
                        : isAnswered
                        ? 'border-emerald-600 bg-emerald-100 dark:bg-emerald-900/50 text-emerald-900 dark:text-emerald-200'
                        : 'border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700'
                    }`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Question Card */}
          {loadingQ || !currentQ ? (
            <div className="paper-board p-10 text-center text-sm font-semibold text-slate-600 dark:text-slate-400">
              {errorMsg || 'Memuat soal ujian...'}
            </div>
          ) : (
            <div className="paper-board p-5 sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400 mb-3">
                <span className="font-bold text-slate-800 dark:text-slate-200">
                  Soal {session.currentIndex + 1} dari {questions.length}
                </span>
                <span>
                  Tingkat: {currentQ.level}
                  {currentQ.kognitif ? ` (${currentQ.kognitif})` : ''} · Percobaan #{session.attemptNumber}
                </span>
              </div>

              {currentQ.bacaan && (
                <div className="mb-4 rounded border border-sky-200 dark:border-sky-800 bg-sky-50/70 dark:bg-sky-950/30 p-3.5 text-xs sm:text-sm text-slate-800 dark:text-slate-200 space-y-1.5">
                  {(currentQ.bacaan.judul || currentQ.bacaan.panjang) && (
                    <div className="font-extrabold text-sky-900 dark:text-sky-300">
                      {currentQ.bacaan.judul || 'Teks Bacaan'}
                      {currentQ.bacaan.panjang ? ' · Bacaan Panjang' : ''}
                    </div>
                  )}
                  <p className="leading-relaxed whitespace-pre-line">{currentQ.bacaan.teks}</p>
                </div>
              )}

              {currentQ.gambar && (
                <figure className="mb-3 rounded border border-slate-200 dark:border-slate-700 bg-white p-2.5 text-center">
                  <img
                    src={currentQ.gambar.file}
                    alt={currentQ.gambar.alt}
                    referrerPolicy="no-referrer"
                    className="mx-auto max-h-44 w-auto rounded object-contain"
                  />
                  {currentQ.gambar.caption && (
                    <figcaption className="mt-1 text-xs text-slate-600">{currentQ.gambar.caption}</figcaption>
                  )}
                </figure>
              )}

              {currentQ.svgVisual && <SvgVisual config={currentQ.svgVisual} compact />}

              {currentQ.tabel && (
                <div className="mb-3 overflow-x-auto rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900">
                  <div className="bg-slate-100 dark:bg-slate-800 px-3 py-1.5 text-xs font-extrabold text-slate-800 dark:text-slate-200">
                    {currentQ.tabel.judul}
                  </div>
                  <table className="w-full text-left text-xs border-collapse">
                    <thead>
                      <tr className="border-b border-slate-200 dark:border-slate-700">
                        {currentQ.tabel.kolom.map((col, ci) => (
                          <th key={ci} className="px-3 py-1.5 font-bold text-slate-700 dark:text-slate-200">{col}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
                      {currentQ.tabel.baris.map((row, ri) => (
                        <tr key={ri}>
                          {row.map((cell, ci) => (
                            <td key={ci} className="px-3 py-1.5 text-slate-700 dark:text-slate-300">{cell}</td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              <p className="text-base sm:text-lg font-bold leading-relaxed text-slate-900 dark:text-white">
                {currentQ.soal}
              </p>

              <div className="mt-5 space-y-2.5">
                {(['A', 'B', 'C', 'D'] as ChoiceKey[]).map((key) => {
                  const selected = session.answers[currentQ.id] === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => handleSelectOption(currentQ.id, key)}
                      className={`w-full flex items-start gap-3 rounded border-2 p-3.5 text-left text-sm sm:text-base transition-colors cursor-pointer ${
                        selected
                          ? 'border-emerald-700 bg-emerald-50 dark:bg-emerald-950/60 text-emerald-950 dark:text-emerald-100 font-bold'
                          : 'border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900/60 text-slate-800 dark:text-slate-200 hover:border-slate-500'
                      }`}
                    >
                      <span
                        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded border font-mono-num text-xs font-extrabold ${
                          selected
                            ? 'border-emerald-800 bg-emerald-700 text-white'
                            : 'border-slate-400 dark:border-slate-500 bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200'
                        }`}
                      >
                        {key}
                      </span>
                      <span className="pt-0.5 leading-snug">{currentQ.pilihan[key]}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Footer Navigation */}
          <div className="flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => handleJump(session.currentIndex - 1)}
              disabled={session.currentIndex === 0}
              className="btn-block btn-block-stone text-sm"
            >
              <ChevronLeft className="h-4 w-4" />
              <span>Sebelumnya</span>
            </button>

            {session.currentIndex < questions.length - 1 ? (
              <button
                type="button"
                onClick={() => handleJump(session.currentIndex + 1)}
                className="btn-block btn-block-primary text-sm"
              >
                <span>Berikutnya</span>
                <ChevronRight className="h-4 w-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setConfirmSubmit(true)}
                className="btn-block btn-block-amber text-sm"
              >
                <CheckCircle2 className="h-4 w-4" />
                <span>Selesai &amp; Kumpulkan</span>
              </button>
            )}
          </div>

          {session.currentIndex < questions.length - 1 && answeredCount === questions.length && (
            <div className="text-center pt-1">
              <button
                type="button"
                onClick={() => setConfirmSubmit(true)}
                className="btn-block btn-block-amber text-sm"
              >
                <CheckCircle2 className="h-4 w-4" />
                <span>Semua Terjawab — Kumpulkan Sekarang</span>
              </button>
            </div>
          )}
        </div>
      </main>

      {/* Confirm Submit Modal */}
      {confirmSubmit && !session.isLocked && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/75 p-4">
          <div className="paper-board max-w-md w-full p-6">
            <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">
              Kumpulkan Jawaban Ujian?
            </h3>
            <p className="mt-2 text-sm text-slate-700 dark:text-slate-300">
              Kamu sudah menjawab <strong>{answeredCount}</strong> dari <strong>{questions.length}</strong> soal.
              {answeredCount < questions.length
                ? ` Masih ada ${questions.length - answeredCount} soal yang belum dijawab.`
                : ' Semua soal sudah terisi.'}
            </p>
            <div className="mt-5 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setConfirmSubmit(false)}
                className="btn-block btn-block-stone text-sm"
              >
                Periksa Lagi
              </button>
              <button
                type="button"
                disabled={submitting}
                onClick={() => submitExam(false)}
                className="btn-block btn-block-primary text-sm"
              >
                {submitting ? 'Menilai...' : 'Ya, Kumpulkan'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* FULL-SCREEN AUTO-LOCKDOWN OVERLAY ON VIOLATION */}
      {session.isLocked && (
        <div
          className="fixed inset-0 z-[90] flex items-center justify-center bg-red-950/95 p-4 text-white"
          role="alertdialog"
          aria-modal="true"
        >
          <div className="w-full max-w-lg rounded-md border-2 border-red-400 bg-[#1a0d0e] p-6 shadow-2xl">
            <div className="flex items-center gap-3 text-red-300">
              <ShieldAlert className="h-8 w-8 shrink-0" />
              <div>
                <h2 className="font-pixel text-base sm:text-lg text-white">
                  AKSES UJIAN TERKUNCI
                </h2>
                <p className="text-xs text-red-200">
                  Pelanggaran tercatat ({session.violations.length}×) · Soal wajib diacak ulang
                </p>
              </div>
            </div>

            <p className="mt-4 rounded border border-red-800 bg-red-950/70 p-3 text-sm text-red-100">
              {session.lockReason ||
                'Terdeteksi aktivitas keluar dari area ujian. Akses perangkat dikunci otomatis hingga guru memasukkan sandi.'}
            </p>

            <div className="mt-3 max-h-28 overflow-y-auto rounded border border-red-900/80 bg-black/30 p-2.5 text-xs space-y-1 text-red-200">
              {session.violations.slice(-5).map((v) => (
                <div key={v.id} className="font-mono-num">
                  [{new Date(v.waktu).toLocaleTimeString('id-ID')}] Soal #{v.nomorSoal}: {v.keterangan}
                </div>
              ))}
            </div>

            {!teacherUnlockedOverlay ? (
              <div className="mt-5 space-y-3">
                <div className="rounded border border-red-700 bg-red-950/60 p-3 text-xs text-red-200 space-y-1.5">
                  <p className="font-bold text-white flex items-center gap-1.5">
                    <ShieldCheck className="h-4 w-4 text-emerald-400" />
                    Panggil Guru untuk Membuka Kunci
                  </p>
                  <p className="text-[11px] text-red-300">
                    Otorisasi hanya dapat dibuka dengan login Akun Google resmi guru:
                  </p>
                  <p className="font-mono text-xs font-bold text-white bg-black/60 px-2 py-1 rounded inline-block">
                    {AUTHORIZED_TEACHER_EMAIL}
                  </p>
                </div>

                {unlockErr && (
                  <div className="flex items-start gap-2 rounded border border-amber-600 bg-amber-950/80 p-2.5 text-xs text-amber-200">
                    <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5 text-amber-400" />
                    <span>{unlockErr}</span>
                  </div>
                )}

                <button
                  type="button"
                  onClick={handleTeacherGoogleUnlock}
                  disabled={unlockBusy}
                  className="w-full flex items-center justify-center gap-2.5 rounded border-2 border-emerald-400 bg-white hover:bg-slate-100 active:bg-slate-200 px-4 py-2.5 text-xs sm:text-sm font-bold text-slate-900 shadow-md transition-all disabled:opacity-60"
                >
                  {unlockBusy ? (
                    <span className="flex items-center gap-2">
                      <span className="h-4 w-4 animate-spin rounded-full border-2 border-slate-900 border-t-transparent" />
                      <span>Memverifikasi Akun Google...</span>
                    </span>
                  ) : (
                    <>
                      <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                        <path
                          fill="#4285F4"
                          d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                        />
                        <path
                          fill="#34A853"
                          d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                        />
                        <path
                          fill="#FBBC05"
                          d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                        />
                        <path
                          fill="#EA4335"
                          d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                        />
                      </svg>
                      <span>Buka Akses dengan Akun Google Guru</span>
                    </>
                  )}
                </button>
              </div>
            ) : (
              <div className="mt-5 space-y-2.5">
                <p className="text-xs font-bold text-emerald-300">
                  Akun Google guru terverifikasi. Pilih tindakan untuk sesi {session.studentName}:
                </p>
                <button
                  type="button"
                  onClick={() => handleTeacherResumeReshuffle(false)}
                  className="btn-block btn-block-primary w-full text-sm"
                >
                  <Shuffle className="h-4 w-4" />
                  <span>Lanjutkan &amp; Acak Ulang Urutan Soal</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleTeacherResumeReshuffle(true)}
                  className="btn-block btn-block-amber w-full text-sm"
                >
                  <RotateCcw className="h-4 w-4" />
                  <span>Ulangi dari Awal (Acak Soal Baru)</span>
                </button>
                <button
                  type="button"
                  disabled={submitting}
                  onClick={() => submitExam(true)}
                  className="btn-block btn-block-danger w-full text-sm"
                >
                  <XCircle className="h-4 w-4" />
                  <span>Hentikan &amp; Kumpulkan (Catat Pelanggaran)</span>
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
