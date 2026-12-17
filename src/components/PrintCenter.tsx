import { useEffect, useMemo, useState } from 'react';
import { Printer, FileText, CheckSquare, Square, ArrowLeft, Loader2, BookOpen } from 'lucide-react';
import type { ChoiceKey, ExamReport, KurikulumData, PrintDocType, SubBabData } from '../types';
import { KONTEKS_DAERAH, LOGO_URL, NAMA_APLIKASI, NAMA_LEMBAGA } from '../config';
import { SvgVisual } from './SvgVisual';
import { voiceGuide } from '../lib/voice';

interface PrintCenterProps {
  kurikulum: KurikulumData;
  teacherToken: string;
  initialMapelSlug?: string;
  initialSubBabIds?: string[];
  initialJenis?: PrintDocType;
  reports?: ExamReport[];
  onBack: () => void;
}

export function PrintCenter({
  kurikulum,
  teacherToken,
  initialMapelSlug,
  initialSubBabIds,
  initialJenis = 'paket-hafalan',
  reports = [],
  onBack,
}: PrintCenterProps) {
  const [mode, setMode] = useState<'dokumen' | 'laporan-ujian'>('dokumen');
  const [mapelSlug, setMapelSlug] = useState(initialMapelSlug || kurikulum.mapel[0]?.slug || 'pai');
  const [jenis, setJenis] = useState<PrintDocType>(initialJenis);
  const [selectedIds, setSelectedIds] = useState<string[]>(() => {
    if (initialSubBabIds && initialSubBabIds.length > 0) return initialSubBabIds;
    const first = kurikulum.mapel.find((m) => m.slug === (initialMapelSlug || 'pai')) || kurikulum.mapel[0];
    return first?.bab[0]?.subBab.map((s) => s.id) || [];
  });
  const [sertakanKunci, setSertakanKunci] = useState(true);
  const [sertakanPembahasan, setSertakanPembahasan] = useState(false);
  const [sertakanTulisUlang, setSertakanTulisUlang] = useState(true);
  const [sertakanGabunganUraian, setSertakanGabunganUraian] = useState(false);
  const [sertakanWatermark, setSertakanWatermark] = useState(true);
  const [namaSekolah, setNamaSekolah] = useState('SD/MI Negeri Kecamatan Porong, Sidoarjo');
  const [tahunAjaran, setTahunAjaran] = useState('2025/2026 — Semester Genap');

  const [loadedItems, setLoadedItems] = useState<SubBabData[]>([]);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState('');

  const activeMapel = useMemo(
    () => kurikulum.mapel.find((m) => m.slug === mapelSlug) || kurikulum.mapel[0],
    [kurikulum, mapelSlug]
  );

  // When changing subject via dropdown, auto-select first bab's sub-babs
  function handleChangeMapel(slug: string) {
    setMapelSlug(slug);
    const m = kurikulum.mapel.find((x) => x.slug === slug);
    setSelectedIds(m?.bab[0]?.subBab.map((s) => s.id) || []);
  }

  function toggleSubBab(id: string) {
    setSelectedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  }

  function toggleBab(ids: string[]) {
    const allIn = ids.every((id) => selectedIds.includes(id));
    setSelectedIds((prev) =>
      allIn ? prev.filter((x) => !ids.includes(x)) : Array.from(new Set([...prev, ...ids]))
    );
  }

  function selectAllMapel() {
    if (!activeMapel) return;
    const all = activeMapel.bab.flatMap((b) => b.subBab.map((s) => s.id));
    setSelectedIds(all);
  }

  // Fetch full teacher-authorized data (including answer keys & rubrics) from server
  useEffect(() => {
    if (mode !== 'dokumen' || selectedIds.length === 0) {
      setLoadedItems([]);
      return;
    }
    let cancelled = false;
    setLoading(true);
    setErr('');
    fetch('/api/teacher/subbabs-batch', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${teacherToken}`,
      },
      body: JSON.stringify({ ids: selectedIds }),
    })
      .then(async (r) => {
        const contentType = r.headers.get('content-type') || '';
        if (!contentType.includes('application/json')) {
          throw new Error(`Layanan cetak server belum aktif (kode ${r.status}).`);
        }
        const d = await r.json();
        if (!r.ok) throw new Error(d.error || 'Gagal memuat dokumen cetak.');
        return d.items as SubBabData[];
      })
      .then((items) => {
        if (!cancelled) setLoadedItems(items);
      })
      .catch((e) => {
        if (!cancelled) setErr(e instanceof Error ? e.message : 'Gagal memuat.');
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [selectedIds, teacherToken, mode]);

  function handlePrint() {
    voiceGuide.stop(true);
    window.print();
  }

  return (
    <div className="space-y-6">
      {/* Configuration Panel (hidden during window.print()) */}
      <div className="no-print paper-board p-5 sm:p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-700 pb-4">
          <div className="flex items-center gap-3">
            <button type="button" onClick={onBack} className="btn-block btn-block-stone text-xs px-3 min-h-[38px]">
              <ArrowLeft className="h-4 w-4" />
              <span>Kembali</span>
            </button>
            <div>
              <h1 className="font-pixel text-base sm:text-lg text-slate-900 dark:text-white">
                Pusat Cetak A4 (Mode Guru)
              </h1>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                Kertas A4 Portrait · Times New Roman 11 pt · Hemat tinta hitam-putih
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrint}
              disabled={mode === 'dokumen' && (loading || loadedItems.length === 0)}
              className="btn-block btn-block-primary text-sm"
            >
              <Printer className="h-4 w-4" />
              <span>Cetak / Simpan PDF</span>
            </button>
          </div>
        </div>

        {/* Mode Tabs */}
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setMode('dokumen')}
            className={`btn-block text-xs ${mode === 'dokumen' ? 'btn-block-primary' : 'btn-block-stone'}`}
          >
            <BookOpen className="h-4 w-4" />
            <span>Cetak Materi &amp; Soal</span>
          </button>
          <button
            type="button"
            onClick={() => setMode('laporan-ujian')}
            className={`btn-block text-xs ${mode === 'laporan-ujian' ? 'btn-block-primary' : 'btn-block-stone'}`}
          >
            <FileText className="h-4 w-4" />
            <span>Cetak Laporan Ujian ({reports.length})</span>
          </button>
        </div>

        {mode === 'dokumen' && (
          <div className="grid gap-5 lg:grid-cols-3">
            {/* Col 1: Mapel & Jenis */}
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Mata Pelajaran
                </label>
                <select
                  value={mapelSlug}
                  onChange={(e) => handleChangeMapel(e.target.value)}
                  className="w-full rounded border-2 border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 px-3 py-2 text-sm font-semibold text-slate-900 dark:text-white"
                >
                  {kurikulum.mapel.map((m) => (
                    <option key={m.slug} value={m.slug}>
                      {m.nama} ({m.bab.length} Bab)
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                  Jenis Dokumen Cetak
                </label>
                <div className="grid gap-1.5">
                  {(
                    [
                      ['paket-hafalan', 'Paket Belajar Hafalan (Materi + Uraian)'],
                      ['materi', 'Materi Lengkap Saja'],
                      ['pilgan', 'Soal Pilihan Ganda (25/sub bab)'],
                      ['uraian', 'Soal Uraian Bergaris (10/sub bab)'],
                    ] as Array<[PrintDocType, string]>
                  ).map(([val, label]) => (
                    <button
                      key={val}
                      type="button"
                      onClick={() => setJenis(val)}
                      className={`rounded border px-3 py-2 text-left text-xs font-bold transition-colors ${
                        jenis === val
                          ? 'border-emerald-700 bg-emerald-50 dark:bg-emerald-950/60 text-emerald-900 dark:text-emerald-200'
                          : 'border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Col 2: Bab & Sub Bab selector */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-700 dark:text-slate-300">
                  Pilih Bab / Sub Bab ({selectedIds.length} dipilih)
                </span>
                <div className="flex gap-2 text-xs">
                  <button type="button" onClick={selectAllMapel} className="font-bold text-emerald-700 dark:text-emerald-400 hover:underline">
                    Pilih Semua
                  </button>
                  <button type="button" onClick={() => setSelectedIds([])} className="font-bold text-slate-500 hover:underline">
                    Kosongkan
                  </button>
                </div>
              </div>
              <div className="max-h-60 overflow-y-auto rounded border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/50 p-2.5 space-y-2.5">
                {activeMapel?.bab.map((b) => {
                  const babIds = b.subBab.map((s) => s.id);
                  const allChecked = babIds.every((id) => selectedIds.includes(id));
                  return (
                    <div key={b.babNo} className="space-y-1">
                      <button
                        type="button"
                        onClick={() => toggleBab(babIds)}
                        className="flex items-center gap-1.5 text-left text-xs font-extrabold text-slate-900 dark:text-white"
                      >
                        {allChecked ? (
                          <CheckSquare className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
                        ) : (
                          <Square className="h-3.5 w-3.5 text-slate-400 shrink-0" />
                        )}
                        <span>
                          Bab {b.babNo}: {b.babJudul}
                        </span>
                      </button>
                      <div className="pl-5 space-y-1">
                        {b.subBab.map((s) => {
                          const checked = selectedIds.includes(s.id);
                          return (
                            <button
                              key={s.id}
                              type="button"
                              onClick={() => toggleSubBab(s.id)}
                              className="flex items-center gap-1.5 text-left text-xs text-slate-700 dark:text-slate-300 hover:text-emerald-700"
                            >
                              {checked ? (
                                <CheckSquare className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
                              ) : (
                                <Square className="h-3.5 w-3.5 text-slate-400 shrink-0" />
                              )}
                              <span>
                                {s.subBabNo}. {s.subBabJudul}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Col 3: Print Options */}
            <div className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Nama Sekolah (Kepala Lembar)
                </label>
                <input
                  type="text"
                  value={namaSekolah}
                  onChange={(e) => setNamaSekolah(e.target.value)}
                  className="w-full rounded border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 px-2.5 py-1.5 text-xs text-slate-900 dark:text-white"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Tahun Ajaran
                </label>
                <input
                  type="text"
                  value={tahunAjaran}
                  onChange={(e) => setTahunAjaran(e.target.value)}
                  className="w-full rounded border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 px-2.5 py-1.5 text-xs text-slate-900 dark:text-white"
                />
              </div>
              <div className="space-y-1.5 pt-1 text-xs text-slate-800 dark:text-slate-200">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" checked={sertakanKunci} onChange={(e) => setSertakanKunci(e.target.checked)} />
                  <span>Sertakan kunci jawaban (halaman akhir)</span>
                </label>
                {jenis === 'pilgan' && (
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" checked={sertakanPembahasan} onChange={(e) => setSertakanPembahasan(e.target.checked)} />
                    <span>Sertakan pembahasan singkat PG</span>
                  </label>
                )}
                {jenis === 'paket-hafalan' && (
                  <>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" checked={sertakanTulisUlang} onChange={(e) => setSertakanTulisUlang(e.target.checked)} />
                      <span>Sertakan lembar &ldquo;Tulis Ulang Materi&rdquo; bergaris</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" checked={sertakanGabunganUraian} onChange={(e) => setSertakanGabunganUraian(e.target.checked)} />
                      <span>Tambahkan gabungan uraian di akhir bab</span>
                    </label>
                  </>
                )}
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" checked={sertakanWatermark} onChange={(e) => setSertakanWatermark(e.target.checked)} />
                  <span>Sertakan watermark &amp; logo resmi anti-plagiasi MauPintar</span>
                </label>
              </div>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                Tip PDF: Pada dialog cetak browser, pilih tujuan <strong>Save as PDF</strong>, ukuran kertas <strong>A4</strong>, dan margin <strong>Default</strong>.
              </p>
            </div>
          </div>
        )}
      </div>

      {/* LIVE A4 PRINT PREVIEW */}
      <div className="print-only-full mx-auto max-w-[210mm] rounded border border-slate-300 bg-white p-6 sm:p-[18mm] shadow-md print-document">
        {sertakanWatermark && (
          <div className="print-watermark" aria-hidden="true">
            <img
              src={LOGO_URL}
              alt=""
              referrerPolicy="no-referrer"
              className="print-watermark-logo"
            />
            <div className="print-watermark-text">
              MODUL ASLI · {NAMA_LEMBAGA.toUpperCase()} · DILARANG MEMPLAGIASI
            </div>
          </div>
        )}
        <div className="print-content-layer">
        {mode === 'laporan-ujian' ? (
          <div>
            <div className="print-kop">
              <img
                src={LOGO_URL}
                alt={NAMA_LEMBAGA}
                referrerPolicy="no-referrer"
                style={{ width: '36pt', height: '36pt', objectFit: 'contain', flexShrink: 0 }}
              />
              <div style={{ flex: 1, textAlign: 'center' }}>
                <div style={{ fontSize: '9pt', fontWeight: 700, letterSpacing: '0.05em' }}>
                  {NAMA_LEMBAGA.toUpperCase()} — {KONTEKS_DAERAH.toUpperCase()}
                </div>
                <h1 style={{ textAlign: 'center', margin: '2pt 0' }}>
                  LAPORAN HASIL &amp; INTEGRITAS MODE UJIAN AMAN
                </h1>
                <div style={{ textAlign: 'center', fontSize: '9.5pt' }}>
                  {namaSekolah} · {tahunAjaran}
                </div>
              </div>
            </div>
            {reports.length === 0 ? (
              <p>Belum ada data hasil ujian yang tersimpan di perangkat ini.</p>
            ) : (
              <table>
                <thead>
                  <tr>
                    <th>No</th>
                    <th>Nama / Kelas</th>
                    <th>Mapel &amp; Sub Bab</th>
                    <th>Skor</th>
                    <th>Benar</th>
                    <th>Pelanggaran</th>
                    <th>Integritas AI</th>
                    <th>Waktu</th>
                  </tr>
                </thead>
                <tbody>
                  {reports.map((r, i) => (
                    <tr key={r.id}>
                      <td>{i + 1}</td>
                      <td>
                        <strong>{r.studentName}</strong> ({r.studentClass})
                      </td>
                      <td>
                        {r.mapelNama} — Bab {r.babNo}.{r.subBabNo}
                      </td>
                      <td>{r.skor}</td>
                      <td>
                        {r.benar}/{r.totalSoal}
                      </td>
                      <td>
                        {r.jumlahPelanggaran}×{r.dihentikanPelanggaran ? ' (Dihentikan)' : ''}
                      </td>
                      <td>
                        {r.integrity.skorIntegritas}/100 ({r.integrity.kategori})
                      </td>
                      <td>{new Date(r.submittedAt).toLocaleString('id-ID')}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        ) : loading ? (
          <div className="no-print flex items-center justify-center gap-2 py-16 text-sm text-slate-600">
            <Loader2 className="h-5 w-5 animate-spin" />
            <span>Menyiapkan pratinjau A4...</span>
          </div>
        ) : err ? (
          <p className="text-red-700">{err}</p>
        ) : loadedItems.length === 0 ? (
          <p className="text-slate-600">Pilih minimal satu sub bab untuk melihat pratinjau cetak A4.</p>
        ) : (
          <div>
            {/* Cover / Peta Bab for Paket Belajar Hafalan */}
            {jenis === 'paket-hafalan' && (
              <div className="print-page-section relative" style={{ marginBottom: '18pt' }}>
                {sertakanWatermark && (
                  <div className="print-page-watermark" aria-hidden="true">
                    <img
                      src={LOGO_URL}
                      alt=""
                      referrerPolicy="no-referrer"
                      className="print-watermark-logo"
                    />
                    <div className="print-watermark-text">
                      MODUL ASLI · {NAMA_LEMBAGA.toUpperCase()} · DILARANG MEMPLAGIASI
                    </div>
                  </div>
                )}
                <div style={{ border: '2px solid #000', padding: '16pt', marginBottom: '14pt' }}>
                  <div className="print-kop" style={{ justifyContent: 'center', textAlign: 'left', marginBottom: '10pt' }}>
                    <img
                      src={LOGO_URL}
                      alt={NAMA_LEMBAGA}
                      referrerPolicy="no-referrer"
                      style={{ width: '48pt', height: '48pt', objectFit: 'contain', flexShrink: 0 }}
                    />
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: '11.5pt', fontWeight: 700, letterSpacing: '0.03em' }}>
                        {NAMA_LEMBAGA.toUpperCase()}
                      </div>
                      <div style={{ fontSize: '9pt' }}>
                        Modul Pendamping Siswa (Gaya Sigap Belajar / SIBER) · {KONTEKS_DAERAH}
                      </div>
                      <div style={{ fontSize: '8.5pt' }}>
                        Modul Pembelajaran &amp; Latihan Soal Terstruktur
                      </div>
                    </div>
                  </div>
                  <div style={{ textAlign: 'center' }}>
                    <div style={{ fontSize: '9.5pt', fontWeight: 700, letterSpacing: '0.05em' }}>
                      PAKET BELAJAR HAFALAN, ARTIKEL INTI &amp; TULIS ULANG
                    </div>
                    <h1 style={{ fontSize: '14pt', marginTop: '6pt' }}>{activeMapel?.nama.toUpperCase()}</h1>
                    <div style={{ fontSize: '11pt', marginTop: '3pt' }}>
                      Kelas IV SD/MI · {tahunAjaran}
                    </div>
                    <div style={{ fontSize: '10pt', marginTop: '5pt' }}>
                      {namaSekolah}
                    </div>
                  </div>
                  <table style={{ marginTop: '12pt', fontSize: '10.5pt' }}>
                    <tbody>
                      <tr>
                        <td style={{ width: '28%' }}><strong>Nama Siswa</strong></td>
                        <td></td>
                        <td style={{ width: '16%' }}><strong>Kelas</strong></td>
                        <td style={{ width: '16%' }}>IV / ....</td>
                      </tr>
                      <tr>
                        <td><strong>Nomor Absen</strong></td>
                        <td></td>
                        <td><strong>Tanggal</strong></td>
                        <td>.... / .... / 202..</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h2>Peta Materi yang Dicetak</h2>
                <table>
                  <thead>
                    <tr>
                      <th style={{ width: '40%' }}>Bab / Sub Bab</th>
                      <th>Tujuan Pembelajaran (TP)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {loadedItems.map((item) => (
                      <tr key={item.id}>
                        <td>
                          <strong>Bab {item.babNo}.{item.subBabNo}</strong>: {item.subBabJudul}
                        </td>
                        <td>{item.atp[0]}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <p style={{ fontSize: '9.5pt' }}>
                  <em>Petunjuk Metode Belajar: (1) Baca materi pelan-pelan, (2) Hafalkan kotak Hafalkan, (3) Tutup materi lalu tulis ulang lewat 10 soal uraian, (4) Cocokkan dengan materi dan perbaiki bagian yang lupa.</em>
                </p>
              </div>
            )}

            {/* Main Sub-Bab loop */}
            {loadedItems.map((item, idx) => (
              <div
                key={item.id}
                className={`print-page-section relative ${idx > 0 || jenis === 'paket-hafalan' ? 'print-page-break' : ''}`}
              >
                {sertakanWatermark && (
                  <div className="print-page-watermark" aria-hidden="true">
                    <img
                      src={LOGO_URL}
                      alt=""
                      referrerPolicy="no-referrer"
                      className="print-watermark-logo"
                    />
                    <div className="print-watermark-text">
                      MODUL ASLI · {NAMA_LEMBAGA.toUpperCase()} · DILARANG MEMPLAGIASI
                    </div>
                  </div>
                )}
                {/* Running Header with Official Anti-Plagiarism Logo */}
                <div className="print-kop" style={{ justifyContent: 'space-between', paddingBottom: '4pt', marginBottom: '8pt' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6pt' }}>
                    <img
                      src={LOGO_URL}
                      alt={NAMA_LEMBAGA}
                      referrerPolicy="no-referrer"
                      style={{ width: '24pt', height: '24pt', objectFit: 'contain', flexShrink: 0 }}
                    />
                    <div>
                      <div style={{ fontSize: '9pt', fontWeight: 700 }}>{NAMA_LEMBAGA} · {NAMA_APLIKASI}</div>
                      <div style={{ fontSize: '8pt' }}>{item.mapel} — Kelas IV Semester Genap</div>
                    </div>
                  </div>
                  <div style={{ textAlign: 'right', fontSize: '8.5pt' }}>
                    <div><strong>Bab {item.babNo}.{item.subBabNo}</strong></div>
                    <div>Dokumen Resmi · Hak Cipta Terlindungi</div>
                  </div>
                </div>

                {/* Student Identity header for standalone PG / Uraian */}
                {(jenis === 'pilgan' || jenis === 'uraian') && (
                  <div style={{ marginBottom: '10pt' }}>
                    <h1 style={{ textAlign: 'center' }}>
                      {jenis === 'pilgan' ? 'LEMBAR SOAL PILIHAN GANDA' : 'LEMBAR SOAL URAIAN (HAFALAN & TULIS ULANG)'}
                    </h1>
                    <div style={{ textAlign: 'center', fontSize: '10pt', marginBottom: '6pt' }}>
                      {namaSekolah} · {tahunAjaran}
                    </div>
                    <table>
                      <tbody>
                        <tr>
                          <td style={{ width: '20%' }}>Nama</td>
                          <td style={{ width: '35%' }}></td>
                          <td style={{ width: '15%' }}>Mapel</td>
                          <td>{item.mapel}</td>
                        </tr>
                        <tr>
                          <td>Kelas / Absen</td>
                          <td>IV / ........</td>
                          <td>Tanggal</td>
                          <td>.... / .... / 202..</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                )}

                <h1>
                  Bab {item.babNo}.{item.subBabNo} — {item.subBabJudul}
                </h1>

                {/* MATERI SECTION */}
                {(jenis === 'materi' || jenis === 'paket-hafalan') && (
                  <div>
                    <div className="print-avoid-break" style={{ border: '1px solid #000', padding: '5pt 8pt', margin: '4pt 0 6pt 0', fontSize: '9.5pt', backgroundColor: 'rgba(247,247,247,0.72)' }}>
                      <div><strong>Tujuan Pembelajaran (TP):</strong> {item.atp[0]}</div>
                    </div>

                    <div className="print-avoid-break" style={{ border: '1px solid #000', padding: '7pt 9pt', margin: '6pt 0' }}>
                      <strong>PENGERTIAN INTI:</strong> {item.pengertian}
                    </div>

                    <h3>Contoh Nyata (Rumah, Sekolah, &amp; Sidoarjo/Porong)</h3>
                    <ol style={{ margin: '2pt 0 8pt 18pt', padding: 0 }}>
                      {item.contoh.map((c, i) => (
                        <li key={i} style={{ marginBottom: '2pt' }}>{c}</li>
                      ))}
                    </ol>

                    {item.bacaanInti && (
                      <div className="print-avoid-break" style={{ border: '1px solid #444', padding: '5pt 8pt', margin: '5pt 0', backgroundColor: 'rgba(250,250,250,0.72)' }}>
                        <strong>{item.bacaanInti.judul || 'BACAAN INTI'}:</strong> {item.bacaanInti.teks}
                      </div>
                    )}

                    {item.penjelasan.map((sec, i) => (
                      <div key={i} style={{ marginBottom: '6pt' }}>
                        <h3>{sec.subjudul}</h3>
                        {sec.paragraf.map((p, j) => (
                          <p key={j}>{p}</p>
                        ))}
                        {sec.poin && (
                          <ul style={{ margin: '2pt 0 6pt 18pt', padding: 0 }}>
                            {sec.poin.map((pt, k) => (
                              <li key={k}>{pt}</li>
                            ))}
                          </ul>
                        )}
                      </div>
                    ))}

                    <h3>{item.tabel.judul}</h3>
                    <table>
                      <thead>
                        <tr>
                          {item.tabel.kolom.map((col, i) => (
                            <th key={i}>{col}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {item.tabel.baris.map((row, r) => (
                          <tr key={r}>
                            {row.map((cell, c) => (
                              <td key={c}>{cell}</td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>

                    <h3>Kata Kunci / Kosakata</h3>
                    <table>
                      <thead>
                        <tr>
                          <th style={{ width: '24%' }}>Istilah</th>
                          <th style={{ width: '40%' }}>Arti Sederhana</th>
                          <th>Contoh Kalimat</th>
                        </tr>
                      </thead>
                      <tbody>
                        {item.kosakata.map((k, i) => (
                          <tr key={i}>
                            <td><strong>{k.istilah}</strong></td>
                            <td>{k.arti}</td>
                            <td>{k.contohKalimat}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>

                    {item.svgVisual && <SvgVisual config={item.svgVisual} />}

                    {item.gambar[0] && (
                      <figure style={{ textAlign: 'center', margin: '6pt 0' }}>
                        <img
                          src={item.gambar[0].file}
                          alt={item.gambar[0].alt}
                          referrerPolicy="no-referrer"
                          style={{ maxWidth: '52%', maxHeight: '45mm', objectFit: 'contain', height: 'auto', margin: '0 auto', border: '1px solid #888' }}
                        />
                        <figcaption style={{ fontSize: '9pt', marginTop: '3pt' }}>
                          {item.gambar[0].caption}
                        </figcaption>
                      </figure>
                    )}

                    <div className="print-avoid-break" style={{ border: '1.5px solid #000', padding: '7pt 10pt', margin: '8pt 0' }}>
                      <strong>KOTAK HAFALKAN (Poin Inti):</strong>
                      <ol style={{ margin: '4pt 0 0 18pt', padding: 0 }}>
                        {item.hafalkan.map((h, i) => (
                          <li key={i} style={{ marginBottom: '2pt' }}>{h}</li>
                        ))}
                      </ol>
                    </div>

                    <p style={{ fontSize: '10pt' }}>
                      <strong>Tahukah Kamu?</strong> {item.tahukahKamu}
                    </p>

                    <h3>Rangkuman</h3>
                    <ul style={{ margin: '2pt 0 6pt 18pt', padding: 0 }}>
                      {item.rangkuman.map((r, i) => (
                        <li key={i}>{r}</li>
                      ))}
                    </ul>

                    {Array.isArray(item.latihanMateri) && item.latihanMateri.length > 0 && (
                      <div style={{ marginTop: '8pt' }}>
                        <h3>Latihan Literasi &amp; Numerasi Materi (Gambar, Tabel &amp; Bacaan)</h3>
                        {item.latihanMateri.map((lm, lmi) => (
                          <div key={lm.id} className="print-avoid-break" style={{ border: '1px solid #666', padding: '5pt 8pt', marginBottom: '6pt', backgroundColor: 'rgba(250,250,250,0.72)' }}>
                            <div style={{ fontWeight: 700, marginBottom: '2pt' }}>
                              {lmi + 1}. {lm.judul} ({lm.tipe === 'gambar' ? 'Gambar' : lm.tipe === 'tabel' ? 'Tabel' : 'Bacaan'})
                            </div>
                            {lm.bacaan && (
                              <div style={{ fontSize: '9.5pt', marginBottom: '3pt', whiteSpace: 'pre-line' }}>
                                {lm.bacaan.teks}
                              </div>
                            )}
                            {lm.gambar && (
                              <div style={{ textAlign: 'center', margin: '3pt 0' }}>
                                <img
                                  src={lm.gambar.file}
                                  alt={lm.gambar.alt}
                                  referrerPolicy="no-referrer"
                                  style={{ maxWidth: '38%', maxHeight: '28mm', objectFit: 'contain', margin: '0 auto', border: '1px solid #888' }}
                                />
                              </div>
                            )}
                            {lm.svgVisual && <SvgVisual config={lm.svgVisual} compact />}
                            {lm.tabel && (
                              <table style={{ margin: '3pt 0', fontSize: '9pt' }}>
                                <thead>
                                  <tr>
                                    {lm.tabel.kolom.map((col, ci) => (
                                      <th key={ci}>{col}</th>
                                    ))}
                                  </tr>
                                </thead>
                                <tbody>
                                  {lm.tabel.baris.map((row, ri) => (
                                    <tr key={ri}>
                                      {row.map((cell, ci) => (
                                        <td key={ci}>{cell}</td>
                                      ))}
                                    </tr>
                                  ))}
                                </tbody>
                              </table>
                            )}
                            <div style={{ marginTop: '2pt' }}>{lm.pertanyaan}</div>
                            {sertakanKunci ? (
                              <div style={{ fontSize: '9.5pt', marginTop: '2pt' }}>
                                <strong>Kunci:</strong> {lm.jawaban}
                              </div>
                            ) : (
                              <>
                                <div className="print-answer-line" />
                                <div className="print-answer-line" />
                              </>
                            )}
                          </div>
                        ))}
                      </div>
                    )}

                    <div style={{ fontSize: '8.5pt', marginTop: '6pt' }}>
                      <strong>Sumber &amp; Rujukan:</strong>{' '}
                      {item.sumber
                        .filter((s) => s.jenis !== 'regulasi')
                        .map((s) => `${s.judul} (${s.penerbit}, ${s.tahun})`)
                        .join(' · ')}{' '}
                      — {item.modulPorong}.
                    </div>
                  </div>
                )}

                {/* PILIHAN GANDA SECTION */}
                {jenis === 'pilgan' && (
                  <div style={{ marginTop: '8pt' }}>
                    <p><em>Pilihlah satu jawaban yang paling benar (A, B, C, atau D)!</em></p>
                    {item.pilgan.map((q, qi) => (
                      <div key={q.id} className="print-avoid-break" style={{ marginBottom: '7pt' }}>
                        {q.bacaan && (
                          <div style={{ border: '1px solid #555', padding: '5pt 8pt', marginBottom: '4pt', fontSize: '9.5pt', backgroundColor: 'rgba(250,250,250,0.72)' }}>
                            {(q.bacaan.judul || q.bacaan.panjang) && (
                              <div style={{ marginBottom: '2pt' }}>
                                <strong>{q.bacaan.judul || 'Teks Bacaan'}</strong>
                                {q.bacaan.panjang && <span style={{ fontSize: '8pt' }}> (Bacaan Panjang)</span>}
                              </div>
                            )}
                            <div style={{ whiteSpace: 'pre-line', lineHeight: 1.4 }}>{q.bacaan.teks}</div>
                          </div>
                        )}
                        {q.gambar && (
                          <div style={{ textAlign: 'center', margin: '3pt 0' }}>
                            <img
                              src={q.gambar.file}
                              alt={q.gambar.alt}
                              referrerPolicy="no-referrer"
                              style={{ maxWidth: '42%', maxHeight: '32mm', objectFit: 'contain', margin: '0 auto', border: '1px solid #888' }}
                            />
                          </div>
                        )}
                        {q.svgVisual && <SvgVisual config={q.svgVisual} compact />}
                        {q.tabel && (
                          <table style={{ margin: '3pt 0', fontSize: '9pt' }}>
                            <thead>
                              <tr>
                                {q.tabel.kolom.map((col, ci) => (
                                  <th key={ci}>{col}</th>
                                ))}
                              </tr>
                            </thead>
                            <tbody>
                              {q.tabel.baris.map((row, ri) => (
                                <tr key={ri}>
                                  {row.map((cell, ci) => (
                                    <td key={ci}>{cell}</td>
                                  ))}
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        )}
                        <div>
                          <strong>{qi + 1}.</strong> {q.soal}
                        </div>
                        <div style={{ paddingLeft: '16pt', marginTop: '2pt' }}>
                          {(['A', 'B', 'C', 'D'] as ChoiceKey[]).map((k) => (
                            <div key={k}>
                              {k}. {q.pilihan[k]}
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* URAIAN SECTION */}
                {(jenis === 'uraian' || jenis === 'paket-hafalan') && (
                  <div className={jenis === 'paket-hafalan' ? 'print-page-break' : ''} style={{ marginTop: '8pt' }}>
                    <h2>Soal Uraian — Bab {item.babNo}.{item.subBabNo}: {item.subBabJudul} (Skor Maks. 100)</h2>
                    <p><em>Tutup materi terlebih dahulu, lalu jawablah pertanyaan berikut dengan menulis ulang memakai bahasamu sendiri!</em></p>
                    {item.uraian.map((u, ui) => (
                      <div key={u.id} className="print-avoid-break" style={{ marginBottom: '8pt' }}>
                        {u.bacaan && (
                          <div style={{ border: '1px solid #555', padding: '5pt 8pt', marginBottom: '4pt', fontSize: '9.5pt', backgroundColor: 'rgba(250,250,250,0.72)' }}>
                            {u.bacaan.judul && <div><strong>{u.bacaan.judul}</strong></div>}
                            <div style={{ whiteSpace: 'pre-line', lineHeight: 1.4 }}>{u.bacaan.teks}</div>
                          </div>
                        )}
                        {u.gambar && (
                          <div style={{ textAlign: 'center', margin: '3pt 0' }}>
                            <img
                              src={u.gambar.file}
                              alt={u.gambar.alt}
                              referrerPolicy="no-referrer"
                              style={{ maxWidth: '42%', maxHeight: '32mm', objectFit: 'contain', margin: '0 auto', border: '1px solid #888' }}
                            />
                          </div>
                        )}
                        {u.svgVisual && <SvgVisual config={u.svgVisual} compact />}
                        {u.tabel && (
                          <table style={{ margin: '3pt 0', fontSize: '9pt' }}>
                            <thead>
                              <tr>
                                {u.tabel.kolom.map((col, ci) => (
                                  <th key={ci}>{col}</th>
                                ))}
                              </tr>
                            </thead>
                            <tbody>
                              {u.tabel.baris.map((row, ri) => (
                                <tr key={ri}>
                                  {row.map((cell, ci) => (
                                    <td key={ci}>{cell}</td>
                                  ))}
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        )}
                        <div>
                          <strong>{ui + 1}.</strong> {u.soal} <span style={{ fontSize: '9.5pt' }}>(Skor: {u.skor})</span>
                        </div>
                        {Array.from({ length: u.barisJawaban }).map((_, li) => (
                          <div key={li} className="print-answer-line" />
                        ))}
                      </div>
                    ))}
                  </div>
                )}

                {/* LEMBAR TULIS ULANG MATERI */}
                {jenis === 'paket-hafalan' && sertakanTulisUlang && (
                  <div className="print-page-break">
                    <h2>Lembar Tulis Ulang Materi — Bab {item.babNo}.{item.subBabNo}: {item.subBabJudul}</h2>
                    <p style={{ fontSize: '10pt' }}>
                      <strong>Kata Kunci Pengingat:</strong>{' '}
                      {item.kosakata.map((k) => k.istilah).join(' · ')}
                    </p>
                    <p style={{ fontSize: '9.5pt' }}>
                      <em>Tuliskan kembali pengertian, contoh, dan poin hafalan yang kamu ingat tanpa melihat halaman materi!</em>
                    </p>
                    {Array.from({ length: 24 }).map((_, li) => (
                      <div key={li} className="print-answer-line" />
                    ))}
                  </div>
                )}

                {/* Anti-plagiarism Copyright Footer per Sub-Bab */}
                <div className="print-doc-footer">
                  <span>© {NAMA_LEMBAGA} (Porong, Sidoarjo) — Dilarang memplagiasi atau memperbanyak tanpa izin.</span>
                  <span>Bab {item.babNo}.{item.subBabNo} · {item.mapel}</span>
                </div>
              </div>
            ))}

            {/* OPTIONAL GABUNGAN URAIAN */}
            {jenis === 'paket-hafalan' && sertakanGabunganUraian && loadedItems.length > 1 && (
              <div className="print-page-break">
                <h1>GABUNGAN SOAL URAIAN ({activeMapel?.nama})</h1>
                {loadedItems.map((item) => (
                  <div key={`gab-${item.id}`} style={{ marginBottom: '10pt' }}>
                    <h3>Bab {item.babNo}.{item.subBabNo}: {item.subBabJudul}</h3>
                    {item.uraian.map((u, ui) => (
                      <div key={u.id} style={{ marginBottom: '4pt' }}>
                        {ui + 1}. {u.soal} ({u.skor} poin)
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            )}

            {/* KUNCI JAWABAN (SEPARATE FINAL PAGE — TEACHER ONLY) */}
            {sertakanKunci && jenis !== 'materi' && (
              <div className="print-page-break">
                <h1>KUNCI JAWABAN &amp; PEDOMAN PENSKORAN (KHUSUS GURU)</h1>
                {loadedItems.map((item) => (
                  <div key={`key-${item.id}`} style={{ marginBottom: '12pt' }}>
                    <h2>Bab {item.babNo}.{item.subBabNo}: {item.subBabJudul}</h2>
                    {jenis === 'pilgan' ? (
                      <>
                        <table>
                          <tbody>
                            {Array.from(
                              { length: Math.ceil(item.pilgan.length / 5) },
                              (_, rowIdx) => rowIdx * 5
                            ).map((start) => (
                              <tr key={start}>
                                {item.pilgan.slice(start, start + 5).map((q, j) => (
                                  <td key={q.id}>
                                    <strong>{start + j + 1}.</strong> {q.kunci}
                                  </td>
                                ))}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                        {sertakanPembahasan && (
                          <ol style={{ fontSize: '9.5pt', marginLeft: '16pt' }}>
                            {item.pilgan.map((q) => (
                              <li key={q.id}>
                                <strong>[{q.kunci}]</strong> {q.pembahasan}
                              </li>
                            ))}
                          </ol>
                        )}
                      </>
                    ) : (
                      <table>
                        <thead>
                          <tr>
                            <th style={{ width: '6%' }}>No</th>
                            <th style={{ width: '8%' }}>Skor</th>
                            <th style={{ width: '52%' }}>Kunci Jawaban</th>
                            <th>Pedoman Penskoran</th>
                          </tr>
                        </thead>
                        <tbody>
                          {item.uraian.map((u, ui) => (
                            <tr key={u.id}>
                              <td>{ui + 1}</td>
                              <td>{u.skor}</td>
                              <td>{u.kunci}</td>
                              <td>{u.pedoman}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
        </div>
      </div>
    </div>
  );
}
