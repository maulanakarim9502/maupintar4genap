export type AgamaPilihan = 'islam' | 'kristen' | 'katolik' | 'hindu' | 'buddha' | 'konghucu';

export type QuestionLevel = 'mudah' | 'sedang' | 'sulit';
export type ChoiceKey = 'A' | 'B' | 'C' | 'D';

export interface SumberRujukan {
  jenis: 'buku' | 'regulasi' | 'modul-lokal' | 'artikel';
  judul: string;
  penulis?: string;
  penerbit: string;
  tahun: number;
  halaman: string;
  url?: string;
}

export interface KosakataItem {
  istilah: string;
  arti: string;
  contohKalimat: string;
}

export interface GambarMeta {
  file: string;
  caption: string;
  alt: string;
  prompt: string;
  model: string;
  dibuatAI: boolean;
  statusCek: 'ok' | 'perlu-cek-guru';
}

export interface TabelMateri {
  judul: string;
  kolom: string[];
  baris: string[][];
}

export type CognitiveTag =
  | 'LOTS (C1-C2)'
  | 'MOTS (C3)'
  | 'HOTS (C4)'
  | 'HOTS (C5)'
  | 'HOTS (C6)';

export interface QuestionBacaan {
  judul?: string;
  teks: string;
  panjang?: boolean;
}

export interface QuestionGambar {
  file: string;
  alt: string;
  caption?: string;
}

export interface SvgVisualConfig {
  jenis:
    | 'grid-luas'
    | 'kubus-volume'
    | 'bangun-datar'
    | 'diagram-batang'
    | 'jam-analog'
    | 'piktogram'
    | 'pecahan';
  judul: string;
  keterangan: string;
  data: Record<string, unknown>;
}

export interface MateriSection {
  subjudul: string;
  paragraf: string[];
  poin?: string[];
  latihanSingkat?: {
    pertanyaan: string;
    jawaban: string;
  };
}

export interface PilganItem {
  id: string;
  indikator: string;
  soal: string;
  bacaan?: QuestionBacaan;
  tabel?: TabelMateri;
  gambar?: QuestionGambar;
  svgVisual?: SvgVisualConfig;
  pilihan: Record<ChoiceKey, string>;
  kunci: ChoiceKey;
  pembahasan: string;
  level: QuestionLevel;
  hots?: boolean;
  kognitif?: CognitiveTag;
}

export interface PublicPilganItem {
  id: string;
  indikator: string;
  soal: string;
  bacaan?: QuestionBacaan;
  tabel?: TabelMateri;
  gambar?: QuestionGambar;
  svgVisual?: SvgVisualConfig;
  pilihan: Record<ChoiceKey, string>;
  level: QuestionLevel;
  hots?: boolean;
  kognitif?: CognitiveTag;
}

export interface UraianItem {
  id: string;
  indikator: string;
  soal: string;
  bacaan?: QuestionBacaan;
  tabel?: TabelMateri;
  gambar?: QuestionGambar;
  svgVisual?: SvgVisualConfig;
  skor: number;
  barisJawaban: number;
  tulisKembali: boolean;
  kunci: string;
  pedoman: string;
  hots?: boolean;
  kognitif?: CognitiveTag;
}

export interface PublicUraianItem {
  id: string;
  indikator: string;
  soal: string;
  bacaan?: QuestionBacaan;
  tabel?: TabelMateri;
  gambar?: QuestionGambar;
  svgVisual?: SvgVisualConfig;
  skor: number;
  barisJawaban: number;
  tulisKembali: boolean;
  hots?: boolean;
  kognitif?: CognitiveTag;
}

export interface LatihanMateriItem {
  id: string;
  tipe: 'gambar' | 'tabel' | 'bacaan';
  judul: string;
  pertanyaan: string;
  jawaban: string;
  pembahasan?: string;
  bacaan?: QuestionBacaan;
  tabel?: TabelMateri;
  gambar?: QuestionGambar;
  svgVisual?: SvgVisualConfig;
}

export interface SubBabData {
  id: string;
  mapelSlug: string;
  mapel: string;
  babNo: number;
  babJudul: string;
  subBabNo: number;
  subBabJudul: string;
  verifikasi: boolean;
  modulPorong: string;
  cp: string[];
  atp: string[];
  sumber: SumberRujukan[];
  pemantik: string[];
  kosakata: KosakataItem[];
  pengertian: string;
  bacaanInti?: QuestionBacaan;
  contoh: string[];
  penjelasan: MateriSection[];
  tabel: TabelMateri;
  hafalkan: string[];
  tahukahKamu: string;
  rangkuman: string[];
  latihanMateri?: LatihanMateriItem[];
  gambar: GambarMeta[];
  svgVisual?: SvgVisualConfig;
  naskahPengantar: string;
  pilgan: PilganItem[];
  pilganCount?: number;
  uraian: UraianItem[];
}

export interface SubBabMeta {
  id: string;
  subBabNo: number;
  subBabJudul: string;
  halaman: string;
  cp: string;
  atp: string;
  jumlahPilgan: number;
  jumlahUraian: number;
  verifikasi: boolean;
  dataPath: string;
}

export interface BabMeta {
  babNo: number;
  babJudul: string;
  ikon: string;
  deskripsi: string;
  halaman: string;
  verifikasi: boolean;
  subBab: SubBabMeta[];
}

