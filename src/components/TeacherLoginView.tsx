import { CheckCircle2, LogOut, Printer, ShieldCheck, Globe } from 'lucide-react';
import {
  AUTHORIZED_TEACHER_EMAIL,
  FIREBASE_PROJECT_ID,
  type TeacherProfileInfo,
  type TeacherSessionResult,
} from '../lib/firebase';
import { TeacherLoginForm } from './TeacherLoginForm';

interface TeacherLoginViewProps {
  teacherToken: string | null;
  teacherProfile: TeacherProfileInfo | null;
  onLoginSuccess: (session: TeacherSessionResult) => void;
  onOpenPanel: () => void;
  onOpenPrint: () => void;
  onLogout: () => void;
}

export function TeacherLoginView({
  teacherToken,
  teacherProfile,
  onLoginSuccess,
  onOpenPanel,
  onOpenPrint,
  onLogout,
}: TeacherLoginViewProps) {
  const currentHost = typeof window !== 'undefined' ? window.location.hostname : '';

  return (
    <div className="mx-auto max-w-xl space-y-6">
      <div className="paper-board p-6 sm:p-8 space-y-5">
        <div className="flex items-center gap-3 border-b border-slate-200 dark:border-slate-700 pb-4">
          <div className="flex h-12 w-12 items-center justify-center rounded border-2 border-emerald-900 bg-emerald-700 text-white shrink-0">
            <ShieldCheck className="h-6 w-6" />
          </div>
          <div>
            <h1 className="font-pixel text-lg sm:text-xl text-slate-900 dark:text-white">
              Menu Login Guru
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
              Akses terpadu untuk Panel Guru, Pusat Cetak A4, Kunci Jawaban, dan Buka Lockdown Ujian
            </p>
          </div>
        </div>

        {teacherToken ? (
          <div className="space-y-5">
            <div className="rounded border-2 border-emerald-300 dark:border-emerald-800 bg-emerald-50/80 dark:bg-emerald-950/40 p-4 space-y-3">
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <span className="text-xs font-extrabold text-emerald-900 dark:text-emerald-300 uppercase tracking-wider">
                  Sesi Guru Aktif
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 dark:bg-emerald-900/70 px-2.5 py-0.5 text-xs font-bold text-emerald-800 dark:text-emerald-300">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  {teacherProfile?.method === 'passcode' ? 'Kode Akses Terverifikasi' : 'Akun Google Terverifikasi'}
                </span>
              </div>

              <div className="flex items-center gap-3">
                {teacherProfile?.photoURL ? (
                  <img
                    src={teacherProfile.photoURL}
                    alt={teacherProfile.name}
                    referrerPolicy="no-referrer"
                    className="h-11 w-11 rounded-full border-2 border-emerald-500 object-cover"
                  />
                ) : (
                  <div className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-emerald-600 bg-white dark:bg-slate-900 font-bold text-emerald-700 dark:text-emerald-400">
                    MP
                  </div>
                )}
                <div className="min-w-0">
                  <div className="font-extrabold text-sm text-slate-900 dark:text-white truncate">
                    {teacherProfile?.name || 'Guru Mau Pintar'}
                  </div>
                  <div className="font-mono text-xs text-slate-600 dark:text-slate-300 truncate">
                    {teacherProfile?.email || AUTHORIZED_TEACHER_EMAIL}
                  </div>
                </div>
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <button type="button" onClick={onOpenPanel} className="btn-block btn-block-primary text-sm">
                <ShieldCheck className="h-4 w-4" />
                <span>Buka Panel Guru</span>
              </button>
              <button type="button" onClick={onOpenPrint} className="btn-block btn-block-amber text-sm">
                <Printer className="h-4 w-4" />
                <span>Pusat Cetak A4</span>
              </button>
            </div>

            <button type="button" onClick={onLogout} className="btn-block btn-block-stone w-full text-xs">
              <LogOut className="h-4 w-4" />
              <span>Keluar dari Sesi Guru</span>
            </button>
          </div>
        ) : (
          <TeacherLoginForm onSuccess={onLoginSuccess} />
        )}
      </div>

      {/* Helpful Vercel + Firebase Domain Guide */}
      <div className="paper-board p-5 space-y-2 text-xs text-slate-600 dark:text-slate-300">
        <div className="flex items-center gap-2 font-extrabold text-slate-900 dark:text-white">
          <Globe className="h-4 w-4 text-emerald-600" />
          <span>Catatan Akses Domain Publik (vercel.app)</span>
        </div>
        <p className="leading-relaxed">
          Login Google hanya diizinkan untuk akun <strong>{AUTHORIZED_TEACHER_EMAIL}</strong>. Apabila tombol{' '}
          <em>Masuk dengan Akun Google</em> menolak domain publikasi baru (<code>{currentHost || 'domain.vercel.app'}</code>), gunakan{' '}
          <strong>Login Cadangan (Kode Akses Guru)</strong> di atas atau tambahkan domain <code>{currentHost || '*.vercel.app'}</code> pada{' '}
          <em>Firebase Console → Authentication → Settings → Authorized domains</em> (Proyek: <code>{FIREBASE_PROJECT_ID}</code>).
        </p>
      </div>
    </div>
  );
}
