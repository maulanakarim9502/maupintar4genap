# Dunia Belajar Kotak — SD/MI Kelas IV Semester Genap

Aplikasi belajar interaktif dan **Mode Ujian Aman (Lockdown)** untuk siswa SD/MI Kelas IV Semester Genap (Kurikulum Merdeka Fase B, konteks Kecamatan Porong, Kabupaten Sidoarjo) oleh **MauPintar Bimbingan Belajar**.

## Fitur Utama
- **9 Mata Pelajaran Lengkap (37 Bab, 74 Sub Bab)**: PAI & Budi Pekerti (Islam, struktur siap agama lain), Pendidikan Pancasila, Bahasa Indonesia, Matematika, IPAS, PJOK, Seni Rupa (Unit 7–12), Bahasa Inggris (opsional), dan Muatan Lokal Bahasa Jawa (*Tantri Basa*).
- **1.480 Soal Pilihan Ganda & 740 Soal Uraian**: 20 PG (sebaran kunci A/B/C/D seimbang, dinilai di server) dan 10 uraian (skor 100, minimal 6 soal *tulis kembali*) per sub bab, bergaya modul pendamping siswa (*Sigap Belajar / SIBER*) selaras SIBI Kemendikbudristek & BSKAP No. 032/H/KR/2024.
- **Mode Ujian Aman & Lockdown Ketat**:
  - Layar penuh wajib (Fullscreen API), Screen Wake Lock, jebakan tombol Back, blokir klik kanan/seleksi/salin-tempel/pintasan/DevTools, watermark nama siswa, dan sesi tahan refresh.
  - Kunci otomatis saat terjadi pelanggaran (pindah tab, blur, keluar fullscreen, split-screen, refresh, tombol terlarang) dan otomatis mengacak ulang soal serta pilihan jawaban untuk pengerjaan berikutnya.
  - Kunci jawaban tidak pernah dikirim ke browser selama ujian aktif; penilaian dilakukan di server (`/api/exam/submit`).
- **Deteksi Kecurangan Berbasis AI**: Pemantauan perilaku layar & tempo menjawab secara real-time, diperkuat analisis laporan integritas server-side menggunakan **Gemini AI**.
- **Pusat Cetak A4 & Anti-Plagiasi (Khusus Guru)**: Dilindungi kata sandi guru yang diverifikasi di server (tidak pernah ditampilkan di antarmuka). Dilengkapi **logo resmi dan watermark anti-plagiasi MauPintar** pada kop, tiap halaman A4, serta catatan hak cipta. Mendukung *Materi Lengkap*, *Soal PG*, *Soal Uraian*, *Paket Belajar Hafalan* (dengan lembar *Tulis Ulang Materi*), serta *Laporan Ujian* dalam format A4 Times New Roman 11 pt.
- **Pemandu Suara MauPintar**: Menyala setelah ketukan awal pengguna, dilengkapi subtitle, kontrol putar/jeda/ulangi/kecepatan, dan otomatis dibisukan saat ujian berlangsung.

## Perintah Penting
```bash
# Menjalankan server pengembangan (Express + Vite, port 3000)
npm run dev

# Membangun ulang seluruh berkas JSON kurikulum
node scripts/build-data.mjs

# Validasi mutu otomatis (Bagian 12)
npm run validate

# Build produksi
npm run build

# (Opsional) Generate gambar unik per sub bab via Gemini Nano Banana
node scripts/generate-images.mjs

# (Opsional) Generate audio WAV prarekam MauPintar via Gemini TTS
node scripts/generate-audio.mjs
```

## Asumsi Bawaan (Bagian 0.1)
- Agama default: Islam (struktur siap untuk Kristen, Katolik, Hindu, Buddha, Konghucu).
- Bahasa Inggris dan Muatan Lokal Bahasa Jawa: dimasukkan.
- Laporan ujian tersimpan lokal (`localStorage`) dengan ekspor CSV dan cetak A4.
- Variabel lingkungan `TEACHER_PASSCODE` (opsional) dapat diatur di **Settings > Secrets** untuk menimpa hash sandi guru server.

## Keterbukaan Batas Teknis Browser
Browser web tidak dapat memblokir tombol Home fisik, notifikasi OS, atau perangkat kedua. Untuk penguncian tingkat perangkat penuh selama ujian di kelas, aktifkan **Screen Pinning / Sematkan Layar** (Android) + **Jangan Ganggu (DND)**, **Guided Access** (iPad/iPhone), atau **Mode Kiosk / Safe Exam Browser** di bawah pengawasan guru.
