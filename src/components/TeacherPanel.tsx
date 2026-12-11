import { useState, type FormEvent } from 'react';
import {
  Download,
  Printer,
  ShieldCheck,
  Trash2,
  KeyRound,
  LogOut,
  CheckCircle2,
  AlertCircle,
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
  const [curPass, setCurPass] = useState('');
  const [newPass, setNewPass] = useState('');
  const [passMsg, setPassMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [busyPass, setBusyPass] = useState(false);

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

  async function handleChangePasscode(e: FormEvent) {
    e.preventDefault();
    setPassMsg(null);
    if (newPass.trim().length < 6) {
      setPassMsg({ ok: false, text: 'Sandi baru minimal 6 karakter.' });
      return;
    }
    setBusyPass(true);
    try {
      const res = await fetch('/api/teacher/change-passcode', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${teacherToken}`,
        },
        body: JSON.stringify({ currentPasscode: curPass.trim(), newPasscode: newPass.trim() }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setPassMsg({ ok: false, text: data.error || 'Gagal mengganti sandi.' });
      } else {
        setCurPass('');
        setNewPass('');
        setPassMsg({ ok: true, text: 'Sandi guru berhasil diperbarui dan diamankan di server.' });
      }
    } catch {
      setPassMsg({ ok: false, text: 'Koneksi ke server gagal.' });
    } finally {
      setBusyPass(false);
    }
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

        {/* Change Teacher Passcode */}
        <div className="paper-board p-5 space-y-4">
          <div className="flex items-center gap-2 font-extrabold text-sm text-slate-900 dark:text-white">
            <KeyRound className="h-4 w-4 text-amber-600" />
            <span>Ubah Sandi Guru</span>
          </div>
          <form onSubmit={handleChangePasscode} className="space-y-3" autoComplete="off">
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Sandi Saat Ini
              </label>
              <input
                type="password"
                value={curPass}
                onChange={(e) => setCurPass(e.target.value)}
                autoComplete="new-password"
                placeholder="••••••••"
                className="w-full rounded border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Sandi Baru (min. 6 karakter)
              </label>
              <input
                type="password"
                value={newPass}
                onChange={(e) => setNewPass(e.target.value)}
                autoComplete="new-password"
                placeholder="••••••••"
                className="w-full rounded border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 px-3 py-2 text-sm"
              />
            </div>
            {passMsg && (
              <div
                className={`flex items-center gap-2 rounded border p-2.5 text-xs font-semibold ${
                  passMsg.ok
                    ? 'border-emerald-300 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-800 dark:text-emerald-300'
                    : 'border-red-300 bg-red-50 dark:bg-red-950/50 text-red-700 dark:text-red-300'
                }`}
              >
                {passMsg.ok ? <CheckCircle2 className="h-4 w-4 shrink-0" /> : <AlertCircle className="h-4 w-4 shrink-0" />}
                <span>{passMsg.text}</span>
              </div>
            )}
            <button type="submit" disabled={busyPass} className="btn-block btn-block-stone text-xs">
              {busyPass ? 'Menyimpan...' : 'Simpan Sandi Baru'}
            </button>
          </form>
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
