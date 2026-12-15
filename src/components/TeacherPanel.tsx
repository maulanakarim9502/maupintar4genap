import { useState } from 'react';
import {
  Download,
  Printer,
  ShieldCheck,
  Trash2,
  LogOut,
  CheckCircle2,
  Lock,
} from 'lucide-react';
import type { AppSettings, ExamReport } from '../types';

interface TeacherPanelProps {
  teacherToken: string;
  reports: ExamReport[];
  settings: AppSettings;
  onUpdateSettings: (patch: Partial<AppSettings>) => void;
  onClearReports: () => void;
  onOpenPrintReports: () => void;
  onLogout: () => void;
}

export function TeacherPanel({
  teacherToken,
  reports,
  settings,
  onUpdateSettings,
  onClearReports,
  onOpenPrintReports,
  onLogout,
}: TeacherPanelProps) {

  function handleExportCsv() {
    const header = [
      'Waktu',
      'Nama Siswa',
      'Kelas',
      'Mata Pelajaran',
      'Bab',
      'Sub Bab',
      'Percobaan',
      'Skor',
      'Benar',
      'Salah',
      'Kosong',
      'Durasi (detik)',
      'Pelanggaran',
      'Dihentikan',
      'Skor Integritas AI',
      'Kategori Integritas',
      'Ringkasan AI',
    ];
    const escape = (v: unknown) => `"${String(v ?? '').replace(/"/g, '""')}"`;
    const rows = reports.map((r) =>
      [
        new Date(r.submittedAt).toLocaleString('id-ID'),
        r.studentName,
        r.studentClass,
        r.mapelNama,
        r.babNo,
        `${r.subBabNo}. ${r.subBabJudul}`,
        r.attemptNumber,
        r.skor,
        r.benar,
        r.salah,
        r.kosong,
        r.durasiDetik,
        r.jumlahPelanggaran,
        r.dihentikanPelanggaran ? 'Ya' : 'Tidak',
        r.integrity.skorIntegritas,
        r.integrity.kategori,
        r.integrity.ringkasan,
      ]
        .map(escape)
        .join(',')
    );
    const csv = '\uFEFF' + [header.map(escape).join(','), ...rows].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `laporan-ujian-kelas4-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }


  return (
    <div className="space-y-6">
      <div className="paper-board p-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded border-2 border-emerald-900 bg-emerald-700 text-white">
            <ShieldCheck className="h-6 w-6" />
          </div>
          <div>
            <h1 className="font-pixel text-lg text-slate-900 dark:text-white">Panel Guru</h1>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              Laporan integritas AI, pengaturan keamanan ujian, pusat cetak, dan sandi guru
            </p>
          </div>
        </div>
        <button type="button" onClick={onLogout} className="btn-block btn-block-stone text-xs">
          <LogOut className="h-4 w-4" />
          <span>Keluar Mode Guru</span>
        </button>
      </div>

      {/* Security & Exam Lockdown Settings */}
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="paper-board p-5 space-y-4">
          <div className="flex items-center gap-2 font-extrabold text-sm text-slate-900 dark:text-white">
            <Lock className="h-4 w-4 text-emerald-700 dark:text-emerald-400" />
            <span>Pengaturan Mode Ujian Aman (Lockdown)</span>
          </div>

          <div className="space-y-3 text-sm">
            <label className="flex items-start gap-3 rounded border border-slate-200 dark:border-slate-700 p-3 cursor-pointer">
              <input
                type="checkbox"
                checked={settings.examInstantLock}
                onChange={(e) => onUpdateSettings({ examInstantLock: e.target.checked })}
                className="mt-1"
              />
              <div>
                <div className="font-bold text-slate-900 dark:text-white">
                  Kunci Otomatis Seketika saat Pelanggaran
                </div>
                <div className="text-xs text-slate-600 dark:text-slate-400">
                  Begitu siswa keluar layar penuh, pindah tab, split-screen, atau menekan tombol terlarang, layar langsung terkunci sampai guru memasukkan sandi, dan soal otomatis diacak ulang.
                </div>
              </div>
            </label>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Durasi Ujian (menit)
                </label>
                <input
                  type="number"
                  min={5}
                  max={90}
                  value={settings.examTimerMinutes}
                  onChange={(e) =>
                    onUpdateSettings({ examTimerMinutes: Math.max(5, Math.min(90, Number(e.target.value) || 30)) })
                  }
                  className="w-full rounded border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 px-3 py-2 text-sm font-mono-num"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Batas Maks. Pelanggaran
                </label>
                <input
                  type="number"
                  min={1}
                  max={10}
                  value={settings.examMaxViolations}
                  onChange={(e) =>
                    onUpdateSettings({ examMaxViolations: Math.max(1, Math.min(10, Number(e.target.value) || 3)) })
                  }
                  className="w-full rounded border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 px-3 py-2 text-sm font-mono-num"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Google Identity Teacher Card */}
        <div className="paper-board p-5 space-y-3.5">
          <div className="flex items-center gap-2 font-extrabold text-sm text-slate-900 dark:text-white">
            <ShieldCheck className="h-4 w-4 text-emerald-600" />
            <span>Keamanan Akun Guru (Google Identity)</span>
          </div>

          <div className="rounded border-2 border-emerald-300 dark:border-emerald-800 bg-emerald-50/80 dark:bg-emerald-950/40 p-4 space-y-2">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-bold text-emerald-900 dark:text-emerald-300 uppercase tracking-wider">
                Akun Terotorisasi:
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 dark:bg-emerald-900/60 px-2.5 py-0.5 text-[11px] font-bold text-emerald-800 dark:text-emerald-300">
                <CheckCircle2 className="h-3 w-3" />
                Terverifikasi
              </span>
            </div>

            <div className="flex items-center gap-2.5 pt-1">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 shadow-xs">
                <svg className="h-5 w-5" viewBox="0 0 24 24" aria-hidden="true">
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
              </div>
              <div className="min-w-0 flex-1">
                <p className="font-mono text-xs sm:text-sm font-bold text-slate-900 dark:text-white truncate">
                  maulanakarim9502@gmail.com
                </p>
                <p className="text-[11px] text-slate-600 dark:text-slate-400">
                  Pemilik &amp; Pengajar Resmi Bimbingan Belajar Mau Pintar
                </p>
              </div>
            </div>

            <p className="text-[11px] text-slate-600 dark:text-slate-400 pt-1 leading-relaxed border-t border-emerald-200 dark:border-emerald-800/80">
              Akses kunci jawaban, pusat cetak A4, dan kontrol lockdown dilindungi login Akun Google resmi di atas beserta kode akses cadangan yang diverifikasi di server (aman untuk domain Vercel).
            </p>
          </div>
        </div>
      </div>

      {/* Exam Reports Table */}
      <div className="paper-board p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-extrabold text-slate-900 dark:text-white">
              Riwayat &amp; Laporan Integritas Ujian ({reports.length})
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              Tersimpan lokal di perangkat ini. Ekspor ke CSV atau cetak format A4.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={handleExportCsv}
              disabled={reports.length === 0}
              className="btn-block btn-block-primary text-xs"
            >
              <Download className="h-4 w-4" />
              <span>Ekspor CSV</span>
            </button>
            <button
              type="button"
              onClick={onOpenPrintReports}
              className="btn-block btn-block-stone text-xs"
            >
              <Printer className="h-4 w-4" />
              <span>Cetak A4</span>
            </button>
            {reports.length > 0 && (
              <button
                type="button"
                onClick={onClearReports}
                className="btn-block btn-block-danger text-xs"
              >
                <Trash2 className="h-4 w-4" />
                <span>Hapus Riwayat</span>
              </button>
            )}
          </div>
        </div>

        {reports.length === 0 ? (
          <div className="rounded border border-dashed border-slate-300 dark:border-slate-700 p-8 text-center text-sm text-slate-500">
            Belum ada sesi ujian yang selesai dikerjakan di perangkat ini.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b-2 border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300">
                  <th className="py-2 pr-3">Siswa</th>
                  <th className="py-2 pr-3">Mapel / Sub Bab</th>
                  <th className="py-2 pr-3 text-right">Skor</th>
                  <th className="py-2 pr-3 text-right">Pelanggaran</th>
                  <th className="py-2 pr-3">Integritas AI</th>
                  <th className="py-2">Waktu</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                {reports.map((r) => (
                  <tr key={r.id}>
                    <td className="py-2.5 pr-3 font-bold text-slate-900 dark:text-white whitespace-nowrap">
                      {r.studentName} <span className="font-normal text-slate-500">({r.studentClass})</span>
                    </td>
                    <td className="py-2.5 pr-3 text-slate-700 dark:text-slate-300">
                      {r.mapelNama} · Bab {r.babNo}.{r.subBabNo}
                    </td>
                    <td className="py-2.5 pr-3 text-right font-mono-num font-extrabold text-slate-900 dark:text-white">
                      {r.skor}
                    </td>
                    <td className="py-2.5 pr-3 text-right font-mono-num text-red-600 dark:text-red-400">
                      {r.jumlahPelanggaran}×{r.dihentikanPelanggaran ? ' (Stop)' : ''}
                    </td>
                    <td className="py-2.5 pr-3">
                      <span
                        className={`font-semibold ${
                          r.integrity.kategori === 'Wajar'
                            ? 'text-emerald-700 dark:text-emerald-400'
                            : r.integrity.kategori === 'Perlu Perhatian'
                            ? 'text-amber-600 dark:text-amber-400'
                            : 'text-red-600 dark:text-red-400'
                        }`}
                      >
                        {r.integrity.skorIntegritas}/100 · {r.integrity.kategori}
                      </span>
                    </td>
                    <td className="py-2.5 text-slate-500 whitespace-nowrap font-mono-num">
                      {new Date(r.submittedAt).toLocaleString('id-ID')}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Honest OS-level Lockdown Guide */}
      <div className="paper-board p-5 space-y-2 text-xs text-slate-700 dark:text-slate-300">
        <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
          Panduan Penguncian Tingkat Perangkat (Android / iPad / Chromebook)
        </h3>
        <p>
          Sesuai batasan keamanan standar browser web, aplikasi web dapat mengunci layar penuh, memantau perpindahan tab/fokus, memblokir klik kanan/salin/tempel/DevTools, serta mengunci sesi ujian secara otomatis. Untuk memblokir <strong>tombol Home fisik, notifikasi sistem operasi, dan perpindahan ke aplikasi lain di HP</strong>, aktifkan fitur bawaan perangkat sebelum ujian:
        </p>
        <ul className="list-disc pl-5 space-y-1">
          <li><strong>Android (Sematkan Layar / Screen Pinning):</strong> Pengaturan → Keamanan → Sematkan Aplikasi (Aktifkan + minta PIN). Buka halaman ujian → tombol Recent Apps → ketuk ikon browser → pilih <em>Sematkan / Pin</em>, lalu aktifkan mode <em>Jangan Ganggu (DND)</em>.</li>
          <li><strong>iPhone / iPad (Akses Terpandu / Guided Access):</strong> Pengaturan → Aksesibilitas → Guided Access (ON + set kode sandi). Buka halaman ujian → klik tombol samping/Home 3× → ketuk <em>Mulai</em>.</li>
          <li><strong>Chromebook / Laptop Sekolah:</strong> Gunakan Mode Kiosk Chrome atau <em>Safe Exam Browser (SEB)</em>, dan laksanakan ujian di bawah pengawasan guru.</li>
        </ul>
      </div>
    </div>
  );
}
