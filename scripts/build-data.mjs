import fs from 'node:fs';
import path from 'node:path';
import { compileSubBab, MODEL_TTS } from './helpers.mjs';
import { SUBJECTS_PART_1 } from './subjects-part1.mjs';
import { SUBJECTS_PART_2 } from './subjects-part2.mjs';
import { SUBJECTS_PART_3 } from './subjects-part3.mjs';
import { SUBJECTS_PART_4 } from './subjects-part4.mjs';

const ROOT = process.cwd();
const DATA_DIR = path.join(ROOT, 'src', 'data');

const ALL_SUBJECTS = [
  ...SUBJECTS_PART_1,
  ...SUBJECTS_PART_2,
  ...SUBJECTS_PART_3,
  ...SUBJECTS_PART_4,
];

fs.rmSync(DATA_DIR, { recursive: true, force: true });
fs.mkdirSync(DATA_DIR, { recursive: true });

const kurikulum = {
  judul: 'Dunia Belajar Kotak — SD/MI Kelas IV Semester Genap',
  jenjang: 'SD/MI Kelas IV (Fase B, usia 9–10 tahun)',
  semester: 'Semester Genap (II)',
  kurikulum: 'Kurikulum Merdeka',
  regulasiCP: 'Keputusan Kepala BSKAP No. 032/H/KR/2024',
  konteksLokal: 'Kecamatan Porong, Kabupaten Sidoarjo, Provinsi Jawa Timur',
  catatanModulLokal:
    'Seluruh bab, materi artikel, dan soal latihan mengacu pada Buku Siswa SIBI Kemendikbudristek, Tantri Basa Jawa Timur, CP/TP BSKAP 032/H/KR/2024 untuk wilayah Kabupaten Sidoarjo (Kec. Porong), serta sistematika modul pendamping siswa (gaya SIBER / Sigap Belajar).',
  agamaTersedia: ['islam', 'kristen', 'katolik', 'hindu', 'buddha', 'konghucu'],
  mapel: [],
};

const suaraSubBab = {};
let totalBab = 0;
let totalSubBab = 0;
let totalPilgan = 0;
let totalUraian = 0;

for (const subject of ALL_SUBJECTS) {
  const mapelEntry = {
    slug: subject.slug,
    nama: subject.nama,
    namaPendek: subject.namaPendek,
    ikon: subject.ikon,
    warnaBlok: subject.warnaBlok,
    warnaAksen: subject.warnaAksen,
    opsional: Boolean(subject.opsional),
    agama: subject.agama || undefined,
    deskripsi: subject.deskripsi,
    bukuUtama: subject.bukuUtama,
    bab: [],
  };

  for (const bab of subject.bab) {
    totalBab++;
    const babDir = path.join(DATA_DIR, subject.slug, `bab-${bab.babNo}`);
    fs.mkdirSync(babDir, { recursive: true });

    const babEntry = {
      babNo: bab.babNo,
      babJudul: bab.babJudul,
      ikon: bab.ikon,
      deskripsi: bab.deskripsi,
      halaman: bab.halaman,
      verifikasi: bab.verifikasi,
      subBab: [],
    };

    for (const subSpec of bab.subBab) {
      totalSubBab++;
      const compiled = compileSubBab(subject, bab, subSpec);
      const relPath = `${subject.slug}/bab-${bab.babNo}/sub-${subSpec.subBabNo}.json`;
      const outFile = path.join(DATA_DIR, relPath);
      fs.writeFileSync(outFile, JSON.stringify(compiled, null, 2), 'utf8');

      totalPilgan += compiled.pilgan.length;
      totalUraian += compiled.uraian.length;
      suaraSubBab[compiled.id] = compiled.naskahPengantar;

      babEntry.subBab.push({
        id: compiled.id,
        subBabNo: compiled.subBabNo,
        subBabJudul: compiled.subBabJudul,
        halaman: subSpec.halaman,
        cp: subSpec.cp,
        atp: subSpec.atp,
        jumlahPilgan: compiled.pilgan.length,
        jumlahUraian: compiled.uraian.length,
        verifikasi: compiled.verifikasi,
        dataPath: relPath,
      });
    }

    mapelEntry.bab.push(babEntry);
  }

  kurikulum.mapel.push(mapelEntry);
}

fs.writeFileSync(path.join(DATA_DIR, 'kurikulum.json'), JSON.stringify(kurikulum, null, 2), 'utf8');

