import { IMG } from './helpers.mjs';

export const SUBJECTS_PART_2 = [
  // =========================================================================
  // 4. MATEMATIKA — 3 BAB, 6 SUB BAB (Kurikulum Merdeka Kelas IV Vol. 2 / Edisi 2022)
  // =========================================================================
  {
    slug: 'matematika',
    nama: 'Matematika',
    namaPendek: 'Matematika',
    ikon: 'calculator',
    warnaBlok: '#D97706',
    warnaAksen: '#B45309',
    defaultImg: IMG.matematika,
    deskripsi: 'Pengukuran luas dan volume (baku & tidak baku), ciri segitiga, segi empat, dan segi banyak, komposisi bangun, piktogram, dan diagram batang.',
    bukuUtama: 'Matematika untuk SD/MI Kelas IV',
    penulisBuku: 'Hobri, Susanto, Kristiana, dkk.',
    penerbitBuku: 'Pusat Perbukuan, Kemendikbudristek',
    tahunBuku: 2022,
    bab: [
      {
        babNo: 4,
        babJudul: 'Pengukuran Luas dan Volume',
        ikon: 'grid',
        halaman: '105–138',
        verifikasi: true,
        deskripsi: 'Mengukur dan mengestimasi luas dengan persegi satuan dan cm²/m², serta volume dengan satuan tidak baku dan liter/mL.',
        subBab: [
          {
            subBabNo: 1,
            subBabJudul: 'Pengukuran Luas (Satuan Tidak Baku dan Baku cm² / m²)',
            halaman: '105–121',
            cp: 'Peserta didik dapat mengukur dan mengestimasi luas menggunakan satuan tidak baku dan satuan baku berupa bilangan cacah.',
            atp: 'Menghitung luas bidang dengan persegi satuan serta satuan baku cm² dan m² (persegi dan persegi panjang).',
            pemantik: [
              'Bagaimana cara mengetahui mana yang lebih luas: halaman kelasmu atau lapangan sekolah?',
              'Pernahkah kamu menghitung jumlah ubin lantai berbentuk persegi di ruang kelas?',
            ],
            pengertian: 'Luas adalah besarnya daerah atau permukaan yang dibatasi oleh sisi-sisi suatu bangun datar. Luas dapat diukur dengan satuan tidak baku (kertas origami, ubin, persegi satuan) dan satuan baku (cm² dan m²).',
            contoh: [
              'Menghitung luas papan tulis kelas dengan menutupinya memakai kartu persegi satuan.',
              'Luas persegi panjang dengan panjang 8 cm dan lebar 5 cm adalah 8 × 5 = 40 cm².',
              'Luas persegi dengan sisi 6 cm adalah 6 × 6 = 36 cm².',
              'Sebuah petak tambak bandeng kecil di Sidoarjo berukuran panjang 12 m dan lebar 8 m memiliki luas 12 × 8 = 96 m².',
            ],
            kosakata: [
              ['Luas', 'Besarnya daerah permukaan yang ditempati suatu bangun datar', 'Luas lapangan upacara diukur dalam satuan meter persegi (m²).'],
              ['Persegi Satuan', 'Kotak persegi berukuran sama yang dipakai mengukur luas', 'Bidang tersebut tertutup tepat 24 persegi satuan.'],
              ['cm² (Sentimeter Persegi)', 'Satuan baku luas untuk benda berukuran kecil (buku, kartu, kertas)', 'Luas kartu pelajar itu 45 cm².'],
              ['m² (Meter Persegi)', 'Satuan baku luas untuk benda besar (ruang kelas, tambak, halaman)', 'Luas ruang kelas 4 sekitar 56 m².'],
              ['Satuan Tidak Baku', 'Satuan ukur yang hasilnya bisa berbeda-beda (kertas, buku, ubin)', 'Mengukur meja dengan buku tulis memakai satuan tidak baku.'],
            ],
            penjelasan: [
              {
                subjudul: 'Langkah Menghitung Luas',
                paragraf: [
                  'Untuk menghitung luas pada petak persegi satuan, hitung jumlah kotak penuh di dalamnya. Jika ada dua segitiga setengah kotak, gabungkan menjadi 1 persegi satuan utuh.',
                  'Untuk rumus praktis: Luas persegi panjang = panjang (p) × lebar (l). Luas persegi = sisi (s) × sisi (s). Ingat: 1 m² = 10.000 cm².',
                ],
                latihanSingkat: {
                  pertanyaan: 'Sebuah meja belajar panjangnya 90 cm dan lebarnya 50 cm. Berapa luas permukaannya?',
                  jawaban: 'Luas = 90 × 50 = 4.500 cm².',
                },
              },
            ],
            tabel: {
              judul: 'Ringkasan Rumus dan Satuan Luas Kelas 4',
              kolom: ['Bangun / Satuan', 'Rumus / Nilai', 'Contoh Hitungan'],
              baris: [
                ['Persegi', 'L = sisi × sisi', 's = 7 cm → L = 7 × 7 = 49 cm²'],
                ['Persegi Panjang', 'L = panjang × lebar', 'p = 9 cm, l = 4 cm → L = 36 cm²'],
                ['Dua setengah petak', '½ + ½ = 1 persegi satuan', '6 petak utuh + 2 setengah = 7 satuan'],
                ['Hubungan m² dan cm²', '1 m² = 10.000 cm²', '2 m² = 20.000 cm²'],
              ],
            },
            svgVisual: {
              jenis: 'grid-luas',
              judul: 'Visual Petak Persegi Satuan (6 × 4 = 24 cm²)',
              keterangan: 'Setiap 1 petak bernilai 1 cm². 6 kolom × 4 baris = 24 persegi satuan (24 cm²).',
              data: { cols: 6, rows: 4, unit: 'cm²' },
            },
            hafalkan: [
              'Luas adalah besarnya daerah permukaan di dalam suatu bangun datar.',
              'Satuan tidak baku luas contohnya ubin, kertas origami, dan kartu persegi.',
              'Satuan baku luas di kelas 4 adalah sentimeter persegi (cm²) dan meter persegi (m²).',
              'Rumus luas persegi = sisi × sisi.',
              'Rumus luas persegi panjang = panjang × lebar.',
              'Dua buah setengah petak persegi digabung bernilai 1 persegi satuan.',
            ],
            tahukahKamu: 'Petani tambak bandeng di Kabupaten Sidoarjo selalu menghitung luas petak tambaknya (dalam m² atau hektare) agar tahu berapa banyak bibit ikan (nener) yang ideal ditebar!',
            rangkuman: [
              'Luas menyatakan banyaknya satuan persegi yang menutupi suatu bidang datar.',
              'Satuan baku (cm², m²) menghasilkan ukuran yang seragam dan tepat.',
            ],
            extraPg: [
              {
                soal: 'Sebuah persegi memiliki panjang sisi 9 cm. Luas persegi tersebut adalah ....',
                benar: '81 cm²',
                salah: ['18 cm²', '36 cm²', '72 cm²'],
                pembahasan: 'Luas persegi = sisi × sisi = 9 × 9 = 81 cm².',
                level: 'mudah',
              },
              {
                soal: 'Buku gambar Rina berbentuk persegi panjang dengan panjang 12 cm dan lebar 7 cm. Luasnya adalah ....',
                benar: '84 cm²',
                salah: ['38 cm²', '74 cm²', '96 cm²'],
                pembahasan: 'Luas = p × l = 12 × 7 = 84 cm².',
                level: 'mudah',
              },
              {
                soal: 'Suatu bidang terdiri atas 10 persegi satuan utuh dan 4 buah setengah persegi satuan. Total luas bidang itu adalah ....',
                benar: '12 persegi satuan',
                salah: ['14 persegi satuan', '11 persegi satuan', '16 persegi satuan'],
                pembahasan: '4 setengah persegi = 2 persegi utuh. Jadi 10 + 2 = 12 persegi satuan.',
                level: 'sedang',
              },
              {
                soal: 'Luas sebuah persegi panjang adalah 72 cm². Jika panjangnya 9 cm, maka lebarnya adalah ....',
                benar: '8 cm',
                salah: ['6 cm', '7 cm', '9 cm'],
                pembahasan: 'Lebar = Luas ÷ panjang = 72 ÷ 9 = 8 cm.',
                level: 'sulit',
              },
              {
                soal: 'Petak taman sekolah di Porong berbentuk persegi dengan luas 64 m². Panjang sisi taman itu adalah ....',
                benar: '8 m',
                salah: ['6 m', '16 m', '32 m'],
                pembahasan: 'Karena 8 × 8 = 64, maka panjang sisi persegi adalah 8 m.',
                level: 'sulit',
              },
              {
                soal: 'Satuan luas baku yang paling tepat untuk mengukur luas ruang kelas 4 adalah ....',
                benar: 'm² (meter persegi)',
                salah: ['cm² (sentimeter persegi)', 'liter', 'kilogram'],
                pembahasan: 'Ruang kelas berukuran cukup besar sehingga tepat diukur memakai meter persegi (m²).',
                level: 'mudah',
              },
              {
                soal: 'Pak Hasan memiliki kolam bibit ikan panjang 15 m dan lebar 6 m. Luas kolam tersebut adalah ....',
                benar: '90 m²',
                salah: ['42 m²', '80 m²', '96 m²'],
                pembahasan: 'Luas = 15 × 6 = 90 m².',
                level: 'sedang',
              },
              {
                soal: 'Sebuah bingkai foto panjangnya 20 cm dan lebarnya 15 cm. Luas bingkai tersebut adalah ....',
                benar: '300 cm²',
                salah: ['70 cm²', '250 cm²', '350 cm²'],
                pembahasan: 'Luas = 20 × 15 = 300 cm².',
                level: 'sedang',
              },
            ],
          },
          {
            subBabNo: 2,
            subBabJudul: 'Pengukuran Volume (Satuan Tidak Baku, Liter, dan Mililiter)',
            halaman: '122–138',
            cp: 'Peserta didik dapat mengukur dan mengestimasi volume menggunakan satuan tidak baku dan satuan baku berupa bilangan cacah.',
            atp: 'Menghitung volume dengan kubus satuan serta mengubah satuan baku liter (L) dan mililiter (mL).',
            pemantik: [
              'Pernahkah kamu melihat tulisan "600 mL" atau "1 L" pada botol air mineral?',
              'Mana yang isinya lebih banyak: 1 liter air atau 750 mililiter air?',
            ],
            pengertian: 'Volume (isi/kapasitas) adalah besarnya ruang yang dapat ditempati oleh suatu benda atau zat cair di dalam wadah. Satuan baku volume cairan yang umum dipakai adalah liter (L) dan mililiter (mL).',
            contoh: [
              '1 liter (L) = 1.000 mililiter (mL).',
              'Dua botol air mineral ukuran 500 mL setara dengan 1.000 mL = 1 liter.',
              'Sebuah balok tersusun dari 4 × 3 × 2 = 24 kubus satuan.',
              'Ibu membeli 2 liter minyak goreng di Pasar Porong untuk menggoreng kerupuk udang (= 2.000 mL).',
            ],
            kosakata: [
              ['Volume', 'Banyaknya isi atau ruang yang ditempati suatu benda/cairan', 'Volume ember lebih besar daripada volume gelas.'],
              ['Liter (L)', 'Satuan baku volume untuk cairan dalam jumlah sedang–besar', 'Galon kecil itu berisi 5 liter air bersih.'],
              ['Mililiter (mL)', 'Satuan baku volume untuk cairan berjumlah sedikit (1 L = 1.000 mL)', 'Sendok takar obat memiliki ukuran 5 mL.'],
              ['Kubus Satuan', 'Kubus kecil berukuran sama untuk menghitung volume ruang', 'Kotak mainan itu memuat 18 kubus satuan.'],
              ['Gelas Ukur', 'Alat bertanda skala untuk mengukur volume cairan secara tepat', 'Gunakan gelas ukur untuk menakar 250 mL air.'],
            ],
            penjelasan: [
              {
                subjudul: 'Mengubah Satuan Liter dan Mililiter',
                paragraf: [
                  'Ingat kunci utamanya: 1 L = 1.000 mL. Jadi, mengubah liter ke mililiter tinggal dikali 1.000. Sebaliknya, mengubah mililiter ke liter dibagi 1.000.',
                  'Contoh: 3 L 250 mL = 3.000 mL + 250 mL = 3.250 mL. Untuk wadah penuh tanpa alat ukur baku, kita bisa membandingkan banyak gelas atau Gayung (satuan tidak baku).',
                ],
                latihanSingkat: {
                  pertanyaan: 'Sebuah teko berisi 1.500 mL teh manis. Jika dituang ke gelas ukuran 250 mL, berapa gelas yang terisi penuh?',
                  jawaban: '1.500 ÷ 250 = 6 gelas.',
                },
              },
            ],
            tabel: {
              judul: 'Konversi Volume Liter (L) dan Mililiter (mL)',
              kolom: ['Liter (L)', 'Mililiter (mL)', 'Contoh Wadah'],
              baris: [
                ['0,25 L (¼ L)', '250 mL', 'Satu gelas belimbing / susu kotak'],
                ['0,5 L (½ L)', '500 mL', 'Botol minum sedang'],
                ['1 L', '1.000 mL', 'Satu kotak besar susu / minyak 1 L'],
                ['2 L', '2.000 mL', 'Satu teko besar air minum'],
                ['5 L', '5.000 mL', 'Jeriken sedang'],
              ],
            },
            svgVisual: {
              jenis: 'kubus-volume',
              judul: 'Ilustrasi Susunan Kubus Satuan (3 × 2 × 2 = 12 Kubus)',
              keterangan: 'Panjang 3 kubus, lebar 2 kubus, tinggi 2 lapis → total 12 kubus satuan.',
              data: { p: 3, l: 2, t: 2 },
            },
            hafalkan: [
              'Volume adalah besarnya ruang atau isi yang dapat ditampung suatu wadah.',
              '1 liter (L) = 1.000 mililiter (mL).',
              '½ liter = 500 mL, dan ¼ liter = 250 mL.',
              'Alat ukur baku volume zat cair adalah gelas ukur.',
              'Satuan tidak baku volume contohnya gelas, gayung, sendok, dan cangkir.',
              'Volume balok kubus satuan = panjang × lebar × tinggi.',
            ],
            tahukahKamu: 'Satu liter air murni memiliki berat (massa) hampir tepat 1 kilogram!',
            rangkuman: [
              'Volume mengukur isi suatu wadah memakai satuan tidak baku maupun baku (L dan mL).',
              'Kunci konversi: 1 L = 1.000 mL.',
            ],
            extraPg: [
              {
                soal: '3 liter + 450 mililiter sama dengan ... mililiter.',
                benar: '3.450 mL',
                salah: ['750 mL', '3.045 mL', '34.500 mL'],
                pembahasan: '3 L = 3.000 mL. Jadi 3.000 + 450 = 3.450 mL.',
                level: 'mudah',
              },
              {
                soal: 'Ibu menuang 2 liter jus jambu ke dalam gelas-gelas berkapasitas 250 mL. Banyak gelas yang terisi penuh adalah ....',
                benar: '8 gelas',
                salah: ['4 gelas', '6 gelas', '10 gelas'],
                pembahasan: '2 L = 2.000 mL. 2.000 ÷ 250 = 8 gelas.',
                level: 'sedang',
              },
              {
                soal: 'Sebuah kotak mainan berisi susunan kubus satuan: panjang 4 kubus, lebar 3 kubus, tinggi 2 kubus. Volume kotak itu adalah ....',
                benar: '24 kubus satuan',
                salah: ['9 kubus satuan', '14 kubus satuan', '36 kubus satuan'],
                pembahasan: 'Volume = 4 × 3 × 2 = 24 kubus satuan.',
                level: 'sedang',
              },
              {
                soal: 'Sebuah ember berisi 5.000 mL air. Jika digunakan menyiram tanaman sebanyak 1.750 mL, sisa air di ember adalah ....',
                benar: '3.250 mL',
                salah: ['3.750 mL', '4.250 mL', '2.250 mL'],
                pembahasan: '5.000 − 1.750 = 3.250 mL.',
                level: 'sulit',
              },
            ],
          },
        ],
      },
      {
        babNo: 5,
        babJudul: 'Bangun Datar',
        ikon: 'shapes',
        halaman: '139–178',
        verifikasi: true,
        deskripsi: 'Ciri-ciri segitiga dan segi empat, serta komposisi (penggabungan) dan dekomposisi (penguraian) bangun datar.',
        subBab: [
          {
            subBabNo: 1,
            subBabJudul: 'Ciri-Ciri Segitiga, Segi Empat, dan Segi Banyak',
            halaman: '139–160',
            cp: 'Peserta didik dapat mendeskripsikan ciri berbagai bentuk bangun datar (segiempat, segitiga, segibanyak).',
            atp: 'Mengelompokkan segitiga, segi empat, dan segi banyak beraturan/tidak beraturan berdasarkan panjang sisi dan besar sudutnya.',
            pemantik: [
              'Bentuk bangun datar apa saja yang terlihat pada layang-layang, sarang lebah (segi enam), dan rambu lalu lintas?',
              'Mengapa lingkaran bukan termasuk bangun segi banyak?',
            ],
            pengertian: 'Bangun datar adalah bangun dua dimensi yang memiliki panjang dan lebar tanpa ketebalan. Segi banyak (poligon) adalah bangun datar tertutup yang seluruh sisinya berupa garis lurus—meliputi segitiga (3 sisi), segi empat (4 sisi), segi lima (5 sisi), segi enam (6 sisi), dan seterusnya.',
            contoh: [
              'Segi banyak beraturan: segitiga sama sisi, persegi, segi lima beraturan (semua sisi dan sudut sama besar).',
              'Segi banyak tidak beraturan: persegi panjang, trapesium, belah ketupat, segitiga siku-siku.',
              'Bukan segi banyak: lingkaran dan setengah lingkaran karena sisinya berupa garis lengkung.',
              'Layang-layang di lapangan Porong memiliki 4 sisi (segi empat) dengan 2 pasang sisi berdekatan sama panjang.',
            ],
            kosakata: [
              ['Sisi', 'Ruas garis lurus yang membatasi bangun datar', 'Segi empat memiliki tepat 4 sisi.'],
              ['Sudut Siku-Siku', 'Sudut yang besarnya tepat 90° (seperti pojok buku)', 'Persegi memiliki 4 sudut siku-siku.'],
              ['Sejajar', 'Dua garis yang jaraknya selalu sama dan tidak pernah berpotongan', 'Trapesium memiliki tepat sepasang sisi sejajar.'],
              ['Diagonal', 'Garis yang menghubungkan dua titik sudut yang berhadapan', 'Diagonal persegi panjang sama panjang.'],
              ['Segi Banyak Beraturan', 'Bangun datar tertutup bersisi lurus yang semua sisi dan sudutnya sama besar', 'Persegi dan segitiga sama sisi adalah segi banyak beraturan.'],
            ],
            penjelasan: [
              {
                subjudul: 'Mengenal Segitiga, Segi Empat, dan Segi Banyak',
                paragraf: [
                  'Berdasarkan panjang sisinya, segitiga dibedakan menjadi segitiga sama sisi (3 sisi sama panjang), segitiga sama kaki (2 sisi sama panjang), dan segitiga sembarang. Berdasarkan besar sudutnya, ada segitiga lancip (<90°), segitiga siku-siku (ada 1 sudut 90°), dan segitiga tumpul (ada 1 sudut >90°).',
                  'Sementara itu, seluruh bangun datar tertutup yang dibatasi garis lurus disebut segi banyak (poligon). Jika seluruh sisinya sama panjang dan seluruh sudutnya sama besar disebut segi banyak beraturan (contoh: segitiga sama sisi, persegi, segi enam beraturan). Bangun seperti lingkaran atau bangun terbuka BUKAN segi banyak.',
                ],
                latihanSingkat: {
                  pertanyaan: 'Apakah persegi panjang termasuk segi banyak beraturan? Jelaskan alasannya!',
                  jawaban: 'Bukan segi banyak beraturan, karena walaupun keempat sudutnya sama (90°), keempat sisinya tidak sama panjang.',
                },
              },
            ],
            tabel: {
              judul: 'Ciri Utama Bangun Datar Segi Empat & Segi Banyak',
              kolom: ['Nama Bangun', 'Ciri Sisi', 'Ciri Sudut'],
              baris: [
                ['Persegi', '4 sisi sama panjang, berhadapan sejajar', '4 sudut siku-siku (90°) — Beraturan'],
                ['Persegi Panjang', '2 pasang sisi sejajar & sama panjang', '4 sudut siku-siku (90°) — Tidak beraturan'],
                ['Jajar Genjang', '2 pasang sisi sejajar & sama panjang', 'Sudut berhadapan sama besar'],
                ['Trapesium', 'Tepat 1 pasang sisi sejajar', 'Bervariasi sesuai jenisnya'],
                ['Belah Ketupat', '4 sisi sama panjang', 'Sudut berhadapan sama besar (tidak harus 90°)'],
                ['Layang-Layang', '2 pasang sisi berdekatan sama panjang', 'Sepasang sudut berhadapan sama besar'],
              ],
            },
            svgVisual: {
              jenis: 'bangun-datar',
              judul: 'Koleksi Bangun Datar Kelas 4',
              keterangan: 'Persegi, Persegi Panjang, Segitiga Siku-Siku, Trapesium, dan Belah Ketupat.',
              data: {},
            },
            hafalkan: [
              'Segitiga punya 3 sisi & 3 sudut; jumlah ketiga sudut segitiga selalu 180°.',
              'Segi banyak adalah bangun datar tertutup yang seluruh sisinya berupa garis lurus.',
              'Segi banyak beraturan memiliki semua sisi sama panjang dan semua sudut sama besar.',
              'Lingkaran bukan segi banyak karena dibatasi oleh garis lengkung.',
              'Trapesium: memiliki tepat sepasang (1 pasang) sisi sejajar.',
              'Persegi: 4 sisi sama panjang & 4 sudut 90°; Belah ketupat: 4 sisi sama panjang, sudut tidak harus 90°.',
            ],
            tahukahKamu: 'Sarang lebah berbentuk segi enam (heksagon) beraturan karena bentuk ini paling kuat sekaligus paling hemat lilin dibanding bangun lain!',
            rangkuman: [
              'Segitiga, segi empat, dan segi banyak dikenali dari jumlah sisi, panjang sisi, kesejajaran, dan besar sudutnya.',
              'Bangun bersisi lengkung atau terbuka bukan termasuk segi banyak.',
            ],
            extraPg: [
              {
                soal: 'Bangun datar segi empat yang memiliki TEPAT sepasang sisi sejajar adalah ....',
                benar: 'Trapesium',
                salah: ['Persegi', 'Jajar genjang', 'Belah ketupat'],
                pembahasan: 'Trapesium hanya memiliki 1 pasang sisi sejajar, sedangkan persegi, jajar genjang, dan belah ketupat punya 2 pasang.',
                level: 'mudah',
              },
              {
                soal: 'Segitiga yang memiliki dua sisi sama panjang dan dua sudut sama besar disebut segitiga ....',
                benar: 'Sama kaki',
                salah: ['Sama sisi', 'Sembarang', 'Tumpul'],
                pembahasan: 'Segitiga sama kaki memiliki 2 sisi sama panjang (kaki) dan 2 sudut alas sama besar.',
                level: 'mudah',
              },
              {
                soal: 'Manakah pasangan bangun datar yang termasuk segi banyak BERATURAN?',
                benar: 'Segitiga sama sisi dan persegi',
                salah: [
                  'Persegi panjang dan trapesium',
                  'Lingkaran dan elips',
                  'Belah ketupat dan jajar genjang',
                ],
                pembahasan: 'Segitiga sama sisi dan persegi memiliki seluruh sisi sama panjang dan seluruh sudut sama besar.',
                level: 'sedang',
              },
              {
                soal: 'Perbedaan utama antara persegi dan belah ketupat adalah ....',
                benar: 'Keempat sudut persegi pasti siku-siku (90°), sedangkan belah ketupat tidak harus siku-siku',
                salah: [
                  'Persegi punya 4 sisi, belah ketupat punya 5 sisi',
                  'Sisi belah ketupat berbeda semua',
                  'Persegi tidak memiliki diagonal',
                ],
                pembahasan: 'Keduanya punya 4 sisi sama panjang, namun sudut persegi wajib 90°.',
                level: 'sulit',
              },
            ],
          },
          {
            subBabNo: 2,
            subBabJudul: 'Komposisi dan Dekomposisi Bangun Datar',
            halaman: '161–178',
            cp: 'Peserta didik dapat menyusun (komposisi) dan mengurai (dekomposisi) berbagai bangun datar dengan lebih dari satu cara.',
            atp: 'Menggabungkan bangun datar sederhana menjadi bangun baru dan menguraikan bangun gabungan (tangram).',
            pemantik: [
              'Jika kamu memotong kertas persegi menurut garis diagonalnya, bangun apa yang terbentuk?',
              'Pernahkah kamu menyusun puzzle tangram menjadi bentuk rumah atau perahu?',
            ],
            pengertian: 'Komposisi bangun datar adalah kegiatan menggabungkan (menyusun) dua atau lebih bangun datar sederhana menjadi satu bangun baru. Dekomposisi adalah kebalikannya, yaitu menguraikan satu bangun datar menjadi beberapa bangun datar sederhana.',
            contoh: [
              'Komposisi: 2 segitiga siku-siku identik digabung membentuk 1 persegi panjang.',
              'Komposisi: 1 persegi dan 1 segitiga di atasnya membentuk gambar rumah.',
              'Dekomposisi: 1 trapesium sama kaki dapat diurai menjadi 1 persegi panjang dan 2 segitiga siku-siku.',
              'Permainan tangram menggunakan 7 keping bangun datar untuk membentuk berbagai siluet.',
            ],
            kosakata: [
              ['Komposisi', 'Menggabungkan beberapa bangun datar menjadi bangun baru', 'Komposisi dua persegi membentuk persegi panjang.'],
              ['Dekomposisi', 'Memecah atau menguraikan satu bangun menjadi beberapa bagian', 'Dekomposisi membantu menghitung luas bangun berbentuk huruf L.'],
              ['Tangram', 'Permainan puzzle tradisional terdiri atas 7 keping bangun datar', 'Tangram melatih kreativitas geometri siswa kelas 4.'],
              ['Kongruen / Identik', 'Dua bangun yang bentuk dan ukurannya tepat sama', 'Potongan diagonal persegi menghasilkan dua segitiga identik.'],
              ['Bangun Gabungan', 'Satu bidang datar yang tersusun dari lebih dari satu bangun dasar', 'Bentuk rumah tersusun dari segitiga dan persegi.'],
            ],
            penjelasan: [
              {
                subjudul: 'Mengurai untuk Menghitung Lebih Mudah',
                paragraf: [
                  'Saat menemui bentuk halaman yang tidak biasa (seperti huruf L), gunakan dekomposisi: potong menjadi dua persegi panjang, hitung luas masing-masing, lalu jumlahkan!',
                ],
                latihanSingkat: {
                  pertanyaan: 'Sebuah bangun gabungan tersusun dari persegi (sisi 4 cm) dan persegi panjang (6 cm × 3 cm). Berapa luas totalnya?',
                  jawaban: 'Luas persegi = 16 cm², luas persegi panjang = 18 cm². Total = 16 + 18 = 34 cm².',
                },
              },
            ],
            tabel: {
              judul: 'Contoh Komposisi dan Dekomposisi Bangun',
              kolom: ['Bangun Awal', 'Proses', 'Hasil Bangun'],
              baris: [
                ['2 segitiga siku-siku sama kaki', 'Komposisi (digabung)', '1 persegi'],
                ['1 persegi panjang + 1 segitiga', 'Komposisi (digabung)', 'Bentuk rumah / panah'],
                ['1 belah ketupat (potong 2 diagonal)', 'Dekomposisi (diurai)', '4 segitiga siku-siku'],
                ['1 trapesium sama kaki', 'Dekomposisi (diurai)', '1 persegi panjang + 2 segitiga siku-siku'],
              ],
            },
            hafalkan: [
              'Komposisi = menggabungkan/menyusun bangun datar menjadi bangun baru.',
              'Dekomposisi = menguraikan/memecah satu bangun menjadi beberapa bangun sederhana.',
              'Satu bangun datar dapat diuraikan dengan lebih dari satu cara.',
              '2 persegi sama besar yang disejajarkan membentuk 1 persegi panjang.',
              'Memotong persegi pada 1 diagonal menghasilkan 2 segitiga siku-siku sama kaki.',
              'Tangram klasik memiliki 7 keping bangun datar (5 segitiga, 1 persegi, 1 jajar genjang).',
            ],
            tahukahKamu: 'Pola lantai ubin (pengubinan/teselasi) di rumah dan masjid menggunakan prinsip komposisi bangun datar tanpa celah dan tanpa tumpang tindih!',
            rangkuman: [
              'Komposisi menggabungkan bangun; dekomposisi menguraikan bangun.',
              'Luas bangun gabungan sama dengan jumlah luas seluruh bangun penyusunnya.',
            ],
            extraPg: [
              {
                soal: 'Dua buah persegi dengan sisi masing-masing 5 cm digabungkan berdampingan tanpa celah. Bangun baru dan luas totalnya adalah ....',
                benar: 'Persegi panjang dengan luas 50 cm²',
                salah: [
                  'Persegi dengan luas 25 cm²',
                  'Segitiga dengan luas 50 cm²',
                  'Trapesium dengan luas 40 cm²',
                ],
                pembahasan: 'Luas 1 persegi = 5 × 5 = 25 cm². Dua persegi = 25 + 25 = 50 cm² berbentuk persegi panjang (10 cm × 5 cm).',
                level: 'sedang',
              },
            ],
          },
        ],
      },
      {
        babNo: 6,
        babJudul: 'Piktogram dan Diagram Batang',
        ikon: 'chart',
        halaman: '179–206',
        verifikasi: true,
        deskripsi: 'Mengumpulkan data, membaca dan membuat piktogram (diagram gambar) serta diagram batang tegak/mendatar.',
        subBab: [
          {
            subBabNo: 1,
            subBabJudul: 'Membaca dan Membuat Piktogram (Diagram Gambar)',
            halaman: '179–191',
            cp: 'Peserta didik dapat mengurutkan, membandingkan, menyajikan, dan menganalisis data dalam bentuk piktogram.',
            atp: 'Menghitung nilai data pada piktogram ketika 1 simbol mewakili lebih dari 1 satuan (skala).',
            pemantik: [
              'Mengapa data penjualan ikan bandeng lebih cepat dibaca lewat gambar dibanding kalimat panjang?',
              'Jika 1 gambar ikan mewakili 5 ekor ikan, berapa ekor yang diwakili 4 gambar ikan?',
            ],
            pengertian: 'Piktogram (diagram gambar) adalah cara menyajikan data menggunakan simbol atau gambar yang mewakili jumlah tertentu sesuai keterangan skala.',
            contoh: [
              '1 gambar ikan bandeng mewakili 10 kg hasil panen tambak Sidoarjo.',
              'Jika hari Senin ada 3 gambar ikan, artinya panen 3 × 10 = 30 kg.',
              'Setengah gambar ikan (jika 1 gambar = 10 kg) mewakili 5 kg.',
              'Piktogram jumlah buku yang dipinjam siswa kelas 4 di perpustakaan sekolah.',
            ],
            kosakata: [
              ['Data', 'Keterangan atau fakta nyata hasil pengamatan/pengukuran', 'Guru mencatat data tinggi badan siswa kelas 4.'],
              ['Piktogram', 'Diagram yang menyajikan data menggunakan gambar/simbol', 'Piktogram harus selalu dilengkapi keterangan skala.'],
              ['Skala / Keterangan', 'Nilai jumlah yang diwakili oleh satu gambar simbol', 'Skala: 1 gambar bintang mewakili 2 siswa.'],
              ['Turus', 'Garis pencacah data berkelompok lima-lima saat menghitung', 'Gunakan turus agar tidak salah hitung saat survei.'],
              ['Selisih', 'Hasil pengurangan nilai terbesar dengan nilai yang lebih kecil', 'Selisih data tertinggi dan terendah adalah 15 kg.'],
            ],
            penjelasan: [
              {
                subjudul: 'Aturan Wajib Membaca Piktogram',
                paragraf: [
                  'SELALU periksa keterangan skala di bawah piktogram terlebih dahulu! Jangan langsung menghitung banyaknya gambar saja jika 1 gambar mewakili 2, 5, atau 10 satuan.',
                  'Kalikan jumlah gambar dengan nilai skalanya. Contoh: 6 gambar × 5 siswa = 30 siswa.',
                ],
              },
            ],
            tabel: {
              judul: 'Contoh Data Panen Bandeng Pak Budi (1 Ikan = 5 kg)',
              kolom: ['Hari', 'Banyak Gambar Ikan', 'Hasil Panen (kg)'],
              baris: [
                ['Senin', '4 gambar', '4 × 5 = 20 kg'],
                ['Selasa', '6 gambar', '6 × 5 = 30 kg'],
                ['Rabu', '3 gambar', '3 × 5 = 15 kg'],
                ['Kamis', '5 gambar', '5 × 5 = 25 kg'],
              ],
            },
            svgVisual: {
              jenis: 'piktogram',
              judul: 'Piktogram Panen Ikan Bandeng (1 simbol = 5 kg)',
              keterangan: 'Senin 20 kg, Selasa 30 kg, Rabu 15 kg, Kamis 25 kg. Total = 90 kg.',
              data: { scale: 5, rows: [['Senin', 4], ['Selasa', 6], ['Rabu', 3], ['Kamis', 5]] },
            },
            hafalkan: [
              'Piktogram disebut juga diagram gambar karena menyajikan data dengan simbol gambar.',
              'Langkah pertama membaca piktogram adalah melihat keterangan skala (nilai 1 gambar).',
              'Rumus nilai data = banyak gambar × nilai 1 gambar.',
              'Setengah gambar mewakili setengah dari nilai skalanya.',
              'Selisih = nilai lebih besar − nilai lebih kecil.',
              'Total data = jumlah seluruh nilai pada semua kategori.',
            ],
            tahukahKamu: 'Piktogram banyak dipakai di koran anak, poster kesehatan, dan infografik karena otak manusia memproses gambar lebih cepat daripada angka polos.',
            rangkuman: [
              'Piktogram memudahkan perbandingan data secara visual menggunakan simbol.',
              'Selalu kalikan jumlah simbol dengan skala piktogram.',
            ],
            extraPg: [
              {
                soal: 'Pada piktogram penjualan kerupuk udang, 1 gambar bungkus mewakili 4 bungkus. Jika terjual 7 gambar bungkus, total terjual adalah ....',
                benar: '28 bungkus',
                salah: ['11 bungkus', '24 bungkus', '32 bungkus'],
                pembahasan: '7 × 4 = 28 bungkus.',
                level: 'mudah',
              },
              {
                soal: 'Berdasarkan tabel panen Pak Budi (Senin 20 kg, Selasa 30 kg, Rabu 15 kg, Kamis 25 kg), selisih panen terbanyak dan paling sedikit adalah ....',
                benar: '15 kg',
                salah: ['10 kg', '20 kg', '5 kg'],
                pembahasan: 'Terbanyak Selasa (30 kg) − paling sedikit Rabu (15 kg) = 15 kg.',
                level: 'sedang',
              },
            ],
          },
          {
            subBabNo: 2,
            subBabJudul: 'Membaca dan Menyajikan Diagram Batang',
            halaman: '192–206',
            cp: 'Peserta didik dapat menyajikan dan menganalisis data dalam bentuk diagram batang skala satu satuan maupun banyak satuan.',
            atp: 'Membaca nilai tertinggi, terendah, selisih, dan jumlah total pada diagram batang tegak dan mendatar.',
            pemantik: [
              'Apa perbedaan bentuk piktogram dengan diagram batang?',
              'Mengapa jarak antarangka pada sumbu bilangan diagram batang harus sama?',
            ],
            pengertian: 'Diagram batang adalah grafik penyajian data berbentuk persegi panjang (batang) tegak atau mendatar yang lebarnya sama, sedangkan tinggi/panjangnya menunjukkan banyaknya data.',
            contoh: [
              'Diagram batang hobi siswa kelas 4 SD di Kecamatan Porong.',
              'Diagram batang hasil penjualan tas kulit Tanggulangin per bulan.',
              'Diagram batang tegak: kategori di sumbu mendatar (X), jumlah di sumbu tegak (Y).',
              'Skala kelipatan 2, 5, atau 10 dipakai jika jumlah data besar.',
            ],
            kosakata: [
              ['Diagram Batang', 'Penyajian data berupa batang persegi panjang dengan tinggi sesuai frekuensi', 'Diagram batang memudahkan mencari data tertinggi.'],
              ['Sumbu Mendatar', 'Garis horizontal (bawah) pada diagram batang', 'Nama hari biasanya ditulis di sumbu mendatar.'],
              ['Sumbu Tegak', 'Garis vertikal (samping kiri) pada diagram batang', 'Skala angka frekuensi ditulis di sumbu tegak.'],
              ['Frekuensi', 'Banyaknya kemunculan atau jumlah suatu data', 'Frekuensi siswa penyuka matematika adalah 14 anak.'],
              ['Modus / Terbanyak', 'Data yang memiliki batang paling tinggi (jumlah terbanyak)', 'Sepak bola adalah hobi terbanyak di kelas 4.'],
            ],
            penjelasan: [
              {
                subjudul: 'Syarat Diagram Batang yang Rapi',
                paragraf: [
                  'Berikan judul diagram yang jelas. Buat sumbu mendatar dan sumbu tegak dengan label. Pastikan lebar semua batang sama, jarak antarbatang sama, dan skala angka dimulai dari 0 dengan loncatan teratur (misalnya 0, 5, 10, 15, 20).',
                ],
              },
            ],
            tabel: {
              judul: 'Data Ekstrakurikuler Siswa Kelas 4',
              kolom: ['Ekstrakurikuler', 'Jumlah Siswa', 'Keterangan'],
              baris: [
                ['Pramuka', '20 siswa', 'Terbanyak (batang tertinggi)'],
                ['Tari Daerah', '12 siswa', 'Sedang'],
                ['Futsal', '16 siswa', 'Urutan kedua'],
                ['Melukis', '8 siswa', 'Paling sedikit (batang terpendek)'],
              ],
            },
            svgVisual: {
              jenis: 'diagram-batang',
              judul: 'Diagram Batang Ekstrakurikuler Kelas 4',
              keterangan: 'Pramuka 20, Futsal 16, Tari 12, Melukis 8 (Total = 56 siswa).',
              data: {
                max: 20,
                bars: [
                  { label: 'Pramuka', value: 20, color: '#2E7D32' },
                  { label: 'Futsal', value: 16, color: '#0284C7' },
                  { label: 'Tari', value: 12, color: '#D97706' },
                  { label: 'Melukis', value: 8, color: '#B91C1C' },
                ],
              },
            },
            hafalkan: [
              'Diagram batang menampilkan data dengan batang persegi panjang berlebar sama.',
              'Ada dua jenis: diagram batang tegak (vertikal) dan mendatar (horizontal).',
              'Skala bilangan pada sumbu harus dimulai dari 0 dengan jarak kelipatan yang sama.',
              'Batang paling tinggi menunjukkan data dengan jumlah terbanyak.',
              'Batang paling pendek menunjukkan data dengan jumlah paling sedikit.',
              'Jumlah keseluruhan data diperoleh dengan menjumlahkan nilai semua batang.',
            ],
            tahukahKamu: 'Jika kita memulai skala diagram batang bukan dari angka 0, perbedaan tinggi batang bisa terlihat menipu dan membuat pembaca salah menyimpulkan!',
            rangkuman: [
              'Diagram batang menyajikan perbandingan data dengan jelas melalui tinggi batang.',
              'Perhatikan judul, label sumbu, dan skala loncatan angka saat membaca diagram.',
            ],
            extraPg: [
              {
                soal: 'Dari data ekstrakurikuler (Pramuka 20, Futsal 16, Tari 12, Melukis 8), jumlah seluruh siswa kelas 4 tersebut adalah ....',
                benar: '56 siswa',
                salah: ['48 siswa', '52 siswa', '60 siswa'],
                pembahasan: '20 + 16 + 12 + 8 = 56 siswa.',
                level: 'sedang',
              },
              {
                soal: 'Skala bilangan pada sumbu tegak diagram batang sebaiknya selalu dimulai dari angka ....',
                benar: '0',
                salah: ['1', '5', '10'],
                pembahasan: 'Memulai dari 0 membuat perbandingan tinggi setiap batang akurat dan jujur.',
                level: 'mudah',
              },
            ],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // 5. IPAS — 4 BAB, 8 SUB BAB (SIBI Edisi Revisi 2023 Bab 5–8 + CP BSKAP 032/H/KR/2024)
  // =========================================================================
  {
    slug: 'ipas',
    nama: 'Ilmu Pengetahuan Alam dan Sosial (IPAS)',
    namaPendek: 'IPAS',
    ikon: 'globe',
    warnaBlok: '#0D9488',
    warnaAksen: '#0F766E',
    defaultImg: IMG.sidoarjo,
    deskripsi: 'Ini khas daerahku (sejarah & SDA Sidoarjo), peranku di sekolah & masyarakat (norma & aturan), keragaman budaya & kearifan lokal, serta pahlawan lingkungan & bijak berekonomi.',
    bukuUtama: 'Ilmu Pengetahuan Alam dan Sosial untuk SD/MI Kelas IV (Edisi Revisi)',
    penulisBuku: 'Amalia Fitri, Anggayudha A. Rasa, dkk.',
    penerbitBuku: 'Pusat Perbukuan, Kemendikbudristek',
    tahunBuku: 2023,
    bab: [
      {
        babNo: 5,
        babJudul: 'Ini Khas Daerahku!',
        ikon: 'landmark',
        halaman: '115–146',
        verifikasi: true,
        deskripsi: 'Mengenal keanekaragaman hayati khas daerah, sejarah peninggalan Nusantara & Sidoarjo (Candi Pari), serta potensi SDA dan mata pencaharian.',
        subBab: [
          {
            subBabNo: 1,
            subBabJudul: 'Keanekaragaman Hayati dan Sejarah Khas Daerahku',
            halaman: '115–130',
            cp: 'Peserta didik mengenal sejarah, peninggalan bersejarah, dan keanekaragaman hayati khas daerah tempat tinggalnya.',
            atp: 'Menyebutkan flora/fauna khas daerah serta peninggalan sejarah Nusantara dan lokal Sidoarjo seperti Candi Pari di Porong.',
            pemantik: [
              'Pernahkah kamu melihat Candi Pari atau Candi Sumur di Kecamatan Porong?',
              'Mengapa Kabupaten Sidoarjo dijuluki Kota Delta serta ikon Ikan Bandeng dan Udang?',
            ],
            pengertian: 'Kekhasan daerah mencakup keanekaragaman hayati (tumbuhan dan hewan endemik atau unggulan daerah) serta sejarah lokal berupa peninggalan kerajaan, candi, dan tokoh yang membentuk identitas tempat tinggal kita.',
            contoh: [
              'Candi Pari dan Candi Sumur di Kecamatan Porong merupakan peninggalan Kerajaan Majapahit (sekitar tahun 1371 M) dari batu bata merah.',
              'Sidoarjo dijuluki "Kota Delta" karena diapit dua cabang Sungai Brantas: Kali Mas dan Kali Porong.',
              'Keanekaragaman hayati & fauna ikonik: ikan bandeng dan udang tambak (Sidoarjo), apel & bunga hias (Batu), komodo (NTT), raflesia arnoldii (Bengkulu).',
              'Peninggalan sejarah nasional: Kutai (Hindu tertua), Sriwijaya (Buddha), Majapahit (Hindu), dan Demak (Islam).',
            ],
            kosakata: [
              ['Keanekaragaman Hayati', 'Keragaman makhluk hidup (tumbuhan, hewan, ekosistem) di suatu wilayah', 'Indonesia memiliki keanekaragaman hayati sangat tinggi.'],
              ['Endemik', 'Hewan atau tumbuhan asli yang hanya ditemukan hidup alami di daerah tertentu', 'Komodo di NTT adalah hewan endemik Indonesia.'],
              ['Candi & Prasasti', 'Bangunan kuno batu/bata dan batu bertulis bukti sejarah kerajaan lampau', 'Candi Pari di Porong adalah warisan sejarah Majapahit.'],
              ['Kota Delta', 'Julukan Kabupaten Sidoarjo karena letaknya di antara Kali Mas dan Kali Porong', 'Tanah delta Sidoarjo sangat subur bagi pertanian dan tambak.'],
              ['Akulturasi', 'Percampuran dua budaya menjadi bentuk baru tanpa menghilangkan ciri asli', 'Arsitektur Candi Pari memadukan gaya Jawa Timur dan Champa.'],
            ],
            penjelasan: [
              {
                subjudul: 'Kekayaan Hayati dan Jejak Sejarah di Tanah Sidoarjo',
                paragraf: [
                  'Setiap daerah di Indonesia memiliki ciri khas alam dan sejarahnya sendiri. Di Kalimantan dan Sumatra ada orangutan serta bunga raflesia; di Jawa Timur bagian timur selatan ada Sidoarjo sebagai Kota Delta yang subur karena endapan lumpur aluvial dari percabangan Sungai Brantas (Kali Mas dan Kali Porong).',
                  'Dari sisi sejarah, dahulu Nusantara berjaya lewat kerajaan Hindu-Buddha hingga Islam seperti Kutai, Tarumanegara, Sriwijaya, Singhasari, Majapahit, dan Demak. Bukti sejarah Kerajaan Majapahit di Kecamatan Porong berdiri megah hingga kini dalam wujud Candi Pari dan Candi Sumur.',
                ],
                latihanSingkat: {
                  pertanyaan: 'Mengapa Kabupaten Sidoarjo dijuluki "Kota Delta" dan candi apa yang menjadi peninggalan Majapahit di Porong?',
                  jawaban: 'Karena diapit dua cabang Sungai Brantas (Kali Mas dan Kali Porong); peninggalan Majapahit di Porong adalah Candi Pari dan Candi Sumur.',
                },
              },
            ],
            tabel: {
              judul: 'Kerajaan Nusantara dan Peninggalan Khas Daerah',
              kolom: ['Kerajaan / Daerah', 'Corak / Kekhasan', 'Contoh Peninggalan / Ikon'],
              baris: [
                ['Kutai (Kalimantan Timur)', 'Kerajaan Hindu tertua', 'Prasasti Yupa'],
                ['Sriwijaya (Sumatra Selatan)', 'Kerajaan maritim Buddha', 'Prasasti Kedukan Bukit, Candi Muara Takus'],
                ['Majapahit (Jawa Timur)', 'Kerajaan Hindu besar', 'Candi Pari & Sumur (Porong), Candi Tikus, Kitab Sutasoma'],
                ['Demak (Jawa Tengah)', 'Kerajaan Islam', 'Masjid Agung Demak'],
              ],
            },
            hafalkan: [
              'Sidoarjo dijuluki "Kota Delta" karena diapit Kali Mas dan Kali Porong.',
              'Candi Pari dan Candi Sumur berada di Kecamatan Porong, peninggalan Kerajaan Majapahit.',
              'Hewan/tumbuhan endemik hanya hidup alami di wilayah tertentu (misalnya Komodo di NTT).',
              'Kerajaan Hindu tertua adalah Kutai (Yupa); maritim Buddha terkenal adalah Sriwijaya.',
              'Majapahit mencapai puncak kejayaan pada masa Raja Hayam Wuruk dan Patih Gajah Mada.',
              'Menjaga cagar budaya: tidak mencoret dinding candi dan menjaga kebersihan situs sejarah.',
            ],
            tahukahKamu: 'Angka tahun di atas ambang pintu Candi Pari menunjukkan 1293 Saka atau tahun 1371 Masehi pada masa pemerintahan Raja Hayam Wuruk!',
            rangkuman: [
              'Keanekaragaman hayati dan peninggalan sejarah membuat setiap daerah punya identitas unik.',
              'Warga Porong dan Sidoarjo wajib menjaga kelestarian alam sekaligus situs sejarah Candi Pari.',
            ],
            extraPg: [
              {
                soal: 'Dua cabang Sungai Brantas yang mengapit Kabupaten Sidoarjo sehingga dijuluki Kota Delta adalah ....',
                benar: 'Kali Mas dan Kali Porong',
                salah: [
                  'Sungai Musi dan Sungai Kapuas',
                  'Sungai Bengawan Solo dan Sungai Citarum',
                  'Sungai Mahakam dan Sungai Cisadane',
                ],
                pembahasan: 'Sidoarjo berbentuk delta sungai yang diapit Kali Mas (utara) dan Kali Porong (selatan).',
                level: 'mudah',
              },
              {
                soal: 'Candi Pari di Kecamatan Porong merupakan peninggalan sejarah bercorak Hindu dari Kerajaan ....',
                benar: 'Majapahit',
                salah: ['Sriwijaya', 'Kutai', 'Samudra Pasai'],
                pembahasan: 'Candi Pari dibangun pada masa keemasan Majapahit sekitar tahun 1371 M.',
                level: 'mudah',
              },
            ],
          },
          {
            subBabNo: 2,
            subBabJudul: 'Potensi Sumber Daya Alam dan Mata Pencaharian Daerahku',
            halaman: '131–146',
            cp: 'Peserta didik mengaitkan kondisi geografis dengan kekayaan sumber daya alam serta mata pencaharian masyarakat daerahnya.',
            atp: 'Membedakan SDA dapat diperbarui/tidak dapat diperbarui dan menjelaskan mata pencaharian khas Sidoarjo serta bentang alam.',
            pemantik: [
              'Mengapa banyak warga pesisir timur Sidoarjo bekerja sebagai petambak ikan bandeng dan udang?',
              'Apa perbedaan pekerjaan penduduk dataran rendah dengan dataran tinggi?',
            ],
            pengertian: 'Potensi sumber daya alam (SDA) adalah kekayaan alam yang tersedia di suatu wilayah—baik yang dapat diperbarui (ikan, padi, air, hutan) maupun tidak dapat diperbarui (minyak bumi, batu bara, logam)—yang memengaruhi mata pencaharian penduduknya.',
            contoh: [
              'Pesisir & dataran rendah Sidoarjo: tambak ikan bandeng dan udang berair payau, petani padi, pengolah kerupuk udang & petis.',
              'Sentra ekonomi kreatif lokal: perajin tas, koper, dan sepatu kulit di Kecamatan Tanggulangin.',
              'Dataran tinggi (Batu/Malang): petani sayur, teh, buah apel, serta peternak sapi perah.',
              'Laut lepas & pantai: nelayan tangkap dan petani garam.',
            ],
            kosakata: [
              ['Mata Pencaharian', 'Pekerjaan utama penduduk untuk memenuhi kebutuhan hidup', 'Tambak bandeng menjadi mata pencaharian penting di Sidoarjo.'],
              ['Tambak Air Payau', 'Kolam budidaya pesisir berisi campuran air tawar sungai dan air laut', 'Bandeng dan udang windu berkembang baik di air payau.'],
              ['SDA Dapat Diperbarui', 'Kekayaan alam yang bisa pulih/terbentuk kembali relatif cepat', 'Ikan, hasil panen padi, dan sinar matahari termasuk SDA dapat diperbarui.'],
              ['SDA Tidak Dapat Diperbarui', 'Kekayaan alam yang sangat terbatas dan butuh jutaan tahun untuk terbentuk', 'Batu bara, minyak bumi, dan emas harus dipakai hemat.'],
              ['Dataran Rendah', 'Wilayah daratan landai berketinggian 0–200 mdpl', 'Sebagian besar Kabupaten Sidoarjo berada di dataran rendah.'],
            ],
            penjelasan: [
              {
                subjudul: 'Bentang Alam Menentukan Pekerjaan Warga',
                paragraf: [
                  'Alam memberi petunjuk pekerjaan bagi manusia. Wilayah pesisir air payau seperti Kecamatan Jabon, Sedati, dan Sidoarjo sangat cocok untuk tambak ikan bandeng dan udang. Tanah sawah dataran rendah di Porong subur untuk padi dan tebu, sedangkan kreativitas warga Tanggulangin melahirkan industri kerajinan kulit terkenal.',
                  'Agar SDA tetap melimpah, masyarakat wajib menjaga kebersihan Kali Porong dan tidak membuang limbah ke sungai agar tambak dan sawah tetap sehat.',
                ],
                latihanSingkat: {
                  pertanyaan: 'Mengapa minyak bumi dan batu bara termasuk SDA yang tidak dapat diperbarui?',
                  jawaban: 'Karena jumlahnya terbatas di alam dan membutuhkan waktu jutaan tahun untuk terbentuk kembali.',
                },
              },
            ],
            tabel: {
              judul: 'Hubungan Bentang Alam dan Mata Pencaharian',
              kolom: ['Bentang Alam', 'Ciri Utama', 'Contoh Mata Pencaharian'],
              baris: [
                ['Pesisir & Tambak', 'Air payau, dekat muara/laut', 'Petambak bandeng/udang, nelayan, pembuat garam'],
                ['Dataran Rendah', 'Landai & tanah subur (0–200 mdpl)', 'Petani padi, pedagang, pekerja industri, perajin kulit'],
                ['Dataran Tinggi', 'Udara sejuk (>500 mdpl)', 'Petani teh/sayur/buah, peternak sapi perah'],
                ['Perkotaan', 'Pusat jasa & perkantoran', 'Guru, dokter, pegawai, sopir, pedagang'],
              ],
            },
            hafalkan: [
              'Bentang alam suatu daerah memengaruhi jenis mata pencaharian penduduknya.',
              'SDA dapat diperbarui: ikan, tumbuhan, air, angin; SDA tidak dapat diperbarui: minyak bumi, batu bara, logam.',
              'Ikon hasil tambak unggulan Kabupaten Sidoarjo adalah ikan bandeng dan udang.',
              'Produk olahan khas Sidoarjo: kerupuk udang, petis, bandeng asap, dan otak-otak bandeng.',
              'Sentra kerajinan tas dan sepatu kulit di Sidoarjo berada di Kecamatan Tanggulangin.',
              'Menjaga kebersihan Sungai Porong melindungi kelestarian sawah dan tambak warga.',
            ],
            tahukahKamu: 'Pada lambang resmi Kabupaten Sidoarjo tergambar ikan bandeng dan udang sebagai simbol kebanggaan potensi perikanan daerah!',
            rangkuman: [
              'Kekayaan sumber daya alam harus dimanfaatkan secara bijak sesuai jenisnya.',
              'Kenampakan alam mendorong ragam mata pencaharian yang saling melengkapi.',
            ],
            extraPg: [
              {
                soal: 'Dua komoditas perikanan air payau yang menjadi ikon Kabupaten Sidoarjo pada lambang daerahnya adalah ....',
                benar: 'Ikan bandeng dan udang',
                salah: ['Ikan hiu dan buaya', 'Lele dan belut', 'Gurami dan gurita'],
                pembahasan: 'Tambak air payau di Sidoarjo menghasilkan komoditas unggulan ikan bandeng dan udang.',
                level: 'mudah',
              },
            ],
          },
        ],
      },
      {
        babNo: 6,
        babJudul: 'Peranku di Lingkungan Sekolah dan Masyarakat',
        ikon: 'scale',
        halaman: '147–178',
        verifikasi: true,
        deskripsi: 'Memahami peran, tugas, dan interaksi sosial positif di sekolah & masyarakat serta norma, adat istiadat, dan peraturan.',
        subBab: [
          {
            subBabNo: 1,
            subBabJudul: 'Peran, Tugas, dan Interaksi Sosial di Sekolah serta Masyarakat',
            halaman: '147–162',
            cp: 'Peserta didik memahami peran dan tugas individu dalam interaksi sosial di lingkungan sekolah dan masyarakat.',
            atp: 'Menjelaskan peran siswa, guru, warga masyarakat serta dampak interaksi sosial positif terhadap ketertiban bersama.',
            pemantik: [
              'Apa peran dan tanggung jawab utamamu saat berada di sekolah dan saat menjadi warga kampung?',
              'Mengapa manusia disebut makhluk sosial yang tidak bisa hidup sendirian?',
            ],
            pengertian: 'Peran sosial adalah tanggung jawab atau kedudukan seseorang dalam suatu kelompok (misalnya sebagai anak, siswa, ketua piket, atau warga masyarakat). Interaksi sosial adalah hubungan timbal balik saling menyapa, bekerja sama, dan berkomunikasi antarindividu atau kelompok.',
            contoh: [
              'Di sekolah: kepala sekolah memimpin sekolah, guru mendidik, siswa belajar tekun dan menaati tata tertib, petugas UKS menolong teman sakit.',
              'Di keluarga: orang tua membimbing dan mencari nafkah, anak menghormati orang tua serta membantu merapikan kamar.',
              'Di masyarakat Porong: Ketua RT/RW mengoordinasi warga, Linmas menjaga keamanan, seluruh warga ikut kerja bakti.',
              'Interaksi sosial positif: berdiskusi saat kerja kelompok, menyapa tetangga, dan musyawarah kampung.',
            ],
            kosakata: [
              ['Makhluk Sosial', 'Manusia selalu membutuhkan bantuan dan kerja sama orang lain', 'Sebagai makhluk sosial, kita harus rukun dengan tetangga.'],
              ['Peran', 'Tugas dan kedudukan yang dijalankan seseorang di lingkungannya', 'Peran utama siswa kelas 4 di sekolah adalah belajar dengan tekun.'],
              ['Interaksi Sosial', 'Hubungan timbal balik saling berkomunikasi antara dua orang atau lebih', 'Kerja kelompok adalah bentuk interaksi sosial yang baik.'],
              ['Tanggung Jawab', 'Kesediaan melaksanakan tugas dan kewajiban dengan sungguh-sungguh', 'Melaksanakan piket kelas adalah wujud tanggung jawab.'],
              ['Empati', 'Kemampuan merasakan dan peduli terhadap kesulitan orang lain', 'Menjenguk teman yang sakit menunjukkan rasa empati.'],
            ],
            penjelasan: [
              {
                subjudul: 'Setiap Peran Saling Membutuhkan',
                paragraf: [
                  'Bayangkan sebuah sekolah tanpa penjaga kebersihan atau tanpa guru—kegiatan belajar pasti terganggu. Begitu pula di kampung kita: dokter, guru, pedagang pasar, petani, hingga tukang sampah memiliki peran mulia masing-masing yang saling membantu.',
                  'Menjalankan peran dengan penuh tanggung jawab membuat interaksi sosial berlangsung harmonis dan menciptakan lingkungan yang aman serta nyaman.',
                ],
                latihanSingkat: {
                  pertanyaan: 'Bagaimana interaksi sosial yang baik ketika ada perbedaan pendapat saat rapat kelompok di kelas?',
                  jawaban: 'Berdiskusi dengan tenang, mendengarkan pendapat semua teman, dan bermusyawarah mencari jalan tengah.',
                },
              },
            ],
            tabel: {
              judul: 'Peran dan Tanggung Jawab di Lingkungan Sekitar',
              kolom: ['Lingkungan', 'Peran', 'Tugas Utama'],
              baris: [
                ['Sekolah', 'Siswa', 'Belajar sungguh-sungguh, disiplin, menjaga kebersihan kelas'],
                ['Sekolah', 'Guru & Tenaga Kependidikan', 'Mengajar, membimbing akhlak, menjaga keamanan sekolah'],
                ['Masyarakat', 'Ketua RT / RW', 'Melayani administrasi warga dan memimpin musyawarah desa'],
                ['Masyarakat', 'Warga / Anak-anak', 'Menjaga ketertiban, menghormati tetangga, ikut kerja bakti'],
              ],
            },
            hafalkan: [
              'Manusia adalah makhluk sosial yang selalu membutuhkan orang lain dalam hidupnya.',
              'Interaksi sosial adalah hubungan komunikasi timbal balik antarindividu atau kelompok.',
              'Setiap peran di sekolah maupun masyarakat (guru, siswa, petugas kebersihan, RT) sama pentingnya.',
              'Menjalankan tugas sesuai peran melatih sikap tanggung jawab dan disiplin.',
              'Interaksi sosial positif melahirkan kerja sama, kerukunan, dan rasa aman.',
              'Saling menghormati antarperan mencegah konflik dan sikap meremehkan orang lain.',
            ],
            tahukahKamu: 'Istilah manusia sebagai "Zoon Politikon" (makhluk sosial yang hidup bermasyarakat) sudah dikenal sejak ribuan tahun lalu oleh filsuf Yunani, Aristoteles!',
            rangkuman: [
              'Memahami peran dan tugas di sekolah serta masyarakat menjaga keteraturan sosial.',
              'Interaksi sosial yang santun dan penuh empati mempererat persaudaraan.',
            ],
            extraPg: [
              {
                soal: 'Di sekolah terdapat guru, kepala sekolah, siswa, penjaga sekolah, dan petugas perpustakaan. Sikap yang tepat terhadap semua peran tersebut adalah ....',
                benar: 'Menghormati seluruh warga sekolah dan bekerja sama menjaga kenyamanan kelas',
                salah: [
                  'Hanya menghormati teman yang menjadi pengurus kelas',
                  'Mengabaikan teguran penjaga sekolah saat membuang sampah',
                  'Merasa peran siswa paling tinggi daripada petugas kebersihan',
                ],
                pembahasan: 'Semua peran di sekolah saling membutuhkan dan patut dihargai.',
                level: 'mudah',
              },
            ],
          },
          {
            subBabNo: 2,
            subBabJudul: 'Norma, Adat Istiadat, Peraturan Tertulis, dan Tidak Tertulis',
            halaman: '163–178',
            cp: 'Peserta didik mengenal norma, adat istiadat, serta peraturan tertulis dan tidak tertulis yang berlaku di lingkungan tempat tinggalnya.',
            atp: 'Membedakan 4 macam norma beserta sanksinya serta memberikan contoh peraturan tertulis dan tidak tertulis.',
            pemantik: [
              'Apa yang terjadi jika di jalan raya tidak ada aturan lampu lalu lintas?',
              'Apakah tata tertib sekolah di dinding kelas termasuk aturan tertulis atau tidak tertulis?',
            ],
            pengertian: 'Norma adalah aturan atau pedoman perilaku dalam masyarakat agar hidup berjalan tertib dan beradab. Peraturan dibedakan menjadi peraturan tertulis (resmi tercatat dan disahkan pihak berwenang) serta peraturan tidak tertulis (kebiasaan dan sopan santun yang hidup di masyarakat).',
            contoh: [
              'Norma Agama (dari Tuhan, sanksi dosa): rajin beribadah, berdoa sebelum makan.',
              'Norma Kesusilaan (hati nurani, sanksi menyesal/malu): berkata jujur, tidak mencontek saat ujian.',
              'Norma Kesopanan (pergaulan masyarakat, sanksi teguran): mengucap permisi saat lewat depan orang tua.',
              'Norma Hukum (pemerintah, sanksi denda/penjara): memakai helm di jalan raya Porong, menaati tata tertib tertulis sekolah.',
            ],
            kosakata: [
              ['Norma', 'Aturan atau kaidah perilaku yang disepakati masyarakat', 'Norma menjaga ketertiban hidup bersama.'],
              ['Adat Istiadat', 'Kebiasaan turun-temurun yang diakui dan ditaati masyarakat daerah', 'Adat istiadat pernikahan dan nyadran dijaga warga.'],
              ['Peraturan Tertulis', 'Aturan resmi yang dicetak/ditulis dan disahkan lembaga berwenang', 'Tata tertib sekolah dan UU Lalu Lintas adalah peraturan tertulis.'],
              ['Peraturan Tidak Tertulis', 'Aturan kebiasaan lisan yang dipatuhi demi kenyamanan bersama', 'Mengetuk pintu sebelum masuk rumah adalah aturan tidak tertulis.'],
              ['Sanksi', 'Hukuman atau akibat yang diterima jika melanggar aturan', 'Norma hukum memiliki sanksi paling tegas dan memaksa.'],
            ],
            penjelasan: [
              {
                subjudul: 'Empat Norma dan Dua Jenis Peraturan',
                paragraf: [
                  'Untuk membangun masyarakat yang beradab, kita perlu memahami 4 norma utama berdasarkan sumbernya: Norma Agama (kitab suci), Norma Kesusilaan (hati nurani), Norma Kesopanan (kebiasaan pergaulan), dan Norma Hukum (undang-undang negara).',
                  'Dilihat dari bentuknya, peraturan ada yang tertulis (seperti UUD 1945, rambu lalu lintas, tata tertib ujian) dan tidak tertulis (antre dengan tertib, membantu tetangga kesusahan, berbicara halus kepada yang lebih tua).',
                ],
                latihanSingkat: {
                  pertanyaan: 'Jika seseorang tidak jujur lalu merasa gelisah dan bersalah dalam hatinya, norma apakah yang ia langgar?',
                  jawaban: 'Norma kesusilaan, karena bersumber dari suara hati nurani manusia.',
                },
              },
            ],
            tabel: {
              judul: 'Empat Norma Masyarakat, Sumber, dan Sanksinya',
              kolom: ['Jenis Norma', 'Sumber', 'Sanksi Jika Melanggar'],
              baris: [
                ['Norma Agama', 'Tuhan Yang Maha Esa (kitab suci)', 'Dosa / balasan dari Tuhan'],
                ['Norma Kesusilaan', 'Hati nurani manusia', 'Rasa bersalah, malu, dan menyesal'],
                ['Norma Kesopanan', 'Pergaulan / adat masyarakat', 'Teguran, cemoohan, atau dikucilkan'],
                ['Norma Hukum', 'Pemerintah / undang-undang resmi', 'Tegas & memaksa (denda / penjara)'],
              ],
            },
            hafalkan: [
              'Norma adalah aturan perilaku agar masyarakat hidup tertib, adil, dan damai.',
              'Norma Agama bersumber dari Tuhan (sanksi dosa); Norma Kesusilaan dari hati nurani (sanksi menyesal).',
              'Norma Kesopanan bersumber dari pergaulan (sanksi teguran); Norma Hukum dari negara (denda/penjara).',
              'Norma hukum memiliki sifat paling tegas dan memaksa karena dibuat resmi oleh negara.',
              'Peraturan tertulis dicatat resmi (tata tertib sekolah, UU); tidak tertulis berupa kebiasaan sopan santun.',
              'Mencontek saat ujian melanggar norma kesusilaan sekaligus tata tertib tertulis sekolah.',
            ],
            tahukahKamu: 'Banyak negara maju memuji budaya antre dan salam warga Indonesia sebagai peraturan tidak tertulis yang membuat ruang publik terasa ramah.',
            rangkuman: [
              'Empat norma masyarakat adalah agama, kesusilaan, kesopanan, dan hukum.',
              'Mematuhi aturan tertulis maupun tidak tertulis lahir dari kesadaran diri, bukan takut diawasi.',
            ],
            extraPg: [
              {
                soal: 'Soni menundukkan badan dan mengucap "permisi" saat berjalan melewati orang tua yang sedang duduk. Soni menaati norma ....',
                benar: 'Kesopanan',
                salah: ['Hukum', 'Lalu lintas', 'Perdagangan'],
                pembahasan: 'Ucapan permisi dan sikap santun di pergaulan merupakan wujud norma kesopanan.',
                level: 'mudah',
              },
              {
                soal: 'Manakah yang termasuk contoh peraturan TERTULIS di lingkungan sekolah?',
                benar: 'Tata tertib mengenakan seragam putih merah setiap hari Senin',
                salah: [
                  'Tersenyum ramah saat berpapasan dengan adik kelas',
                  'Berbagi kue dengan sahabat saat istirahat',
                  'Mengucapkan terima kasih setelah dipinjami penghapus',
                ],
                pembahasan: 'Aturan seragam dicantumkan secara resmi dalam papan/buku tata tertib sekolah.',
                level: 'mudah',
              },
            ],
          },
        ],
      },
      {
        babNo: 7,
        babJudul: 'Keragaman Budaya dan Kearifan Lokal',
        ikon: 'sparkles',
        halaman: '179–206',
        verifikasi: true,
        deskripsi: 'Kearifan lokal di masyarakat Jawa Timur/Nusantara, faktor penyebab keragaman budaya, dan cara melestarikannya.',
        subBab: [
          {
            subBabNo: 1,
            subBabJudul: 'Kearifan Lokal di Jawa Timur dan Nusantara',
            halaman: '179–192',
            cp: 'Peserta didik mengidentifikasi kearifan lokal yang berkembang di masyarakat sekitar dan manfaatnya.',
            atp: 'Menjelaskan pengertian, fungsi, dan contoh kearifan lokal di Sidoarjo/Jawa Timur serta Nusantara.',
            pemantik: [
              'Pernahkah kamu mendengar tradisi Lelang Bandeng atau Nyadran di Kabupaten Sidoarjo?',
              'Mengapa kebiasaan baik dari nenek moyang perlu terus kita jaga?',
            ],
            pengertian: 'Kearifan lokal adalah nilai-nilai luhur, pengetahuan, adat istiadat, dan kebiasaan bijak yang tumbuh turun-temurun di masyarakat suatu daerah untuk menjaga keharmonisan manusia, sesama, dan alam.',
            contoh: [
              'Lelang Bandeng tradisional di Sidoarjo saat peringatan Maulid Nabi yang hasilnya disalurkan untuk kegiatan sosial.',
              'Tradisi Nyadran / sedekah bumi-laut sebagai wujud syukur petani dan nelayan Sidoarjo atas hasil panen.',
              'Sistem pengairan Subak di Bali yang membagi air sawah secara adil dan gotong royong.',
              'Tradisi Sasi di Maluku/Papua yang melarang panen laut/hutan sementara agar populasi tetap lestari.',
            ],
            kosakata: [
              ['Kearifan Lokal', 'Kebiasaan bijak turun-temurun milik masyarakat suatu daerah', 'Kearifan lokal membantu menjaga kelestarian alam.'],
              ['Tradisi', 'Adat atau kebiasaan yang diwariskan dari generasi ke generasi', 'Tradisi Lelang Bandeng sangat dinantikan warga Sidoarjo.'],
              ['Subak', 'Sistem pengairan sawah tradisional yang adil dari Bali', 'Subak diakui UNESCO sebagai warisan budaya dunia.'],
              ['Sasi', 'Aturan adat Maluku/Papua untuk menjaga kelestarian laut dan hutan', 'Sasi mencegah penangkapan ikan berlebihan.'],
              ['Harmonisasi', 'Keselarasan hidup antara manusia, sesama, dan alam', 'Kearifan lokal menciptakan harmonisasi lingkungan.'],
            ],
            penjelasan: [
              {
                subjudul: 'Manfaat Kearifan Lokal untuk Lingkungan dan Warga',
                paragraf: [
                  'Kearifan lokal lahir dari pengalaman panjang masyarakat hidup berdampingan dengan alamnya. Fungsinya meliputi pelestarian alam (seperti Sasi dan Hutan Larangan), pengaturan sumber daya secara adil (seperti Subak), mempererat solidaritas sosial (seperti Lelang Bandeng Sidoarjo), serta pendidikan budi pekerti.',
                ],
                latihanSingkat: {
                  pertanyaan: 'Apa tujuan utama aturan adat Sasi di Maluku dan Papua bagi kelestarian laut?',
                  jawaban: 'Memberi waktu istirahat agar ikan dan hasil laut dapat berkembang biak dan tidak habis.',
                },
              },
            ],
            tabel: {
              judul: 'Contoh Kearifan Lokal Nusantara',
              kolom: ['Nama Kearifan Lokal', 'Asal Daerah', 'Tujuan / Nilai Baik'],
              baris: [
                ['Lelang Bandeng & Nyadran', 'Sidoarjo, Jawa Timur', 'Syukur hasil tambak & berbagi sosial'],
                ['Subak', 'Bali', 'Pengairan sawah adil & bergotong royong'],
                ['Sasi', 'Maluku & Papua', 'Melindungi populasi ikan & hasil hutan'],
                ['Hutan Larangan Adat', 'Riau / Kalimantan / Baduy', 'Menjaga sumber air & paru-paru hutan'],
              ],
            },
            hafalkan: [
              'Kearifan lokal adalah nilai luhur dan kebiasaan bijak turun-temurun di suatu daerah.',
              'Contoh kearifan lokal Sidoarjo: tradisi Lelang Bandeng dan Nyadran (sedekah bumi/laut).',
              'Subak (Bali) mengatur pembagian air sawah secara adil dan gotong royong.',
              'Sasi (Maluku/Papua) menjaga kelestarian laut dan hutan dengan jeda waktu panen.',
              'Fungsi kearifan lokal: melestarikan alam, menjaga kerukunan, dan memberi nasihat moral.',
              'Generasi muda berperan mempelajari, menghormati, dan mempraktikkan kearifan lokal yang baik.',
            ],
            tahukahKamu: 'Dalam Lelang Bandeng Sidoarjo, berat satu ekor ikan bandeng kawak (raksasa) peliharaan petambak bisa mencapai lebih dari 5 hingga 10 kilogram!',
            rangkuman: [
              'Kearifan lokal mencerminkan kecerdasan leluhur hidup selaras dengan alam.',
              'Melestarikan kearifan lokal memperkuat jati diri daerah dan bangsa.',
            ],
            extraPg: [
              {
                soal: 'Manfaat utama tradisi Sasi di Maluku dan Papua bagi lingkungan adalah ....',
                benar: 'Memberi waktu bagi ikan dan tumbuhan agar berkembang biak dan tetap lestari',
                salah: [
                  'Menangkap semua ikan dalam satu hari saja',
                  'Menutup pasar tradisional selamanya',
                  'Mengubah hutan menjadi jalan raya',
                ],
                pembahasan: 'Sasi melarang pengambilan hasil alam pada masa tertentu agar ekosistem pulih.',
                level: 'sedang',
              },
            ],
          },
          {
            subBabNo: 2,
            subBabJudul: 'Bentuk Keragaman Budaya Indonesia dan Pelestariannya',
            halaman: '193–206',
            cp: 'Peserta didik memahami faktor penyebab keberagaman budaya serta cara melestarikannya.',
            atp: 'Menyebutkan faktor penyebab keragaman budaya, warisan budaya UNESCO, dan langkah nyata pelestarian seperti Batik Jetis Sidoarjo.',
            pemantik: [
              'Mengapa budaya masyarakat pegunungan berbeda dengan masyarakat pesisir?',
              'Apa yang bisa kamu lakukan agar Batik Jetis, tarian, dan lagu daerah tidak punah?',
            ],
            pengertian: 'Pelestarian budaya adalah upaya sadar menjaga, mempelajari, menggunakan, dan memperkenalkan budaya tradisional Indonesia agar tetap hidup di tengah perkembangan zaman dan globalisasi.',
            contoh: [
              'Memakai pakaian batik (seperti Batik Jetis khas Sidoarjo bermotif udang-bandeng) pada hari batik di sekolah.',
              'Mengikuti ekstrakurikuler tari daerah, gamelan, atau menyanyikan lagu daerah.',
              'Berbicara menggunakan Bahasa Jawa yang santun kepada orang tua di rumah.',
              'Menjaga kelestarian warisan budaya Indonesia yang diakui UNESCO: Wayang, Batik, Angklung, Tari Saman, Pencak Silat, dan Pantun.',
            ],
            kosakata: [
              ['Pelestarian', 'Usaha menjaga agar sesuatu tetap ada, utuh, dan tidak punah', 'Pelestarian batik dimulai dengan bangga memakainya.'],
              ['Batik Jetis', 'Kerajinan batik tulis tradisional khas Kampung Jetis, Sidoarjo', 'Motif Batik Jetis banyak menggambarkan udang, bandeng, dan flora.'],
              ['Geografis', 'Letak dan bentuk permukaan bumi suatu wilayah', 'Negara kepulauan Indonesia memicu keragaman budaya.'],
              ['Warisan Budaya', 'Hasil karya luhur bangsa yang diwariskan dari masa lalu', 'Wayang, batik, dan angklung diakui oleh UNESCO.'],
              ['Globalisasi', 'Keterbukaan dan kemudahan arus pertukaran budaya antarnegara', 'Di era globalisasi, kita harus menyaring budaya asing.'],
            ],
            penjelasan: [
              {
                subjudul: 'Faktor Penyebab Keberagaman dan Cara Melestarikannya',
                paragraf: [
                  'Budaya Indonesia sangat beragam karena beberapa faktor: (1) letak strategis Indonesia di antara Benua Asia–Australia serta Samudra Hindia–Pasifik, (2) kondisi negara kepulauan lebih dari 17.000 pulau, (3) perbedaan kondisi alam pegunungan hingga pesisir, dan (4) keterbukaan masyarakat terhadap pengaruh positif.',
                  'Di era modern, budaya asing mudah masuk. Sikap bijak pelajar kelas 4 adalah menyaring budaya luar sesuai nilai Pancasila sambil terus bangga memakai produk serta kesenian Nusantara.',
                ],
                latihanSingkat: {
                  pertanyaan: 'Bagaimana sikapmu jika budaya asing yang sangat berbeda dengan sopan santun Indonesia masuk lewat internet?',
                  jawaban: 'Menyaringnya: mengambil hal positif yang baik untuk ilmu, dan menolak perilaku yang bertentangan dengan nilai Pancasila.',
                },
              },
            ],
            tabel: {
              judul: 'Warisan Budaya Indonesia yang Diakui Dunia (UNESCO)',
              kolom: ['Warisan Budaya', 'Jenis', 'Contoh Daerah'],
              baris: [
                ['Wayang', 'Seni pertunjukan', 'Jawa, Bali, Sunda'],
                ['Batik', 'Seni tekstil tradisional', 'Sidoarjo (Jetis), Pekalongan, Solo, Yogya'],
                ['Angklung', 'Alat musik bambu', 'Jawa Barat'],
                ['Tari Saman', 'Seni tari seribu tangan', 'Aceh'],
                ['Pencak Silat', 'Seni bela diri', 'Seluruh Indonesia'],
              ],
            },
            hafalkan: [
              'Faktor penyebab keragaman budaya: letak strategis, negara kepulauan, dan perbedaan kondisi alam.',
              'Indonesia terletak di antara Benua Asia–Australia dan Samudra Hindia–Pasifik.',
              'Batik tulis tradisional khas Kabupaten Sidoarjo adalah Batik Jetis (motif bandeng, udang, kembang).',
              'Warisan budaya Indonesia diakui UNESCO: Wayang, Batik, Keris, Angklung, Tari Saman, Pencak Silat, Pantun.',
              'Cara melestarikan budaya: mempelajari, mempraktikkan, memakai batik, dan mengenalkannya.',
              'Terhadap budaya asing: ambil yang positif dan tetap pegang nilai Pancasila.',
            ],
            tahukahKamu: 'Kampung Batik Jetis di Sidoarjo sudah eksis sejak ratusan tahun lalu dan terkenal dengan warna cerah serta motif udang-bandeng!',
            rangkuman: [
              'Letak geografis Indonesia melahirkan kekayaan budaya yang sangat beragam.',
              'Anak-anak Indonesia adalah penerus yang menjaga budaya tetap hidup dan lestari.',
            ],
            extraPg: [
              {
                soal: 'Sentra batik tulis tradisional yang terkenal di Kabupaten Sidoarjo dengan motif khas bandeng dan udang adalah Batik ....',
                benar: 'Jetis',
                salah: ['Mega Mendung', 'Parang Kusumo', 'Sasirangan'],
                pembahasan: 'Kampung Batik Jetis merupakan sentra batik tulis bersejarah di Sidoarjo.',
                level: 'mudah',
              },
            ],
          },
        ],
      },
      {
        babNo: 8,
        babJudul: 'Menjadi Pahlawan Lingkungan',
        ikon: 'shopping',
        halaman: '207–238',
        verifikasi: true,
        deskripsi: 'Memahami ancaman pemanasan global & jejak karbon, melakukan aksi penyelamatan lingkungan (mangrove & 3R), serta bijak berekonomi memenuhi kebutuhan.',
        subBab: [
          {
            subBabNo: 1,
            subBabJudul: 'Lingkungan Terancam, Jejak Karbon, dan Pemanasan Global',
            gambarFile: IMG.lingkungan,
            halaman: '207–222',
            cp: 'Peserta didik mengidentifikasi masalah lingkungan akibat ulah manusia serta dampak pemanasan global bagi makhluk hidup.',
            atp: 'Menjelaskan penyebab pemanasan global, arti jejak karbon, peran tumbuhan menyerap CO₂, dan bahaya pencemaran sungai.',
            pemantik: [
              'Pernahkah kamu merasakan udara siang hari di Sidoarjo terasa makin panas menyengat?',
              'Apa akibatnya jika sampah plastik dibuang ke selokan atau ke Kali Porong?',
            ],
            pengertian: 'Lingkungan terancam terjadi ketika aktivitas manusia menyebabkan pencemaran air, tanah, dan udara serta meningkatkan gas rumah kaca (karbon dioksida/CO₂). Penumpukan gas rumah kaca memerangkap panas matahari sehingga suhu bumi naik dan memicu pemanasan global.',
            contoh: [
              'Asap knalpot kendaraan bermotor dan pembakaran sampah plastik menghasilkan gas rumah kaca dan memperbesar jejak karbon.',
              'Membuang sampah rumah tangga ke Kali Porong menyumbat aliran air dan mencemari ekosistem ikan serta tambak pesisir.',
              'Menebang hutan dan mengurangi ruang hijau membuat kadar karbon dioksida di udara meningkat.',
              'Pohon dan tumbuhan bakau (mangrove) di pesisir timur Sidoarjo membantu menyerap karbon dioksida dan melepaskan oksigen.',
            ],
            kosakata: [
              ['Pemanasan Global', 'Naiknya suhu rata-rata bumi akibat menumpuknya gas rumah kaca di atmosfer', 'Pemanasan global memicu cuaca ekstrem dan banjir.'],
              ['Efek Rumah Kaca', 'Terperangkapnya panas matahari di atmosfer oleh gas seperti karbon dioksida', 'Asap pabrik dan kendaraan memperkuat efek rumah kaca.'],
              ['Jejak Karbon', 'Total jumlah gas karbon yang dihasilkan oleh aktivitas manusia sehari-hari', 'Naik sepeda ke sekolah membantu mengurangi jejak karbon.'],
              ['Pencemaran', 'Masuknya zat atau sampah berbahaya yang merusak air, tanah, atau udara', 'Limbah plastik memicu pencemaran sungai dan laut.'],
              ['Fotosintesis', 'Proses tumbuhan menyerap karbon dioksida dan cahaya untuk menghasilkan oksigen', 'Menanam pohon membantu mengurangi karbon di udara.'],
            ],
            penjelasan: [
              {
                subjudul: 'Mengapa Bumi Kita Terasa Semakin Panas?',
                paragraf: [
                  'Setiap kali kita memakai kendaraan bermotor, membiarkan lampu menyala percuma, atau membakar sampah plastik, tercipta gas rumah kaca—terutama karbon dioksida (CO₂)—yang disebut jejak karbon. Gas ini bertindak seperti kaca yang memerangkap panas matahari di bumi.',
                  'Akibatnya, bumi mengalami pemanasan global: musim hujan dan kemarau sulit diprediksi, es di kutub mencair, air laut naik, dan bencana kekeringan maupun banjir meningkat. Di tingkat lokal, sampah di saluran air Porong juga memicu banjir saat hujan lebat.',
                ],
                latihanSingkat: {
                  pertanyaan: 'Bagaimana peran tanaman hijau dan hutan mangrove dalam melawan pemanasan global?',
                  jawaban: 'Melalui fotosintesis, tumbuhan hijau dan mangrove menyerap gas karbon dioksida (CO₂) dan menghasilkan oksigen segar.',
                },
              },
            ],
            tabel: {
              judul: 'Penyebab Masalah Lingkungan dan Dampaknya',
              kolom: ['Aktivitas Manusia', 'Dampak Lingkungan', 'Alternatif Ramah Lingkungan'],
              baris: [
                ['Membakar sampah plastik', 'Asap beracun & polusi udara', 'Pilah dan daur ulang sampah (3R)'],
                ['Membuang sampah ke Kali Porong', 'Air tercemar, ikan mati, saluran mampet', 'Buang sampah terpilah di tempat sampah'],
                ['Menyalakan listrik/AC berlebihan', 'Jejak karbon dari pembangkit listrik meningkat', 'Matikan lampu & alat listrik jika tidak dipakai'],
                ['Selalu naik motor untuk jarak dekat', 'Emisi gas buang CO₂ bertambah', 'Jalan kaki atau bersepeda untuk jarak dekat'],
              ],
            },
            hafalkan: [
              'Pemanasan global adalah peningkatan suhu rata-rata permukaan bumi akibat gas rumah kaca.',
              'Gas rumah kaca utama dari kendaraan dan pembakaran adalah karbon dioksida (CO₂).',
              'Jejak karbon adalah jumlah emisi gas rumah kaca yang dihasilkan oleh aktivitas kita.',
              'Tumbuhan dan hutan mangrove membantu menurunkan pemanasan global dengan menyerap CO₂.',
              'Sampah plastik sangat sulit terurai sehingga mencemari tanah, sungai, dan laut.',
              'Menghemat listrik dan bersepeda termasuk cara mudah menurunkan jejak karbon.',
            ],
            tahukahKamu: 'Satu pohon dewasa bisa menyerap puluhan kilogram karbon dioksida per tahun, sedangkan hutan mangrove di pesisir Sidoarjo mampu menyimpan karbon lebih besar lagi sambil menahan abrasi laut!',
            rangkuman: [
              'Aktivitas boros energi, asap kendaraan, dan sampah mencemari lingkungan serta memicu pemanasan global.',
              'Mengurangi jejak karbon dimulai dari kebiasaan sederhana hemat energi dan menjaga kebersihan.',
            ],
            extraPg: [
              {
                soal: 'Gas utama yang dihasilkan kendaraan bermotor dan pembakaran sampah sehingga mempercepat pemanasan global adalah ....',
                benar: 'Karbon dioksida (CO₂)',
                salah: ['Oksigen (O₂)', 'Uap air dingin', 'Gas helium'],
                pembahasan: 'Karbon dioksida merupakan gas rumah kaca utama penyumbang pemanasan global.',
                level: 'mudah',
              },
            ],
          },
          {
            subBabNo: 2,
            subBabJudul: 'Aksi Pahlawan Lingkungan dan Bijak Memenuhi Kebutuhan',
            gambarFile: IMG.lingkungan,
            halaman: '223–238',
            cp: 'Peserta didik merancang aksi pelestarian lingkungan (3R, hemat energi) serta membedakan kebutuhan–keinginan dan mengenal kegiatan ekonomi secara bijak.',
            atp: 'Menerapkan aksi 3R, skala prioritas kebutuhan (primer, sekunder, tersier), dan kegiatan ekonomi (produksi, distribusi, konsumsi) yang ramah lingkungan.',
            pemantik: [
              'Jika uang sakumu cukup membeli satu barang, lebih baik beli botol minum isi ulang (tumbler) tahan lama atau jajanan berbungkus plastik sekali pakai?',
              'Bagaimana kerupuk udang Sidoarjo bisa sampai dari pabrik ke meja makan kita?',
            ],
            pengertian: 'Menjadi pahlawan lingkungan berarti bertindak nyata menjaga bumi lewat 3R dan hemat energi sekaligus bijak dalam kegiatan ekonomi: mendahulukan kebutuhan (primer–sekunder–tersier) di atas keinginan dan memahami peran produksi, distribusi, serta konsumsi yang bertanggung jawab.',
            contoh: [
              'Aksi 3R: membawa botol minum sendiri (Reduce), memakai toples bekas sebagai tempat pensil (Reuse), dan mendaur ulang botol plastik jadi pot/celengan (Recycle).',
              'Menanam bibit pohon dan bakau (mangrove) bersama guru di pesisir Sedati/Jabon atau taman sekolah Porong.',
              'Skala prioritas kebutuhan: mendahulukan Kebutuhan Primer (makanan bergizi, pakaian, rumah), lalu Sekunder (sepatu sekolah, buku, sepeda), sebelum Tersier (barang mewah).',
              'Kegiatan Ekonomi ramah lingkungan di Sidoarjo: Produksi (mengolah kerupuk udang bersih — Produsen), Distribusi (mengantar ke Pasar Porong — Distributor), Konsumsi (membeli secukupnya tanpa mubazir makanan — Konsumen).',
            ],
            kosakata: [
              ['3R (Reduce, Reuse, Recycle)', 'Mengurangi sampah, memakai ulang, dan mendaur ulang barang bekas', 'Membawa tas kain saat belanja termasuk aksi Reduce.'],
              ['Primer, Sekunder, Tersier', 'Tingkatan kebutuhan manusia: pokok (sandang-pangan-papan), pelengkap, dan mewah', 'Makanan sehat dan seragam adalah kebutuhan primer siswa.'],
              ['Skala Prioritas', 'Urutan pemenuhan kebutuhan dari yang paling penting dan mendesak', 'Skala prioritas mencegah kita membeli barang mubazir.'],
              ['Produksi & Distribusi', 'Kegiatan membuat barang/jasa (produsen) dan menyalurkannya (distributor)', 'Nelayan dan perajin tas Tanggulangin adalah produsen.'],
              ['Konsumsi Bijak', 'Memakai barang/makanan secukupnya tanpa menyisakan sampah berlebih', 'Menghabiskan makanan di piring termasuk konsumsi bijak.'],
            ],
            penjelasan: [
              {
                subjudul: 'Bijak Memilih Kebutuhan Menjaga Bumi dan Dompet',
                paragraf: [
                  'Sebagai pahlawan lingkungan sekaligus pelajar cerdas, kita perlu membedakan KEBUTUHAN (hal penting untuk hidup sehat dan belajar) dan KEINGINAN (kesenangan tambahan). Dengan menyusun skala prioritas dan membiasakan menabung, kita terhindar dari membeli barang yang cepat menjadi sampah.',
                  'Dalam kegiatan ekonomi sehari-hari—mulai dari produksi, distribusi, hingga konsumsi—konsumen bijak memilih produk lokal seperti kerajinan Tanggulangin atau bandeng segar dari Pasar Porong, membawa tas belanja kain sendiri, serta selalu menghabiskan bekal agar tidak menjadi sampah sisa makanan.',
                ],
                latihanSingkat: {
                  pertanyaan: 'Urutkan mana yang harus didahulukan oleh siswa kelas 4: (a) membeli mainan mahal, (b) membeli makanan sehat & buku tulis habis, (c) menabung?',
                  jawaban: 'Dahulukan (b) makanan sehat (primer) & buku tulis (kebutuhan belajar), lalu sisihkan uang untuk (c) menabung, baru pikirkan keinginan seperti mainan.',
                },
              },
            ],
            tabel: {
              judul: 'Kebutuhan Manusia dan Rantai Kegiatan Ekonomi',
              kolom: ['Konsep', 'Jenis / Pelaku', 'Contoh Nyata Ramah Lingkungan'],
              baris: [
                ['Kebutuhan Primer', 'Pangan, Sandang, Papan', 'Makanan bergizi lokal, seragam sekolah, rumah sehat'],
                ['Kebutuhan Sekunder & Tersier', 'Pelengkap & barang mewah', 'Sepeda, tas sekolah; perhiasan/mobil mewah'],
                ['Produksi', 'Produsen (pembuat)', 'Perajin tas Tanggulangin, petambak bandeng'],
                ['Distribusi & Konsumsi', 'Distributor & Konsumen', 'Pedagang Pasar Porong; pembeli bawa tas kain sendiri'],
              ],
            },
            hafalkan: [
              'Aksi Pahlawan Lingkungan menerapkan 3R: Reduce (kurangi), Reuse (pakai ulang), Recycle (daur ulang).',
              'Kebutuhan PRIMER (pokok): pangan (makan), sandang (pakaian), papan (rumah).',
              'Kebutuhan SEKUNDER (pelengkap): tas, buku, sepeda; Kebutuhan TERSIER: barang mewah.',
              'Skala prioritas mendahulukan kebutuhan paling penting di atas keinginan sesaat.',
              'Tiga kegiatan ekonomi: Produksi (produsen), Distribusi (distributor), Konsumsi (konsumen).',
              'Menghabiskan makanan, membawa tumbler, dan membuang sampah terpilah adalah aksi nyata menjaga bumi.',
            ],
            tahukahKamu: 'Sisa makanan yang dibuang terbuang di tempat sampah menghasilkan gas metana yang jauh lebih kuat memerangkap panas bumi daripada karbon dioksida—jadi habiskan selalu makananmu!',
            rangkuman: [
              'Aksi 3R, penanaman mangrove/pohon, dan hemat energi menjadikan kita pahlawan lingkungan.',
              'Bijak membedakan kebutuhan dan keinginan menjaga ekonomi keluarga sekaligus kelestarian bumi.',
            ],
            extraPg: [
              {
                soal: 'Tiga kebutuhan pokok (primer) manusia yang dikenal dengan istilah sandang, pangan, dan papan adalah ....',
                benar: 'Pakaian, makanan, dan rumah',
                salah: [
                  'Sepeda, televisi, dan ponsel',
                  'Mainan, es krim, dan komik',
                  'Mobil, perhiasan, dan jam mewah',
                ],
                pembahasan: 'Sandang = pakaian, pangan = makanan, papan = rumah tempat tinggal.',
                level: 'mudah',
              },
              {
                soal: 'Pak Joko mengantarkan kerupuk udang dari pabrik di Sidoarjo ke toko-toko di Kecamatan Porong. Kegiatan Pak Joko tersebut disebut ....',
                benar: 'Distribusi',
                salah: ['Produksi', 'Konsumsi', 'Rekreasi'],
                pembahasan: 'Menyalurkan barang dari produsen ke pedagang/pembeli adalah kegiatan distribusi.',
                level: 'mudah',
              },
            ],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // 6. PJOK — 4 BAB, 8 SUB BAB
  // =========================================================================
  {
    slug: 'pjok',
    nama: 'Pendidikan Jasmani, Olahraga, dan Kesehatan (PJOK)',
    namaPendek: 'PJOK',
    ikon: 'activity',
    warnaBlok: '#EA580C',
    warnaAksen: '#C2410C',
    defaultImg: IMG.pjok,
    deskripsi: 'Aktivitas gerak berirama, olahraga air & gaya dada, kebugaran jasmani, serta kebersihan & pencegahan penyakit.',
    bukuUtama: 'Pendidikan Jasmani, Olahraga, dan Kesehatan untuk SD/MI Kelas IV',
    penulisBuku: 'Muhajir dan Agus Gunawan',
    penerbitBuku: 'Pusat Perbukuan, Kemendikbudristek',
    tahunBuku: 2022,
    bab: [
      {
        babNo: 5,
        babJudul: 'Aktivitas Gerak Berirama',
        ikon: 'music',
        halaman: '121–146',
        verifikasi: true,
        deskripsi: 'Variasi pola gerak langkah kaki dan ayunan lengan mengikuti ketukan/irama musik.',
        subBab: [
          {
            subBabNo: 1,
            subBabJudul: 'Variasi Gerak Langkah Kaki Berirama',
            halaman: '121–133',
            cp: 'Peserta didik menunjukkan kemampuan mempraktikkan variasi dan kombinasi pola gerak dasar langkah kaki berirama.',
            atp: 'Menyebutkan jenis langkah dasar (biasa, rapat, keseimbangan, samping) sesuai hitungan 1–8.',
            pemantik: [
              'Pernahkah kamu mengikuti senam pagi bersama di halaman sekolah hari Jumat?',
              'Mengapa gerakan senam irama terasa lebih kompak jika diiringi hitungan atau musik?',
            ],
            pengertian: 'Gerak berirama (senam irama) adalah rangkaian gerakan tubuh yang dilakukan secara serasi, luwes, dan berkesinambungan mengikuti irama musik, ketukan, tepuk tangan, atau hitungan.',
            contoh: [
              'Langkah biasa (looppas): melangkah bergantian kaki kanan dan kiri dengan tumit menyentuh lantai dahulu.',
              'Langkah rapat (bijtrekpas): melangkah lalu merapatkan kaki belakang di samping kaki depan.',
              'Langkah samping (zijpas): melangkah ke kanan lalu dirapatkan, kemudian ke kiri.',
              'Senam kebugaran jasmani pagi di SD Kecamatan Porong mengikuti hitungan 1 sampai 8.',
            ],
            kosakata: [
              ['Gerak Berirama', 'Gerakan senam yang selaras dengan ketukan atau irama musik', 'Gerak berirama melatih kelenturan dan kekompakan.'],
              ['Looppas', 'Langkah biasa dalam senam irama', 'Saat looppas, pandangan lurus ke depan.'],
              ['Bijtrekpas', 'Langkah rapat (kaki belakang merapat ke kaki depan)', 'Bijtrekpas dilakukan dengan lutut sedikit mengeper.'],
              ['Mengeper', 'Lutut sedikit ditekuk elastis saat mendarat agar tidak kaku', 'Gerakan mengeper mengurangi tekanan pada sendi lutut.'],
              ['Irama / Ketukan', 'Bunyi teratur pengiring gerakan senam (musik/hitungan)', 'Senam dilakukan dengan irama 2/4, 3/4, atau 4/4.'],
            ],
            penjelasan: [
              {
                subjudul: 'Tiga Tahap Senam Berirama dan Macam Langkahnya',
                paragraf: [
                  'Senam irama memadukan keserasian gerak otot dengan irama ketukan (birama 2/4, 3/4, atau 4/4). Setiap sesi olahraga selalu dibagi menjadi tiga tahap berurutan: (1) Pemanasan untuk menyiapkan suhu otot dan kelenturan sendi sehingga mencegah cedera, (2) Gerakan inti dengan langkah dinamis (looppas, bijtrekpas, zijpas), dan (3) Pendinginan untuk menormalkan napas serta detak jantung.',
                  'Perhatikan posisi lutut saat mendarat: selalu sedikit mengeper (elastis) agar persendian tidak kaku dan badan tetap seimbang.',
                ],
                latihanSingkat: {
                  pertanyaan: 'Mengapa gerakan lutut pada senam irama selalu sedikit mengeper dan tidak dikunci kaku?',
                  jawaban: 'Untuk meredam hentakan sehingga sendi lutut aman serta menjaga keluwesan mengikuti irama.',
                },
              },
            ],
            tabel: {
              judul: 'Jenis Langkah Kaki Gerak Berirama',
              kolom: ['Nama Langkah', 'Istilah', 'Ciri Gerakan'],
              baris: [
                ['Langkah biasa', 'Looppas', 'Melangkah alami bergantian kanan–kiri'],
                ['Langkah rapat', 'Bijtrekpas', 'Kaki belakang melangkah merapat ke kaki depan'],
                ['Langkah samping', 'Zijpas', 'Bergeser ke kanan dan ke kiri secara teratur'],
                ['Langkah depan', 'Galoppas', 'Melangkah cepat ke depan berirama'],
              ],
            },
            hafalkan: [
              'Gerak berirama adalah gerakan teratur yang mengikuti irama musik, tepukan, atau hitungan.',
              'Unsur utama gerak berirama: kelenturan, keseimbangan, ketepatan irama, dan keluwesan.',
              'Langkah biasa disebut looppas; langkah rapat disebut bijtrekpas.',
              'Tiga tahap senam: pemanasan, gerakan inti, dan pendinginan.',
              'Pemanasan wajib dilakukan sebelum olahraga untuk mencegah cedera otot.',
              'Hitungan dasar senam irama adalah 1 × 8 atau 2 × 8 ketukan.',
            ],
            tahukahKamu: 'Berolahraga mengikuti irama musik yang ceria dapat meningkatkan suasana hati dan membuat tubuh tidak cepat merasa lelah!',
            rangkuman: [
              'Gerak berirama memadukan langkah kaki dengan ketukan secara luwes dan kompak.',
              'Lakukan pemanasan sebelum latihan dan pendinginan sesudahnya.',
            ],
            extraPg: [
              {
                soal: 'Tujuan utama melakukan pemanasan sebelum senam irama adalah ....',
                benar: 'Menyiapkan otot dan sendi agar terhindar dari cedera',
                salah: [
                  'Membuat tubuh langsung lelah dan mengantuk',
                  'Menghentikan detak jantung dengan cepat',
                  'Menggantikan waktu istirahat tidur malam',
                ],
                pembahasan: 'Pemanasan menaikkan suhu tubuh perlahan dan melenturkan otot untuk mencegah cedera.',
                level: 'mudah',
              },
            ],
          },
          {
            subBabNo: 2,
            subBabJudul: 'Kombinasi Ayunan Lengan dan Langkah Kaki',
            halaman: '134–146',
            cp: 'Peserta didik mengombinasikan ayunan lengan dengan langkah kaki secara serasi.',
            atp: 'Menjelaskan teknik ayunan satu lengan, dua lengan, dan kombinasi langkah kaki.',
            pemantik: [
              'Apa yang terjadi jika saat senam kaki melangkah tetapi tangan diam kaku?',
              'Bagaimana cara menjaga keseimbangan saat mengayun lengan ke samping dan ke atas?',
            ],
            pengertian: 'Kombinasi gerak berirama adalah memadukan gerak ayunan lengan (ke depan, belakang, samping, atau atas) bersama langkah kaki secara serempak mengikuti irama.',
            contoh: [
              'Ayunan satu lengan ke depan dan belakang bergantian sambil berjalan di tempat.',
              'Ayunan dua lengan ke samping kanan dan kiri bersamaan dengan langkah samping.',
              'Mengangkat kedua lengan ke atas sambil bertepuk tangan pada hitungan ke-4 dan ke-8.',
              'Memutar bahu ke depan dan belakang saat pendinginan.',
            ],
            kosakata: [
              ['Kombinasi', 'Penggabungan dua atau lebih jenis gerakan menjadi satu rangkaian', 'Kombinasi langkah dan ayunan lengan melatih koordinasi.'],
              ['Koordinasi', 'Kemampuan tubuh menggerakkan tangan dan kaki secara serasi', 'Senam irama meningkatkan koordinasi gerak anak.'],
              ['Pendinginan', 'Gerakan pelan dan tarik napas setelah latihan inti selesai', 'Pendinginan mencegah otot terasa pegal.'],
              ['Sikap Awal', 'Posisi tubuh berdiri tegak siap sebelum mulai hitungan', 'Sikap awal: berdiri tegak, lengan rapat di samping badan.'],
              ['Keluwesan', 'Gerakan yang mengalir lembut, tidak kaku', 'Ayunan bahu yang rileks menghasilkan keluwesan.'],
            ],
            penjelasan: [
              {
                subjudul: 'Tips Kompak Saat Kombinasi',
                paragraf: [
                  'Mulailah berlatih langkah kaki dahulu sampai lancar, lalu tambahkan ayunan lengan pelan-pelan. Jaga pandangan lurus ke depan, bahu rileks, dan dengarkan hitungan pemimpin senam.',
                ],
              },
            ],
            tabel: {
              judul: 'Variasi Ayunan Lengan Dasar',
              kolom: ['Jenis Ayunan', 'Arah Gerak', 'Manfaat Utama'],
              baris: [
                ['Ayun 1 lengan depan-belakang', 'Bergantian kanan & kiri', 'Melenturkan sendi bahu'],
                ['Ayun 2 lengan ke samping', 'Serentak kanan lalu kiri', 'Melatih keseimbangan pinggang'],
                ['Ayun 2 lengan ke atas-bawah', 'Lurus di atas kepala lalu turun', 'Melatih otot lengan & dada'],
                ['Putar lengan melingkar', 'Melingkar ke depan/belakang', 'Peregangan bahu & punggung atas'],
              ],
            },
            hafalkan: [
              'Sikap awal ayunan lengan: berdiri tegak, pandangan ke depan, lengan di samping badan.',
              'Kombinasi memadukan langkah kaki dan ayunan lengan secara bersamaan.',
              'Latihan kombinasi melatih koordinasi, keseimbangan, dan konsentrasi.',
              'Ayunan lengan dapat dilakukan dengan satu lengan maupun dua lengan.',
              'Saat mengayun lengan, otot bahu rileks dan lutut sedikit mengeper.',
              'Pendinginan menurunkan detak jantung secara bertahap setelah senam.',
            ],
            tahukahKamu: 'Selain musik, senam irama dapat memakai alat sederhana seperti pita, simpai (hula hoop), gada, atau bola!',
            rangkuman: [
              'Kombinasi langkah kaki dan ayunan lengan membuat senam lebih dinamis dan menyehatkan.',
              'Kunci keberhasilan adalah latihan bertahap dan ketepatan mengikuti irama.',
            ],
            extraPg: [
              {
                soal: 'Kemampuan menggerakkan langkah kaki dan ayunan lengan secara serasi mengikuti musik disebut ....',
                benar: 'Koordinasi gerak',
                salah: ['Daya ledak', 'Kecepatan lari', 'Ketahanan napas'],
                pembahasan: 'Koordinasi menyelaraskan beberapa anggota tubuh (tangan dan kaki) secara bersamaan.',
                level: 'sedang',
              },
            ],
          },
        ],
      },
      {
        babNo: 6,
        babJudul: 'Aktivitas Permainan dan Olahraga di Air',
        ikon: 'waves',
        halaman: '147–172',
        verifikasi: true,
        deskripsi: 'Pengenalan air, keselamatan di kolam renang, gerak meluncur, dan dasar renang gaya dada.',
        subBab: [
          {
            subBabNo: 1,
            subBabJudul: 'Keselamatan di Air dan Pengenalan Dasar Renang',
            halaman: '147–158',
            cp: 'Peserta didik memahami dan mempraktikkan aturan keselamatan di kolam renang serta pengenalan air.',
            atp: 'Menyebutkan aturan keselamatan di air, cara mengambil napas, dan teknik mengapung/meluncur.',
            pemantik: [
              'Apa saja aturan yang harus ditaati saat berenang di kolam renang bersama keluarga?',
              'Mengapa kita dilarang berlari-lari di pinggir kolam renang?',
            ],
            pengertian: 'Pengenalan air adalah latihan awal berenang (berjalan di kolam dangkal, meniup gelembung, mengapung, dan meluncur) agar tubuh terbiasa, berani, dan aman berada di dalam air.',
            contoh: [
              'Berenang hanya di kolam dangkal sesuai tinggi badan dan selalu didampingi guru atau orang tua.',
              'Tidak berlari di tepi kolam karena lantai licin dan berbahaya jika terpeleset.',
              'Melakukan latihan meniup napas melalui mulut/hidung di dalam air dan mengambil napas di atas air.',
              'Tidak berenang sendirian di Sungai Porong atau tambak yang dalam dan berarus deras.',
            ],
            kosakata: [
              ['Meluncur', 'Gerakan tubuh melaju lurus di permukaan air setelah tolakan kaki', 'Meluncur adalah dasar penting sebelum berenang.'],
              ['Mengapung', 'Mempertahankan posisi tubuh tetap di permukaan air tanpa tenggelam', 'Rileks dan menahan napas membantu tubuh mengapung.'],
              ['Pelampung', 'Alat bantu apung (papan luncur/rompi) bagi perenang pemula', 'Pemula memakai papan pelampung saat berlatih kaki.'],
              ['Kram Otot', 'Otot menegang dan nyeri mendadak, sering karena kurang pemanasan', 'Pemanasan mencegah kram saat berenang.'],
              ['Kolam Dangkal', 'Bagian kolam yang kedalamannya di bawah dada siswa', 'Latihan pengenalan air dilakukan di kolam dangkal.'],
            ],
            penjelasan: [
              {
                subjudul: 'Aturan Keselamatan Wajib di Air',
                paragraf: [
                  'Utamakan keselamatan! Lakukan pemanasan, bilas tubuh sebelum masuk kolam, pakai pakaian renang yang sesuai, dilarang saling mendorong teman ke air, dan jangan langsung makan berat sebelum berenang.',
                ],
              },
            ],
            tabel: {
              judul: 'Boleh dan Dilarang Saat di Kolam Renang',
              kolom: ['Boleh / Wajib Dilakukan', 'Dilarang Dilakukan', 'Alasan'],
              baris: [
                ['Pemanasan sebelum masuk kolam', 'Langsung terjun tanpa pemanasan', 'Mencegah kram otot'],
                ['Berjalan pelan di tepi kolam', 'Berlari & kejar-kejaran di tepi kolam', 'Lantai basah dan licin'],
                ['Didampingi guru/orang tua', 'Berenang sendirian di kolam dalam', 'Risiko tenggelam'],
                ['Saling menjaga teman', 'Mendorong atau menenggelamkan teman', 'Berbahaya bagi pernapasan'],
              ],
            },
            hafalkan: [
              'Anak kelas 4 wajib berenang dengan pengawasan guru atau orang tua.',
              'Dilarang berlari di pinggir kolam karena lantai licin dapat menyebabkan jatuh.',
              'Dilarang bercanda saling mendorong atau menenggelamkan teman di air.',
              'Jangan berenang di sungai berarus deras (seperti Sungai Porong) atau tambak dalam.',
              'Pengenalan air meliputi: berjalan di air, latihan napas, mengapung, dan meluncur.',
              'Saat mengambil napas renang: hirup udara lewat mulut di atas air, buang di dalam air.',
            ],
            tahukahKamu: 'Berenang melatih hampir seluruh otot tubuh sekaligus, baik untuk jantung dan paru-paru, serta ramah bagi persendian!',
            rangkuman: [
              'Keselamatan adalah syarat nomor satu dalam aktivitas olahraga air.',
              'Kuasai latihan napas, mengapung, dan meluncur sebelum mempraktikkan gaya renang.',
            ],
            extraPg: [
              {
                soal: 'Saat berlatih berenang, cara mengambil napas yang benar adalah ....',
                benar: 'Menghirup udara melalui mulut di atas permukaan air, lalu membuangnya perlahan di dalam air',
                salah: [
                  'Menghirup air melalui hidung di dalam kolam',
                  'Menahan napas selama 10 menit tanpa berhenti',
                  'Membuka mulut lebar-lebar saat wajah di dalam air',
                ],
                pembahasan: 'Mengambil napas lewat mulut di atas air mencegah air masuk ke saluran hidung.',
                level: 'mudah',
              },
            ],
          },
          {
            subBabNo: 2,
            subBabJudul: 'Gerak Dasar Renang Gaya Dada (Gaya Katak)',
            halaman: '159–172',
            cp: 'Peserta didik mengenal teknik dasar posisi badan, gerakan kaki, lengan, dan pernapasan renang gaya dada.',
            atp: 'Menjelaskan urutan gerak kaki, tangan, dan napas pada renang gaya dada.',
            pemantik: [
              'Hewan apa yang gerakannya mirip dengan renang gaya dada?',
              'Mengapa gaya dada cocok dipelajari oleh perenang pemula?',
            ],
            pengertian: 'Renang gaya dada adalah gaya renang dengan posisi dada menghadap permukaan air, gerakan kaki mendorong seperti katak, dan kedua lengan membuka ke samping lalu ditarik di bawah dada.',
            contoh: [
              'Posisi badan telungkup lurus sejajar permukaan air (streamline).',
              'Gerakan kaki katak: tekuk lutut (tarik tumit), putar telapak kaki ke luar, tendang/dorong, lalu rapatkan lurus.',
              'Gerakan lengan: lurus ke depan, buka ke samping seperti membelah air, tekuk di bawah dada, dorong lurus lagi.',
              'Pengambilan napas dilakukan saat kedua tangan ditarik dan kepala terangkat di permukaan air.',
            ],
            kosakata: [
              ['Gaya Dada', 'Gaya renang seperti katak dengan dada menghadap permukaan air', 'Gaya dada dikenal juga sebagai breaststroke.'],
              ['Streamline', 'Posisi tubuh lurus rata dengan permukaan air untuk mengurangi hambatan', 'Tubuh streamline meluncur lebih cepat.'],
              ['Recovery', 'Gerakan mengembalikan tangan/kaki ke posisi awal lurus', 'Setelah menarik air, tangan kembali lurus ke depan.'],
              ['Fase Dorongan', 'Saat kaki menendang air ke belakang untuk melajukan badan', 'Kekuatan dorong gaya dada berasal dari tungkai kaki.'],
              ['Koordinasi Gaya', 'Perpaduan berurutan antara tarik tangan, napas, tendang kaki, dan luncur', 'Urutan mudah: tarik–napas–tendang–luncur.'],
            ],
            penjelasan: [
              {
                subjudul: 'Urutan 4 Langkah Gaya Dada',
                paragraf: [
                  'Ingat mantra mudah gaya dada: "Tarik (lengan) – Napas (angkat kepala) – Tendang (kaki katak) – Luncur (badan lurus)." Jangan terburu-buru; nikmati luncurannya sebentar!',
                ],
              },
            ],
            tabel: {
              judul: 'Komponen Teknik Renang Gaya Dada',
              kolom: ['Bagian Tubuh', 'Arah / Posisi', 'Tips Benar'],
              baris: [
                ['Posisi Badan', 'Telungkup sejajar air', 'Lurus dan rileks (streamline)'],
                ['Gerakan Kaki', 'Tarik – buka – tendang – rapatkan', 'Seperti kaki katak mendorong air'],
                ['Gerakan Lengan', 'Lurus – buka samping – tarik bawah dada', 'Siku tetap tinggi, telapak mengayuh'],
                ['Pernapasan', 'Angkat dagu saat lengan menarik', 'Buang napas saat wajah masuk air'],
              ],
            },
            hafalkan: [
              'Renang gaya dada disebut juga gaya katak (bahasa Inggris: breaststroke).',
              'Posisi badan gaya dada adalah telungkup (dada menghadap ke permukaan air).',
              'Gerakan kaki gaya dada: tarik tumit, buka ke luar, tendang/dorong, lalu rapatkan.',
              'Gerakan kedua lengan membuka ke samping, menarik ke bawah dada, lalu lurus ke depan.',
              'Sumber dorongan utama pada renang gaya dada berasal dari kedua kaki.',
              'Urutan koordinasi: Tarik tangan → Ambil napas → Tendang kaki → Meluncur.',
            ],
            tahukahKamu: 'Gaya dada adalah gaya renang paling populer untuk rekreasi karena perenang dapat melihat arah depan saat mengangkat kepala mengambil napas!',
            rangkuman: [
              'Gaya dada (gaya katak) mudah dipelajari karena temponya tenang dan teratur.',
              'Kuasi gerakan kaki dengan papan pelampung sebelum menggabungkan tangan dan napas.',
            ],
            extraPg: [
              {
                soal: 'Renang gaya dada sering disebut juga gaya ....',
                benar: 'Katak',
                salah: ['Kupu-kupu', 'Bebas', 'Punggung'],
                pembahasan: 'Gerakan tungkai gaya dada menyerupai kaki katak saat berenang.',
                level: 'mudah',
              },
            ],
          },
        ],
      },
      {
        babNo: 7,
        babJudul: 'Aktivitas Kebugaran Jasmani',
        ikon: 'dumbbell',
        halaman: '173–194',
        verifikasi: true,
        deskripsi: 'Latihan kekuatan otot, daya tahan tubuh, kelenturan, dan kelincahan bagi siswa kelas 4.',
        subBab: [
          {
            subBabNo: 1,
            subBabJudul: 'Latihan Kekuatan dan Daya Tahan Otot',
            halaman: '173–183',
            cp: 'Peserta didik memahami dan mempraktikkan latihan kebugaran jasmani untuk kesehatan (kekuatan & daya tahan).',
            atp: 'Menyebutkan contoh latihan kekuatan otot lengan, perut, punggung, dan tungkai kaki.',
            pemantik: [
              'Mengapa ada anak yang tidak cepat lelah saat bermain bola atau upacara bendera?',
              'Otot bagian mana yang terlatih ketika kita melakukan push-up atau sit-up?',
            ],
            pengertian: 'Kebugaran jasmani adalah kemampuan tubuh melakukan aktivitas sehari-hari dengan semangat tanpa mengalami kelelahan yang berarti, serta masih memiliki cadangan tenaga untuk kegiatan lain.',
            contoh: [
              'Kekuatan otot lengan dan bahu: push-up (bisa bertumpu lutut untuk anak SD) dan gerobak dorong.',
              'Kekuatan otot perut: sit-up (baring duduk).',
              'Kekuatan otot punggung: back-up (telungkup angkat dada).',
              'Kekuatan otot kaki (tungkai): squat jump ringan, naik-turun bangku, dan lompat tali.',
            ],
            kosakata: [
              ['Kebugaran Jasmani', 'Kesanggupan tubuh beraktivitas tanpa kelelahan berlebihan', 'Olahraga rutin menjaga kebugaran jasmani.'],
              ['Kekuatan Otot', 'Kemampuan otot menahan atau mengangkat beban', 'Push-up melatih kekuatan otot lengan.'],
              ['Daya Tahan', 'Kemampuan tubuh bekerja dalam waktu cukup lama tanpa lelah', 'Lari pelan (joging) melatih daya tahan jantung.'],
              ['Push-up', 'Latihan telungkup mendorong tubuh naik turun dengan tangan', 'Push-up menguatkan lengan, bahu, dan dada.'],
              ['Sit-up', 'Latihan baring duduk untuk melatih otot perut', 'Lakukan sit-up di atas matras agar aman.'],
            ],
            penjelasan: [
              {
                subjudul: 'Berlatih Sesuai Usia',
                paragraf: [
                  'Untuk anak usia 9–10 tahun, latihan dilakukan dengan beban tubuh sendiri secara bertahap dan menyenangkan (misalnya 5–10 ulangan), jangan memaksakan diri jika terasa sakit.',
                ],
              },
            ],
            tabel: {
              judul: 'Jenis Latihan dan Otot yang Dilatih',
              kolom: ['Nama Latihan', 'Bagian Otot Utama', 'Unsur Kebugaran'],
              baris: [
                ['Push-up / Gerobak dorong', 'Lengan, bahu, dada', 'Kekuatan otot lengan'],
                ['Sit-up (baring duduk)', 'Otot perut', 'Kekuatan otot perut'],
                ['Back-up', 'Otot punggung', 'Kekuatan otot punggung'],
                ['Joging / Lompat tali', 'Jantung, paru-paru, kaki', 'Daya tahan jantung-paru'],
              ],
            },
            hafalkan: [
              'Kebugaran jasmani adalah kemampuan tubuh beraktivitas tanpa mudah lelah.',
              'Push-up dan berjalan gerobak dorong melatih kekuatan otot lengan.',
              'Sit-up melatih kekuatan otot perut.',
              'Back-up melatih kekuatan otot punggung.',
              'Naik-turun bangku dan lompat tali melatih kekuatan tungkai & daya tahan.',
              'Joging (lari pelan) dan bersepeda melatih daya tahan jantung dan paru-paru.',
            ],
            tahukahKamu: 'Organisasi Kesehatan Dunia (WHO) menganjurkan anak usia sekolah bergerak aktif minimal 60 menit setiap hari!',
            rangkuman: [
              'Kekuatan dan daya tahan dibangun lewat olahraga rutin, makan bergizi, dan tidur cukup.',
              'Gunakan matras dan teknik yang benar agar latihan aman.',
            ],
            extraPg: [
              {
                soal: 'Latihan sit-up (baring duduk) bermanfaat utama untuk melatih kekuatan otot ....',
                benar: 'Perut',
                salah: ['Leher', 'Jari tangan', 'Mata'],
                pembahasan: 'Gerakan mengangkat badan dari posisi telentang memfokuskan kerja pada otot perut.',
                level: 'mudah',
              },
            ],
          },
          {
            subBabNo: 2,
            subBabJudul: 'Latihan Kelenturan dan Kelincahan',
            halaman: '184–194',
            cp: 'Peserta didik mempraktikkan latihan kelenturan sendi dan kelincahan mengubah arah gerak.',
            atp: 'Menyebutkan contoh latihan kelenturan (mencium lutut) dan kelincahan (lari zig-zag, shuttle run).',
            pemantik: [
              'Saat bermain kejar-kejaran, kemampuan apa yang membantumu cepat berbelok menghindari teman?',
              'Bisakah kamu duduk lurus lalu meraih ujung jari kakimu?',
            ],
            pengertian: 'Kelenturan (fleksibilitas) adalah keleluasaan gerak sendi dan elastisitas otot. Kelincahan (agilitas) adalah kemampuan tubuh mengubah arah gerak dengan cepat tanpa kehilangan keseimbangan.',
            contoh: [
              'Kelenturan: duduk selunjur mencium lutut, memutar pinggang, dan peregangan bahu.',
              'Kelincahan: lari bolak-balik (shuttle run) memindahkan bola kecil.',
              'Kelincahan: lari zig-zag melewati deretan kerucut (cone) di lapangan sekolah.',
              'Keseimbangan: berdiri dengan satu kaki (sikap kapal terbang).',
            ],
            kosakata: [
              ['Kelenturan', 'Kemampuan sendi bergerak secara luas dan tidak kaku', 'Peregangan rutin meningkatkan kelenturan.'],
              ['Kelincahan', 'Kemampuan mengubah arah gerak secara cepat dan tepat', 'Pemain sepak bola membutuhkan kelincahan tinggi.'],
              ['Shuttle Run', 'Lari bolak-balik cepat antara dua titik berjarak dekat', 'Shuttle run melatih kelincahan dan kecepatan.'],
              ['Lari Zig-Zag', 'Lari berbelok-belok melewati rintangan', 'Lari zig-zag sangat seru dijadikan lomba kelas.'],
              ['Peregangan', 'Menarik otot perlahan selama 8–10 hitungan', 'Peregangan dilakukan tanpa gerakan mengentak kasar.'],
            ],
            penjelasan: [
              {
                subjudul: 'Faktor Penunjang Kebugaran',
                paragraf: [
                  'Selain olahraga teratur, kebugaran jasmani juga ditentukan oleh makanan bergizi seimbang (4 sehat / Isi Piringku), minum air putih cukup, serta istirahat tidur 9–11 jam per malam untuk anak SD.',
                ],
              },
            ],
            tabel: {
              judul: 'Perbandingan Latihan Kelenturan dan Kelincahan',
              kolom: ['Unsur', 'Contoh Latihan', 'Manfaat'],
              baris: [
                ['Kelenturan', 'Duduk mencium lutut, sikap lilin/kayang ringan', 'Sendi lentur, mengurangi risiko cedera'],
                ['Kelincahan', 'Lari zig-zag, shuttle run (bolak-balik)', 'Cepat berbelok tanpa mudah jatuh'],
                ['Keseimbangan', 'Sikap kapal terbang, jalan di garis lurus', 'Tubuh stabil saat berdiri & bergerak'],
                ['Kecepatan', 'Lari cepat jarak pendek (sprint 30 m)', 'Menempuh jarak dalam waktu singkat'],
              ],
            },
            hafalkan: [
              'Kelenturan (fleksibilitas) adalah keleluasaan gerak persendian tubuh.',
              'Contoh latihan kelenturan: duduk mencium lutut dan peregangan otot.',
              'Kelincahan (agilitas) adalah kemampuan mengubah arah dengan cepat tanpa jatuh.',
              'Contoh latihan kelincahan: lari zig-zag dan lari bolak-balik (shuttle run).',
              'Berdiri satu kaki (sikap kapal terbang) melatih keseimbangan.',
              'Tiga pilar tubuh bugar: olahraga teratur, gizi seimbang, dan tidur cukup.',
            ],
            tahukahKamu: 'Tidur cukup sangat penting bagi anak SD karena hormon pertumbuhan bekerja paling aktif saat kita tidur pulas di malam hari!',
            rangkuman: [
              'Kelenturan menjaga sendi tidak kaku, kelincahan membuat gerak cepat dan sigap.',
              'Kombinasikan olahraga dengan pola makan sehat dan istirahat cukup.',
            ],
            extraPg: [
              {
                soal: 'Lari berbelok-belok (zig-zag) dan lari bolak-balik (shuttle run) bertujuan utama melatih ....',
                benar: 'Kelincahan',
                salah: ['Daya tahan napas', 'Kekuatan otot lengan', 'Tinggi badan'],
                pembahasan: 'Keduanya menuntut tubuh cepat mengubah arah tanpa kehilangan keseimbangan (kelincahan).',
                level: 'mudah',
              },
            ],
          },
        ],
      },
      {
        babNo: 8,
        babJudul: 'Kebersihan dan Kesehatan Alat Reproduksi serta Pencegahan Penyakit',
        ikon: 'shield',
        halaman: '195–218',
        verifikasi: true,
        deskripsi: 'Menjaga kebersihan diri dan alat reproduksi serta mengenal pencegahan penyakit menular dan tidak menular.',
        subBab: [
          {
            subBabNo: 1,
            subBabJudul: 'Menjaga Kebersihan Diri dan Kesehatan Alat Reproduksi',
            halaman: '195–206',
            cp: 'Peserta didik memahami konsep pemeliharaan kebersihan dan kesehatan diri serta alat reproduksi secara santun dan sesuai usia.',
            atp: 'Menyebutkan cara menjaga kebersihan diri, pakaian dalam, dan privasi tubuh yang sehat.',
            pemantik: [
              'Berapa kali sebaiknya kita mandi dan mengganti pakaian dalam setiap hari?',
              'Mengapa pakaian yang basah oleh keringat setelah olahraga harus segera diganti?',
            ],
            pengertian: 'Pemeliharaan kebersihan alat reproduksi adalah kebiasaan merawat kebersihan area pribadi tubuh dengan benar agar terhindar dari kuman, jamur, rasa gatal, iritasi, dan infeksi saluran kemih.',
            contoh: [
              'Mandi dua kali sehari menggunakan air bersih dan sabun, lalu mengeringkan badan dengan handuk bersih.',
              'Mengganti pakaian dalam minimal dua kali sehari atau segera jika basah/berkeringat.',
              'Mencuci tangan dengan sabun setelah buang air kecil atau buang air besar.',
              'Memilih pakaian dalam berbahan katun yang menyerap keringat dan tidak terlalu ketat.',
            ],
            kosakata: [
              ['Higienis', 'Bersih dan bebas dari kuman penyebab penyakit', 'Gunakan toilet sekolah secara higienis.'],
              ['Privasi Tubuh', 'Bagian tubuh pribadi yang tertutup pakaian dalam dan harus dijaga', 'Tidak seorang pun boleh menyentuh area pribadi tanpa alasan medis/izin orang tua.'],
              ['Katun', 'Bahan kain alami dari kapas yang lembut dan menyerap keringat', 'Pakaian dalam katun mencegah kelembapan berlebih.'],
              ['Infeksi', 'Masuk dan berkembangnya kuman/jamur penyebab penyakit', 'Area lembap dan kotor mudah memicu infeksi.'],
              ['Sanitasi', 'Usaha menjaga kebersihan air dan toilet lingkungan', 'Siram toilet hingga bersih setelah digunakan.'],
            ],
            penjelasan: [
              {
                subjudul: 'Aturan Sentuhan Aman dan Tidak Aman',
                paragraf: [
                  'Tubuhmu adalah milikmu yang berharga. Bagian tubuh yang tertutup baju renang adalah area pribadi. Jika ada orang yang mencoba menyentuh secara tidak sopan, berani katakan "TIDAK!", segera menjauh, dan laporkan kepada orang tua atau guru yang dipercaya.',
                ],
              },
            ],
            tabel: {
              judul: 'Kebiasaan Sehat Merawat Kebersihan Diri',
              kolom: ['Kebiasaan', 'Anjuran Benar', 'Manfaat'],
              baris: [
                ['Mandi & handuk', '2× sehari, handuk pribadi kering', 'Menghilangkan keringat & kuman'],
                ['Pakaian dalam', 'Ganti minimal 2× sehari, bahan katun', 'Tidak lembap, bebas jamur/gatal'],
                ['Setelah ke toilet', 'Basuh air bersih, keringkan, cuci tangan', 'Mencegah infeksi saluran kemih'],
                ['Menahan kencing', 'Jangan sering ditahan', 'Menjaga kesehatan ginjal & kandung kemih'],
              ],
            },
            hafalkan: [
              'Mandi minimal 2 kali sehari memakai air bersih dan sabun.',
              'Ganti pakaian dalam minimal 2 kali sehari atau saat basah berkeringat.',
              'Pilih pakaian dalam berbahan katun agar mudah menyerap keringat.',
              'Selalu cuci tangan pakai sabun setelah dari toilet dan menyiram toilet hingga bersih.',
              'Gunakan handuk pribadi yang bersih dan jemur setelah dipakai (jangan bergantian).',
              'Jangan sering menahan buang air kecil dan minumlah air putih yang cukup.',
            ],
            tahukahKamu: 'Mencuci tangan pakai sabun selama minimal 20 detik mampu menghilangkan sebagian besar kuman penyebab diare dan flu!',
            rangkuman: [
              'Kebersihan diri dan area pribadi mencegah gatal, jamur, serta infeksi.',
              'Jaga privasi tubuh dan berani melapor ke orang tua/guru jika merasa tidak aman.',
            ],
            extraPg: [
              {
                soal: 'Bahan kain yang paling baik dan sehat untuk pakaian dalam karena mudah menyerap keringat adalah ....',
                benar: 'Katun',
                salah: ['Plastik', 'Parasut', 'Nilon tebal'],
                pembahasan: 'Kain katun lembut, memiliki sirkulasi udara baik, dan menyerap keringat.',
                level: 'mudah',
              },
            ],
          },
          {
            subBabNo: 2,
            subBabJudul: 'Pencegahan Penyakit Menular dan Tidak Menular',
            halaman: '207–218',
            cp: 'Peserta didik mengenali contoh penyakit menular dan tidak menular serta perilaku hidup bersih dan sehat (PHBS).',
            atp: 'Menjelaskan gerakan 3M Plus untuk mencegah DBD serta contoh PHBS di sekolah dan rumah.',
            pemantik: [
              'Saat musim hujan di Sidoarjo, mengapa kita harus rajin menguras bak mandi dan menutup tempat air?',
              'Apa perbedaan flu (menular) dengan sakit maag (tidak menular)?',
            ],
            pengertian: 'Penyakit menular adalah penyakit yang dapat berpindah dari satu orang ke orang lain melalui udara, sentuhan, makanan, atau perantara hewan (seperti nyamuk). Penyakit tidak menular tidak dapat berpindah ke orang lain, biasanya karena pola hidup atau keturunan.',
            contoh: [
              'Menular: flu, batuk pilek, diare, demam berdarah dengue (DBD), panu/kudis.',
              'Tidak menular: sakit maag, sariawan, asma, diabetes, obesitas.',
              'Mencegah DBD dengan 3M Plus: Menguras, Menutup, dan Mendaur ulang barang bekas.',
              'Mencegah diare dengan mencuci tangan pakai sabun dan makan jajanan sehat tertutup.',
            ],
            kosakata: [
              ['Penyakit Menular', 'Penyakit yang bisa berpindah ke orang lain karena kuman/virus', 'Flu menular lewat percikan batuk dan bersin.'],
              ['DBD', 'Demam Berdarah Dengue yang ditularkan nyamuk Aedes aegypti', 'Nyamuk DBD berkembang biak di genangan air bersih.'],
              ['3M Plus', 'Menguras, Menutup, Mendaur ulang/memanfaatkan barang bekas + antinyamuk', 'Warga Porong melakukan 3M Plus setiap akhir pekan.'],
              ['PHBS', 'Perilaku Hidup Bersih dan Sehat', 'Membuang sampah pada tempatnya adalah bagian dari PHBS.'],
              ['Etika Batuk', 'Menutup mulut/hidung dengan tisu atau siku bagian dalam saat batuk', 'Etika batuk mencegah penyebaran virus ke teman.'],
            ],
            penjelasan: [
              {
                subjudul: 'Mencegah Lebih Baik daripada Mengobati',
                paragraf: [
                  'Penyakit menular berpindah lewat udara (seperti flu), makanan/tangan kotor (diare), atau gigitan nyamuk (DBD). Di Kecamatan Porong saat musim hujan, masyarakat rutin membersihkan bak penampungan air dan mengubur kaleng bekas dengan gerakan 3M Plus untuk memutus perkembangbiakan jentik nyamuk Aedes aegypti.',
                  'Sementara itu, jika kamu sedang batuk atau bersin, terapkan etika batuk: gunakan masker dan tutup mulut memakai siku bagian dalam (bukan telapak tangan terbuka agar kuman tidak menempel ke gagang pintu atau buku teman). Di sekolah, pilih selalu jajanan yang bersih, tertutup, dan tidak berwarna mencolok.',
                ],
                latihanSingkat: {
                  pertanyaan: 'Apa perbedaan utama cara penularan penyakit diare dan Demam Berdarah Dengue (DBD)?',
                  jawaban: 'Diare umumnya masuk lewat makanan/minuman atau tangan yang kotor oleh kuman, sedangkan DBD ditularkan oleh gigitan nyamuk Aedes aegypti.',
                },
              },
            ],
            tabel: {
              judul: 'Contoh Penyakit Menular dan Cara Pencegahannya',
              kolom: ['Penyakit', 'Penyebab / Perantara', 'Cara Pencegahan'],
              baris: [
                ['DBD', 'Nyamuk Aedes aegypti', 'Gerakan 3M Plus (kuras, tutup, daur ulang)'],
                ['Diare', 'Makanan/tangan kotor (bakteri)', 'Cuci tangan pakai sabun, jajan bersih'],
                ['Flu / Influenza', 'Virus lewat udara/percikan', 'Pakai masker, etika batuk, makan bergizi'],
                ['Panu / Penyakit kulit', 'Jamur (lembap/handuk bersama)', 'Mandi rutin, handuk pribadi, ganti baju basah'],
              ],
            },
            hafalkan: [
              'Penyakit menular dapat berpindah (contoh: flu, diare, DBD, cacar, panu).',
              'Penyakit tidak menular tidak berpindah (contoh: maag, asma, diabetes, alergi).',
              'DBD ditularkan oleh nyamuk Aedes aegypti yang suka genangan air bersih.',
              'Gerakan 3M: Menguras bak air, Menutup wadah air, Mendaur ulang barang bekas.',
              'Diare dicegah dengan cuci tangan pakai sabun dan memilih makanan higienis.',
              'Etika batuk/bersin: tutup dengan tisu atau lengan atas/siku bagian dalam.',
            ],
            tahukahKamu: 'Nyamuk Aedes aegypti pembawa virus DBD memiliki ciri belang hitam-putih pada kaki dan tubuhnya serta paling aktif menggigit di pagi dan sore hari.',
            rangkuman: [
              'PHBS, 3M Plus, dan etika batuk melindungi kita dan teman-teman dari penyakit.',
              'Mencegah penyakit jauh lebih mudah dan nyaman daripada mengobati.',
            ],
            extraPg: [
              {
                soal: 'Kepanjangan dari gerakan 3M untuk memberantas sarang nyamuk DBD adalah ....',
                benar: 'Menguras, Menutup, dan Mendaur ulang barang bekas',
                salah: [
                  'Makan, Minum, dan Mandi',
                  'Membaca, Menulis, dan Menghitung',
                  'Menyapu, Mengepel, dan Mengelap',
                ],
                pembahasan: '3M adalah Menguras tempat penampungan air, Menutup rapat wadah air, dan Mendaur ulang/memanfaatkan barang bekas.',
                level: 'mudah',
              },
            ],
          },
        ],
      },
    ],
  },
];
