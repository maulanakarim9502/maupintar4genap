import { useState } from 'react';
import { ShieldCheck, X, AlertCircle, CheckCircle2 } from 'lucide-react';
import { loginWithGoogleAsTeacher, AUTHORIZED_TEACHER_EMAIL } from '../lib/firebase';

interface TeacherAuthModalProps {
  open: boolean;
  title?: string;
  description?: string;
  onClose: () => void;
  onSuccess: (token: string) => void;
  allowCancel?: boolean;
}

export function TeacherAuthModal({
  open,
  title = 'Akses Khusus Guru',
  description = 'Masuk menggunakan Akun Google resmi guru untuk membuka akses panel guru, pusat cetak dokumen, dan pedoman jawaban.',
  onClose,
  onSuccess,
  allowCancel = true,
}: TeacherAuthModalProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  if (!open) return null;

  async function handleGoogleLogin() {
    setLoading(true);
    setError('');
    try {
      const res = await loginWithGoogleAsTeacher();
      onSuccess(res.token);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Gagal masuk dengan akun Google.';
      setError(msg);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-4 backdrop-blur-xs no-print"
      role="dialog"
      aria-modal="true"
      aria-labelledby="teacher-auth-title"
    >
      <div className="paper-board w-full max-w-md p-6">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded border-2 border-slate-700 bg-slate-900 text-white shadow-xs">
              <ShieldCheck className="h-6 w-6 text-emerald-400" />
            </div>
            <div>
              <h2 id="teacher-auth-title" className="text-lg font-extrabold text-slate-900 dark:text-slate-100">
                {title}
              </h2>
              <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 flex items-center gap-1">
                <CheckCircle2 className="h-3.5 w-3.5" />
                Login Akun Google Resmi
              </p>
            </div>
          </div>
          {allowCancel && (
            <button
              type="button"
              onClick={onClose}
              disabled={loading}
              className="rounded p-1.5 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
              aria-label="Tutup"
            >
              <X className="h-5 w-5" />
            </button>
          )}
        </div>

        <p className="mt-4 text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
          {description}
        </p>

        {/* Authorized Email Notice */}
        <div className="mt-4 rounded border-2 border-emerald-300 dark:border-emerald-800 bg-emerald-50/80 dark:bg-emerald-950/40 p-3.5 space-y-1">
          <p className="text-[11px] font-bold text-emerald-900 dark:text-emerald-300 uppercase tracking-wider">
            Akun Google yang Diizinkan:
          </p>
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs sm:text-sm font-bold text-slate-900 dark:text-white bg-white dark:bg-slate-900 px-2.5 py-1 rounded border border-emerald-300 dark:border-emerald-700 select-all">
              {AUTHORIZED_TEACHER_EMAIL}
            </span>
          </div>
          <p className="text-[11px] text-slate-600 dark:text-slate-400 pt-0.5">
            Sistem otomatis menolak akun selain email resmi di atas untuk melindungi kunci ujian.
          </p>
        </div>

        {error && (
          <div className="mt-4 flex items-start gap-2 rounded border border-red-300 dark:border-red-800 bg-red-50 dark:bg-red-950/50 p-3 text-xs font-semibold text-red-700 dark:text-red-300">
            <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
            <span className="leading-snug">{error}</span>
          </div>
        )}

        <div className="mt-6 space-y-2.5">
          {/* Official Google Sign-In Button */}
          <button
            type="button"
            onClick={handleGoogleLogin}
            disabled={loading}
            className="w-full flex items-center justify-center gap-3 rounded border-2 border-slate-700 bg-white hover:bg-slate-50 active:bg-slate-100 dark:bg-slate-900 dark:hover:bg-slate-800 px-4 py-3 text-sm font-extrabold text-slate-800 dark:text-white shadow-sm transition-all focus:outline-none focus:ring-2 focus:ring-emerald-500 disabled:opacity-60"
          >
            {loading ? (
              <span className="flex items-center gap-2">
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-emerald-600 border-t-transparent" />
                <span>Menghubungkan Akun Google...</span>
              </span>
            ) : (
              <>
                <svg className="h-5 w-5 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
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
                <span>Masuk dengan Akun Google</span>
              </>
            )}
          </button>

          {allowCancel && (
            <button
              type="button"
              onClick={onClose}
              disabled={loading}
              className="w-full btn-block btn-block-stone text-xs py-2"
            >
              Kembali ke Halaman Siswa
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