export interface MapelMeta {
  slug: string;
  nama: string;
  namaPendek: string;
  ikon: string;
  warnaBlok: string;
  warnaAksen: string;
  opsional?: boolean;
  agama?: AgamaPilihan;
  deskripsi: string;
  bukuUtama: string;
  bab: BabMeta[];
}

export interface KurikulumData {
  judul: string;
  jenjang: string;
  semester: string;
  kurikulum: string;
  regulasiCP: string;
  konteksLokal: string;
  catatanModulLokal: string;
  agamaTersedia: AgamaPilihan[];
  mapel: MapelMeta[];
}

export type ViolationType =
  | 'fullscreen_exit'
  | 'tab_switch'
  | 'window_blur'
  | 'split_screen'
  | 'copy_paste_attempt'
  | 'shortcut_blocked'
  | 'back_button'
  | 'devtools_attempt'
  | 'page_reload'
  | 'context_menu'
  | 'pointer_leave_burst';

export interface ExamViolation {
  id: string;
  waktu: string;
  jenis: ViolationType;
  keterangan: string;
  nomorSoal: number;
  bobotRisiko: number;
}

export interface QuestionTiming {
  questionId: string;
  totalMs: number;
  changes: number;
  answeredAt?: number;
}

export interface ActiveExamSession {
  sessionId: string;
  studentName: string;
  studentClass: string;
  mapelSlug: string;
  mapelNama: string;
  babNo: number;
  babJudul: string;
  subBabNo: number;
  subBabJudul: string;
  subBabId: string;
  attemptNumber: number;
  shuffleSeed: string;
  questionOrder: string[];
  optionMaps: Record<string, Record<ChoiceKey, ChoiceKey>>; // displayedKey -> originalKey
  answers: Record<string, ChoiceKey>;
  timings: Record<string, QuestionTiming>;
  currentIndex: number;
  startedAt: number;
  durationSec: number;
  violations: ExamViolation[];
  maxViolations: number;
  instantLockOnViolation: boolean;
  isLocked: boolean;
  lockReason?: string;
  mustReshuffleOnNext: boolean;
  aiRiskScore: number;
  aiFlags: string[];
}

export interface GradedQuestionDetail {
  id: string;
  soal: string;
  bacaan?: QuestionBacaan;
  tabel?: TabelMateri;
  gambar?: QuestionGambar;
  svgVisual?: SvgVisualConfig;
  pilihan: Record<ChoiceKey, string>;
  jawabanSiswa: ChoiceKey | null;
  kunci: ChoiceKey;
  benar: boolean;
  pembahasan: string;
  level: QuestionLevel;
  hots?: boolean;
  kognitif?: CognitiveTag;
  waktuDetik: number;
}

export interface IntegrityAnalysis {
  skorIntegritas: number; // 0-100 (higher = cleaner)
  skorRisiko: number; // 0-100 (higher = more risk)
  kategori: 'Wajar' | 'Perlu Perhatian' | 'Risiko Tinggi';
  ringkasan: string;
  temuan: string[];
  rekomendasiGuru: string;
  sumberAnalisis: 'gemini-ai' | 'heuristik-lokal';
  model?: string;
}

export interface ExamReport {
  id: string;
  sessionId: string;
  studentName: string;
  studentClass: string;
  mapelSlug: string;
  mapelNama: string;
  babNo: number;
  subBabNo: number;
  subBabJudul: string;
  subBabId: string;
  attemptNumber: number;
  submittedAt: string;
  durasiDetik: number;
  skor: number;
  benar: number;
  salah: number;
  kosong: number;
  totalSoal: number;
  bintang: 0 | 1 | 2 | 3;
  dihentikanPelanggaran: boolean;
  jumlahPelanggaran: number;
  violations: ExamViolation[];
  integrity: IntegrityAnalysis;
  details: GradedQuestionDetail[];
}

export interface StudentProgress {
  xp: number;
  materiDibaca: string[]; // subBabId[]
  hafalanDicentang: Record<string, number[]>; // subBabId -> indices
  bestScores: Record<string, { skor: number; bintang: 0 | 1 | 2 | 3; attempts: number }>;
  reshufflePending: Record<string, number>; // subBabId -> next attempt seed counter
}

export interface AppSettings {
  darkMode: boolean;
  fontSize: 'kecil' | 'sedang' | 'besar';
  voiceEnabled: boolean;
  voiceSpeed: 'lambat' | 'normal';
  sfxEnabled: boolean;
  examTimerMinutes: number;
  examMaxViolations: number;
  examInstantLock: boolean;
}

export type PrintDocType = 'materi' | 'pilgan' | 'uraian' | 'paket-hafalan';

export interface PrintConfig {
  mapelSlug: string;
  babNos: number[];
  subBabIds: string[];
  jenis: PrintDocType;
  sertakanKunci: boolean;
  sertakanPembahasan: boolean;
  sertakanTulisUlang: boolean;
  sertakanGabunganUraian: boolean;
  namaSekolah: string;
  tahunAjaran: string;
}

export interface SuaraData {
  namaPemandu: string;
  karakter: string;
  modelTTS: string;
  stylePrompt: string;
  sambutan: string[];
  caraBelajar: string[];
  layar: Record<string, string>;
  ujian: {
    aturan: string;
    pelanggaran: string;
    terkunci: string;
    selesaiTinggi: string;
    selesaiSedang: string;
    selesaiRendah: string;
  };
  subBab: Record<string, string>;
}
