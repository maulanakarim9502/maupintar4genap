import type { ExamViolation, IntegrityAnalysis, QuestionTiming } from '../types';

export function computeLocalIntegrity(params: {
  violations: ExamViolation[];
  timings: Record<string, QuestionTiming>;
  totalSoal: number;
  durasiDetik: number;
  skor?: number;
}): IntegrityAnalysis {
  const { violations, timings, totalSoal, durasiDetik, skor } = params;
  const timingList = Object.values(timings);
  const fastCount = timingList.filter((t) => t.answeredAt && t.totalMs > 0 && t.totalMs < 2500).length;
  const totalChanges = timingList.reduce((acc, t) => acc + (t.changes || 0), 0);
  const avgSec = totalSoal > 0 ? durasiDetik / totalSoal : 0;

  let risk = 0;
  const temuan: string[] = [];

  for (const v of violations) {
    risk += v.bobotRisiko;
  }

  if (violations.length > 0) {
    const counts: Record<string, number> = {};
    for (const v of violations) counts[v.jenis] = (counts[v.jenis] || 0) + 1;
    temuan.push(`Tercatat ${violations.length} pelanggaran layar/fokus (${Object.entries(counts).map(([k, n]) => `${k}: ${n}×`).join(', ')}).`);
  } else {
    temuan.push('Tidak ada pelanggaran perpindahan tab, keluar layar penuh, atau tombol terlarang.');
  }

  if (fastCount >= 6) {
    risk += Math.min(30, fastCount * 3);
    temuan.push(`${fastCount} dari ${totalSoal} soal dijawab sangat cepat (< 2,5 detik per soal).`);
  } else if (fastCount >= 3) {
    risk += 8;
    temuan.push(`Ada ${fastCount} soal yang dijawab cukup cepat (< 2,5 detik).`);
  }

  if (durasiDetik > 0 && avgSec < 4 && totalSoal >= 10) {
    risk += 18;
    temuan.push(`Rata-rata waktu jawab hanya ${avgSec.toFixed(1)} detik/soal (indikasi menebak cepat).`);
  } else if (durasiDetik > 0) {
    temuan.push(`Tempo pengerjaan rata-rata ${avgSec.toFixed(1)} detik/soal (durasi ${Math.floor(durasiDetik / 60)}m ${durasiDetik % 60}d).`);
  }

  if (typeof skor === 'number' && skor >= 90 && fastCount >= 8) {
    risk += 15;
    temuan.push('Skor sangat tinggi disertai banyak jawaban instan; disarankan konfirmasi lisan singkat.');
  }

  if (totalChanges > totalSoal * 2) {
    risk += 6;
    temuan.push(`Siswa mengubah pilihan jawaban sebanyak ${totalChanges} kali.`);
  }

  const boundedRisk = Math.max(0, Math.min(100, Math.round(risk)));
  const kategori: IntegrityAnalysis['kategori'] =
    boundedRisk >= 60 ? 'Risiko Tinggi' : boundedRisk >= 25 ? 'Perlu Perhatian' : 'Wajar';

  const ringkasan =
    kategori === 'Wajar'
      ? 'Pola pengerjaan ujian tampak wajar, fokus terjaga di layar penuh, dan tempo membaca normal.'
      : kategori === 'Perlu Perhatian'
      ? 'Terdapat beberapa anomali fokus atau kecepatan menjawab yang perlu dikonfirmasi secara bijak oleh guru.'
      : 'Terdeteksi pelanggaran berulang atau pola pengerjaan tidak wajar; disarankan evaluasi ulang dengan soal teracak.';

  const rekomendasiGuru =
    kategori === 'Wajar'
      ? 'Apresiasi kejujuran siswa dan bahas soal yang masih keliru bersama.'
      : kategori === 'Perlu Perhatian'
      ? 'Tanyakan secara ramah 2–3 soal lisan kepada siswa untuk memastikan pemahaman materi.'
      : 'Lakukan ujian ulang dalam pengawasan langsung guru dengan soal yang telah diacak ulang oleh sistem.';

  return {
    skorRisiko: boundedRisk,
    skorIntegritas: 100 - boundedRisk,
    kategori,
    ringkasan,
    temuan,
    rekomendasiGuru,
    sumberAnalisis: 'heuristik-lokal',
  };
}

export async function requestGeminiIntegrity(params: {
  mapelNama: string;
  subBabJudul: string;
  skor: number;
  durasiDetik: number;
  totalSoal: number;
  violations: ExamViolation[];
  timings: Record<string, QuestionTiming>;
  localRiskScore: number;
}): Promise<IntegrityAnalysis> {
  const timingList = Object.values(params.timings);
  const fastAnswersCount = timingList.filter((t) => t.answeredAt && t.totalMs > 0 && t.totalMs < 3000).length;
  const answerChangesCount = timingList.reduce((acc, t) => acc + (t.changes || 0), 0);
  const avgSecPerQuestion = params.totalSoal > 0 ? params.durasiDetik / params.totalSoal : 0;

  const res = await fetch('/api/ai/analyze-integrity', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      mapelNama: params.mapelNama,
      subBabJudul: params.subBabJudul,
      skor: params.skor,
      durasiDetik: params.durasiDetik,
      totalSoal: params.totalSoal,
      violations: params.violations,
      avgSecPerQuestion,
      fastAnswersCount,
      answerChangesCount,
      localRiskScore: params.localRiskScore,
    }),
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({ error: 'Gagal menghubungi server AI.' }));
    throw new Error(err.error || 'Analisis AI gagal.');
  }

  return res.json();
}
