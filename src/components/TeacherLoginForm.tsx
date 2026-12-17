import { useState, type FormEvent } from 'react';
import {
  AlertCircle,
  Eye,
  EyeOff,
  KeyRound,
  ShieldCheck,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import {
  AUTHORIZED_TEACHER_EMAIL,
  TeacherAuthError,
  loginWithGoogleAsTeacher,
  loginWithPasscodeAsTeacher,
  type TeacherSessionResult,
} from '../lib/firebase';

interface TeacherLoginFormProps {
  onSuccess: (session: TeacherSessionResult) => void;
  defaultOpenFallback?: boolean;
  compact?: boolean;
}

export function TeacherLoginForm({
  onSuccess,
  defaultOpenFallback = false,
  compact = false,
}: TeacherLoginFormProps) {
  const [loadingGoogle, setLoadingGoogle] = useState(false);
  const [loadingPass, setLoadingPass] = useState(false);
  const [method, setMethod] = useState<'google' | 'passcode'>('google');
  const [passcode, setPasscode] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState('');

  async function handleGoogleLogin() {
    setLoadingGoogle(true);
    setError('');
    try {
      const session = await loginWithGoogleAsTeacher();
      onSuccess(session);
    } catch (err) {
      if (err instanceof TeacherAuthError && err.suggestFallback) {
        setMethod('passcode');
      }
      const msg = err instanceof Error ? err.message : 'Gagal masuk dengan Akun Google.';
      setError(msg);
    } finally {
      setLoadingGoogle(false);
    }
  }

  async function handlePasscodeSubmit(e: FormEvent) {
    e.preventDefault();
    if (!passcode.trim()) {
      setError('Masukkan sandi guru.');
      return;
    }
    setLoadingPass(true);
    setError('');
    try {
      const session = await loginWithPasscodeAsTeacher(passcode);
      setPasscode('');
      onSuccess(session);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Sandi guru tidak sesuai.';
      setError(msg);
      setPasscode('');
    } finally {
      setLoadingPass(false);
    }
  }

  const busy = loadingGoogle || loadingPass;

  return (
    <div className="space-y-4">
      {/* Dual Method Selector Tabs */}
      <div className="grid grid-cols-2 gap-2 rounded border border-slate-300 dark:border-slate-700 bg-slate-100 dark:bg-slate-800/80 p-1">
        <button
          type="button"
          onClick={() => {
            setMethod('google');
            setError('');
          }}
          className={`flex items-center justify-center gap-2 rounded py-2 text-xs font-extrabold transition-all cursor-pointer ${
            method === 'google'
              ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
            <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
            <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
          </svg>
          <span>Akun Google</span>
        </button>
        <button
          type="button"
          onClick={() => {
            setMethod('passcode');
            setError('');
          }}
          className={`flex items-center justify-center gap-2 rounded py-2 text-xs font-extrabold transition-all cursor-pointer ${
            method === 'passcode'
              ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          <KeyRound className="h-4 w-4 text-amber-600" />
          <span>Sandi Guru</span>
        </button>
      </div>

      {/* Authorized Google Account Notice */}
      <div className="rounded border border-emerald-300 dark:border-emerald-800 bg-emerald-50/80 dark:bg-emerald-950/40 p-3 space-y-1">
        <p className="text-[11px] font-bold text-emerald-900 dark:text-emerald-300 uppercase tracking-wider">
          Akun Resmi Guru:
        </p>
        <div className="flex items-center gap-2 flex-wrap">
          <span className="font-mono text-xs font-bold text-slate-900 dark:text-white bg-white dark:bg-slate-900 px-2 py-0.5 rounded border border-emerald-300 dark:border-emerald-700 select-all">
            {AUTHORIZED_TEACHER_EMAIL}
          </span>
        </div>
      </div>

      {error && (
        <div className="flex items-start gap-2 rounded border border-red-300 dark:border-red-800 bg-red-50 dark:bg-red-950/50 p-3 text-xs font-semibold text-red-700 dark:text-red-300">
          <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
          <span className="leading-relaxed">{error}</span>
        </div>
      )}

      {/* Mode 1: Google Sign-In */}
      {method === 'google' && (
        <div className="space-y-3">
          <button
            type="button"
            onClick={handleGoogleLogin}
            disabled={busy}
            className="w-full flex items-center justify-center gap-3 rounded border-2 border-slate-700 bg-white hover:bg-slate-50 active:bg-slate-100 dark:bg-slate-900 dark:hover:bg-slate-800 px-4 py-3 text-sm font-extrabold text-slate-800 dark:text-white shadow-sm transition-all focus:outline-none focus:ring-2 focus:ring-emerald-500 disabled:opacity-60 cursor-pointer"
          >
            {loadingGoogle ? (
              <span className="flex items-center gap-2">
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-emerald-600 border-t-transparent" />
                <span>Menghubungkan Akun Google...</span>
              </span>
            ) : (
              <>
                <svg className="h-5 w-5 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
                </svg>
                <span>Masuk dengan Akun Google</span>
              </>
            )}
          </button>
          <div className="text-center">
            <button
              type="button"
              onClick={() => setMethod('passcode')}
              className="text-xs text-slate-500 hover:text-emerald-700 dark:hover:text-emerald-400 font-semibold cursor-pointer"
            >
              Atau gunakan Sandi Guru →
            </button>
          </div>
        </div>
      )}

      {/* Mode 2: Passcode Form */}
      {method === 'passcode' && (
        <form onSubmit={handlePasscodeSubmit} className="space-y-3" autoComplete="off">
          <div className="relative">
            <input
              type={showPass ? 'text' : 'password'}
              value={passcode}
              onChange={(e) => setPasscode(e.target.value)}
              autoComplete="new-password"
              spellCheck={false}
              placeholder="Masukkan sandi guru"
              className="w-full rounded border-2 border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 px-3 py-2.5 pr-10 text-sm font-semibold text-slate-900 dark:text-white focus:border-emerald-600 focus:outline-none"
            />
            <button
              type="button"
              onClick={() => setShowPass((s) => !s)}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-slate-500 hover:text-slate-800 dark:hover:text-slate-200"
              aria-label={showPass ? 'Sembunyikan kode' : 'Lihat kode'}
            >
              {showPass ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
          <button
            type="submit"
            disabled={busy}
            className="btn-block btn-block-primary w-full text-xs sm:text-sm py-2.5"
          >
            <ShieldCheck className="h-4 w-4" />
            <span>{loadingPass ? 'Memverifikasi di Server...' : 'Masuk dengan Sandi'}</span>
          </button>
          <div className="text-center">
            <button
              type="button"
              onClick={() => setMethod('google')}
              className="text-xs text-slate-500 hover:text-emerald-700 dark:hover:text-emerald-400 font-semibold cursor-pointer"
            >
              ← Atau masuk dengan Akun Google
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
