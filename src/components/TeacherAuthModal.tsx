import { ShieldCheck, X, CheckCircle2 } from 'lucide-react';
import type { TeacherSessionResult } from '../lib/firebase';
import { TeacherLoginForm } from './TeacherLoginForm';

interface TeacherAuthModalProps {
  open: boolean;
  title?: string;
  description?: string;
  onClose: () => void;
  onSuccess: (session: TeacherSessionResult) => void;
  allowCancel?: boolean;
}

export function TeacherAuthModal({
  open,
  title = 'Akses Khusus Guru',
  description = 'Masuk menggunakan Akun Google resmi guru (atau kode akses cadangan) untuk membuka area ini.',
  onClose,
  onSuccess,
  allowCancel = true,
}: TeacherAuthModalProps) {
  if (!open) return null;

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
                Verifikasi Server &amp; Akun Google
              </p>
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

        <p className="mt-4 mb-4 text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
          {description}
        </p>

        <TeacherLoginForm onSuccess={onSuccess} />

        {allowCancel && (
          <div className="mt-4">
            <button
              type="button"
              onClick={onClose}
              className="w-full btn-block btn-block-stone text-xs py-2"
            >
              Kembali ke Halaman Siswa
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
