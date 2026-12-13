export const NAMA_APLIKASI = 'Dunia Belajar Kotak';
export const NAMA_PEMANDU = 'MauPintar';
export const NAMA_LEMBAGA = 'MauPintar Bimbingan Belajar';
export const KONTEKS_DAERAH = 'Kecamatan Porong, Kabupaten Sidoarjo';
export const LOGO_URL = '/assets/aistudio/logo_maupintar_282e2273.png';
export const REGULASI_CP = 'Keputusan Kepala BSKAP No. 032/H/KR/2024 (Fase B — SD/MI Kelas IV Semester Genap)';

export const STORAGE_KEYS = {
  PROGRESS: 'dbk_k4_progress_v1',
  SETTINGS: 'dbk_k4_settings_v1',
  ACTIVE_EXAM: 'dbk_k4_active_exam_v1',
  EXAM_REPORTS: 'dbk_k4_exam_reports_v1',
  STUDENT_PROFILE: 'dbk_k4_student_profile_v1',
} as const;

export const DEFAULT_SETTINGS = {
  darkMode: false,
  fontSize: 'sedang' as const,
  voiceEnabled: true,
  voiceSpeed: 'normal' as const,
  sfxEnabled: true,
  examTimerMinutes: 30,
  examMaxViolations: 3,
  examInstantLock: true,
};

export const ILLUSTRATION_ASSETS = {
  sidoarjo: '/src/assets/images/ilustrasi_sidoarjo_ipas_1796682025840.jpg',
  gotongRoyong: '/src/assets/images/ilustrasi_gotong_royong_1796682027101.jpg',
  pasar: '/src/assets/images/ilustrasi_pasar_ekonomi_1796682027610.jpg',
  ibadah: '/src/assets/images/ilustrasi_ibadah_santun_1796682029518.jpg',
  seni: '/src/assets/images/ilustrasi_seni_budaya_1796682030358.jpg',
  pjok: '/src/assets/images/ilustrasi_olahraga_pjok_1796682031305.jpg',
  matematika: '/src/assets/images/ilustrasi_matematika_geometri_1796989399192.jpg',
  inggris: '/src/assets/images/ilustrasi_inggris_aktivitas_1796989399247.jpg',
  jawaBudaya: '/src/assets/images/ilustrasi_aksara_jawa_budaya_1796989399474.jpg',
  lingkungan: '/src/assets/images/ilustrasi_pahlawan_lingkungan_1796989399779.jpg',
  btqMengaji: '/src/assets/images/ilustrasi_btq_mengaji_1797153992759.jpg',
  pecahanPizza: '/src/assets/images/ilustrasi_pecahan_pizza_1797153994353.jpg',
  seniMusikTari: '/src/assets/images/ilustrasi_seni_musik_tari_1797153993325.jpg',
  sejarahCandiEkonomi: '/src/assets/images/ilustrasi_sejarah_candi_ekonomi_1797153995075.jpg',
  literasiUangKoperasi: '/src/assets/images/ilustrasi_literasi_uang_koperasi_1797153993553.jpg',
  menulisArabRapi: '/src/assets/images/ilustrasi_menulis_arab_rapi_1797153995077.jpg',
} as const;
