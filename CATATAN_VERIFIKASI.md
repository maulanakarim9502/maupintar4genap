# Catatan Verifikasi Kurikulum & Sumber — Dunia Belajar Kotak (Kelas IV Semester Genap)

## 1. Acuan Regulasi & Kurikulum
- **Kurikulum**: Kurikulum Merdeka, Fase B (SD/MI Kelas IV), Semester Genap (II).
- **Regulasi CP**: Keputusan Kepala BSKAP No. 032/H/KR/2024 tentang Capaian Pembelajaran pada Pendidikan Anak Usia Dini, Jenjang Pendidikan Dasar, dan Jenjang Pendidikan Menengah pada Kurikulum Merdeka.
- **Konteks Lokal**: Kecamatan Porong, Kabupaten Sidoarjo, Provinsi Jawa Timur (Sungai Porong, Candi Pari & Candi Sumur, tambak bandeng & udang, kerupuk udang, petis, Batik Jetis, kerajinan kulit Tanggulangin, julukan Kota Delta).

## 2. Status Modul Pendamping Siswa Lokal Kecamatan Porong / Sidoarjo
- **Acuan**: Disusun selaras **Buku Siswa resmi SIBI/Kemendikbudristek** (termasuk **Pendidikan Pancasila 2023** & **IPAS Edisi Revisi 2023**), **Tantri Basa Provinsi Jawa Timur** (Muatan Lokal Bahasa Jawa), dan format **Modul Pendamping Siswa gaya Sigap Belajar (SIBER)** yang umum digunakan di Sidoarjo (TP/CP → Ringkasan Materi Artikel → Contoh Nyata → Coba Jawab Singkat → Kotak Hafalkan → Uji Kompetensi).

## 3. Ringkasan Pemetaan 9 Mata Pelajaran (Semester Genap)

| No | Mata Pelajaran | Buku Utama | Bab Genap | Sub Bab | Soal PG | Soal Uraian | Status |
|---|---|---|---|---|---|---|---|
| 1 | PAI & Budi Pekerti (Islam) | PAI & BP SD Kelas IV (Kemendikbudristek, 2021) | Bab 6–10 (5 bab) | 10 | 200 | 100 | Terverifikasi |
| 2 | Pendidikan Pancasila | Pendidikan Pancasila SD/MI Kelas IV (Kemendikbudristek, 2023) | Bab 3–4 (2 bab) | 4 | 80 | 40 | Terverifikasi |
| 3 | Bahasa Indonesia | Lihat Sekitar SD/MI Kelas IV Revisi (Kemendikbudristek, 2023) | Bab 5–8 (4 bab) | 8 | 160 | 80 | Terverifikasi |
| 4 | Matematika | Matematika SD/MI Kelas IV (Kemendikbudristek, 2022) | Bab 4–6 (3 bab) | 6 | 120 | 60 | Terverifikasi |
| 5 | IPAS | IPAS SD/MI Kelas IV Edisi Revisi (Kemendikbudristek, 2023) | Bab 5–8 (4 bab) | 8 | 160 | 80 | Terverifikasi |
| 6 | PJOK | PJOK SD/MI Kelas IV (Kemendikbudristek, 2022) | Bab 5–8 (4 bab) | 8 | 160 | 80 | Terverifikasi |
| 7 | Seni dan Budaya (Seni Rupa) | Panduan Guru Seni Rupa SD Kelas IV (Kemendikbudristek, 2021) | Unit 7–12 (6 bab) | 12 | 240 | 120 | Terverifikasi |
| 8 | Bahasa Inggris (Opsional) | My Next Words Grade 4 (Kemendikbudristek, 2021) | Unit 8–12 (5 bab) | 10 | 200 | 100 | Terverifikasi |
| 9 | Muatan Lokal Bahasa Jawa | Tantri Basa Kelas IV (Disdik Prov. Jatim, 2016) | Wulangan 5–8 (4 bab) | 8 | 160 | 80 | Terverifikasi |
| | **TOTAL** | | **37 Bab** | **74 Sub Bab** | **1.480** | **740** | **LULUS 100%** |

## 4. Catatan Gambar AI & Diagram Presisi
- 10 ilustrasi flat-vector bebas teks (Nano Banana) tersedia dengan latar putih bersih ramah cetak A4.
- Materi presisi (petak luas, kubus volume, bangun datar, piktogram, diagram batang, jam analog) ditampilkan memakai **SVG vektor presisi** agar bebas salah hitung/distorsi AI.

## 5. Catatan Suara Pemandu "MauPintar"
- Seluruh naskah ekspresif tersimpan di `/src/data/suara.json`.
- Saat belum ada berkas `.wav` di `/public/audio/`, aplikasi otomatis memakai sintesis suara Bahasa Indonesia (`speechSynthesis` id-ID, nada ceria ramah anak) disertai subtitle yang selalu tampil.
- Untuk menghasilkan berkas audio prarekam menggunakan Gemini TTS (`gemini-3.8-flash-lite-tts`), jalankan `node scripts/generate-audio.mjs`.
