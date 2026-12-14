import { useState, type FormEvent } from 'react';
import { Lock, X, ShieldCheck, AlertCircle, Eye, EyeOff } from 'lucide-react';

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
  description = 'Masukkan kata sandi guru untuk membuka area ini.',
  onClose,
  onSuccess,
  allowCancel = true,
}: TeacherAuthModalProps) {
  const [passcode, setPasscode] = useState('');
  const [showText, setShowText] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  if (!open) return null;

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!passcode.trim()) {
      setError('Kata sandi tidak boleh kosong.');
      return;
    }
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/teacher/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ passcode: passcode.trim() }),
      });
      const contentType = res.headers.get('content-type') || '';
      if (!contentType.includes('application/json')) {
        setError(`Layanan verifikasi server belum aktif (kode ${res.status}).`);
        return;
      }
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.token) {
        setError(data.error || 'Sandi guru tidak sesuai.');
        setPasscode('');
        return;
      }
      setPasscode('');
      onSuccess(data.token);
    } catch {
      setError('Gagal terhubung ke server verifikasi.');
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
            <div className="flex h-10 w-10 items-center justify-center rounded border-2 border-slate-700 bg-slate-800 text-white">
              <Lock className="h-5 w-5" />
            </div>
            <div>
              <h2 id="teacher-auth-title" className="text-lg font-extrabold text-slate-900 dark:text-slate-100">
                {title}
              </h2>
              <p className="text-xs text-slate-600 dark:text-slate-400">Terverifikasi di server</p>
            </div>
          </div>
          {allowCancel && (
            <button
              type="button"
              onClick={onClose}
              className="rounded p-1.5 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
              aria-label="Tutup"
            >
              <X className="h-5 w-5" />
            </button>
          )}
        </div>

        <p className="mt-4 text-sm text-slate-700 dark:text-slate-300">{description}</p>

        <form onSubmit={handleSubmit} className="mt-4 space-y-4" autoComplete="off">
          <div>
            <label htmlFor="teacher-pass-input" className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
              Kata Sandi Guru
            </label>
            <div className="relative">
              <input
                id="teacher-pass-input"
                type={showText ? 'text' : 'password'}
                value={passcode}
                onChange={(e) => setPasscode(e.target.value)}
                autoFocus
                autoComplete="new-password"
                spellCheck={false}
                placeholder="••••••••"
                className="w-full rounded border-2 border-slate-400 dark:border-slate-600 bg-white dark:bg-slate-900 px-3 py-2.5 pr-11 text-sm font-semibold text-slate-900 dark:text-white focus:border-emerald-600 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setShowText((s) => !s)}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-slate-500 hover:text-slate-800 dark:hover:text-slate-200"
                aria-label={showText ? 'Sembunyikan sandi' : 'Lihat sandi'}
              >
                {showText ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>

          {error && (
            <div className="flex items-start gap-2 rounded border border-red-300 dark:border-red-800 bg-red-50 dark:bg-red-950/50 p-2.5 text-xs font-semibold text-red-700 dark:text-red-300">
              <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          <div className="flex items-center justify-end gap-2 pt-1">
            {allowCancel && (
              <button type="button" onClick={onClose} className="btn-block btn-block-stone text-sm">
                Batal
              </button>
            )}
            <button type="submit" disabled={loading} className="btn-block btn-block-primary text-sm">
              <ShieldCheck className="h-4 w-4" />
              <span>{loading ? 'Memeriksa...' : 'Buka Akses'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