const suara = {
  namaPemandu: 'MauPintar',
  karakter: 'Anak laki-laki usia sekitar 10 tahun, ekspresif, ceria, antusias, ramah, jelas, tidak datar.',
  modelTTS: MODEL_TTS,
  stylePrompt:
    'Bacakan dalam Bahasa Indonesia dengan suara anak laki-laki usia sekitar 10 tahun, ekspresif, ceria, antusias, nada naik-turun alami, jeda singkat sebelum kata penting, tempo sedang, jelas, ramah, dan tidak kaku seperti robot.',
  sambutan: [
    'Halo teman hebat! [ceria] Aku MauPintar, teman petualangan belajarmu di Dunia Belajar Kotak!',
    `Di sini ada ${ALL_SUBJECTS.length} mata pelajaran lengkap kelas empat semester genap, termasuk muatan lokal BTQ dan Bahasa Jawa. [jeda] Yuk, kita belajar sambil menghafal, menulis ulang, dan mengerjakan ujian dengan jujur!`,
  ],
  caraBelajar: [
    'Langkah satu: baca materi pelan-pelan dan dengarkan penjelasanku.',
    'Langkah dua: hafalkan poin-poin di kotak Hafalkan sedikit demi sedikit.',
    'Langkah tiga: tutup materi, lalu tulis ulang dengan kata-katamu sendiri di lembar soal uraian.',
    'Langkah empat: cocokkan hasil tulisanmu dengan materi, dan perbaiki bagian yang masih lupa.',
    'Langkah lima: kerjakan latihan pilihan ganda dalam mode ujian aman dengan jujur, tanpa buku dan tanpa bantuan AI.',
    'Langkah enam: ulangi sampai kamu percaya diri. [semangat] Semangat terus ya, kamu pasti bisa!',
  ],
  layar: {
    home: `Selamat datang di layar utama Dunia Belajar Kotak! [ceria] Pilih Mulai Belajar untuk menjelajahi ${ALL_SUBJECTS.length} mata pelajaran.`,
    mapel: 'Wah, pilih dunia mata pelajaran yang ingin kamu pelajari hari ini! [antusias] Perhatikan bar XP progresmu ya.',
    bab: 'Pilih peta bab dan kumpulkan tiga bintang di setiap sub bab! [ceria]',
    materi: 'Ayo baca kotak Pengertian, contoh nyata, dan Hafalkan poin pentingnya! [tenang] Kamu juga bisa menekan tombol Bacakan Materi.',
    progress: 'Lihat semua bintang dan XP yang sudah kamu kumpulkan di Dunia Saya! [semangat]',
    cetak: 'Ini pusat cetak khusus guru. Semua dokumen dicetak rapi ukuran A4 huruf Times New Roman sebelas poin.',
    tentang: 'Di halaman ini ada sumber buku resmi Kemendikbud, informasi ilustrasi AI, dan panduan Mode Ujian Aman.',
  },
  ujian: {
    aturan:
      'Halo! [tenang] Sebelum mulai ujian, dengarkan aturannya ya. Kerjakan dua puluh lima soal ini dengan jujur dan layar penuh. Jangan pindah tab, jangan keluar layar penuh, jangan menyalin teks, dan jangan membuka aplikasi lain. Jika terjadi pelanggaran, layar langsung terkunci otomatis dan soal akan diacak untuk percobaan berikutnya. Tarik napas, berdoa, lalu tekan Saya Siap!',
    pelanggaran: 'Eh, hati-hati! [lembut] Kamu terdeteksi keluar dari area ujian. Sistem segera mengunci layar untuk menjaga kejujuran ujian.',
    terkunci: 'Akses ujian terkunci otomatis karena terdeteksi pelanggaran. [tenang] Silakan panggil Bapak atau Ibu Guru untuk membuka kunci perangkat.',
    selesaiTinggi: 'Wah, hebat sekali! [semangat] Nilaimu sangat tinggi dan kamu mengerjakannya dengan jujur. Pertahankan prestasimu ya!',
    selesaiSedang: 'Bagus, kamu sudah berusaha dengan jujur! [ceria] Ayo baca kembali pembahasan soal yang masih salah supaya makin paham.',
    selesaiRendah: 'Tidak apa-apa, tetap semangat ya! [lembut] Coba hafalkan lagi kotak Hafalkan, tulis ulang di soal uraian, lalu coba ulangi lagi.',
  },
  subBab: suaraSubBab,
};

fs.writeFileSync(path.join(DATA_DIR, 'suara.json'), JSON.stringify(suara, null, 2), 'utf8');

console.log(
  `Built curriculum successfully: ${ALL_SUBJECTS.length} mapel | ${totalBab} bab | ${totalSubBab} sub bab | ${totalPilgan} PG | ${totalUraian} uraian`
);
