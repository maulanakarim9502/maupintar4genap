import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  CheckSquare,
  Lightbulb,
  Lock,
  PenTool,
  Printer,
  ShieldCheck,
  Square,
  Star,
  Volume2,
  Loader2,
  Eye,
} from 'lucide-react';
import type {
  BabMeta,
  MapelMeta,
  PrintDocType,
  StudentProgress,
  SubBabData,
  UraianItem,
} from '../types';
import { SvgVisual } from './SvgVisual';
import { voiceGuide } from '../lib/voice';

interface ChapterViewProps {
  mapel: MapelMeta;
  bab: BabMeta;
  initialSubBabId?: string;
  progress: StudentProgress;
  fontSize: 'kecil' | 'sedang' | 'besar';
  teacherToken: string | null;
  onBack: () => void;
  onMarkRead: (subBabId: string) => void;
  onToggleHafalan: (subBabId: string, idx: number) => void;
  onStartExam: (subBabId: string, subBabNo: number, subBabJudul: string) => void;
  onRequestTeacherAuth: (afterAuth: (token: string) => void, desc?: string) => void;
  onOpenPrint: (mapelSlug: string, subBabIds: string[], jenis: PrintDocType) => void;
}

export function ChapterView({
  mapel,
  bab,
  initialSubBabId,
  progress,
  fontSize,
  teacherToken,
  onBack,
  onMarkRead,
  onToggleHafalan,
  onStartExam,
  onRequestTeacherAuth,
  onOpenPrint,
}: ChapterViewProps) {
  const [activeSubId, setActiveSubId] = useState(initialSubBabId || bab.subBab[0]?.id || '');
  const [tab, setTab] = useState<'materi' | 'uraian' | 'peta'>('materi');
  const [subData, setSubData] = useState<SubBabData | null>(null);
  const [teacherUraian, setTeacherUraian] = useState<UraianItem[] | null>(null);
  const [showKeys, setShowKeys] = useState(false);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState('');
  const [showMiniAnswer, setShowMiniAnswer] = useState<Record<number, boolean>>({});
  const [showLatihanAnswer, setShowLatihanAnswer] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!bab.subBab.some((s) => s.id === activeSubId)) {
      setActiveSubId(bab.subBab[0]?.id || '');
    }
  }, [bab, activeSubId]);

  // Fetch safe student sub-bab JSON from server (NO answer keys)
  useEffect(() => {
    if (!activeSubId) return;
    let cancelled = false;
    setLoading(true);
    setErr('');
    setTeacherUraian(null);
    setShowKeys(false);
    setShowMiniAnswer({});
    setShowLatihanAnswer({});

    fetch(`/api/subbab/${encodeURIComponent(activeSubId)}`)
      .then(async (r) => {
        const contentType = r.headers.get('content-type') || '';
        if (!contentType.includes('application/json')) {
          throw new Error(`Layanan materi server belum aktif (kode ${r.status}).`);
        }
        const d = await r.json();
        if (!r.ok) throw new Error(d.error || 'Gagal memuat materi.');
        return d as SubBabData;
      })
      .then((d) => {
        if (!cancelled) {
          setSubData(d);
          if (d.naskahPengantar) {
            voiceGuide.speak(d.naskahPengantar, `sub-${d.id}`);
          }
        }
      })
      .catch((e) => {
        if (!cancelled) setErr(e instanceof Error ? e.message : 'Gagal memuat materi.');
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [activeSubId]);

  async function fetchTeacherKeys(token: string) {
    if (!activeSubId) return;
    try {
      const res = await fetch(`/api/teacher/subbab/${encodeURIComponent(activeSubId)}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) return;
      const full = (await res.json()) as SubBabData;
      setTeacherUraian(full.uraian);
      setShowKeys(true);
    } catch {
      // ignore
    }
  }

  function handleToggleKeys() {
    if (showKeys) {
      setShowKeys(false);
      return;
    }
    if (teacherToken) {
      if (teacherUraian) setShowKeys(true);
      else fetchTeacherKeys(teacherToken);
    } else {
      onRequestTeacherAuth(
        (tok) => fetchTeacherKeys(tok),
        'Kunci jawaban dan pedoman penskoran uraian hanya dapat diakses dengan login Akun Google resmi guru (maulanakarim9502@gmail.com) atau Sandi Guru.'
      );
    }
  }

  function handlePrintClick(jenis: PrintDocType) {
    const ids = jenis === 'paket-hafalan' ? bab.subBab.map((s) => s.id) : [activeSubId];
    if (teacherToken) {
      onOpenPrint(mapel.slug, ids, jenis);
    } else {
      onRequestTeacherAuth(
        () => onOpenPrint(mapel.slug, ids, jenis),
        'Pusat cetak A4 dilindungi sandi guru agar lembar soal dan kunci tidak disalahgunakan.'
      );
    }
  }

  function handleReadAloud(mode: 'inti' | 'semua') {
    if (!subData) return;
    const queue: Array<{ text: string }> = [
      { text: `Materi ${subData.subBabJudul}.` },
      { text: `Pengertian: ${subData.pengertian}` },
      { text: `Contoh nyata: ${subData.contoh.slice(0, 3).join('. ')}` },
    ];
    if (mode === 'semua') {
      for (const sec of subData.penjelasan) {
        queue.push({ text: `${sec.subjudul}. ${sec.paragraf.join(' ')}` });
      }
    }
    queue.push({ text: `Sekarang ayo hafalkan poin penting berikut: ${subData.hafalkan.join('. ')}` });
    voiceGuide.speak(queue);
  }

  const proseSize =
    fontSize === 'kecil' ? 'text-sm' : fontSize === 'besar' ? 'text-lg leading-relaxed' : 'text-base leading-relaxed';

  const activeMeta = bab.subBab.find((s) => s.id === activeSubId) || bab.subBab[0];
  const checkedHafalan = progress.hafalanDicentang[activeSubId] || [];
  const isRead = progress.materiDibaca.includes(activeSubId);
  const best = progress.bestScores[activeSubId];

  return (
    <div className="space-y-5 pb-10">
      {/* Chapter Header */}
      <div className="paper-board p-5 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1.5 min-w-0 flex-1">
            <button
              type="button"
              onClick={onBack}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 dark:text-emerald-400 hover:underline mb-1"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Kembali ke Daftar Bab {mapel.namaPendek}</span>
            </button>
            <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
              {mapel.nama} · Bab {bab.babNo} · Hlm. {bab.halaman}
            </div>
            <h1 className="font-pixel text-lg sm:text-xl text-slate-900 dark:text-white text-balance">
              {bab.babJudul}
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-300">{bab.deskripsi}</p>
          </div>

          {best && (
            <div className="text-right shrink-0">
              <div className="flex justify-end gap-0.5">
                {[1, 2, 3].map((s) => (
                  <Star
                    key={s}
                    className={`h-5 w-5 ${
                      s <= best.bintang ? 'fill-amber-400 text-amber-600' : 'text-slate-300 dark:text-slate-600'
                    }`}
                  />
                ))}
              </div>
              <div className="mt-0.5 font-mono-num text-xs font-bold text-slate-700 dark:text-slate-300">
                Terbaik: {best.skor}/100
              </div>
            </div>
          )}
        </div>

        {/* Game-style Sub-Bab Hotbar */}
        <div className="mt-5 pt-4 border-t border-slate-200 dark:border-slate-700">
          <div className="text-xs font-bold text-slate-500 dark:text-slate-400 mb-2">
            Bilah Cepat Sub Bab (Hotbar):
          </div>
          <div className="grid gap-2 sm:grid-cols-2">
            {bab.subBab.map((s) => {
              const active = s.id === activeSubId;
              const sBest = progress.bestScores[s.id];
              const sRead = progress.materiDibaca.includes(s.id);
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => {
                    setActiveSubId(s.id);
                    setTab('materi');
                  }}
                  className={`flex items-center justify-between gap-3 rounded border-2 px-3.5 py-2.5 text-left transition-colors cursor-pointer ${
                    active
                      ? 'border-emerald-800 bg-emerald-700 text-white shadow-[0_2px_0_#14532d]'
                      : 'border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-800/70 text-slate-800 dark:text-slate-200 hover:border-emerald-500'
                  }`}
                >
                  <div className="min-w-0">
                    <div className={`text-[11px] font-mono-num font-bold ${active ? 'text-emerald-100' : 'text-slate-500 dark:text-slate-400'}`}>
                      Sub Bab {s.subBabNo} · {s.jumlahPilgan} PG · {s.jumlahUraian} Uraian
                    </div>
                    <div className="text-sm font-extrabold truncate">{s.subBabJudul}</div>
                  </div>
                  <div className="flex items-center gap-1 shrink-0 text-xs font-mono-num">
                    {sRead && <CheckCircle2 className={`h-4 w-4 ${active ? 'text-emerald-200' : 'text-emerald-600'}`} />}
                    {sBest && <span className="font-bold">{sBest.skor}</span>}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Action Tabs */}
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setTab('materi')}
            className={`btn-block text-xs ${tab === 'materi' ? 'btn-block-primary' : 'btn-block-stone'}`}
          >
            <BookOpen className="h-4 w-4" />
            <span>Materi &amp; Hafalan</span>
          </button>
          <button
            type="button"
            onClick={() => setTab('uraian')}
            className={`btn-block text-xs ${tab === 'uraian' ? 'btn-block-primary' : 'btn-block-stone'}`}
          >
            <PenTool className="h-4 w-4" />
            <span>Soal Uraian (10)</span>
          </button>
          <button
            type="button"
            onClick={() => setTab('peta')}
            className={`btn-block text-xs ${tab === 'peta' ? 'btn-block-primary' : 'btn-block-stone'}`}
          >
            <span>Peta Bab</span>
          </button>
          {activeMeta && (
            <button
              type="button"
              onClick={() => onStartExam(activeMeta.id, activeMeta.subBabNo, activeMeta.subBabJudul)}
              className="btn-block btn-block-amber text-xs"
            >
              <ShieldCheck className="h-4 w-4" />
              <span>Kerjakan PG (Ujian Aman)</span>
            </button>
          )}
          <button
            type="button"
            onClick={() => handlePrintClick('paket-hafalan')}
            className="btn-block btn-block-stone text-xs ml-auto"
          >
            <Printer className="h-4 w-4" />
            <span>Cetak (Guru)</span>
          </button>
        </div>
      </div>

      {/* Content Area */}
      {tab === 'peta' ? (
        <div className="paper-board p-6 space-y-4">
          <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
            Peta Bab {bab.babNo}: {bab.babJudul}
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm border-collapse">
              <thead>
                <tr className="border-b-2 border-slate-300 dark:border-slate-700 text-xs text-slate-600 dark:text-slate-400">
                  <th className="py-2 pr-4">Sub Bab</th>
                  <th className="py-2 pr-4">Tujuan Pembelajaran (TP)</th>
                  <th className="py-2">Halaman</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
                {bab.subBab.map((s) => (
                  <tr key={s.id}>
                    <td className="py-3 pr-4 font-bold text-slate-900 dark:text-white">
                      {s.subBabNo}. {s.subBabJudul}
                    </td>
                    <td className="py-3 pr-4 text-slate-700 dark:text-slate-300">{s.atp}</td>
                    <td className="py-3 font-mono-num text-xs text-slate-500 whitespace-nowrap">{s.halaman}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : loading || !subData ? (
        <div className="paper-board p-12 flex items-center justify-center gap-2 text-sm text-slate-600 dark:text-slate-400">
          <Loader2 className="h-5 w-5 animate-spin" />
          <span>{err || 'Memuat materi sub bab...'}</span>
        </div>
      ) : tab === 'materi' ? (
        <article className={`paper-board p-6 sm:p-8 space-y-7 ${proseSize}`}>
          {/* Top Sub-Bab Title + Voice Read Aloud Controls */}
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 dark:border-slate-700 pb-4">
            <div>
              <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                Sub Bab {subData.subBabNo} · Buku hlm. {subData.sumber[0]?.halaman} ·{' '}
                {subData.verifikasi ? 'Terverifikasi buku resmi' : 'Perlu verifikasi guru'}
              </div>
              <h2 className="mt-1 text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">
                {subData.subBabJudul}
              </h2>
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => handleReadAloud('inti')}
                className="btn-block btn-block-stone text-xs min-h-[36px] px-3"
              >
                <Volume2 className="h-3.5 w-3.5" />
                <span>Bacakan Inti</span>
              </button>
              <button
                type="button"
                onClick={() => handleReadAloud('semua')}
                className="btn-block btn-block-stone text-xs min-h-[36px] px-3"
              >
                <Volume2 className="h-3.5 w-3.5" />
                <span>Bacakan Semua</span>
              </button>
            </div>
          </div>

          {/* Tujuan Pembelajaran (TP) */}
          <section className="rounded-md border border-emerald-300 dark:border-emerald-800 bg-emerald-50/70 dark:bg-emerald-950/30 p-3.5 space-y-1 text-sm">
            <div className="text-xs font-extrabold uppercase tracking-wide text-emerald-800 dark:text-emerald-400">
              Tujuan Pembelajaran (TP)
            </div>
            <p className="text-slate-900 dark:text-slate-100 font-semibold leading-relaxed">
              {subData.atp[0]}
            </p>
          </section>

          {/* A. Pertanyaan Pemantik */}
          <section className="space-y-2">
            <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
              A. Pertanyaan Pemantik
            </h3>
            <ul className="list-disc pl-5 space-y-1 text-slate-700 dark:text-slate-300">
              {subData.pemantik.map((p, i) => (
                <li key={i}>{p}</li>
              ))}
            </ul>
          </section>

          {/* B. Ringkasan Materi Inti & Contoh Nyata */}
          <section className="rounded-md border-2 border-emerald-300 dark:border-emerald-800 bg-emerald-50/70 dark:bg-emerald-950/30 p-5 space-y-3">
            <h3 className="text-sm font-extrabold text-emerald-900 dark:text-emerald-300">
              B. Ringkasan Materi Inti &amp; Pengertian
            </h3>
            <p className="font-semibold text-slate-900 dark:text-slate-100">{subData.pengertian}</p>
            <div className="pt-2 border-t border-emerald-200 dark:border-emerald-800/70">
              <div className="text-xs font-extrabold text-emerald-900 dark:text-emerald-300 mb-1.5">
                Contoh Nyata (Rumah, Sekolah, &amp; Sidoarjo–Porong):
              </div>
              <ol className="list-decimal pl-5 space-y-1 text-sm text-slate-800 dark:text-slate-200">
                {subData.contoh.map((c, i) => (
                  <li key={i}>{c}</li>
                ))}
              </ol>
            </div>
          </section>

          {/* Bacaan Inti (Artikel Singkat Gaya Modul) */}
          {subData.bacaanInti && (
            <section className="rounded-md border border-sky-300 dark:border-sky-800 bg-sky-50/70 dark:bg-sky-950/30 p-4 space-y-1.5">
              <div className="text-xs font-extrabold uppercase tracking-wide text-sky-900 dark:text-sky-300">
                {subData.bacaanInti.judul || 'Bacaan Inti'}
              </div>
              <p className="text-sm text-slate-800 dark:text-slate-200 leading-relaxed">
                {subData.bacaanInti.teks}
              </p>
            </section>
          )}

          {/* Educational AI Illustration (Small-Medium) */}
          {subData.gambar[0] && (
            <figure className="rounded-md border border-slate-200 dark:border-slate-700 bg-white p-3 text-center">
              <img
                src={subData.gambar[0].file}
                alt={subData.gambar[0].alt}
                referrerPolicy="no-referrer"
                className="mx-auto max-h-52 sm:max-h-56 w-auto rounded object-contain"
              />
              <figcaption className="mt-2 text-xs text-slate-600">
                {subData.gambar[0].caption}
              </figcaption>
            </figure>
          )}

          {/* Precision SVG Visual (Math / Clock) */}
          {subData.svgVisual && <SvgVisual config={subData.svgVisual} />}

          {/* Penjelasan Rinci */}
          <section className="space-y-5">
            {subData.penjelasan.map((sec, idx) => (
              <div key={idx} className="space-y-2.5">
                <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">
                  {sec.subjudul}
                </h3>
                {sec.paragraf.map((p, j) => (
                  <p key={j} className="text-slate-800 dark:text-slate-200">
                    {p}
                  </p>
                ))}
                {sec.poin && (
                  <ul className="list-disc pl-5 space-y-1 text-slate-800 dark:text-slate-200">
                    {sec.poin.map((pt, k) => (
                      <li key={k}>{pt}</li>
                    ))}
                  </ul>
                )}
                {sec.latihanSingkat && (
                  <div className="mt-3 rounded border border-sky-200 dark:border-sky-800 bg-sky-50/70 dark:bg-sky-950/30 p-4 text-sm">
                    <div className="font-bold text-sky-900 dark:text-sky-200">
                      Coba Jawab Singkat: {sec.latihanSingkat.pertanyaan}
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        setShowMiniAnswer((prev) => ({ ...prev, [idx]: !prev[idx] }))
                      }
                      className="mt-2 inline-flex items-center gap-1 text-xs font-bold text-sky-700 dark:text-sky-400 hover:underline"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      <span>{showMiniAnswer[idx] ? 'Sembunyikan jawaban' : 'Lihat jawaban'}</span>
                    </button>
                    {showMiniAnswer[idx] && (
                      <p className="mt-1.5 font-semibold text-slate-900 dark:text-slate-100">
                        {sec.latihanSingkat.jawaban}
                      </p>
                    )}
                  </div>
                )}
              </div>
            ))}
          </section>

          {/* Tabel Ringkasan */}
          <section className="space-y-2">
            <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
              {subData.tabel.judul}
            </h3>
            <div className="overflow-x-auto rounded border border-slate-300 dark:border-slate-700">
              <table className="w-full text-left text-sm border-collapse">
                <thead className="bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-slate-100">
                  <tr>
                    {subData.tabel.kolom.map((col, i) => (
                      <th key={i} className="border-b border-slate-300 dark:border-slate-700 px-3.5 py-2.5 font-bold">
                        {col}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
                  {subData.tabel.baris.map((row, r) => (
                    <tr key={r} className="bg-white dark:bg-slate-900/40">
                      {row.map((cell, c) => (
                        <td key={c} className="px-3.5 py-2.5 text-slate-800 dark:text-slate-200">
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Kata Kunci / Kosakata */}
          <section className="space-y-2">
            <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
              Kata Kunci / Kosakata Penting
            </h3>
            <div className="overflow-x-auto rounded border border-slate-300 dark:border-slate-700">
              <table className="w-full text-left text-sm border-collapse">
                <thead className="bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-slate-100">
                  <tr>
                    <th className="border-b border-slate-300 dark:border-slate-700 px-3.5 py-2 font-bold">Istilah</th>
                    <th className="border-b border-slate-300 dark:border-slate-700 px-3.5 py-2 font-bold">Arti Sederhana</th>
                    <th className="border-b border-slate-300 dark:border-slate-700 px-3.5 py-2 font-bold">Contoh Kalimat</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
                  {subData.kosakata.map((k, i) => (
                    <tr key={i}>
                      <td className="px-3.5 py-2 font-bold text-slate-900 dark:text-white whitespace-nowrap">{k.istilah}</td>
                      <td className="px-3.5 py-2 text-slate-700 dark:text-slate-300">{k.arti}</td>
                      <td className="px-3.5 py-2 text-slate-600 dark:text-slate-400 italic">{k.contohKalimat}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* INTERACTIVE KOTAK HAFALKAN */}
          <section className="rounded-md border-2 border-amber-400 dark:border-amber-700 bg-amber-50/80 dark:bg-amber-950/30 p-5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-base font-extrabold text-amber-950 dark:text-amber-200">
                Kotak Hafalkan — Centang yang Sudah Kamu Hafal!
              </h3>
              <span className="font-mono-num text-xs font-bold text-amber-900 dark:text-amber-300">
                {checkedHafalan.length}/{subData.hafalkan.length} dihafal
              </span>
            </div>
            <div className="space-y-2">
              {subData.hafalkan.map((h, i) => {
                const done = checkedHafalan.includes(i);
                return (
                  <button
                    key={i}
                    type="button"
                    onClick={() => onToggleHafalan(subData.id, i)}
                    className={`w-full flex items-start gap-2.5 rounded border px-3 py-2 text-left text-sm transition-colors cursor-pointer ${
                      done
                        ? 'border-emerald-400 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-950 dark:text-emerald-200 line-through decoration-emerald-600/60'
                        : 'border-amber-200 dark:border-amber-800 bg-white dark:bg-slate-900/60 text-slate-900 dark:text-slate-100 hover:border-amber-500'
                    }`}
                  >
                    {done ? (
                      <CheckSquare className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                    ) : (
                      <Square className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
                    )}
                    <span>{h}</span>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Tahukah Kamu */}
          <section className="rounded-md border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/50 p-4 flex items-start gap-3 text-sm">
            <Lightbulb className="h-5 w-5 text-amber-500 shrink-0 mt-0.5" />
            <div>
              <span className="font-extrabold text-slate-900 dark:text-white mr-1">Tahukah Kamu?</span>
              <span className="text-slate-700 dark:text-slate-300">{subData.tahukahKamu}</span>
            </div>
          </section>

          {/* Rangkuman */}
          <section className="space-y-2">
            <h3 className="text-base font-extrabold text-slate-900 dark:text-white">Rangkuman</h3>
            <ul className="list-disc pl-5 space-y-1 text-slate-800 dark:text-slate-200">
              {subData.rangkuman.map((r, i) => (
                <li key={i}>{r}</li>
              ))}
            </ul>
          </section>

          {/* Latihan Literasi & Numerasi Inside Materi (Gambar, Tabel, Bacaan) */}
          {Array.isArray(subData.latihanMateri) && subData.latihanMateri.length > 0 && (
            <section className="rounded-md border-2 border-sky-300 dark:border-sky-800 bg-sky-50/60 dark:bg-sky-950/25 p-5 space-y-4">
              <div>
                <h3 className="text-base font-extrabold text-sky-950 dark:text-sky-200">
                  Latihan Literasi &amp; Numerasi Materi (Gambar, Tabel &amp; Bacaan)
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  Jawablah ketiga soal pemahaman gambar, tabel, dan teks bacaan berikut sebelum masuk ke soal uraian dan ujian.
                </p>
              </div>
              <div className="space-y-4">
                {subData.latihanMateri.map((lm, lIdx) => {
                  const revealed = Boolean(showLatihanAnswer[lm.id]);
                  const tipeLabel =
                    lm.tipe === 'gambar'
                      ? 'Soal Gambar'
                      : lm.tipe === 'tabel'
                      ? 'Soal Tabel Numerasi'
                      : 'Soal Bacaan Literasi';
                  return (
                    <div
                      key={lm.id}
                      className="rounded border border-sky-200 dark:border-sky-800 bg-white dark:bg-slate-900/70 p-4 space-y-3 text-sm"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-extrabold text-sky-900 dark:text-sky-300">
                          {lIdx + 1}. {lm.judul}
                        </span>
                        <span className="rounded bg-sky-100 dark:bg-sky-900/70 px-2 py-0.5 text-[11px] font-bold text-sky-800 dark:text-sky-200">
                          {tipeLabel}
                        </span>
                      </div>

                      {lm.bacaan && (
                        <div className="rounded border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 p-3 text-xs sm:text-sm space-y-1">
                          {lm.bacaan.judul && (
                            <div className="font-bold text-slate-900 dark:text-white">{lm.bacaan.judul}</div>
                          )}
                          <p className="text-slate-700 dark:text-slate-300 leading-relaxed whitespace-pre-line">
                            {lm.bacaan.teks}
                          </p>
                        </div>
                      )}

                      {lm.gambar && (
                        <figure className="rounded border border-slate-200 dark:border-slate-700 bg-white p-2 text-center">
                          <img
                            src={lm.gambar.file}
                            alt={lm.gambar.alt}
                            referrerPolicy="no-referrer"
                            className="mx-auto max-h-40 w-auto rounded object-contain"
                          />
                          {lm.gambar.caption && (
                            <figcaption className="mt-1 text-[11px] text-slate-600">{lm.gambar.caption}</figcaption>
                          )}
                        </figure>
                      )}

                      {lm.svgVisual && <SvgVisual config={lm.svgVisual} compact />}

                      {lm.tabel && (
                        <div className="overflow-x-auto rounded border border-slate-300 dark:border-slate-700">
                          <div className="bg-slate-100 dark:bg-slate-800 px-3 py-1.5 text-xs font-extrabold text-slate-800 dark:text-slate-200">
                            {lm.tabel.judul}
                          </div>
                          <table className="w-full text-left text-xs border-collapse">
                            <thead>
                              <tr className="border-b border-slate-200 dark:border-slate-700">
                                {lm.tabel.kolom.map((col, ci) => (
                                  <th key={ci} className="px-2.5 py-1.5 font-bold text-slate-700 dark:text-slate-200">
                                    {col}
                                  </th>
                                ))}
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
                              {lm.tabel.baris.map((row, ri) => (
                                <tr key={ri}>
                                  {row.map((cell, ci) => (
                                    <td key={ci} className="px-2.5 py-1.5 text-slate-700 dark:text-slate-300">
                                      {cell}
                                    </td>
                                  ))}
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      )}

                      <p className="font-bold text-slate-900 dark:text-white">{lm.pertanyaan}</p>

                      <button
                        type="button"
                        onClick={() =>
                          setShowLatihanAnswer((prev) => ({ ...prev, [lm.id]: !prev[lm.id] }))
                        }
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-sky-700 dark:text-sky-400 hover:underline cursor-pointer"
                      >
                        <Eye className="h-3.5 w-3.5" />
                        <span>{revealed ? 'Sembunyikan Jawaban & Pembahasan' : 'Lihat Jawaban & Pembahasan'}</span>
                      </button>

                      {revealed && (
                        <div className="rounded border border-emerald-300 dark:border-emerald-800 bg-emerald-50/80 dark:bg-emerald-950/40 p-3 text-xs space-y-1 text-emerald-950 dark:text-emerald-200">
                          <div>
                            <strong>Jawaban:</strong> {lm.jawaban}
                          </div>
                          {lm.pembahasan && (
                            <div>
                              <strong>Pembahasan:</strong> {lm.pembahasan}
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          {/* Sumber & Rujukan (Buku Paket, Modul Lokal SIBER, & Artikel Pendukung — tanpa CP/Regulasi) */}
          <section className="border-t border-slate-200 dark:border-slate-700 pt-4 text-xs text-slate-600 dark:text-slate-400 space-y-1">
            <div className="font-bold text-slate-800 dark:text-slate-200">Sumber &amp; Rujukan Materi:</div>
            {subData.sumber
              .filter((s) => s.jenis !== 'regulasi')
              .map((s, i) => (
                <div key={i}>
                  • {s.judul} — {s.penerbit} ({s.tahun}), {s.halaman}.
                </div>
              ))}
          </section>

          {/* Bottom Completion & Next Step Actions */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-200 dark:border-slate-700">
            <button
              type="button"
              onClick={() => onMarkRead(subData.id)}
              className={`btn-block text-sm ${isRead ? 'btn-block-stone' : 'btn-block-primary'}`}
            >
              <CheckCircle2 className="h-4 w-4" />
              <span>{isRead ? 'Sudah Selesai Dibaca (+25 XP)' : 'Tandai Selesai Dibaca'}</span>
            </button>
            <div className="flex flex-wrap gap-2">
              <button type="button" onClick={() => setTab('uraian')} className="btn-block btn-block-stone text-sm">
                <PenTool className="h-4 w-4" />
                <span>Lihat 10 Soal Uraian</span>
              </button>
              <button
                type="button"
                onClick={() => onStartExam(subData.id, subData.subBabNo, subData.subBabJudul)}
                className="btn-block btn-block-amber text-sm"
              >
                <ShieldCheck className="h-4 w-4" />
                <span>Mulai Ujian Aman ({subData.pilganCount || 25} PG)</span>
              </button>
            </div>
          </div>
        </article>
      ) : (
        /* URAIAN TAB */
        <div className="paper-board p-6 sm:p-8 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-700 pb-4">
            <div>
              <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
                10 Soal Uraian — Hafalan &amp; Tulis Ulang
              </h2>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                Total skor 100 · Tutup materi lalu tulis ulang jawabannya di buku tulis atau lembar cetak A4.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <button type="button" onClick={handleToggleKeys} className="btn-block btn-block-stone text-xs">
                <Lock className="h-3.5 w-3.5" />
                <span>{showKeys ? 'Sembunyikan Kunci' : 'Kunci Jawaban (Guru)'}</span>
              </button>
              <button
                type="button"
                onClick={() => handlePrintClick('uraian')}
                className="btn-block btn-block-primary text-xs"
              >
                <Printer className="h-3.5 w-3.5" />
                <span>Cetak Uraian A4</span>
              </button>
            </div>
          </div>

          <div className="space-y-4">
            {subData.uraian.map((u, idx) => {
              const tItem = teacherUraian?.[idx];
              return (
                <div
                  key={u.id}
                  className="rounded border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-900/40 p-4 space-y-2"
                >
                  <div className="flex items-start justify-between gap-3">
                    <p className="text-sm sm:text-base font-bold text-slate-900 dark:text-white">
                      {idx + 1}. {u.soal}
                    </p>
                    <span className="font-mono-num text-xs font-bold text-slate-500 whitespace-nowrap shrink-0">
                      Skor {u.skor}
                    </span>
                  </div>
                  {u.bacaan && (
                    <div className="rounded border border-sky-200 dark:border-sky-800 bg-sky-50/70 dark:bg-sky-950/30 p-3 text-xs sm:text-sm text-slate-800 dark:text-slate-200 space-y-1">
                      {u.bacaan.judul && (
                        <div className="font-extrabold text-sky-900 dark:text-sky-300">
                          {u.bacaan.judul}
                        </div>
                      )}
                      <p className="leading-relaxed whitespace-pre-line">{u.bacaan.teks}</p>
                    </div>
                  )}
                  {u.gambar && (
                    <figure className="rounded border border-slate-200 dark:border-slate-700 bg-white p-2 text-center">
                      <img
                        src={u.gambar.file}
                        alt={u.gambar.alt}
                        referrerPolicy="no-referrer"
                        className="mx-auto max-h-40 w-auto rounded object-contain"
                      />
                      {u.gambar.caption && (
                        <figcaption className="mt-1 text-[11px] text-slate-600">{u.gambar.caption}</figcaption>
                      )}
                    </figure>
                  )}
                  {u.svgVisual && <SvgVisual config={u.svgVisual} compact />}
                  {u.tabel && (
                    <div className="overflow-x-auto rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900">
                      <div className="bg-slate-100 dark:bg-slate-800 px-3 py-1.5 text-xs font-extrabold text-slate-800 dark:text-slate-200">
                        {u.tabel.judul}
                      </div>
                      <table className="w-full text-left text-xs border-collapse">
                        <thead>
                          <tr className="border-b border-slate-200 dark:border-slate-700">
                            {u.tabel.kolom.map((c, ci) => (
                              <th key={ci} className="px-2.5 py-1.5 font-bold text-slate-700 dark:text-slate-200">{c}</th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
                          {u.tabel.baris.map((r, ri) => (
                            <tr key={ri}>
                              {r.map((cell, ci) => (
                                <td key={ci} className="px-2.5 py-1.5 text-slate-700 dark:text-slate-300">{cell}</td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    {u.tulisKembali ? 'Latihan tulis ulang hafalan' : 'Penerapan / penalaran'}
                    {u.hots ? ` · ${u.kognitif || 'HOTS'}` : ''} · Ruang cetak:{' '}
                    {u.barisJawaban} baris
                  </div>

                  {showKeys && tItem && (
                    <div className="mt-2 rounded border border-emerald-300 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/40 p-3 text-xs space-y-1 text-emerald-950 dark:text-emerald-200">
                      <div>
                        <strong>Kunci Jawaban:</strong> {tItem.kunci}
                      </div>
                      <div>
                        <strong>Pedoman Skor:</strong> {tItem.pedoman}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
