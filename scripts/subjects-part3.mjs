import { IMG } from './helpers.mjs';

export const SUBJECTS_PART_3 = [
  // =========================================================================
  // 7. SENI DAN BUDAYA (SENI RUPA) — 6 UNIT SEMESTER GENAP (Unit 7–12), 12 SUB BAB
  // =========================================================================
  {
    slug: 'seni-rupa',
    nama: 'Seni dan Budaya (Seni Rupa)',
    namaPendek: 'Seni Rupa',
    ikon: 'palette',
    warnaBlok: '#9333EA',
    warnaAksen: '#7E22CE',
    defaultImg: IMG.seni,
    deskripsi: 'SIBI Unit 7–12: Komik sederhana, celengan daur ulang, layang-layang hias, wayang bayangan (shadow puppet), menghias jadwal pelajaran, dan kelas apresiasi seniman setempat.',
    bukuUtama: 'Buku Panduan Guru Seni Rupa untuk SD Kelas IV',
    penulisBuku: 'Samuel Indratma dan Faisal Kamandobat',
    penerbitBuku: 'Pusat Kurikulum dan Perbukuan, Kemendikbudristek',
    tahunBuku: 2021,
    bab: [
      {
        babNo: 7,
        babJudul: 'Unit 7: Komik Sederhana tentang Sahabat dan Keluarga',
        ikon: 'book',
        halaman: '75–92',
        verifikasi: true,
        deskripsi: 'Mengenal unsur komik (panel, tokoh, balon kata) dan merancang komik strip 4–6 panel.',
        subBab: [
          {
            subBabNo: 1,
            subBabJudul: 'Mengenal Unsur-Unsur Komik Sederhana',
            halaman: '75–83',
            cp: 'Peserta didik memahami unsur rupa dan narasi visual pada karya komik sederhana.',
            atp: 'Menyebutkan pengertian dan bagian utama komik (panel, parit, balon kata, efek suara, tokoh).',
            pemantik: [
              'Cerita komik anak apa yang paling kamu suka baca?',
              'Apa bedanya balon kata yang runcing dengan balon kata berbentuk awan?',
            ],
            pengertian: 'Komik adalah karya seni rupa yang memadukan rangkaian gambar berurutan dan teks percakapan singkat di dalam kotak-kotak (panel) untuk menyampaikan cerita atau pesan secara menarik.',
            bacaanInti: {
              judul: 'Tiga Bentuk Balon Kata Komik',
              teks: 'Dalam membuat komik strip 4–6 panel, bentuk balon kata membantu pembaca langsung tahu suara tokohnya! Balon oval berekor lurus berarti dialog biasa; balon berbentuk awan berekor gelembung kecil berarti suara dalam hati (pikiran); sedangkan balon bergerigi tajam dipakai saat tokoh berteriak kaget atau penuh semangat!',
            },
            contoh: [
              'Komik strip 4 panel tentang tolong-menolong di sekolah.',
              'Balon kata berbentuk bulat/lonjong untuk dialog biasa.',
              'Balon kata berbentuk awan untuk pikiran dalam hati tokoh.',
              'Balon kata bergerigi/runcing untuk suara teriakan atau kaget.',
            ],
            kosakata: [
              ['Panel', 'Kotak bingkai yang memuat satu adegan gambar komik', 'Komik strip ini terdiri atas empat panel.'],
              ['Parit (Gutter)', 'Ruang kosong tipis di antara dua panel komik', 'Parit membuat perpindahan adegan rapi.'],
              ['Balon Kata', 'Wadah berbentuk gelembung berisi ucapan atau pikiran tokoh', 'Tulis dialog singkat dan jelas di balon kata.'],
              ['Onomatope', 'Tulisan tiruan bunyi seperti "BRUK!", "KRING!", "BYUR!"', 'Efek bunyi "KRING!" menandakan bel sekolah berbunyi.'],
              ['Komik Strip', 'Komik pendek berisi 3–6 panel dalam satu halaman', 'Siswa kelas 4 berlatih membuat komik strip.'],
            ],
            penjelasan: [
              {
                subjudul: 'Pesan Baik dalam Komik',
                paragraf: [
                  'Komik anak yang baik memiliki alur sederhana (awal–masalah–penyelesaian), ekspresi wajah tokoh yang jelas (senang, kaget, sedih), dan pesan moral positif tentang persahabatan, keluarga, atau kebersihan lingkungan.',
                ],
              },
            ],
            tabel: {
              judul: 'Jenis Balon Kata dalam Komik',
              kolom: ['Bentuk Balon Kata', 'Fungsi', 'Contoh Isi'],
              baris: [
                ['Oval/bulat ekor lurus', 'Percakapan biasa', '"Ayo kita belajar bersama!"'],
                ['Awan ekor bulatan kecil', 'Pikiran / membatin', '"Wah, nanti sore mau hujan, ya?"'],
                ['Gerigi / runcing', 'Teriakan / kaget', '"AWAS, BOLA DATANG!"'],
                ['Kotak (narasi)', 'Keterangan waktu/tempat', '"Pagi hari di SDN Porong..."'],
              ],
            },
            hafalkan: [
              'Komik adalah cerita bergambar berurutan yang dilengkapi teks dialog singkat.',
              'Panel adalah kotak bingkai yang berisi satu adegan gambar.',
              'Balon kata bulat = dialog biasa; balon awan = pikiran; balon gerigi = teriakan.',
              'Kotak narasi (caption) menjelaskan latar waktu atau tempat cerita.',
              'Tiruan bunyi dalam komik disebut onomatope (contoh: KRING!, PLOK!).',
              'Ciri komik: gambar ekspresif, kalimat ringkas, dan alur mudah dipahami.',
            ],
            tahukahKamu: 'Di Indonesia, komik tradisional sudah dikenal sejak dahulu lewat relief candi yang menceritakan kisah secara berurutan dari panel ke panel!',
            rangkuman: [
              'Komik menggabungkan seni gambar dan cerita tertulis.',
              'Unsur utamanya: panel, parit, tokoh, balon kata, narasi, dan tiruan bunyi.',
            ],
            extraPg: [
              {
                soal: 'Kotak-kotak bingkai yang berisi satu adegan gambar pada komik disebut ....',
                benar: 'Panel',
                salah: ['Bait', 'Paragraf', 'Sumbu'],
                pembahasan: 'Setiap adegan komik digambar di dalam kotak yang disebut panel.',
                level: 'mudah',
              },
            ],
          },
          {
            subBabNo: 2,
            subBabJudul: 'Langkah Membuat Komik Strip Bertema Lokal',
            halaman: '84–92',
            cp: 'Peserta didik menciptakan karya komik sederhana tentang kehidupan sahabat dan keluarga.',
            atp: 'Mengurutkan tahapan membuat komik: ide, naskah, sketsa pensil, penebalan garis, dan pewarnaan.',
            pemantik: [
              'Cerita seru apa di rumah atau di Sidoarjo yang ingin kamu jadikan komik?',
              'Mengapa saat menggambar komik sebaiknya membuat sketsa pensil tipis dahulu?',
            ],
            pengertian: 'Proses pembuatan komik strip dilakukan secara bertahap mulai dari menentukan tema dan tokoh, membuat sketsa ringan dengan pensil, menebalkan garis (inking), mengisi balon kata, hingga mewarnai.',
            contoh: [
              'Tema komik: "Berbagi Kerupuk Udang di Kelas" atau "Piknik ke Candi Pari".',
              'Membuat sketsa tipis memakai pensil 2B agar mudah dihapus jika salah.',
              'Menebalkan garis utama (inking) dengan spidol hitam halus atau pena gambar.',
              'Mewarnai dengan pensil warna atau krayon agar tokoh tampak menonjol.',
            ],
            kosakata: [
              ['Sketsa', 'Gambar rancangan awal yang dibuat tipis dengan pensil', 'Buat sketsa tokoh sebelum menebalkan garis.'],
              ['Inking', 'Proses menebalkan garis sketsa memakai tinta/spidol hitam', 'Setelah inking, hapus sisa garis pensil perlahan.'],
              ['Ekspresi', 'Raut wajah tokoh yang menunjukkan perasaan', 'Alis naik dan senyum lebar menunjukkan rasa gembira.'],
              ['Proporsi', 'Perbandingan ukuran bagian tubuh agar tampak serasi', 'Jaga ukuran tokoh konsisten di tiap panel.'],
              ['Alur Cerita', 'Urutan kejadian dari awal hingga akhir cerita', 'Tentukan awal, inti, dan akhir sebelum menggambar.'],
            ],
            penjelasan: [
              {
                subjudul: 'Tips Penulisan Teks di Komik',
                paragraf: [
                  'Tulislah teks dialog dahulu sebelum menggambar lingkaran balon katanya, supaya tulisanmu tidak berdesakan atau keluar dari balon! Baca komik di Indonesia berurutan dari kiri ke kanan, atas ke bawah.',
                ],
              },
            ],
            tabel: {
              judul: '5 Langkah Membuat Komik Strip',
              kolom: ['Tahap', 'Kegiatan', 'Alat Utama'],
              baris: [
                ['1. Ide & Naskah', 'Menentukan tema, tokoh, dan dialog 4 panel', 'Kertas catatan & pensil'],
                ['2. Garis Panel', 'Membagi kertas jadi 4 kotak rapi', 'Penggaris & pensil'],
                ['3. Sketsa', 'Menggambar tokoh & latar tipis-tipis', 'Pensil 2B & penghapus'],
                ['4. Inking & Teks', 'Menebalkan garis dan menulis balon kata', 'Spidol hitam tipis / pulpen'],
                ['5. Pewarnaan', 'Memberi warna cerah & bersih', 'Pensil warna / krayon'],
              ],
            },
            hafalkan: [
              'Urutan membuat komik: ide/naskah → garis panel → sketsa → penebalan (inking) → pewarnaan.',
              'Gunakan pensil tipis saat sketsa agar mudah diperbaiki dengan penghapus.',
              'Arah baca komik Indonesia adalah dari kiri ke kanan, lalu atas ke bawah.',
              'Tulis dialog terlebih dahulu baru buat garis balon kata agar muat rapi.',
              'Pastikan bentuk dan baju tokoh tetap sama (konsisten) dari panel 1 sampai panel terakhir.',
              'Sisipkan pesan moral positif pada akhir komik.',
            ],
            tahukahKamu: 'Banyak komikus profesional menggunakan kertas berukuran lebih besar saat menggambar agar detail kecil lebih mudah dikerjakan.',
            rangkuman: [
              'Pembuatan komik memerlukan perencanaan naskah, sketsa, inking, dan pewarnaan.',
              'Dialog yang singkat dan ekspresi jelas membuat komik menyenangkan dibaca.',
            ],
            extraPg: [
              {
                soal: 'Agar tulisan dialog tidak terlalu sempit atau keluar garis, sebaiknya kita ....',
                benar: 'Menulis teks dialog lebih dahulu, lalu membuat lingkaran balon kata di sekelilingnya',
                salah: [
                  'Menggambar balon kata sekecil mungkin terlebih dahulu',
                  'Menghapus semua teks setelah mewarnai',
                  'Menulis dengan huruf tumpang tindih',
                ],
                pembahasan: 'Menulis teks dahulu membantu menyesuaikan ukuran balon kata dengan panjang kalimat.',
                level: 'sedang',
              },
            ],
          },
        ],
      },
      {
        babNo: 8,
        babJudul: 'Unit 8: Menabung pada Celengan Indah Buatan Sendiri',
        ikon: 'recycle',
        halaman: '93–108',
        verifikasi: true,
        deskripsi: 'Kriya 3 dimensi dari bahan daur ulang, prinsip 3R, serta desain celengan kreatif.',
        subBab: [
          {
            subBabNo: 1,
            subBabJudul: 'Karya 3 Dimensi dan Bahan Daur Ulang (3R)',
            halaman: '93–100',
            cp: 'Peserta didik mengenal karya seni rupa tiga dimensi fungsional dari bahan bekas.',
            atp: 'Menjelaskan ciri karya 3 dimensi, prinsip 3R, dan contoh bahan bekas aman untuk celengan.',
            pemantik: [
              'Barang bekas apa di rumahmu yang bisa diubah menjadi tempat menabung yang lucu?',
              'Apa perbedaan gambar komik (2D) dengan celengan (3D)?',
            ],
            pengertian: 'Karya seni rupa 3 dimensi (3D) adalah karya yang memiliki panjang, lebar, dan tinggi (volume), sehingga dapat dilihat dari berbagai arah. Celengan daur ulang adalah kriya 3D fungsional yang memanfaatkan barang bekas pakai.',
            contoh: [
              'Botol plastik bekas air mineral dihias menjadi celengan ikan bandeng atau kucing.',
              'Kaleng bekas susu/biskuit dibungkus kertas warna dan kain flanel.',
              'Kardus bekas sepatu dibentuk menjadi celengan rumah kotak.',
              'Tabung karton bekas tisu gulung atau kaleng keripik.',
            ],
            kosakata: [
              ['3 Dimensi (3D)', 'Karya yang punya panjang, lebar, tinggi, dan volume', 'Celengan dan patung adalah karya 3 dimensi.'],
              ['Kriya / Seni Terapan', 'Karya seni yang indah sekaligus berguna dipakai sehari-hari', 'Celengan termasuk seni rupa terapan.'],
              ['Reduce', 'Mengurangi penggunaan barang yang cepat menjadi sampah', 'Membawa botol minum sendiri adalah contoh reduce.'],
              ['Reuse', 'Menggunakan kembali barang bekas yang masih layak', 'Memakai toples bekas untuk wadah pensil adalah reuse.'],
              ['Recycle', 'Mendaur ulang barang bekas menjadi karya atau produk baru', 'Membuat celengan dari botol bekas adalah recycle.'],
            ],
            penjelasan: [
              {
                subjudul: 'Keindahan dan Fungsi',
                paragraf: [
                  'Membuat celengan sendiri menggabungkan dua manfaat sekaligus: mengurangi sampah plastik di lingkungan Sidoarjo dan menumbuhkan semangat menabung setiap hari.',
                ],
              },
            ],
            tabel: {
              judul: 'Prinsip 3R dalam Seni Daur Ulang',
              kolom: ['Prinsip', 'Arti', 'Contoh oleh Siswa'],
              baris: [
                ['Reduce', 'Mengurangi sampah', 'Bawa kotak makan & botol minum sendiri'],
                ['Reuse', 'Memakai ulang', 'Pakai sisi kosong kertas bekas untuk coretan'],
                ['Recycle', 'Mendaur ulang', 'Ubah botol plastik/kaleng menjadi celengan hias'],
              ],
            },
            hafalkan: [
              'Karya 2D hanya punya panjang & lebar (komik, lukisan); karya 3D punya panjang, lebar, tinggi/volume.',
              'Celengan adalah karya seni rupa 3 dimensi terapan (indah dan berguna).',
              'Prinsip 3R: Reduce (kurangi), Reuse (pakai ulang), Recycle (daur ulang).',
              'Bahan bekas aman untuk celengan: botol plastik, kardus, tabung karton, kaleng tidak tajam.',
              'Cuci dan keringkan bahan bekas sebelum dihias agar bersih dan tidak bau.',
              'Lubang koin harus cukup lebar untuk uang koin dan lipatan uang kertas.',
            ],
            tahukahKamu: 'Sampah botol plastik membutuhkan waktu ratusan tahun untuk terurai di tanah, jadi mendaur ulangnya sangat membantu menjaga bumi!',
            rangkuman: [
              'Celengan daur ulang melatih kreativitas 3D, kepedulian lingkungan, dan kebiasaan hemat.',
              'Terapkan 3R: Reduce, Reuse, Recycle.',
            ],
            extraPg: [
              {
                soal: 'Karya seni rupa yang memiliki ukuran panjang, lebar, dan tinggi serta dapat dilihat dari segala arah disebut karya ....',
                benar: 'Tiga dimensi (3D)',
                salah: ['Dua dimensi (2D)', 'Satu dimensi (1D)', 'Teks narasi'],
                pembahasan: 'Ciri utama karya 3 dimensi adalah memiliki volume (ruang/tinggi).',
                level: 'mudah',
              },
            ],
          },
          {
            subBabNo: 2,
            subBabJudul: 'Merancang dan Menghias Celengan dengan Aman',
            halaman: '101–108',
            cp: 'Peserta didik merancang dan menghias celengan dengan memperhatikan fungsi, estetika, dan keselamatan kerja.',
            atp: 'Menyebutkan alat, langkah pembuatan, dan aturan keselamatan saat memotong bahan celengan.',
            pemantik: [
              'Siapa yang sebaiknya membantu saat melubangi botol plastik atau kaleng yang keras?',
              'Hiasan warna apa yang membuat celenganmu terlihat rapi dan menarik?',
            ],
            pengertian: 'Merancang celengan berarti menentukan bentuk, ukuran lubang uang, warna, dan bahan hiasan secara terencana sambil mengutamakan keselamatan saat memakai gunting, cutter, atau lem.',
            contoh: [
              'Meminta bantuan guru atau orang tua saat melubangi botol dengan cutter.',
              'Melapisi tepi lubang koin dengan selotip kertas agar tidak tajam melukai jari.',
              'Menghias badan celengan memakai kertas origami, pita, kancing bekas, atau cat poster.',
              'Menulis target tabungan di bagian depan celengan, misalnya "Untuk Beli Buku Cerita".',
            ],
            kosakata: [
              ['Estetika', 'Nilai keindahan pada bentuk, warna, dan kerapian karya', 'Kombinasi warna serasi menambah estetika celengan.'],
              ['Rancangan / Desain', 'Gambar rencana bentuk sebelum karya dibuat', 'Buat desain celengan ikan bandeng di buku gambar.'],
              ['Komposisi Warna', 'Pengaturan perpaduan warna agar sedap dipandang', 'Padukan warna terang dan gelap secara seimbang.'],
              ['Keselamatan Kerja', 'Aturan agar tidak terluka saat menggunakan alat tajam', 'Gunakan gunting ujung tumpul dan minta bantuan dewasa untuk cutter.'],
              ['Finishing', 'Tahap penyelesaian akhir agar karya rapi, kuat, dan bersih', 'Pastikan lem sudah kering sempurna pada tahap finishing.'],
            ],
            penjelasan: [
              {
                subjudul: 'Langkah Kerja Rapi dan Aman',
                paragraf: [
                  'Siapkan alas koran sebelum mengecat atau mengelem. Setelah selesai membuat karya, bersihkan meja, tutup botol lem, dan buang potongan sampah kecil ke tempat sampah.',
                ],
              },
            ],
            tabel: {
              judul: 'Alat dan Fungsi Pembuatan Celengan',
              kolom: ['Alat / Bahan', 'Fungsi', 'Catatan Aman'],
              baris: [
                ['Gunting', 'Memotong kertas hias/flanel', 'Gunakan dengan hati-hati, jangan diarahkan ke teman'],
                ['Cutter', 'Membuat celah lubang uang', 'Wajib dibantu guru/orang tua'],
                ['Lem kertas / lem PVA', 'Menempel origami & hiasan', 'Oleskan secukupnya agar tidak belepotan'],
                ['Selotip / lakban kertas', 'Menutup pinggiran lubang', 'Agar jari tidak tergores saat menabung'],
              ],
            },
            hafalkan: [
              'Urutan membuat celengan: siapkan bahan bersih → desain → lubangi → lapisi badan → hias → finishing.',
              'Pemakaian cutter untuk melubangi bahan keras WAJIB dibantu orang dewasa.',
              'Tutup tepi lubang koin dengan selotip agar halus dan aman bagi jari.',
              'Gunakan alas koran saat mengecat/mengelem agar meja tetap bersih.',
              'Estetika adalah keindahan karya; fungsi adalah kegunaan karya.',
              'Bersihkan kembali area kerja setelah selesai berkarya.',
            ],
            tahukahKamu: 'Memberi label tujuan tabungan (misalnya gambar buku atau sepeda) pada celengan terbukti membuat anak lebih semangat menabung!',
            rangkuman: [
              'Celengan yang baik memadukan fungsi kuat, hiasan indah, dan proses pembuatan yang aman.',
              'Utamakan keselamatan kerja terutama saat memakai alat potong.',
            ],
            extraPg: [
              {
                soal: 'Tindakan paling aman saat hendak membuat lubang uang pada botol plastik tebal dengan cutter adalah ....',
                benar: 'Meminta bantuan guru atau orang tua untuk melubanginya',
                salah: [
                  'Memotong sambil berlari-lari di kelas',
                  'Menekan cutter keras-keras ke arah telapak tangan',
                  'Menggunakan gigi untuk merobek botol',
                ],
                pembahasan: 'Cutter sangat tajam sehingga anak kelas 4 perlu pendampingan orang dewasa.',
                level: 'mudah',
              },
            ],
          },
        ],
      },
      {
        babNo: 9,
        babJudul: 'Unit 9: Membuat dan Menghias Layang-Layang',
        ikon: 'wind',
        halaman: '109–124',
        verifikasi: true,
        deskripsi: 'Prinsip keseimbangan simetris, desain motif layang-layang, dan cara bermain aman.',
        subBab: [
          {
            subBabNo: 1,
            subBabJudul: 'Bentuk, Rangka, dan Keseimbangan Layang-Layang',
            halaman: '109–116',
            cp: 'Peserta didik memahami prinsip keseimbangan simetris dan fungsi bagian-bagian layang-layang.',
            atp: 'Menyebutkan bagian layang-layang (rangka, sayap, tali goci, ekor) serta bahan ringan yang tepat.',
            pemantik: [
              'Mengapa layang-layang bisa terbang tinggi di udara saat angin bertiup?',
              'Apa akibatnya jika sayap kiri layang-layang lebih berat dari sayap kanan?',
            ],
            pengertian: 'Layang-layang adalah karya seni rupa sekaligus mainan tradisional berbentuk bangun datar bersayap ringan dan berangka bambu yang diterbangkan ke udara menggunakan benang dengan bantuan angin.',
            contoh: [
              'Rangka utama dari dua bilah bambu tipis (tegak dan melintang) yang diikat menyilang.',
              'Sayap dari kertas minyak (kertas wajik) atau plastik tipis yang ringan.',
              'Ekor pita panjang untuk menjaga kestabilan layang-layang di udara.',
              'Bentuk umum: belah ketupat/layang-layang simetris kanan dan kiri.',
            ],
            kosakata: [
              ['Simetris', 'Sama bentuk, ukuran, dan berat antara sisi kiri dan kanan', 'Sayap layang-layang harus simetris agar seimbang.'],
              ['Kertas Minyak', 'Kertas tipis, ringan, dan agak licin untuk sayap layang-layang', 'Kertas minyak mudah diterbangkan angin.'],
              ['Tali Goci / Kama', 'Tali pengikat di rangka depan yang disambung ke benang utama', 'Tali goci mengatur sudut layang-layang terhadap angin.'],
              ['Ekor / Buntut', 'Hiasan pita di bagian bawah sebagai penyeimbang terbang', 'Ekor mencegah layang-layang berputar tak terkendali.'],
              ['Bilah Bambu', 'Potongan bambu tipis, lurus, ringan, dan lentur', 'Bambu yang lentur tidak mudah patah tertiup angin.'],
            ],
            penjelasan: [
              {
                subjudul: 'Kunci Agar Layang-Layang Bisa Terbang',
                paragraf: [
                  'Layang-layang membutuhkan dua hal utama: bahan yang RINGAN dan keseimbangan SIMETRIS kiri-kanan. Cara mengetes keseimbangan: gantung rangka melintang di tengah; jika tidak miring ke satu sisi, artinya sudah seimbang!',
                ],
              },
            ],
            tabel: {
              judul: 'Bagian Utama Layang-Layang dan Fungsinya',
              kolom: ['Bagian', 'Bahan Umum', 'Fungsi'],
              baris: [
                ['Rangka', 'Bambu tipis / lidi', 'Menopang bentuk layang-layang'],
                ['Sayap (layar)', 'Kertas minyak / plastik tipis', 'Menangkap dorongan angin'],
                ['Tali goci', 'Benang katun/jahit kuat', 'Mengatur keseimbangan sudut angin'],
                ['Ekor pita', 'Kertas krep / plastik', 'Menstabilkan arah saat terbang'],
              ],
            },
            hafalkan: [
              'Layang-layang memadukan unsur seni rupa (hiasan) dan sains (gaya angin & keseimbangan).',
              'Syarat layang-layang terbang stabil: ringan dan simetris kiri-kanan.',
              'Empat bagian utama: rangka, sayap, tali goci, dan ekor.',
              'Bahan rangka terbaik adalah bambu tipis yang ringan dan lentur.',
              'Bahan sayap sebaiknya kertas minyak atau plastik tipis, bukan karton tebal.',
              'Ekor berfungsi sebagai penyeimbang agar layang-layang tidak menukik/berputar.',
            ],
            tahukahKamu: 'Indonesia memiliki festival layang-layang terkenal di Bali, Yogyakarta, dan pesisir Jawa Timur dengan layang-layang hias raksasa berbentuk naga, ikan, dan perahu!',
            rangkuman: [
              'Keseimbangan simetris dan bahan ringan adalah kunci sukses layang-layang.',
              'Setiap bagian (rangka, sayap, tali goci, ekor) punya peran penting.',
            ],
            extraPg: [
              {
                soal: 'Fungsi utama pita ekor pada bagian bawah layang-layang adalah ....',
                benar: 'Menjaga keseimbangan dan kestabilan layang-layang saat terbang',
                salah: [
                  'Membuat layang-layang sangat berat agar jatuh',
                  'Menggantikan seluruh rangka bambu',
                  'Menahan layang-layang agar tidak terkena angin',
                ],
                pembahasan: 'Ekor memberikan hambatan angin ringan di bagian bawah sehingga layang-layang stabil.',
                level: 'mudah',
              },
            ],
          },
          {
            subBabNo: 2,
            subBabJudul: 'Menghias Motif dan Bermain Layang-Layang dengan Aman',
            halaman: '117–124',
            cp: 'Peserta didik menghias layang-layang secara kreatif dan memahami keselamatan bermain.',
            atp: 'Merancang motif hias kontras dan menyebutkan aturan aman saat menerbangkan layang-layang.',
            pemantik: [
              'Warna apa yang paling mudah terlihat di langit biru yang cerah?',
              'Mengapa kita dilarang bermain layang-layang di dekat kabel listrik atau jalan raya?',
            ],
            pengertian: 'Menghias layang-layang adalah memberi pola warna cerah dan kontras (motif geometris, flora, atau fauna) agar tampak indah dari kejauhan, disertai kesadaran bermain hanya di lapangan terbuka yang aman.',
            contoh: [
              'Motif warna kontras (merah, kuning, jingga, hitam) agar jelas terlihat di langit biru.',
              'Menempel potongan kertas warna ringan berbentuk ikan bandeng atau bunga secara simetris.',
              'Bermain di tanah lapang luas, sawah kering, atau pantai yang jauh dari tiang listrik.',
              'Tidak menggunakan benang gelasan tajam yang dapat melukai diri sendiri dan orang lain.',
            ],
            kosakata: [
              ['Warna Kontras', 'Warna yang sangat jelas perbedaannya dengan latar (langit biru)', 'Warna merah dan kuning kontras di langit biru.'],
              ['Motif Geometris', 'Pola hias berupa garis, segitiga, persegi, atau lingkaran', 'Pola segitiga warna-warni terlihat modern.'],
              ['Benang Katun', 'Benang biasa yang aman dan tidak melukai kulit', 'Anak SD sebaiknya memakai benang katun biasa.'],
              ['Lapangan Terbuka', 'Area luas tanpa kabel listrik, pohon rapat, atau kendaraan', 'Terbangkan layang-layang hanya di lapangan terbuka.'],
              ['Sengatan Listrik', 'Bahaya listrik saat layang-layang basah tersangkut kabel PLN', 'Jangan menarik layang-layang yang tersangkut di kabel listrik.'],
            ],
            penjelasan: [
              {
                subjudul: 'Aturan Emas Bermain Layang-Layang',
                paragraf: [
                  'Dilarang keras bermain di dekat kabel listrik, di pinggir jalan raya (seperti jalan raya Porong yang ramai), atau saat hujan disertai petir. Jika layang-layang putus, jangan mengejarnya menyeberang jalan raya!',
                ],
              },
            ],
            tabel: {
              judul: 'Tempat Aman dan Berbahaya Bermain Layang-Layang',
              kolom: ['Lokasi / Kondisi', 'Status', 'Alasan'],
              baris: [
                ['Lapangan desa luas jauh dari kabel', 'Aman', 'Bebas kendaraan & tiang listrik'],
                ['Dekat jaringan kabel listrik PLN', 'Berbahaya', 'Risiko tersengat listrik & pemadaman'],
                ['Jalan raya yang ramai', 'Berbahaya', 'Risiko kecelakaan lalu lintas'],
                ['Saat hujan mendung & petir', 'Berbahaya', 'Benang basah menghantarkan listrik petir'],
              ],
            },
            hafalkan: [
              'Gunakan warna cerah dan kontras (merah, kuning, oranye) agar terlihat jelas di langit.',
              'Hiasan harus tipis dan ringan serta dipasang seimbang di kiri dan kanan.',
              'Terbangkan layang-layang hanya di lapangan terbuka yang luas.',
              'Dilarang bermain dekat kabel listrik, jalan raya, rel kereta api, atau bandara.',
              'Jangan bermain layang-layang saat hujan atau ada petir.',
              'Hindari benang gelasan tajam; gunakan benang katun biasa yang aman.',
            ],
            tahukahKamu: 'Memasang hiasan dari kertas tebal atau banyak lem hanya di satu sisi sayap akan membuat layang-layang berat sebelah dan sulit naik!',
            rangkuman: [
              'Hiasan layang-layang harus kontras, indah, ringan, dan simetris.',
              'Selalu utamakan keselamatan lokasi dan cuaca saat bermain.',
            ],
            extraPg: [
              {
                soal: 'Jika layang-layangmu tersangkut pada kabel listrik di pinggir jalan, tindakan yang benar adalah ....',
                benar: 'Melepaskannya dan tidak menarik/memanjat tiang listrik karena sangat berbahaya',
                salah: [
                  'Memanjat tiang listrik sendiri untuk mengambilnya',
                  'Menyiram kabel dengan air agar layang-layang turun',
                  'Menarik benang dengan tongkat besi panjang',
                ],
                pembahasan: 'Kabel listrik bertegangan tinggi sangat berbahaya; nyawa jauh lebih berharga daripada layang-layang.',
                level: 'mudah',
              },
            ],
          },
        ],
      },
      {
        babNo: 10,
        babJudul: 'Unit 10: Membuat Shadow Puppet (Wayang) yang Menakjubkan',
        ikon: 'theater',
        halaman: '125–142',
        verifikasi: true,
        deskripsi: 'Mengenal seni wayang bayangan, membuat tokoh wayang dari karton, dan pementasan sederhana.',
        subBab: [
          {
            subBabNo: 1,
            subBabJudul: 'Mengenal Wayang dan Prinsip Bayangan Cahaya',
            halaman: '125–133',
            cp: 'Peserta didik mengenal seni wayang Nusantara dan konsep bayangan dari sumber cahaya.',
            atp: 'Menyebutkan unsur pementasan wayang (dalang, kelir, blencong, wayang) dan sifat bayangan.',
            pemantik: [
              'Pernahkah kamu membuat bayangan burung dengan kedua tanganmu di depan cahaya senter?',
              'Siapa sebutan untuk orang yang memainkan wayang dan mengisi suara tokohnya?',
            ],
            pengertian: 'Shadow puppet (wayang bayangan) adalah seni pertunjukan boneka datar yang dimainkan di antara sumber cahaya dan layar putih tipis sehingga menghasilkan siluet bayangan yang hidup.',
            contoh: [
              'Wayang kulit tradisional Jawa Timur yang terbuat dari kulit kerbau/sapi yang dipahat halus.',
              'Dalang memainkan tokoh wayang dengan iringan musik gamelan.',
              'Wayang kardus/karton sederhana buatan siswa kelas 4 disinari senter HP atau lampu belajar.',
              'Layar putih (kelir) dari kain putih atau kertas minyak yang direntangkan.',
            ],
            kosakata: [
              ['Dalang', 'Seniman yang menggerakkan wayang dan menceritakan alur kisah', 'Dalang pandai menirukan berbagai suara tokoh.'],
              ['Kelir', 'Layar kain putih tempat bayangan wayang dipantulkan', 'Lampu diletakkan di belakang wayang menghadap kelir.'],
              ['Blencong', 'Lampu tradisional penerang pada pertunjukan wayang kulit', 'Di kelas, blencong diganti senter atau lampu belajar.'],
              ['Siluet', 'Bentuk bayangan gelap utuh dari suatu objek terkena cahaya', 'Karton tebal menghasilkan siluet yang tegas.'],
              ['Gapit', 'Tangkai penjepit dari bambu/tanduk untuk memegang wayang', 'Kami memakai sumpit bambu sebagai gapit.'],
            ],
            penjelasan: [
              {
                subjudul: 'Permainan Ukuran Bayangan',
                paragraf: [
                  'Cahaya merambat lurus dan tidak dapat menembus benda gelap (karton). Jika wayang didekatkan ke sumber cahaya (senter), bayangan di layar tampak LEBIH BESAR. Jika didekatkan ke layar, bayangan tampak lebih kecil dan lebih tajam!',
                ],
              },
            ],
            tabel: {
              judul: 'Perlengkapan Pertunjukan Wayang Tradisional vs Kelas',
              kolom: ['Unsur', 'Wayang Kulit Asli', 'Shadow Puppet Kelas 4'],
              baris: [
                ['Tokoh wayang', 'Kulit kerbau/sapi pahat', 'Karton hitam / kardus tipis'],
                ['Tangkai (gapit)', 'Tanduk kerbau / bambu', 'Sumpit bambu / tusuk sate tumpul'],
                ['Layar (kelir)', 'Kain putih lebar berbingkai', 'Kertas putih / kain tipis + kardus'],
                ['Lampu (blencong)', 'Lampu minyak / listrik sorot', 'Senter atau lampu belajar'],
              ],
            },
            hafalkan: [
              'Shadow puppet (wayang bayangan) memanfaatkan cahaya yang terhalang benda gelap.',
              'Dalang adalah orang yang memainkan wayang dan membawakan cerita.',
              'Kelir adalah layar putih tempat munculnya bayangan wayang.',
              'Blencong adalah lampu penerang tradisional wayang kulit.',
              'Wayang Indonesia diakui UNESCO sebagai warisan budaya dunia sejak 2003.',
              'Wayang dekat cahaya → bayangan membesar; wayang dekat layar → bayangan tajam & kecil.',
            ],
            tahukahKamu: 'Jawa Timur punya gaya wayang kulit khas bernama Wayang Kulit Gagrak Jawatimuran dengan iringan tari Remo di awal pertunjukan!',
            rangkuman: [
              'Pertunjukan shadow puppet memadukan seni rupa, sastra, suara, dan ilmu cahaya.',
              'Wayang dapat dibuat sederhana di kelas dengan karton, sumpit, dan senter.',
            ],
            extraPg: [
              {
                soal: 'Agar bayangan wayang di layar tampak lebih BESAR saat disinari senter, kita menggeser wayang ....',
                benar: 'Mendekat ke arah sumber cahaya (senter)',
                salah: [
                  'Menempel rapat ke layar putih',
                  'Mematikan lampu senter seluruhnya',
                  'Meletakkan wayang di belakang senter',
                ],
                pembahasan: 'Semakin dekat objek ke sumber cahaya, semakin besar sudut cahaya yang terhalang sehingga bayangan membesar.',
                level: 'sulit',
              },
            ],
          },
          {
            subBabNo: 2,
            subBabJudul: 'Membuat dan Memainkan Shadow Puppet Sederhana',
            halaman: '134–142',
            cp: 'Peserta didik membuat tokoh shadow puppet dari karton dan mementaskan cerita pendek berkelompok.',
            atp: 'Menyebutkan bahan, langkah membuat wayang karton bersendi, dan kerja sama pementasan.',
            pemantik: [
              'Tokoh fabel atau cerita rakyat Jawa Timur apa yang seru dimainkan dengan wayang?',
              'Bagaimana cara membuat tangan wayang karton bisa digerakkan naik turun?',
            ],
            pengertian: 'Pembuatan shadow puppet kelas 4 dilakukan dengan menggambar profil (tampak samping) tokoh di atas karton tebal, menggunting rapi, melubangi motif kecil agar cahaya tembus, memasang sendi/tangkai bambu, lalu mementaskannya.',
            contoh: [
              'Tokoh fabel (kancil, buaya, ikan bandeng) atau cerita rakyat asal-usul Candi Pari.',
              'Menggambar tokoh tampak samping (profil) agar bentuk hidung, paruh, atau ekor terlihat jelas di bayangan.',
              'Memakai paku belah (paper fastener/brad) atau ikatan benang agar lengan wayang bisa bergerak.',
              'Bekerja sama dalam kelompok: ada dalang, pemegang senter, pengisi efek suara, dan narator.',
            ],
            kosakata: [
              ['Profil (Tampak Samping)', 'Bentuk gambar dari sisi samping', 'Gambar profil menghasilkan siluet paling mudah dikenali.'],
              ['Karton Duplex / Hitam', 'Kertas tebal tidak tembus cahaya', 'Karton tebal membuat bayangan tajam.'],
              ['Sendi Wayang', 'Sambungan lengan yang bisa digerakkan bebas', 'Pasang kancing belah agar tangan wayang bisa melambai.'],
              ['Narator', 'Pembaca jalannya cerita dalam pertunjukan', 'Narator membuka kisah dengan suara jelas.'],
              ['Efek Suara', 'Bunyi tiruan pendukung suasana pementasan', 'Meja ditepuk pelan menirukan suara derap langkah.'],
            ],
            penjelasan: [
              {
                subjudul: 'Kerja Sama Pementasan',
                paragraf: [
                  'Pementasan singkat 2–3 menit di dalam ruangan redup akan terasa ajaib! Pastikan dialog diucapkan lantang dan bergantian sesuai karakter tokoh.',
                ],
              },
            ],
            tabel: {
              judul: 'Pembagian Peran Pementasan Shadow Puppet',
              kolom: ['Peran', 'Tugas Utama', 'Sikap Penting'],
              baris: [
                ['Dalang / Pemain', 'Menggerakkan tangkai wayang & dialog', 'Ekspresif & lancar'],
                ['Narator', 'Membaca pembuka & penutup cerita', 'Suara jelas & intonasi tepat'],
                ['Penata Cahaya', 'Menyorotkan senter stabil ke layar', 'Tenang & fokus'],
                ['Penata Suara', 'Memberi bunyi musik/efek sederhana', 'Peka terhadap adegan'],
              ],
            },
            hafalkan: [
              'Gambar tokoh wayang sebaiknya tampak samping (profil) agar siluet mudah dikenali.',
              'Bahan utama shadow puppet kelas: karton tebal tidak tembus cahaya dan tangkai bambu.',
              'Melubangi sedikit bagian mata atau motif baju membuat cahaya tembus lebih artistik.',
              'Tangkai (gapit) ditempel kuat di bagian belakang wayang memakai selotip/lem.',
              'Ruangan pementasan dibuat agak redup agar bayangan di layar tampak jelas.',
              'Ujung tusuk sate/bambu yang runcing harus dipotong tumpul demi keselamatan.',
            ],
            tahukahKamu: 'Selain di Indonesia, tradisi shadow puppet juga populer di Tiongkok, India, Turki, dan Thailand dengan keunikan masing-masing!',
            rangkuman: [
              'Profil yang jelas dan karton gelap menghasilkan siluet shadow puppet yang bagus.',
              'Pementasan kelompok melatih percaya diri, komunikasi, dan kerja sama.',
            ],
            extraPg: [
              {
                soal: 'Mengapa tokoh shadow puppet biasanya digambar dari tampak samping (profil)?',
                benar: 'Agar bentuk wajah, paruh, atau tubuh tokoh terlihat jelas pada siluet bayangan',
                salah: [
                  'Agar kertas tidak perlu digunting sama sekali',
                  'Supaya wayang tidak menghasilkan bayangan',
                  'Karena kertas karton hanya bisa dilipat satu kali',
                ],
                pembahasan: 'Pada bayangan gelap (siluet), bentuk wajah tampak depan sulit dibedakan dibandingkan tampak samping.',
                level: 'sedang',
              },
            ],
          },
        ],
      },
      {
        babNo: 11,
        babJudul: 'Unit 11: Menghias Jadwal Pelajaran',
        ikon: 'calendar',
        halaman: '143–158',
        verifikasi: true,
        deskripsi: 'Mengenal seni rupa terapan tipografi sederhana, tata letak tabel jadwal, dan menghias jadwal pelajaran komunikatif.',
        subBab: [
          {
            subBabNo: 1,
            subBabJudul: 'Unsur Seni Rupa Terapan dan Tipografi pada Jadwal Pelajaran',
            halaman: '143–150',
            cp: 'Peserta didik memahami tata letak (layout), tipografi sederhana, dan perpaduan warna pada karya seni rupa terapan.',
            atp: 'Menjelaskan syarat jadwal pelajaran yang komunikatif (tulisan jelas, kontras warna baik, garis rapi).',
            pemantik: [
              'Di mana kamu biasa menempel jadwal pelajaran agar mudah dilihat sebelum tidur?',
              'Mengapa tulisan pada jadwal pelajaran tidak boleh tertutup hiasan yang terlalu ramai?',
            ],
            pengertian: 'Menghias jadwal pelajaran adalah kegiatan seni rupa terapan (desain grafis sederhana) yang memadukan keteraturan tabel informasi (hari dan mata pelajaran), huruf yang mudah dibaca (tipografi), dan hiasan bingkai yang serasi.',
            contoh: [
              'Tabel jadwal hari Senin sampai Sabtu dibuat rapi dengan penggaris.',
              'Judul "JADWAL PELAJARAN KELAS IV" memakai huruf cetak tebal berwarna kontras.',
              'Isi mata pelajaran memakai tinta hitam/biru tua di atas kertas putih atau pastel lembut agar mudah terbaca.',
              'Bingkai (border) dihias gambar alat tulis, bandeng, atau bunga melati tanpa menutupi tulisan.',
            ],
            kosakata: [
              ['Tipografi', 'Seni merancang bentuk dan ukuran huruf agar indah sekaligus terbaca jelas', 'Gunakan tipografi huruf balok rapi untuk judul jadwal.'],
              ['Tata Letak (Layout)', 'Pengaturan posisi tabel, judul, dan hiasan di atas kertas', 'Layout yang rapi membuat informasi cepat dibaca.'],
              ['Kontras', 'Perbedaan warna tulisan dan latar yang jelas sehingga mudah dibaca', 'Tinta hitam di kertas putih memiliki kontras sangat baik.'],
              ['Bingkai (Border)', 'Garis atau motif hias di tepi kertas', 'Hiasan diletakkan di bagian bingkai tepi saja.'],
              ['Seni Rupa Terapan', 'Karya seni yang mengutamakan keindahan sekaligus fungsi pakai', 'Jadwal pelajaran hias termasuk seni rupa terapan.'],
            ],
            penjelasan: [
              {
                subjudul: 'Prinsip Utama: Fungsi Lebih Penting daripada Hiasan Berlebihan',
                paragraf: [
                  'Tujuan utama jadwal pelajaran adalah membantu siswa menyiapkan buku dengan tepat setiap malam. Karena itu, keterbacaan (legibility) harus diutamakan! Jangan menulis teks jadwal memakai warna kuning muda di atas kertas putih, atau menumpuk stiker tepat di atas nama mata pelajaran.',
                ],
                latihanSingkat: {
                  pertanyaan: 'Mengapa menulis jadwal pelajaran dengan huruf kuning muda di kertas putih kurang tepat?',
                  jawaban: 'Karena kontrasnya rendah sehingga tulisan sulit dan melelahkan saat dibaca.',
                },
              },
            ],
            tabel: {
              judul: 'Bagian Jadwal Pelajaran yang Komunikatif',
              kolom: ['Bagian', 'Fungsi', 'Cara Mendesain yang Tepat'],
              baris: [
                ['Judul (Header)', 'Menunjukkan nama dokumen & kelas', 'Huruf besar, tebal, kontras, rata tengah'],
                ['Tabel / Grid Hari', 'Wadah daftar mapel Senin–Sabtu', 'Garis lurus memakai penggaris, kolom cukup lebar'],
                ['Isi Mata Pelajaran', 'Informasi inti yang dibaca setiap hari', 'Tulisan bersih, tinta gelap, ukuran seragam'],
                ['Bingkai & Ikon', 'Pemanis visual agar semangat belajar', 'Motif rapi di pinggir kertas, tidak menutupi teks'],
              ],
            },
            hafalkan: [
              'Jadwal pelajaran hias adalah contoh karya seni rupa terapan dan desain grafis sederhana.',
              'Prinsip terpenting menghias jadwal pelajaran adalah KETERBACAAN (fungsi tetap nomor satu).',
              'Tipografi adalah seni menata bentuk, ukuran, dan kejelasan huruf.',
              'Tata letak (layout) menjaga susunan judul, tabel hari, dan ruang hiasan tetap seimbang.',
              'Pilih warna kontras antara tulisan (gelap) dan kertas latar (terang) agar mudah dibaca.',
              'Letakkan motif hias pada bagian pinggir/bingkai agar tidak mengganggu kotak mata pelajaran.',
            ],
            tahukahKamu: 'Banyak perancang buku dan desainer poster profesional belajar tata letak sejak kecil dengan cara membuat jadwal pelajaran, kartu ucapan, dan majalah dinding (mading)!',
            rangkuman: [
              'Jadwal pelajaran memadukan fungsi informasi rapi dan keindahan hiasan.',
              'Utamakan kontras warna, tipografi jelas, dan tata letak kolom yang seimbang.',
            ],
            extraPg: [
              {
                soal: 'Hal paling utama yang wajib dijaga saat menghias jadwal pelajaran agar tetap berfungsi dengan baik adalah ....',
                benar: 'Tulisan mata pelajaran tetap jelas dan mudah dibaca (keterbacaan tinggi)',
                salah: [
                  'Menutup seluruh kotak tulisan dengan tempelan kertas warna',
                  'Menulis dengan tinta putih di atas kertas putih',
                  'Menghilangkan nama hari Senin sampai Sabtu',
                ],
                pembahasan: 'Fungsi jadwal adalah dibaca setiap hari, sehingga keterbacaan tulisan lebih utama daripada hiasan berlebihan.',
                level: 'mudah',
              },
            ],
          },
          {
            subBabNo: 2,
            subBabJudul: 'Merancang dan Menghias Jadwal Pelajaran Tema Daerah',
            halaman: '151–158',
            cp: 'Peserta didik merancang dan membuat karya jadwal pelajaran terhias dengan teknik gambar dan kolase.',
            atp: 'Mengurutkan langkah pembuatan jadwal pelajaran serta memadukan teknik menggambar dan menempel (kolase).',
            pemantik: [
              'Alat apa yang dipakai supaya garis kolom Senin–Sabtu lurus sempurna?',
              'Hiasan bertema Sidoarjo apa yang cocok diletakkan di sudut bingkai jadwalmu?',
            ],
            pengertian: 'Merancang jadwal pelajaran dilakukan bertahap: mengukur kertas dengan penggaris, membuat sketsa tabel dan judul, mengisi jadwal mapel dengan rapi, menghias bingkai memakai motif daerah atau sekolah, serta merapikan hasil akhir (finishing).',
            contoh: [
              'Memakai kertas gambar A4/HVS tebal atau karton manila ukuran sedang.',
              'Mengukur 6 kolom hari (Senin–Sabtu) secara rata memakai penggaris 30 cm.',
              'Memberi hiasan sudut motif Batik Jetis, kupang/bandeng kartun, atau daun hijau.',
              'Menambahkan simbol kecil (ikon buku untuk Bahasa Indonesia, penggaris untuk Matematika).',
            ],
            kosakata: [
              ['Sketsa Kolom', 'Garis tipis pembagi baris dan kolom jadwal memakai pensil', 'Buat sketsa kolom terlebih dahulu sebelum ditebalkan.'],
              ['Komposisi Seimbang', 'Penempatan hiasan kanan–kiri dan atas–bawah yang proporsional', 'Komposisi seimbang membuat jadwal nyaman dipandang.'],
              ['Ikon / Simbol', 'Gambar mungil penanda arti atau mata pelajaran', 'Gambar bola kecil menandai pelajaran PJOK.'],
              ['Kolase', 'Teknik menempel potongan kertas warna atau pita pada bingkai', 'Gunakan sisa kertas origami untuk kolase bingkai.'],
              ['Finishing', 'Penghapusan bekas pensil dan pengecekan ulang ejaan jadwal', 'Periksa nama hari dan mapel sebelum ditempel di dinding.'],
            ],
            penjelasan: [
              {
                subjudul: 'Langkah Kerja Rapi Kelas 4',
                paragraf: [
                  'Biasakan membuat pola garis dengan pensil tipis lebih dulu. Setelah yakin kolom Senin–Sabtu muat dan hurufnya rata, baru tebalkan garis dengan spidol halus lalu hapus garis bantu pensil yang berlebih.',
                ],
                latihanSingkat: {
                  pertanyaan: 'Mengapa kita perlu membuat garis kolom jadwal dengan pensil tipis sebelum memakai spidol?',
                  jawaban: 'Agar jika ukuran kolom masih miring atau kurang lebar, garis mudah dihapus dan diperbaiki.',
                },
              },
            ],
            tabel: {
              judul: 'Tahapan Membuat Jadwal Pelajaran Hias',
              kolom: ['Tahap', 'Kegiatan', 'Alat Utama'],
              baris: [
                ['1. Pengukuran', 'Menentukan margin bingkai dan ukuran 6 kolom hari', 'Penggaris, pensil'],
                ['2. Judul & Kolom', 'Menulis judul tebal dan membuat grid rapi', 'Spidol hitam halus, penggaris'],
                ['3. Isi & Ikon', 'Menulis jadwal mapel + kode warna/ikon kecil', 'Pulpen, pensil warna'],
                ['4. Hias & Finishing', 'Menghias bingkai motif lokal & melaminasi/menempel', 'Krayon, kertas origami, lem'],
              ],
            },
            hafalkan: [
              'Urutan membuat jadwal pelajaran: ukur margin → sketsa tabel pensil → tebalkan & tulis mapel → hias bingkai → finishing.',
              'Penggaris wajib dipakai saat membuat garis tabel dan batas tepi.',
              'Hiasan kolase memanfaatkan potongan kertas origami atau bahan ringan yang ditempel rapi.',
              'Penggunaan ikon kecil atau kode warna membantu membedakan jenis mata pelajaran dengan cepat.',
              'Cek ulang kebenaran jadwal hari Senin–Sabtu pada tahap finishing.',
              'Tempelkan jadwal di meja belajar atau dinding kamar agar disiplin menyiapkan buku.',
            ],
            tahukahKamu: 'Banyak siswa menempelkan jadwal pelajarannya di dalam map bening agar bisa dicoret atau diperbarui dengan spidol papan tulis jika ada perubahan jam pelajaran!',
            rangkuman: [
              'Sketsa pensil dan penggaris adalah kunci jadwal pelajaran yang rapi.',
              'Bingkai bertema budaya lokal dan ikon sederhana membuat jadwal menarik tanpa mengganggu tulisan.',
            ],
            extraPg: [
              {
                soal: 'Saat hendak membuat jadwal pelajaran hias, langkah awal setelah menyiapkan kertas gambar adalah ....',
                benar: 'Mengukur batas tepi dan membuat sketsa kolom tabel memakai penggaris dan pensil tipis',
                salah: [
                  'Langsung menempelkan lem di seluruh permukaan kertas',
                  'Mewarnai seluruh kertas dengan cat hitam pekat terlebih dahulu',
                  'Menulis nama mata pelajaran tanpa membuat garis atau batas kolom',
                ],
                pembahasan: 'Mengukur dan membuat sketsa pensil lebih dulu mencegah kolom miring atau tulisan tidak muat.',
                level: 'mudah',
              },
            ],
          },
        ],
      },
      {
        babNo: 12,
        babJudul: 'Unit 12: Kelas Apresiasi — Bertemu Seniman dan Pengrajin Setempat',
        ikon: 'sparkles',
        halaman: '159–176',
        verifikasi: true,
        deskripsi: 'Mengenal seniman/pengrajin lokal Sidoarjo & Nusantara serta berlatih mengapresiasi karya seni rupa secara santun dan objektif.',
        subBab: [
          {
            subBabNo: 1,
            subBabJudul: 'Mengenal Seniman dan Pengrajin Lokal Sidoarjo & Nusantara',
            halaman: '159–167',
            cp: 'Peserta didik mengenal peran seniman dan pengrajin di lingkungan sekitar serta hasil karyanya.',
            atp: 'Membedakan karya seni murni dan seni kriya serta menyebut contoh sentra pengrajin Sidoarjo (Batik Jetis, tas kulit Tanggulangin).',
            pemantik: [
              'Pernahkah kamu berkunjung ke perajin batik di Jetis atau pengrajin tas kulit di Tanggulangin, Sidoarjo?',
              'Alat dan ketekunan apa yang dibutuhkan seorang pengrajin untuk menyelesaikan satu karya?',
            ],
            pengertian: 'Seniman adalah pencipta karya seni yang mengekspresikan ide dan keindahan (seperti pelukis dan pematung), sedangkan pengrajin (perajin) adalah pembuat karya kriya terapan yang indah sekaligus dipakai sehari-hari (seperti pembatik, pengrajin kulit, dan pembuat gerabah).',
            contoh: [
              'Pengrajin Batik Tulis Kampung Jetis Sidoarjo membuat kain bermotif udang, bandeng, dan beras wutah memakai canting.',
              'Pengrajin Tas dan Sepatu Kulit Tanggulangin (dekat Porong) menjahit tas kulit berkualitas ekspor.',
              'Pengrajin Gerabah (tanah liat) di Kasongan atau Dinoyo membuat guci dan celengan tradisional.',
              'Pelukis pemandangan, pemahat wayang kulit, dan pengrajin anyaman bambu di daerah sekitar.',
            ],
            kosakata: [
              ['Seniman', 'Orang yang mencipta karya seni murni (lukisan, patung, musik, tari)', 'Pelukis melukis pemandangan alam di atas kanvas.'],
              ['Pengrajin (Perajin)', 'Pembuat karya kerajinan tangan (kriya) yang indah dan berguna', 'Pengrajin Tanggulangin terkenal dengan produk kulitnya.'],
              ['Seni Murni', 'Karya seni yang dibuat terutama untuk dinikmati keindahannya', 'Lukisan dinding dan patung hias adalah seni murni.'],
              ['Seni Kriya', 'Karya kerajinan tangan bernilai seni yang juga memiliki fungsi pakai', 'Kain batik tulis dan tas kulit termasuk seni kriya.'],
              ['Wawancara', 'Tanya jawab langsung dengan narasumber untuk menggali informasi', 'Siswa mewawancarai pengrajin tentang cara membatik.'],
            ],
            penjelasan: [
              {
                subjudul: 'Etika Saat Bertemu Seniman dan Pengrajin',
                paragraf: [
                  'Ketika kelas mengunjungi bengkel kerja (sanggar/workshop) pengrajin atau mengundang pengrajin ke sekolah, kita wajib menyapa dengan santun, menyiapkan pertanyaan singkat (bahan baku, alat, lama pengerjaan, makna motif), meminta izin sebelum menyentuh karya, dan tidak berlari-larian dekat bahan atau alat tajam.',
                ],
                latihanSingkat: {
                  pertanyaan: 'Sebutkan dua sentra pengrajin terkenal di Kabupaten Sidoarjo!',
                  jawaban: 'Sentra Batik Tulis Kampung Jetis (Sidoarjo Kota) dan Sentra Kerajinan Tas/Sepatu Kulit Tanggulangin.',
                },
              },
            ],
            tabel: {
              judul: 'Perbandingan Seniman dan Pengrajin Lokal',
              kolom: ['Bidang', 'Contoh Profesi', 'Hasil Karya & Sentra Contoh'],
              baris: [
                ['Seni Murni', 'Pelukis, pematung', 'Lukisan kanvas, patung kayu/batu'],
                ['Kriya Batik', 'Pembatik tulis', 'Kain motif udang-bandeng (Jetis, Sidoarjo)'],
                ['Kriya Kulit', 'Pengrajin kulit', 'Tas, dompet, ikat pinggang (Tanggulangin)'],
                ['Kriya Tanah Liat', 'Pengrajin gerabah', 'Kendi, pot bunga, celengan tradisional'],
              ],
            },
            hafalkan: [
              'Seniman mencipta karya seni ekspresi (seperti lukisan); pengrajin membuat karya kriya fungsional.',
              'Sentra pengrajin terkenal di Sidoarjo: Kampung Batik Jetis dan Kerajinan Kulit Tanggulangin.',
              'Kain batik, tas kulit, anyaman bambu, dan gerabah termasuk karya seni kriya.',
              'Membatik tulis memakai canting dan malam (lilin panas) membutuhkan ketekunan tinggi.',
              'Saat berkunjung ke sanggar seni: sapa sopan, minta izin sebelum menyentuh, dan catat hal penting.',
              'Membeli dan memakai produk kerajinan lokal ikut menyejahterakan pengrajin daerah.',
            ],
            tahukahKamu: 'Batik Jetis Sidoarjo sudah ada sejak tahun 1675 dan terkenal dengan warna cerah serta motif ikonik seperti Udang-Bandeng dan Beras Wutah!',
            rangkuman: [
              'Indonesia dan Sidoarjo kaya akan seniman serta pengrajin berbakat.',
              'Mengenal proses kerja pengrajin menumbuhkan rasa bangga pada produk lokal.',
            ],
            extraPg: [
              {
                soal: 'Berikut ini yang merupakan contoh karya seni kriya dari pengrajin setempat di Kabupaten Sidoarjo adalah ....',
                benar: 'Kain batik tulis motif udang-bandeng dari Kampung Jetis dan tas kulit Tanggulangin',
                salah: [
                  'Menara Eiffel dari besi baja di Prancis',
                  'Mesin pesawat terbang jet otomatis',
                  'Patung salju dari Kutub Utara',
                ],
                pembahasan: 'Batik Jetis dan kerajinan kulit Tanggulangin merupakan kebanggaan kriya asli Sidoarjo.',
                level: 'mudah',
              },
            ],
          },
          {
            subBabNo: 2,
            subBabJudul: 'Mengapresiasi Karya Seni Rupa Secara Santun dan Objektif',
            halaman: '168–176',
            cp: 'Peserta didik mengomunikasikan tanggapan atau apresiasi terhadap karya seni milik sendiri, teman, dan seniman secara santun.',
            atp: 'Menerapkan 4 langkah apresiasi karya (mengamati, mendeskripsikan, menghargai proses, memberi pujian & saran membangun).',
            pemantik: [
              'Bagaimana perasaanmu jika gambar yang sudah kamu buat susah payah dipuji dengan tulus oleh teman?',
              'Apa bedanya mengkritik dengan mengejek karya orang lain?',
            ],
            pengertian: 'Apresiasi seni rupa adalah kegiatan melihat, merasakan, menilai, dan menghargai suatu karya seni dengan jujur serta santun—baik karya seniman besar maupun karya teman sekelas sendiri.',
            contoh: [
              'Mengamati unsur warna, bentuk, dan kerapian garis pada karya teman sebelum berkomentar.',
              'Memberi pujian spesifik: "Perpaduan warna biru dan kuning di layang-layangmu cerah sekali!"',
              'Memberi saran membangun: "Garis panel komikmu sudah rapi; akan makin jelas kalau dialognya ditulis lebih besar."',
              'Menjaga karya pameran kelas agar tidak terlipat, sobek, atau dicoret-coret.',
            ],
            kosakata: [
              ['Apresiasi Seni', 'Sikap menghargai, memahami, dan menikmati nilai keindahan karya seni', 'Kita berlatih memberi apresiasi saat pameran kelas.'],
              ['Objektif', 'Menilai berdasarkan apa yang tampak pada karya secara jujur dan adil', 'Berilah penilaian objektif tentang warna dan bentuk karya.'],
              ['Saran Membangun', 'Masukan sopan agar karya berikutnya menjadi lebih bagus', 'Saran membangun selalu diawali dengan pujian atas usaha pembuatnya.'],
              ['Pameran Kelas', 'Kegiatan memajang hasil karya siswa agar dapat dilihat dan diapresiasi bersama', 'Komik dan jadwal hias dipajang di papan pameran kelas.'],
              ['Orisinalitas', 'Keaslian ide karya hasil buatan sendiri, bukan menjiplak karya orang lain', 'Karya asli buatan sendiri jauh lebih membanggakan.'],
            ],
            penjelasan: [
              {
                subjudul: 'Empat Langkah Apresiasi Karya dengan Santun',
                paragraf: [
                  '(1) Amati karya dengan tenang tanpa terburu-buru; (2) Sebutkan apa yang kamu lihat (tema, warna, bahan, teknik); (3) Akui hal baik atau usaha ketekunan pembuatnya secara spesifik; (4) Jika memberi saran perbaikan, sampaikan dengan bahasa lembut tanpa menertawakan.',
                ],
                latihanSingkat: {
                  pertanyaan: 'Bagaimana kalimat saran yang santun jika tulisan balon kata pada komik teman masih agak kecil?',
                  jawaban: '"Gambar tokohmu sudah ekspresif sekali! Supaya makin mudah dibaca, nanti tulisan di balon katanya bisa diperbesar sedikit, ya."',
                },
              },
            ],
            tabel: {
              judul: 'Cara Memberi Tanggapan Apresiasi yang Santun vs Tidak Tepat',
              kolom: ['Sikap', 'Contoh Kalimat', 'Dampak'],
              baris: [
                ['Apresiasi Santun', '"Warna celenganmu rapi dan perpaduan warnanya cerah!"', 'Teman makin percaya diri & semangat berkarya'],
                ['Saran Membangun', '"Bentuk layang-layangnya bagus; coba ekornya ditambah agar lebih seimbang."', 'Teman tahu cara memperbaiki karya'],
                ['Ejekan (Hindari!)', '"Ah, gambarmu jelek banget, kayak coretan!"', 'Menyakiti hati teman & merusak suasana belajar'],
              ],
            },
            hafalkan: [
              'Apresiasi seni adalah kegiatan memahami, menilai, dan menghargai karya seni dengan santun.',
              'Jangan pernah mengejek atau menertawakan hasil karya teman yang berbeda kemampuan.',
              'Pujian yang baik bersifat spesifik (sebutkan bagian mana yang bagus: warna, ide, atau kerapian).',
              'Saran yang baik bersifat membangun dan diucapkan dengan bahasa sopan.',
              'Karya seni yang jujur buatan sendiri (orisinal) lebih bernilai daripada menjiplak karya orang lain.',
              'Saat mengunjungi pameran seni, dilarang menyentuh atau merusak karya tanpa izin.',
            ],
            tahukahKamu: 'Banyak seniman besar dunia dulunya mulai bersemangat melukis hanya karena satu kalimat pujian tulus dari guru atau temannya saat SD!',
            rangkuman: [
              'Apresiasi melatih kepekaan rasa, kejujuran menilai, dan tutur kata yang sopan.',
              'Hargai setiap karya seni milik diri sendiri, teman sekelas, dan pengrajin lokal.',
            ],
            extraPg: [
              {
                soal: 'Sikap apresiasi yang PALING TEPAT saat melihat karya komik milik teman di papan pameran kelas adalah ....',
                benar: 'Mengamati karyanya dengan tenang lalu memberi pujian tulus dan saran yang sopan',
                salah: [
                  'Menertawakan gambar teman di depan seluruh kelas',
                  'Mencoret atau melipat sudut gambar teman',
                  'Mengakui karya teman sebagai hasil buatan sendiri',
                ],
                pembahasan: 'Apresiasi berarti menghargai proses dan karya orang lain secara santun dan jujur.',
                level: 'mudah',
              },
            ],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // 8. BAHASA INGGRIS (OPSIONAL) — 5 UNIT (Unit 8–12), 10 SUB BAB
  // =========================================================================
  {
    slug: 'bahasa-inggris',
    nama: 'Bahasa Inggris (Opsional)',
    namaPendek: 'Bhs. Inggris',
    ikon: 'languages',
    warnaBlok: '#2563EB',
    warnaAksen: '#1D4ED8',
    opsional: true,
    defaultImg: IMG.inggris,
    deskripsi: 'My Next Words Grade 4: Unit 8–12 (Be on time / telling time, daily routines, adverbs of frequency, dan transportation — termasuk judul cetakan alternatif "Mom Picks Me Up by Car" / "He Goes to School by Bike").',
    bukuUtama: 'My Next Words Grade 4 – Student’s Book for Elementary School',
    penulisBuku: 'EYLC Team (Liliek Rukmini, dkk.)',
    penerbitBuku: 'Pusat Kurikulum dan Perbukuan, Kemendikbudristek',
    tahunBuku: 2021,
    bab: [
      {
        babNo: 8,
        babJudul: 'Unit 8: Be on Time!',
        ikon: 'clock',
        halaman: '83–94',
        verifikasi: true,
        deskripsi: 'Menanyakan dan menyebutkan waktu (o’clock, half past, quarter past, quarter to).',
        subBab: [
          {
            subBabNo: 1,
            subBabJudul: 'Telling Exact Time & Half Past (o’clock & half past)',
            halaman: '83–88',
            cp: 'Peserta didik memahami dan mengungkapkan informasi waktu secara sederhana dalam Bahasa Inggris.',
            atp: 'Menyebutkan jam tepat (o’clock) dan lewat 30 menit (half past) serta menanyakan waktu ("What time is it?").',
            pemantik: [
              'What time do you wake up every morning?',
              'Bagaimana cara menyebut "pukul 07.00" dalam Bahasa Inggris?',
            ],
            pengertian: 'Dalam Bahasa Inggris, untuk menanyakan waktu kita mengucapkan "What time is it?". Jam tepat menggunakan "o’clock", sedangkan jam lewat 30 menit (setengah) menggunakan "half past ...".',
            contoh: [
              '07.00 → It is seven o’clock. (Sekarang pukul tujuh tepat — waktu masuk sekolah di Porong.)',
              '05.30 → It is half past five. (Pukul lima lewat tiga puluh / setengah enam.)',
              '12.00 → It is twelve o’clock. (Pukul dua belas tepat.)',
              '09.30 → It is half past nine. (Pukul sembilan lewat tiga puluh / setengah sepuluh.)',
            ],
            kosakata: [
              ['What time is it?', 'Jam berapa sekarang?', 'A: What time is it? B: It is six o’clock.'],
              ['o’clock', 'Tepat (menit ke-00)', 'School starts at seven o’clock.'],
              ['half past', 'Lewat 30 menit (setengah)', 'It is half past eight (08.30).'],
              ['clock / watch', 'Jam dinding / jam tangan', 'The clock is on the classroom wall.'],
              ['on time', 'Tepat waktu', 'Good students always come on time.'],
            ],
            penjelasan: [
              {
                subjudul: 'Hati-Hati dengan "Half Past"!',
                paragraf: [
                  'Dalam Bahasa Indonesia, 06.30 disebut "setengah tujuh". Namun dalam Bahasa Inggris, 06.30 adalah "half past six" (lewat setengah jam dari pukul enam), BUKAN half past seven!',
                ],
                latihanSingkat: {
                  pertanyaan: 'Bagaimana Bahasa Inggris dari pukul 04.30?',
                  jawaban: 'It is half past four.',
                },
              },
            ],
            tabel: {
              judul: 'Contoh Penyebutan Jam (o’clock & half past)',
              kolom: ['Waktu', 'Bahasa Inggris', 'Arti Indonesia'],
              baris: [
                ['06.00', 'It is six o’clock', 'Pukul 6 tepat'],
                ['06.30', 'It is half past six', 'Pukul 6 lewat 30 (setengah 7)'],
                ['10.00', 'It is ten o’clock', 'Pukul 10 tepat'],
                ['02.30', 'It is half past two', 'Pukul 2 lewat 30 (setengah 3)'],
              ],
            },
            svgVisual: {
              jenis: 'jam-analog',
              judul: 'Visual Jam Analog: 07.00 & 08.30',
              keterangan: 'Kiri: seven o’clock (07.00). Kanan: half past eight (08.30).',
              data: { clocks: [{ h: 7, m: 0, label: 'Seven o’clock' }, { h: 8, m: 30, label: 'Half past eight' }] },
            },
            hafalkan: [
              '"What time is it?" artinya "Jam berapa sekarang?".',
              'o’clock dipakai untuk jam tepat (menit .00), contoh: 08.00 = eight o’clock.',
              'half past artinya lewat 30 menit (menit .30).',
              '07.30 = half past seven (BUKAN half past eight!).',
              'Gunakan "It is ..." di awal kalimat saat menyebutkan jam.',
              '"Be on time!" artinya "Datanglah tepat waktu!".',
            ],
            tahukahKamu: 'Kata "o’clock" sebenarnya singkatan kuno dari kalimat Bahasa Inggris "of the clock"!',
            rangkuman: [
              'Gunakan o’clock untuk menit 00 dan half past untuk menit 30.',
              'Perhatikan jam yang sudah dilewati saat memakai half past.',
            ],
            extraPg: [
              {
                svgVisual: {
                  jenis: 'jam-analog',
                  judul: 'Look at the Two Analog Clocks Below',
                  keterangan: 'Amati gambar diagram di atas dengan teliti.',
                  data: { clocks: [{ h: 7, m: 0, label: 'Clock A' }, { h: 8, m: 30, label: 'Clock B' }] },
                },
                soal: 'Look at Clock A (left) and Clock B (right) above! What time do Clock A and Clock B show in English?',
                benar: 'Seven o’clock and half past eight',
                salah: [
                  'Seven o’clock and half past nine',
                  'Six o’clock and half past seven',
                  'Eight o’clock and quarter past seven',
                ],
                pembahasan: 'Clock A menunjukkan 07.00 (seven o’clock) dan Clock B menunjukkan 08.30 (half past eight).',
                level: 'mudah',
                indikator: 'Membaca jam analog Bahasa Inggris secara visual',
              },
              {
                soal: '07.30 in English is ....',
                benar: 'It is half past seven',
                salah: ['It is half past eight', 'It is seven o’clock', 'It is quarter to seven'],
                pembahasan: '07.30 berarti 30 menit setelah pukul 7 → half past seven.',
                level: 'mudah',
              },
              {
                soal: 'The long hand points to 12, and the short hand points to 9. What time is it?',
                benar: 'It is nine o’clock',
                salah: ['It is twelve o’clock', 'It is half past nine', 'It is ten o’clock'],
                pembahasan: 'Jarum panjang di 12 (o’clock) dan jarum pendek di 9 → nine o’clock (09.00).',
                level: 'mudah',
              },
            ],
          },
          {
            subBabNo: 2,
            subBabJudul: 'Quarter Past & Quarter To (Seperempat Jam)',
            halaman: '89–94',
            cp: 'Peserta didik menyebutkan waktu seperempat lewat dan seperempat kurang dalam Bahasa Inggris.',
            atp: 'Membedakan penggunaan "a quarter past" (.15) dan "a quarter to" (.45).',
            pemantik: [
              'Satu jam ada 60 menit. Berapa menit seperempat jam itu?',
              'Jarum panjang menunjuk angka berapa saat pukul 07.15 dan 07.45?',
            ],
            pengertian: '"A quarter" berarti seperempat (15 menit). "A quarter past" berarti lewat 15 menit (menit .15), sedangkan "a quarter to" berarti kurang 15 menit menuju jam berikutnya (menit .45).',
            contoh: [
              '07.15 → It is a quarter past seven. (Pukul 7 lewat 15 menit.)',
              '07.45 → It is a quarter to eight. (Pukul 8 kurang 15 menit.)',
              '03.15 → It is a quarter past three.',
              '09.45 → It is a quarter to ten.',
            ],
            kosakata: [
              ['a quarter', 'Seperempat (15 menit)', 'One quarter of an hour is 15 minutes.'],
              ['a quarter past', 'Lewat 15 menit (jarum panjang di 3)', '05.15 is a quarter past five.'],
              ['a quarter to', 'Kurang 15 menit (jarum panjang di 9)', '05.45 is a quarter to six.'],
              ['a.m.', 'Ante meridiem (tengah malam 00.00 s.d. siang 11.59)', 'I go to school at 6.30 a.m.'],
              ['p.m.', 'Post meridiem (siang 12.00 s.d. malam 23.59)', 'I sleep at 9.00 p.m.'],
            ],
            penjelasan: [
              {
                subjudul: 'Trik Mudah Quarter To',
                paragraf: [
                  'Untuk menit .45 (quarter to), TAMBAHKAN 1 pada angka jamnya! Contoh: 06.45 → 6 + 1 = 7 → "a quarter to seven" (kurang 15 menit menuju pukul 7).',
                ],
              },
            ],
            tabel: {
              judul: 'Perbandingan Quarter Past dan Quarter To',
              kolom: ['Waktu', 'Jarum Panjang', 'Bahasa Inggris'],
              baris: [
                ['04.15', 'Angka 3', 'A quarter past four'],
                ['04.45', 'Angka 9', 'A quarter to five'],
                ['10.15', 'Angka 3', 'A quarter past ten'],
                ['10.45', 'Angka 9', 'A quarter to eleven'],
              ],
            },
            hafalkan: [
              'A quarter = 15 menit (seperempat jam).',
              'Menit .15 = a quarter past (jarum panjang di angka 3).',
              'Menit .45 = a quarter to + jam berikutnya (jarum panjang di angka 9).',
              '08.15 = It is a quarter past eight.',
              '08.45 = It is a quarter to nine (8 + 1 = 9).',
              'a.m. untuk pagi (00.00–11.59); p.m. untuk siang–malam (12.00–23.59).',
            ],
            tahukahKamu: 'Banyak negara berbahasa Inggris seperti Amerika Serikat dan Inggris menggunakan sistem 12 jam dengan tanda a.m. dan p.m.',
            rangkuman: [
              'Past = lewat (.15 = quarter past), To = kurang/menuju (.45 = quarter to).',
              'Pada quarter to, sebutkan jam tujuan berikutnya.',
            ],
            extraPg: [
              {
                soal: '08.45 in English is ....',
                benar: 'It is a quarter to nine',
                salah: ['It is a quarter past eight', 'It is a quarter to eight', 'It is half past eight'],
                pembahasan: '08.45 adalah 15 menit menuju pukul 9 → a quarter to nine.',
                level: 'sedang',
              },
            ],
          },
        ],
      },
      {
        babNo: 9,
        babJudul: 'Unit 9: I Go to School after Having Breakfast',
        ikon: 'sun',
        halaman: '95–106',
        verifikasi: true,
        deskripsi: 'Kosakata kegiatan sehari-hari (daily activities) dan kata hubung waktu (before/after).',
        subBab: [
          {
            subBabNo: 1,
            subBabJudul: 'Daily Activities (Kegiatan Sehari-Hari)',
            halaman: '95–100',
            cp: 'Peserta didik menyebutkan kosakata aktivitas harian dari pagi hingga malam dalam Bahasa Inggris.',
            atp: 'Menggunakan frasa kerja harian (get up, take a bath, have breakfast, study, go to bed) dalam kalimat sederhana.',
            pemantik: [
              'Apa kegiatan pertamamu setelah bangun tidur di pagi hari?',
              'Apa Bahasa Inggris dari "sarapan" dan "mandi"?',
            ],
            pengertian: 'Daily activities adalah kegiatan rutin yang kita lakukan setiap hari mulai dari bangun tidur di pagi hari (morning), siang (afternoon), sore (evening), sampai tidur di malam hari (night).',
            contoh: [
              'I get up at five o’clock in the morning.',
              'I take a bath and brush my teeth.',
              'I have breakfast with fried milkfish (bandeng goreng) at 06.00.',
              'I go to bed at nine o’clock at night.',
            ],
            kosakata: [
              ['get up / wake up', 'Bangun tidur', 'Made gets up at 5 o’clock.'],
              ['take a bath', 'Mandi', 'I take a bath twice a day.'],
              ['have breakfast', 'Sarapan pagi', 'We have breakfast before going to school.'],
              ['have lunch / dinner', 'Makan siang / makan malam', 'Aisyah has lunch at 1 p.m.'],
              ['go to bed / sleep', 'Pergi tidur', 'Do not go to bed too late!'],
            ],
            penjelasan: [
              {
                subjudul: 'Pembagian Waktu dalam Sehari',
                paragraf: [
                  'Gunakan "in the morning" (pagi), "in the afternoon" (siang/sore), "in the evening" (petang/malam awal), dan "at night" (malam hari). Untuk menyebut jam spesifik, selalu gunakan kata depan "at" (contoh: at six o’clock).',
                ],
              },
            ],
            tabel: {
              judul: 'Kosakata Daily Activities',
              kolom: ['Bahasa Inggris', 'Arti Indonesia', 'Waktu Umum'],
              baris: [
                ['Get up & pray', 'Bangun tidur & berdoa/salat', 'In the morning'],
                ['Take a bath', 'Mandi', 'Morning & afternoon'],
                ['Go to school', 'Berangkat ke sekolah', 'In the morning'],
                ['Do homework', 'Mengerjakan PR', 'In the evening'],
                ['Water the flowers', 'Menyiram bunga', 'In the afternoon'],
              ],
            },
            hafalkan: [
              'get up = bangun tidur; go to bed = tidur.',
              'take a bath = mandi; brush my teeth = menggosok gigi.',
              'have breakfast = sarapan; have lunch = makan siang; have dinner = makan malam.',
              'go to school = berangkat sekolah; go home = pulang sekolah.',
              'do homework = mengerjakan PR; study = belajar.',
              'Kata depan sebelum jam adalah "at" (contoh: at 07.00).',
            ],
            tahukahKamu: 'Sarapan pagi ("breakfast") berasal dari kata "break" (memutus) dan "fast" (puasa) karena kita tidak makan semalaman saat tidur!',
            rangkuman: [
              'Daily activities membantu kita menceritakan jadwal harian dalam Bahasa Inggris.',
              'Pasangkan kegiatan dengan kata depan waktu yang tepat (at / in).',
            ],
            extraPg: [
              {
                soal: '"Siti menggosok gigi setiap pagi." In English is: Siti ... every morning.',
                benar: 'brushes her teeth',
                salah: ['has dinner', 'goes to bed', 'washes the bike'],
                pembahasan: 'Menggosok gigi = brush teeth (untuk subjek tunggal Siti menjadi brushes her teeth).',
                level: 'sedang',
              },
            ],
          },
          {
            subBabNo: 2,
            subBabJudul: 'Using "Before" and "After" in Daily Routines',
            halaman: '101–106',
            cp: 'Peserta didik merangkai urutan kegiatan harian dengan kata "before" dan "after".',
            atp: 'Menyusun kalimat sederhana menggunakan before (sebelum) dan after (sesudah).',
            pemantik: [
              'Mana yang kamu lakukan lebih dulu: sarapan atau berangkat sekolah?',
              'Apa arti kata "before" dan "after"?',
            ],
            pengertian: '"Before" artinya sebelum, dan "after" artinya sesudah/setelah. Keduanya dipakai untuk menunjukkan urutan dua kegiatan dalam kalimat.',
            contoh: [
              'I wash my hands before eating. (Saya cuci tangan sebelum makan.)',
              'I go to school after having breakfast. (Saya berangkat sekolah setelah sarapan.)',
              'I pray before going to bed. (Saya berdoa sebelum tidur.)',
              'Joshua plays football after school. (Joshua bermain bola sepulang sekolah.)',
            ],
            kosakata: [
              ['before', 'Sebelum', 'Brush your teeth before sleeping.'],
              ['after', 'Sesudah / setelah', 'I take a nap after having lunch.'],
              ['then', 'Kemudian / lalu', 'I get up, then I make my bed.'],
              ['take a nap', 'Tidur siang', 'My little sister takes a nap at 2 p.m.'],
              ['make the bed', 'Merapikan tempat tidur', 'Raka makes the bed after getting up.'],
            ],
            penjelasan: [
              {
                subjudul: 'Pola Kalimat Sederhana',
                paragraf: [
                  'Jika setelah "before" atau "after" langsung diikuti kata kerja, tambahkan akhiran -ing! Contoh: after having breakfast, before going to bed, after studying.',
                ],
              },
            ],
            tabel: {
              judul: 'Contoh Kalimat Before & After',
              kolom: ['Kalimat Bahasa Inggris', 'Urutan Pertama', 'Urutan Kedua'],
              baris: [
                ['I go to school after having breakfast.', 'Have breakfast', 'Go to school'],
                ['I pray before having lunch.', 'Pray', 'Have lunch'],
                ['I wash my hands before eating.', 'Wash hands', 'Eat'],
                ['I watch TV after doing homework.', 'Do homework', 'Watch TV'],
              ],
            },
            hafalkan: [
              'Before = sebelum; After = sesudah/setelah.',
              'Setelah before/after + kata kerja, tambahkan -ing (contoh: before sleeping).',
              'I go to school after having breakfast = Saya ke sekolah setelah sarapan.',
              'I wash my hands before eating = Saya cuci tangan sebelum makan.',
              'make the bed = merapikan tempat tidur; take a nap = tidur siang.',
              'then = lalu / kemudian.',
            ],
            tahukahKamu: 'Dalam Bahasa Inggris, kita juga bisa meletakkan "After ..." di awal kalimat diikuti koma: "After having breakfast, I go to school."',
            rangkuman: [
              'Before (sebelum) dan after (sesudah) menjelaskan urutan dua aktivitas.',
              'Gunakan verb-ing tepat setelah kata before atau after.',
            ],
            extraPg: [
              {
                soal: 'Complete the sentence: "I always brush my teeth ... going to bed at night."',
                benar: 'before',
                salah: ['inside', 'under', 'at'],
                pembahasan: 'Kita menggosok gigi SEBELUM (before) tidur malam.',
                level: 'mudah',
              },
            ],
          },
        ],
      },
      {
        babNo: 10,
        babJudul: 'Unit 10: He Always Gets Up at 5 O’clock',
        ikon: 'repeat',
        halaman: '107–118',
        verifikasi: true,
        deskripsi: 'Kata keterangan frekuensi (always, usually, sometimes, never) dan penambahan -s/-es untuk He/She.',
        subBab: [
          {
            subBabNo: 1,
            subBabJudul: 'Adverbs of Frequency (Always, Usually, Sometimes, Never)',
            halaman: '107–112',
            cp: 'Peserta didik menggunakan kata keterangan frekuensi untuk menyatakan kebiasaan sehari-hari.',
            atp: 'Membedakan makna always, usually, sometimes, dan never serta posisinya dalam kalimat.',
            pemantik: [
              'Apakah kamu selalu datang tepat waktu ke sekolah?',
              'Apa Bahasa Inggris dari "selalu", "kadang-kadang", dan "tidak pernah"?',
            ],
            pengertian: 'Adverbs of frequency adalah kata keterangan yang menunjukkan seberapa sering suatu kebiasaan dilakukan: always (selalu 100%), usually (biasanya ~80%), sometimes (kadang-kadang ~50%), dan never (tidak pernah 0%).',
            contoh: [
              'I always pray five times a day. (Selalu — setiap hari.)',
              'We usually ride bicycles on Sunday morning. (Biasanya.)',
              'Cici sometimes helps her mother make shrimp crackers. (Kadang-kadang.)',
              'Good students never cheat during an exam. (Tidak pernah.)',
            ],
            kosakata: [
              ['always', 'Selalu (100% — setiap saat)', 'Dina always brings a water bottle.'],
              ['usually', 'Biasanya (sering dilakukan)', 'I usually study at 7 p.m.'],
              ['sometimes', 'Kadang-kadang (tidak selalu)', 'Sometimes we visit Candi Pari.'],
              ['never', 'Tidak pernah (0%)', 'Bima never comes late to school.'],
              ['often', 'Sering', 'They often play badminton together.'],
            ],
            penjelasan: [
              {
                subjudul: 'Letak dalam Kalimat',
                paragraf: [
                  'Letakkan always, usually, sometimes, atau never tepat SEBELUM kata kerja utama! Contoh: "I always study" (bukan "I study always").',
                ],
              },
            ],
            tabel: {
              judul: 'Tingkatan Adverbs of Frequency',
              kolom: ['Kata', 'Arti Indonesia', 'Perkiraan Seringnya'],
              baris: [
                ['Always', 'Selalu', '100% (7 hari/minggu)'],
                ['Usually', 'Biasanya', '±80% (5–6 hari/minggu)'],
                ['Sometimes', 'Kadang-kadang', '±50% (2–3 hari/minggu)'],
                ['Never', 'Tidak pernah', '0% (0 hari/minggu)'],
              ],
            },
            hafalkan: [
              'always = selalu (100%).',
              'usually = biasanya (±80%).',
              'sometimes = kadang-kadang (±50%).',
              'never = tidak pernah (0%).',
              'Posisi: Subjek + adverb of frequency + kata kerja (contoh: I always study).',
              'Contoh jujur ujian: "I never cheat on exams."',
            ],
            tahukahKamu: 'Kata "never" sudah bermakna negatif ("tidak pernah"), jadi jangan menulis "don’t never"!',
            rangkuman: [
              'Adverbs of frequency menjelaskan tingkat keseringan kebiasaan kita.',
              'Urutan dari tertinggi ke terendah: always → usually → sometimes → never.',
            ],
            extraPg: [
              {
                soal: 'Rani sweeps her bedroom 7 days a week without skipping. Rani ... sweeps her bedroom.',
                benar: 'always',
                salah: ['never', 'sometimes', 'rarely'],
                pembahasan: 'Dilakukan 7 hari seminggu tanpa terlewat berarti selalu (always).',
                level: 'mudah',
              },
            ],
          },
          {
            subBabNo: 2,
            subBabJudul: 'Simple Present: I/You/We/They vs He/She/It',
            halaman: '113–118',
            cp: 'Peserta didik menerapkan perubahan kata kerja dasar (+s/+es) pada kalimat kebiasaan.',
            atp: 'Memilih bentuk kata kerja yang benar untuk subjek I/You/We/They dan He/She/It.',
            pemantik: [
              'Mengapa "I get up" tidak pakai "s", sedangkan "He gets up" memakai "s"?',
            ],
            pengertian: 'Pada kalimat kebiasaan (Simple Present Tense), jika subjeknya I, You, We, atau They, kata kerja tetap asli (get, go, watch). Jika subjeknya tunggal He, She, It, atau 1 nama orang, tambahkan -s atau -es (gets, goes, watches).',
            contoh: [
              'I get up at 5 o’clock. → He gets up at 5 o’clock.',
              'They go to school together. → She goes to school by bike.',
              'We watch TV in the evening. → Aisyah watches TV in the evening.',
              'I have breakfast at 6. → Made has breakfast at 6.',
            ],
            kosakata: [
              ['He / She', 'Dia laki-laki / Dia perempuan', 'He always reads a book.'],
              ['They / We', 'Mereka / Kami (jamak)', 'They play in the school yard.'],
              ['goes', 'Bentuk He/She dari "go" (pergi)', 'Father goes to the office.'],
              ['watches', 'Bentuk He/She dari "watch" (menonton)', 'My brother watches cartoons.'],
              ['has', 'Bentuk He/She dari "have" (memiliki/makan)', 'She has breakfast at six.'],
            ],
            penjelasan: [
              {
                subjudul: 'Aturan Khusus Akhiran -es',
                paragraf: [
                  'Tambahkan -es untuk kata kerja berakhiran -o, -ch, -sh, -s, atau -x (go → goes, wash → washes, brush → brushes, watch → watches). Khusus "study" (konsonan + y) menjadi "studies".',
                ],
              },
            ],
            tabel: {
              judul: 'Perubahan Kata Kerja untuk He / She / 1 Nama',
              kolom: ['I / You / We / They', 'He / She / It / 1 Nama', 'Arti'],
              baris: [
                ['get up', 'gets up', 'bangun tidur'],
                ['go', 'goes', 'pergi'],
                ['brush / wash', 'brushes / washes', 'menggosok / mencuci'],
                ['study', 'studies', 'belajar'],
                ['have', 'has', 'makan / memiliki'],
              ],
            },
            hafalkan: [
              'I, You, We, They → kata kerja dasar (tanpa -s/-es).',
              'He, She, It, 1 nama orang → kata kerja ditambah -s / -es.',
              'go → goes; do → does; watch → watches; brush → brushes.',
              'study → studies (y setelah konsonan berubah jadi ies).',
              'have → has (untuk He/She/It).',
              'Dua nama orang (contoh: Raka and Bima) = They → tidak pakai -s.',
            ],
            tahukahKamu: 'Cara mudah menghafal subjek tanpa "s": Ayu Dewi (I, You, They, We) tidak suka "es"!',
            rangkuman: [
              'Sesuaikan kata kerja Simple Present dengan subjeknya.',
              'Subjek tunggal (He/She/It) memerlukan akhiran -s/-es atau has.',
            ],
            extraPg: [
              {
                soal: 'Joshua always ... to school at half past six.',
                benar: 'goes',
                salah: ['go', 'going', 'is go'],
                pembahasan: 'Joshua adalah 1 nama orang (He), sehingga "go" berubah menjadi "goes".',
                level: 'mudah',
              },
            ],
          },
        ],
      },
      {
        babNo: 11,
        babJudul: 'Unit 11: How Do You Go to School?',
        ikon: 'bike',
        halaman: '119–128',
        verifikasi: true,
        deskripsi: 'Mengenal kosakata kendaraan darat, laut, dan udara (vehicles/transportation).',
        subBab: [
          {
            subBabNo: 1,
            subBabJudul: 'Land, Water, and Air Transportation',
            halaman: '119–123',
            cp: 'Peserta didik mengidentifikasi nama-nama alat transportasi dalam Bahasa Inggris.',
            atp: 'Mengelompokkan kendaraan darat (land), air (water), dan udara (air).',
            pemantik: [
              'Kendaraan apa saja yang sering kamu lihat di jalan raya Porong?',
              'Di mana kita bisa melihat pesawat terbang (plane) di Sidoarjo?',
            ],
            pengertian: 'Transportation (vehicles) adalah alat angkutan yang mengantarkan manusia atau barang dari satu tempat ke tempat lain melalui darat (land), air (water), maupun udara (air).',
            contoh: [
              'Land (darat): bike/bicycle (sepeda), motorcycle (sepeda motor), car (mobil), bus, train (kereta api), pedicab (becak).',
              'Water (air): boat (perahu), ship (kapal laut), ferry (kapal feri).',
              'Air (udara): plane/airplane (pesawat terbang — seperti di Bandara Juanda, Sidoarjo!), helicopter.',
              'Train stops at the railway station (contoh: Stasiun Porong dan Stasiun Sidoarjo).',
            ],
            kosakata: [
              ['bicycle / bike', 'Sepeda', 'I ride my bike to the park.'],
              ['motorcycle', 'Sepeda motor', 'My father goes to work by motorcycle.'],
              ['pedicab', 'Becak', 'Mother takes a pedicab from the market.'],
              ['train', 'Kereta api', 'The train stops at Porong Station.'],
              ['plane / ship', 'Pesawat terbang / kapal laut', 'Planes land at Juanda Airport in Sidoarjo.'],
            ],
            penjelasan: [
              {
                subjudul: 'Tempat Pemberhentian Kendaraan',
                paragraf: [
                  'Plane → airport (bandara). Train → railway station (stasiun). Bus → bus station/terminal. Ship → harbor/port (pelabuhan).',
                ],
              },
            ],
            tabel: {
              judul: 'Pengelompokan Alat Transportasi',
              kolom: ['Jalur', 'Contoh (Bahasa Inggris)', 'Tempat Berhenti'],
              baris: [
                ['Land (Darat)', 'car, bus, bike, motorcycle, pedicab, truck', 'Road / bus station'],
                ['Rail (Rel Darat)', 'train (kereta api)', 'Railway station (Stasiun)'],
                ['Water (Air)', 'boat, ship, ferry, canoe', 'Harbor / port (Pelabuhan)'],
                ['Air (Udara)', 'plane, helicopter, hot air balloon', 'Airport (Bandara)'],
              ],
            },
            hafalkan: [
              'Land transportation: bike, motorcycle, car, bus, truck, pedicab (becak), train.',
              'Water transportation: boat (perahu), ship (kapal besar), ferry.',
              'Air transportation: plane (pesawat), helicopter.',
              'Bandara = airport (Bandara Juanda di Sidoarjo); stasiun = railway station.',
              'Pelabuhan = harbor; terminal bus = bus station.',
              'Berjalan kaki = on foot (BUKAN by foot!).',
            ],
            tahukahKamu: 'Bandara Internasional Juanda yang melayani Surabaya dan Jawa Timur sebenarnya terletak di Kecamatan Sedati, Kabupaten Sidoarjo!',
            rangkuman: [
              'Alat transportasi terbagi tiga: darat (land), air (water), dan udara (air).',
              'Kenali nama kendaraan beserta tempat pemberhentiannya dalam Bahasa Inggris.',
            ],
            extraPg: [
              {
                soal: 'Which one is WATER transportation?',
                benar: 'Ship and boat',
                salah: ['Train and bus', 'Plane and helicopter', 'Pedicab and bicycle'],
                pembahasan: 'Ship (kapal laut) dan boat (perahu) bergerak di air.',
                level: 'mudah',
              },
            ],
          },
          {
            subBabNo: 2,
            subBabJudul: 'Asking About Transportation ("How do you go...?")',
            halaman: '124–128',
            cp: 'Peserta didik menanyakan dan menjawab cara menuju suatu tempat dengan tepat.',
            atp: 'Menggunakan dialog "How do you go to ...?" dan jawaban "by + kendaraan" atau "on foot".',
            pemantik: [
              'How do you go to school every morning?',
              'Apa bedanya "by bike" dengan "on foot"?',
            ],
            pengertian: 'Untuk menanyakan kendaraan yang dipakai menuju suatu tempat, kita bertanya "How do you go to [tempat]?" dan menjawab "I go to [tempat] by [kendaraan]" atau "on foot" jika berjalan kaki.',
            contoh: [
              'A: How do you go to school? B: I go to school by bike.',
              'A: How do you go to the market? B: I go to the market on foot.',
              'We go to Malang by train from Porong Station.',
              'My family goes to Bali by plane from Juanda Airport.',
            ],
            kosakata: [
              ['How do you go...?', 'Bagaimana / naik apa kamu pergi...?', 'How do you go to the library?'],
              ['by', 'Naik / dengan (di depan nama kendaraan)', 'I go to school by bus.'],
              ['on foot', 'Berjalan kaki', 'My house is near, so I go on foot.'],
              ['near / far', 'Dekat / jauh', 'The market is near my house.'],
              ['safe', 'Aman', 'Always wear a helmet to stay safe.'],
            ],
            penjelasan: [
              {
                subjudul: 'Ingat Aturan "by" vs "on foot"',
                paragraf: [
                  'Semua kendaraan memakai kata depan "by" tanpa kata "a/the" (by car, by bus, by bike, by train). Hanya berjalan kaki yang memakai "on foot"!',
                ],
              },
            ],
            tabel: {
              judul: 'Dialog Pendek Transportasi',
              kolom: ['Pertanyaan', 'Jawaban Benar', 'Arti'],
              baris: [
                ['How do you go to school?', 'I go to school by bike.', 'Saya ke sekolah naik sepeda.'],
                ['How do you go to the mosque?', 'I go to the mosque on foot.', 'Saya ke masjid berjalan kaki.'],
                ['How do they go to Surabaya?', 'They go to Surabaya by train.', 'Mereka ke Surabaya naik kereta.'],
                ['How do we go to Madura?', 'We go to Madura by car.', 'Kami ke Madura naik mobil.'],
              ],
            },
            hafalkan: [
              'Pertanyaan: "How do you go to school?" = Naik apa kamu berangkat sekolah?',
              'Jawaban memakai kendaraan: "I go to ... by [kendaraan]".',
              'Jawaban berjalan kaki: "I go to ... on foot".',
              'Contoh: by bike, by car, by bus, by motorcycle, by pedicab, by train.',
              'Jangan menulis "by a bike" atau "by foot".',
              'Selalu gunakan helm (helmet) saat naik sepeda motor.',
            ],
            tahukahKamu: 'Berjalan kaki (on foot) dan bersepeda (by bike) ke sekolah yang dekat sangat menyehatkan dan tidak menimbulkan polusi udara!',
            rangkuman: [
              'Gunakan "by" sebelum kendaraan dan "on foot" untuk berjalan kaki.',
              'Bertanya cara pergi memakai pola "How do you go to ...?".',
            ],
            extraPg: [
              {
                soal: 'Dina’s house is very close to school. She walks there. She goes to school ....',
                benar: 'on foot',
                salah: ['by foot', 'by plane', 'in ship'],
                pembahasan: 'Berjalan kaki dalam Bahasa Inggris adalah "on foot".',
                level: 'mudah',
              },
            ],
          },
        ],
      },
      {
        babNo: 12,
        babJudul: 'Unit 12: He Goes to School by Bike',
        ikon: 'navigation',
        halaman: '129–140',
        verifikasi: true,
        deskripsi: 'Menyusun kalimat lengkap tentang kendaraan orang lain (He/She goes ... by ...) dan profesi pengemudi.',
        subBab: [
          {
            subBabNo: 1,
            subBabJudul: 'Talking About Others’ Transportation (He/She goes ...)',
            halaman: '129–134',
            cp: 'Peserta didik mengungkapkan dan menanyakan cara bepergian orang lain (He/She) dengan tepat.',
            atp: 'Menggunakan "How does he/she go ...?" dan "He/She goes ... by ...".',
            pemantik: [
              'How does your father go to work?',
              'Apakah pertanyaan untuk "he/she" memakai "do" atau "does"?',
            ],
            pengertian: 'Saat membicarakan satu orang lain (he, she, my father, Cici), pertanyaan memakai "does" ("How does he go to ...?") dan jawaban memakai "goes" ("He goes to ... by ...").',
            contoh: [
              'A: How does Made go to school? B: He goes to school by bike.',
              'A: How does your mother go to Porong Market? B: She goes to the market by motorcycle.',
              'A: How does Mr. Rudi go to Jakarta? B: He goes to Jakarta by plane.',
              'Cici goes to her grandmother’s house by bus.',
            ],
            kosakata: [
              ['How does he go...?', 'Naik apa dia (laki-laki) pergi...?', 'How does your brother go to school?'],
              ['How does she go...?', 'Naik apa dia (perempuan) pergi...?', 'How does Ibu go to the shop?'],
              ['goes', 'Pergi (untuk He/She/1 nama)', 'She goes to school at 06.30.'],
              ['driver / pilot', 'Sopir / pilot pesawat', 'A pilot flies a plane.'],
              ['public transport', 'Angkutan umum', 'Bus and train are public transport.'],
            ],
            penjelasan: [
              {
                subjudul: 'Ingat! Setelah "does", "go" Kembali Asli',
                paragraf: [
                  'Pada kalimat tanya: "How does she go?" (BUKAN "How does she goes?"). Pada kalimat jawaban positif baru memakai "goes": "She goes by car."',
                ],
              },
            ],
            tabel: {
              judul: 'Perbandingan Do vs Does',
              kolom: ['Subjek', 'Kalimat Tanya', 'Kalimat Jawaban'],
              baris: [
                ['I / You', 'How do you go to school?', 'I go to school by bike.'],
                ['They / We', 'How do they go to Bali?', 'They go to Bali by ferry.'],
                ['He / 1 laki-laki', 'How does he go to work?', 'He goes to work by car.'],
                ['She / 1 perempuan', 'How does she go to market?', 'She goes to market on foot.'],
              ],
            },
            hafalkan: [
              'I/You/We/They → pakai "do" dan "go".',
              'He/She/It/1 nama → pakai "does" (tanya) dan "goes" (jawaban).',
              'Setelah "does", kata kerja kembali ke bentuk dasar "go".',
              'Pilot mengemudikan plane; driver mengemudikan car/bus.',
              'Machinist/train driver mengemudikan train; captain/sailor mengemudikan ship.',
              'Menggabungkan waktu & kendaraan: "He goes to school by bike at 06.30."',
            ],
            tahukahKamu: 'Di Inggris, bus tingkat merah yang ikonik disebut "double-decker bus"!',
            rangkuman: [
              'Gunakan "How does he/she go...?" dan jawab "He/She goes... by...".',
              'Setelah "does", selalu gunakan kata kerja dasar "go".',
            ],
            extraPg: [
              {
                soal: 'Complete the dialogue: "How ... your mother go to the market?" — "She ... by pedicab."',
                benar: 'does; goes',
                salah: ['do; go', 'does; go', 'do; goes'],
                pembahasan: '"Your mother" setara "she", sehingga tanya pakai "does" dan jawab pakai "goes".',
                level: 'sedang',
              },
            ],
          },
          {
            subBabNo: 2,
            subBabJudul: 'Combining Time, Routine, and Transportation',
            halaman: '135–140',
            cp: 'Peserta didik menulis paragraf pendek sederhana yang menggabungkan waktu, rutinitas, dan transportasi.',
            atp: 'Membaca dan melengkapi teks pendek tentang jadwal harian siswa kelas 4.',
            pemantik: [
              'Dapatkah kamu menceritakan rutinitas pagimu dalam 3 kalimat Bahasa Inggris?',
            ],
            pengertian: 'Kita dapat menggabungkan materi Unit 8–12 menjadi cerita pendek utuh dengan pola: Subjek + (always/usually) + kegiatan + by [kendaraan] + at [jam].',
            bacaanInti: {
              judul: 'Reading Passage: Raka’s Morning Routine in Porong',
              teks: 'Hello! My name is Raka and I live in Porong, Sidoarjo. I always get up at five o’clock in the morning. After taking a bath and having fried milkfish for breakfast, I usually go to school by bike at half past six. My sister Cici goes to school on foot at a quarter to seven because her school is very near.',
            },
            contoh: [
              'Hello, my name is Raka. I live in Porong, Sidoarjo.',
              'I always get up at five o’clock in the morning.',
              'I go to school by bike at half past six.',
              'My sister usually goes to her school on foot at a quarter to seven.',
            ],
            kosakata: [
              ['paragraph', 'Paragraf / kumpulan beberapa kalimat terkait', 'Read the short paragraph carefully.'],
              ['every day', 'Setiap hari', 'I go to school every day except Sunday.'],
              ['except', 'Kecuali', 'We study from Monday to Friday.'],
              ['together', 'Bersama-sama', 'We ride our bikes together.'],
              ['traffic light', 'Lampu lalu lintas', 'Stop when the traffic light is red!'],
            ],
            penjelasan: [
              {
                subjudul: 'Urutan Kata yang Benar',
                paragraf: [
                  'Susun kalimat dengan rapi: (1) Siapa, (2) Seberapa sering, (3) Kegiatan & tempat, (4) Naik apa, (5) Pukul berapa. Contoh: "Cici usually goes to school by bike at six o’clock."',
                ],
              },
            ],
            tabel: {
              judul: 'Pola Merangkai Kalimat Lengkap',
              kolom: ['Siapa', 'Frekuensi', 'Kegiatan + Kendaraan + Jam'],
              baris: [
                ['I', 'always', 'go to school on foot at 06.30.'],
                ['Aisyah', 'usually', 'goes to the library by bike at 03.00.'],
                ['Father', 'always', 'goes to work by motorcycle at 07.00.'],
                ['We', 'sometimes', 'go to Surabaya by train on Sunday.'],
              ],
            },
            hafalkan: [
              'Pola: Subjek + adverb + go/goes to [tempat] + by [kendaraan] + at [jam].',
              'Red light = stop (berhenti), yellow = be careful, green = go (jalan).',
              'every day = setiap hari; on Sunday = pada hari Minggu.',
              'Perhatikan kata depan: on (hari), in (bagian hari/kota), at (jam).',
              'Selalu awali kalimat dan nama hari/orang dengan huruf kapital.',
              'Akhiri kalimat berita dengan tanda titik (.).',
            ],
            tahukahKamu: 'Nama hari dalam Bahasa Inggris (Monday, Tuesday, ..., Sunday) SELALU ditulis dengan huruf awal kapital!',
            rangkuman: [
              'Unit 8–12 saling terhubung untuk menceritakan jadwal harian dan cara bepergian.',
              'Perhatikan subjek, frekuensi, kendaraan, dan jam dengan teliti.',
            ],
            extraPg: [
              {
                soal: 'Arrange these words correctly: "by bike – always – Made – goes – at 06.30 – to school".',
                benar: 'Made always goes to school by bike at 06.30.',
                salah: [
                  'Always Made goes by bike at 06.30 to school.',
                  'Made goes always to school at 06.30 by bike.',
                  'To school Made by bike always goes at 06.30.',
                ],
                pembahasan: 'Urutan tepat: Subjek (Made) + adverb (always) + verb & tempat (goes to school) + kendaraan (by bike) + waktu (at 06.30).',
                level: 'sulit',
              },
            ],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // 9. MUATAN LOKAL BAHASA JAWA (JAWA TIMUR) — 4 WULANGAN, 8 SUB BAB
  // =========================================================================
  {
    slug: 'bahasa-jawa',
    nama: 'Muatan Lokal Bahasa Jawa',
    namaPendek: 'Bahasa Jawa',
    ikon: 'scroll',
    warnaBlok: '#78350F',
    warnaAksen: '#451A03',
    defaultImg: IMG.jawaBudaya,
    deskripsi: 'Tantri Basa Jawa Timur Kelas IV: Tembang Macapat Gambuh & Dolanan, cerita rakyat & geguritan, sandhangan aksara Jawa (swara, panyigeg, wyanjana), tembung wuwuhan, serta unggah-ungguh basa.',
    bukuUtama: 'Tantri Basa Kelas IV SD/MI (Muatan Lokal Bahasa Jawa Provinsi Jawa Timur)',
    penulisBuku: 'Tim Penyusun Dinas Pendidikan Provinsi Jawa Timur',
    penerbitBuku: 'Dinas Pendidikan Provinsi Jawa Timur',
    tahunBuku: 2016,
    bab: [
      {
        babNo: 5,
        babJudul: 'Wulangan 5: Tembang Macapat Gambuh',
        ikon: 'music',
        halaman: '85–102',
        verifikasi: true,
        deskripsi: 'Mengenal paugeran tembang Macapat (guru gatra, guru wilangan, guru lagu) dan isi pitutur luhur Gambuh.',
        subBab: [
          {
            subBabNo: 1,
            subBabJudul: 'Paugeran Tembang Macapat Gambuh',
            halaman: '85–93',
            cp: 'Peserta didik memahami ciri, paugeran, dan nilai budi pekerti dalam tembang Macapat sederhana (Gambuh).',
            atp: 'Menyebutkan guru gatra, guru wilangan, dan guru lagu Tembang Gambuh (7u, 10u, 12i, 8u, 8o).',
            pemantik: [
              'Apa kowe tau krungu simbah utawa guru nembang Macapat ing sekolahan?',
              'Pira cacahe larik (gatra) ing sapada Tembang Gambuh?',
            ],
            pengertian: 'Tembang Macapat yaiku tembang tradhisional Jawa kang kaiket dening paugeran (aturan) tartamtu, yaiku guru gatra, guru wilangan, lan guru lagu. Tembang Gambuh nduweni watak grapyak, sumanak, lan cocok kanggo pitutur (nasihat).',
            bacaanInti: {
              judul: 'Cara Ngapalke Cepet Gambuh: 7u – 10u – 12i – 8u – 8o',
              teks: 'Tembang Macapat Gambuh ing Serat Wulangreh cacahe ana 5 larik (5 guru gatra). Cara ngitung guru wilangan yaiku misahake saben suku kata (wanda), dene guru lagu yaiku huruf vokal paling mburi saben larik. Wacanen sapada Gambuh iki: "Sekar gambuh ping catur (7u) / Kang cinatur polah kang kalantur (10u) / Tanpa tutur katula-tula katali (12i) / Kadaluwarsa kapatuh (8u) / Kapatuh pan dadi awon (8o)."',
            },
            contoh: [
              'Gatra 1: "Sekar gambuh ping catur" → 7 wanda, vokal pungkasan u (7u).',
              'Gatra 2: "Kang cinatur polah kang kalantur" → 10 wanda, vokal u (10u).',
              'Gatra 3: "Tanpa tutur katula-tula katali" → 12 wanda, vokal i (12i).',
              'Gatra 4: "Kadaluwarsa kapatuh" (8u), Gatra 5: "Kapatuh pan dadi awon" (8o).',
            ],
            kosakata: [
              ['Guru Gatra', 'Cacahe larik (baris) saben sapada (sabait) tembang', 'Guru gatra tembang Gambuh ana 5 larik.'],
              ['Guru Wilangan', 'Cacahe wanda (suku kata) saben sagatra', 'Guru wilangan gatra kapisan Gambuh yaiku 7.'],
              ['Guru Lagu', 'Tibaning swara vokal (a, i, u, e, o) ing pungkasaning gatra', 'Guru lagu Gambuh yaiku u, u, i, u, o.'],
              ['Pada / Sapada', 'Sabait (satu bait) tembang utawa geguritan', 'Siswa nyinau sapada tembang Gambuh.'],
              ['Pitutur Luhur', 'Nasihat utawa pesen becik kanggo panguripan', 'Gambuh isi pitutur supaya ora nduweni polah ala.'],
            ],
            penjelasan: [
              {
                subjudul: 'Ngétung Guru Wilangan lan Guru Lagu',
                paragraf: [
                  'Carane ngétung guru wilangan yaiku misahake tembung miturut wanda (suku kata). Tuladha: Se-kar gam-buh ping ca-tur = 7 wanda. Swara vokal paling mburi saka "catur" yaiku "u" (guru lagu = u).',
                ],
              },
            ],
            tabel: {
              judul: 'Paugeran Tembang Macapat Gambuh',
              kolom: ['Gatra', 'Lirik (Serat Wulangreh)', 'Paugeran'],
              baris: [
                ['Gatra 1', 'Sekar gambuh ping catur', '7u'],
                ['Gatra 2', 'Kang cinatur polah kang kalantur', '10u'],
                ['Gatra 3', 'Tanpa tutur katula-tula katali', '12i'],
                ['Gatra 4', 'Kadaluwarsa kapatuh', '8u'],
                ['Gatra 5', 'Kapatuh pan dadi awon', '8o'],
              ],
            },
            hafalkan: [
              'Tembang Macapat kaiket telung paugeran: guru gatra, guru wilangan, lan guru lagu.',
              'Guru gatra = cacahe baris saben sapada (Gambuh = 5 gatra).',
              'Guru wilangan = cacahe suku kata (wanda) saben sagatra.',
              'Guru lagu = swara vokal (a, i, u, e, o) ing pungkasaning gatra.',
              'Rumus Tembang Gambuh: 7u, 10u, 12i, 8u, 8o.',
              'Watake Tembang Gambuh yaiku grapyak, sumanak, lan nyenengake kanggo pitutur.',
            ],
            tahukahKamu: 'Tembang Macapat cacahé ana 11, wiwit saka Maskumambang, Mijil, Sinom, Kinanthi, Asmaradana, Gambuh, Dhandhanggula, Durma, Pangkur, Megatruh, nganti Pocung!',
            rangkuman: [
              'Tembang Gambuh duwe 5 gatra kanthi paugeran 7u, 10u, 12i, 8u, 8o.',
              'Isine ngelingake supaya kita tansah ngrungokake nasihat becik.',
            ],
            extraPg: [
              {
                soal: 'Guru gatra (cacahing larik) ing sapada Tembang Macapat Gambuh ana ....',
                benar: '5 gatra',
                salah: ['4 gatra', '6 gatra', '7 gatra'],
                pembahasan: 'Tembang Gambuh duweni 5 larik: 7u, 10u, 12i, 8u, 8o.',
                level: 'mudah',
              },
              {
                soal: 'Paugeran guru wilangan lan guru lagu Tembang Gambuh kang bener yaiku ....',
                benar: '7u, 10u, 12i, 8u, 8o',
                salah: [
                  '12u, 6a, 8i, 12a',
                  '8a, 11i, 8u, 7a',
                  '10i, 6o, 10e, 10i',
                ],
                pembahasan: '7u, 10u, 12i, 8u, 8o minangka paugeran baku Tembang Gambuh (12u, 6a, 8i, 12a iku Pocung).',
                level: 'sedang',
              },
            ],
          },
          {
            subBabNo: 2,
            subBabJudul: 'Pitutur Luhur lan Nggancarake Tembang Gambuh',
            halaman: '94–102',
            cp: 'Peserta didik menangkap isi pesan moral tembang Gambuh dan menerapkannya dalam perilaku.',
            atp: 'Menjelaskan makna kata sulit dalam Gambuh serta menyebutkan pitutur luhurnya.',
            pemantik: [
              'Apa tegese tembung "sekar" lan "awon" ing basa Jawa?',
              'Kenapa kita kudu manut pitutur becik saka wong tuwa lan guru?',
            ],
            pengertian: 'Nggancarake tembang (parafrase) yaiku ngowahi tembang Macapat dadi wujud crita utawa ukara biasa (gancaran/prosa) supaya isi lan pitutur luhure luwih gampang dimangerteni.',
            contoh: [
              'Sekar = tembang/kembang; catur = papat (4) utawa omongan.',
              'Polah kang kalantur = tumindak/kelakuan sing kebacut ora becik.',
              'Tanpa tutur = ora gelem ngrungokake nasihat.',
              'Kapatuh pan dadi awon = yen wis dadi pakulinan bakal dadi ala (buruk).',
            ],
            kosakata: [
              ['Sekar', 'Tembang utawa kembang (bunga)', 'Sekar Gambuh tegese tembang Gambuh.'],
              ['Catur', 'Papat (4) / cinatur = dicritakake', 'Gambuh iku tembang kaping papat ing Wulangreh.'],
              ['Polah', 'Tumindak utawa tingkah laku', 'Bocah sekolah kudu njaga polahe sing sopan.'],
              ['Tutur', 'Pitutur utawa nasihat', 'Rungokna tuturé bapak lan ibu.'],
              ['Awon', 'Ala utawa elek (buruk)', 'Kebiasaan nyontek iku tumindak awon.'],
            ],
            penjelasan: [
              {
                subjudul: 'Inti Nasihat Tembang Gambuh lan Bédané karo Tembang Dolanan',
                paragraf: [
                  'Pitutur luhur Gambuh ngelingake kita: aja nganti nduweni kebiasaan ala sing dibiarake terus-terusan tanpa gelem dinasihati, amarga yen wis kadaluwarsa lan dadi pakulinan, bakal angel didandani lan ngrusak awake dhewe.',
                  'Saliyane Tembang Macapat (sing kaiket guru gatra, wilangan, lan lagu), bocah Jawa uga kenal Tembang Dolanan sing luwih bebas lan ceria kanggo dolanan, kayata "Gundhul-Gundhul Pacul", "Cublak-Cublak Suweng", lan lagu khas Jawa Timur "Rek Ayo Rek".',
                ],
                latihanSingkat: {
                  pertanyaan: 'Sebutna rong tuladha Tembang Dolanan utawa lagu dhaerah Jawa Timur sing kokkenal!',
                  jawaban: 'Tuladhane: Gundhul-Gundhul Pacul, Cublak-Cublak Suweng, lan Rek Ayo Rek.',
                },
              },
            ],
            tabel: {
              judul: 'Tegese Tembung ing Tembang Gambuh',
              kolom: ['Tembung Kawi/Jawa', 'Teges (Basa Jawa)', 'Arti Indonesia'],
              baris: [
                ['Sekar', 'Tembang / kembang', 'Lagu / bunga'],
                ['Kalantur', 'Kebacut / keladuk', 'Terlanjur / berlebihan'],
                ['Katula-tula', 'Rekasa / cilaka', 'Menderita / celaka'],
                ['Kapatuh', 'Dadi pakulinan', 'Menjadi kebiasaan'],
                ['Awon', 'Ala / elek', 'Buruk / tidak baik'],
              ],
            },
            hafalkan: [
              'Nggancarake tembang tegese ngowahi tembang dadi crita biasa (prosa).',
              'Tembang Gambuh ing Serat Wulangreh kaanggit dening Sri Susuhunan Pakubuwana IV.',
              'Sekar = tembang; polah = tingkah laku; tutur = nasihat; awon = ala/buruk.',
              'Pitutur luhur: rungokna nasihat becik saka wong tuwa lan guru.',
              'Kebiasaan ala yen dibiarake bakal dadi pakulinan (kapatuh) sing angel diilangi.',
              'Biasakake tumindak becik wiwit cilik (jujur, sregep sinau, sopan).',
            ],
            tahukahKamu: 'Serat Wulangreh tegese "ajaran kanggo nggayuh kautaman", ditulis ing abad kaping-19 nanging pituturé isih cocog banget kanggo bocah saiki!',
            rangkuman: [
              'Nggancarake tembang mbantu siswa paham maknane tembung Jawa klasik.',
              'Gambuh mulang supaya kita tansah mbangun pakulinan becik wiwit cilik.',
            ],
            extraPg: [
              {
                soal: 'Tegese tembung "awon" ing gatra "kapatuh pan dadi awon" yaiku ....',
                benar: 'Ala / buruk',
                salah: ['Becik / baik', 'Sugih / kaya', 'Pinter / cerdas'],
                pembahasan: 'Awon minangka basa krama saka "ala" (buruk/tidak baik).',
                level: 'mudah',
              },
            ],
          },
        ],
      },
      {
        babNo: 6,
        babJudul: 'Wulangan 6: Cerita Rakyat lan Geguritan',
        ikon: 'feather',
        halaman: '103–120',
        verifikasi: true,
        deskripsi: 'Unsur intrinsik cerita rakyat Jawa Timur/Sidoarjo lan cara maca geguritan (puisi Jawa modern).',
        subBab: [
          {
            subBabNo: 1,
            subBabJudul: 'Cerita Rakyat Jawa Timur lan Unsur Intrinsik',
            halaman: '103–111',
            cp: 'Peserta didik memahami isi dan unsur intrinsik cerita rakyat daerah Jawa Timur.',
            atp: 'Menyebutkan tema, paraga, watak, latar, alur, lan amanat ing cerita rakyat.',
            pemantik: [
              'Cerita rakyat apa wae saka Jawa Timur lan Sidoarjo sing wis tau kokwaca?',
              'Sapa jenenge paraga utama ing legenda asal-usul Candi Pari?',
            ],
            pengertian: 'Cerita rakyat yaiku crita tradisional sing ngrembaka kanthi lisan (gethok tular) turun-temurun ing masyarakat, ora dingerteni sapa pangarange (anonim), lan ngemot amanat becik.',
            bacaanInti: {
              judul: 'Ringkesan Legenda Candi Pari (Porong, Sidoarjo)',
              teks: 'Ing jaman biyen ing tlatah Porong, ana pasangan tani sregep aran Jaka Pandelegan lan Dewi Walangangin. Amarga sregep nandur pari lan gelem tetulung marang warga sing kekurangan, panen parine melimpah ruah. Kanggo ngeling-eling rasa syukur marang Gusti lan kabecikan kulawarga tani mau, papan lumbung pari iku banjur kondhang minangka Candi Pari lan Candi Sumur.',
            },
            contoh: [
              'Legenda Candi Pari (Porong, Sidoarjo) — nyritakake Kyai Gede Penanggungan, Jaka Pandelegan, lan Dewi Walangangin (pesan: ngajeni pangan/pari).',
              'Asal-usul Kutha Surabaya (Sura lan Baya).',
              'Keong Mas lan Andhe-Andhe Lumut saka Jawa Timur.',
              'Timun Mas lan Sarip Tambak Oso (legenda lokal Sidoarjo).',
            ],
            kosakata: [
              ['Paraga', 'Tokoh kang nglakoni crita', 'Paraga utama kudu duwe watak sing cetha.'],
              ['Watak / Pamaragan', 'Sifat utawa karakter paraga (becik/ala)', 'Paraga protagonis nduweni watak becik.'],
              ['Latar (Setting)', 'Papan panggonan, wektu, lan swasana crita', 'Latar papan crita Candi Pari ana ing Porong.'],
              ['Amanat', 'Pesen moral utawa piwulang becik ing crita', 'Amanat crita: aja srakah lan kudu rukun.'],
              ['Anonim', 'Ora dingerteni sapa jeneng pangarange', 'Cerita rakyat biasane sipate anonim.'],
            ],
            penjelasan: [
              {
                subjudul: 'Jinise Cerita Rakyat',
                paragraf: [
                  'Cerita rakyat kaperang dadi: legenda (asal-usul panggonan, kaya Candi Pari), fabel (paraga kewan, kaya Kancil), dongeng/mite (crita gaib/dewa), lan sage (crita kapahlawanan).',
                ],
              },
            ],
            tabel: {
              judul: 'Unsur Intrinsik Cerita Rakyat',
              kolom: ['Unsur', 'Tegese', 'Tuladha (Sura & Baya)'],
              baris: [
                ['Tema', 'Gagasan pokok crita', 'Pasulayan amarga srakah'],
                ['Paraga', 'Tokoh ing crita', 'Sura (hiu) lan Baya (baya)'],
                ['Latar', 'Panggonan & wektu', 'Segara lan kali ing jaman biyen'],
                ['Amanat', 'Pesen becik', 'Netepi janji lan urip rukun'],
              ],
            },
            hafalkan: [
              'Cerita rakyat diwarisake kanthi lisan lan anonim (ora dingerteni pangarange).',
              'Unsur intrinsik: tema, paraga, watak, latar, alur, lan amanat.',
              'Paraga becik diarani protagonis; paraga ala diarani antagonis.',
              'Legenda yaiku crita asal-usul sawijining panggonan (tuladha: Candi Pari, Surabaya).',
              'Fabel yaiku crita kanthi paraga kewan sing bisa guneman kaya manungsa.',
              'Amanat cerita rakyat Candi Pari: syukur marang Gusti lan ngajeni asil panen.',
            ],
            tahukahKamu: 'Jeneng "Candi Pari" ing Porong dijupuk saka tembung basa Jawa "pari" (padi) amarga biyen gegayutan karo lumbung kesuburan lan rasa syukur panen!',
            rangkuman: [
              'Cerita rakyat nyimpen nilai budaya lan pesen moral luhur.',
              'Kenali unsur intrinsik supaya gampang ngringkes isi crita.',
            ],
            extraPg: [
              {
                soal: 'Cerita rakyat kang nyritakake asal-usul sawijining panggonan (kaya asal-usul Candi Pari) diarani ....',
                benar: 'Legenda',
                salah: ['Fabel', 'Geguritan', 'Parikan'],
                pembahasan: 'Legenda nyritakake asal-usul papan utawa kedadean alam miturut kapercayan rakyat.',
                level: 'mudah',
              },
            ],
          },
          {
            subBabNo: 2,
            subBabJudul: 'Maca lan Nulis Geguritan (Puisi Jawa)',
            halaman: '112–120',
            cp: 'Peserta didik membaca geguritan dengan lafal, intonasi, dan ekspresi yang sesuai (4W).',
            atp: 'Menyebutkan ciri geguritan lan patang perkara penting maca geguritan (wirama, wirasa, wiraga, wicara).',
            pemantik: [
              'Apa bedane tembang Macapat karo geguritan?',
              'Kepriye swara lan raine yen maca geguritan sing temane sedhih utawa semangat?',
            ],
            pengertian: 'Geguritan yaiku puisi Jawa gagrag anyar (modern) kang ora kaiket dening paugeran guru gatra, guru wilangan, lan guru lagu, nanging tetep ngutamakake kaendahan basa lan rasa.',
            contoh: [
              'Geguritan kanthi irah-irahan (judul) "Sekolahanku", "Kali Porong", utawa "Ibu".',
              'Maca geguritan kanthi swara cetha (wicara) lan nada munggah-mudhun (wirama).',
              'Nuduhake ekspresi pasuryan mesem yen isi geguritane bungah (wirasa).',
              'Obahing tangan lan awak sing wajar ora kaku (wiraga).',
            ],
            kosakata: [
              ['Geguritan', 'Puisi Jawa modern kang bebas saka paugeran Macapat', 'Nadia maca geguritan babagan ibu.'],
              ['Wicara', 'Cetha lan benere pangucapan tembung (lafal)', 'Wicara kudu cetha supaya pamirsa paham.'],
              ['Wirama', 'Endhek-dhuwur, cepet-alon, lan mandhege swara (intonasi)', 'Atur wirama lan jeda nalika maca.'],
              ['Wirasa', 'Penghayatan rasa/emosi (seneng, sedhih, semangat)', 'Wirasa katon saka ekspresi rai.'],
              ['Wiraga', 'Polahing awak lan obahe tangan sing selaras', 'Wiraga sing prasaja luwih enak dideleng.'],
            ],
            penjelasan: [
              {
                subjudul: 'Bédané Geguritan lan Macapat',
                paragraf: [
                  'Macapat ditembangake (dinyanyikan) lan kaiket aturan guru gatra, guru wilangan, guru lagu. Geguritan diwaca (dideklamasikan) kanthi endah lan bebas cacahing larike.',
                ],
              },
            ],
            tabel: {
              judul: 'Patang Perkara Penting Maca Geguritan (4W)',
              kolom: ['Istilah', 'Teges Indonesia', 'Tuladha Praktik'],
              baris: [
                ['Wicara', 'Lafal / pelafalan', 'Mbedakake swara d/dh, t/th, a/o kanthi cetha'],
                ['Wirama', 'Intonasi / irama', 'Mandheg sedhela ing tandha koma lan titik'],
                ['Wirasa', 'Penghayatan / emosi', 'Swara alus yen sedhih, tegas yen semangat'],
                ['Wiraga', 'Gerak tubuh / gestur', 'Ngadeg jejeg, tangan obah wajar'],
              ],
            },
            hafalkan: [
              'Geguritan yaiku puisi Jawa modern (ora kaiket guru gatra, wilangan, lan lagu).',
              'Irah-irahan tegese judul geguritan; penggurit tegese pengarang geguritan.',
              '4W maca geguritan: Wicara, Wirama, Wirasa, lan Wiraga.',
              'Wicara = cethane pangucapan (lafal).',
              'Wirama = irama/intonasi swara.',
              'Wirasa = penghayatan rasa; Wiraga = gerak tubuh/ekspresi.',
            ],
            tahukahKamu: 'Geguritan gagrag lawas (kuno) biyen biasane diwiwiti tembung "Sun gegurit...", dene geguritan modern wis bebas!',
            rangkuman: [
              'Geguritan iku puisi Jawa bebas sing ngutamakake kaendahan tembung.',
              'Maca geguritan kanthi becik nggatekake 4W: wicara, wirama, wirasa, wiraga.',
            ],
            extraPg: [
              {
                soal: 'Sajroning maca geguritan, penghayatan rasa (seneng, sedhih, semangat) diarani ....',
                benar: 'Wirasa',
                salah: ['Wicara', 'Wiraga', 'Wirama'],
                pembahasan: 'Rasa = wirasa (penghayatan emosi isi geguritan).',
                level: 'mudah',
              },
            ],
          },
        ],
      },
      {
        babNo: 7,
        babJudul: 'Wulangan 7: Sandhangan Aksara Jawa',
        ikon: 'type',
        halaman: '121–138',
        verifikasi: true,
        deskripsi: 'Mengenal sandhangan swara (wulu, suku, pepet, taling, taling tarung) lan sandhangan panyigeg wanda.',
        subBab: [
          {
            subBabNo: 1,
            subBabJudul: 'Sandhangan Swara Aksara Jawa (i, u, e, é, o)',
            halaman: '121–129',
            cp: 'Peserta didik membaca dan menulis kata sederhana beraksara Jawa menggunakan sandhangan swara.',
            atp: 'Membedakan 5 sandhangan swara (wulu, suku, pepet, taling, taling tarung) beserta posisinya.',
            pemantik: [
              'Aksara Jawa legena (ha, na, ca, ra, ka) asline unine vokal apa?',
              'Kepriye carane ngowahi aksara "ba" dadi "bi" utawa "bu"?',
            ],
            pengertian: 'Sandhangan swara yaiku tandha ing aksara Jawa kanggo ngowahi swara vokal asli "a" (nglegena) dadi swara vokal i, u, e (pepet), é/è (taling), utawa o (taling tarung).',
            contoh: [
              'Wulu (i) dipasang ing ndhuwur aksara → tuladha: "siji", "pipi".',
              'Suku (u) dipasang ing ngisor aksara → tuladha: "buku", "tuku".',
              'Pepet (ê kaya "sega") dipasang ing ndhuwur aksara → tuladha: "sega", "telu".',
              'Taling (é/è kaya "sate") ing ngarep aksara; Taling tarung (o kaya "soto") ngapit ngarep-mburi.',
            ],
            kosakata: [
              ['Aksara Legena', '20 aksara Jawa dasar (ha–nga) sing durung oleh sandhangan', 'Aksara legena cacahe ana 20.'],
              ['Wulu', 'Sandhangan swara "i" ing ndhuwur aksara', 'Tembung "siti" nganggo sandhangan wulu.'],
              ['Suku', 'Sandhangan swara "u" ing ngisor aksara', 'Tembung "kuku" nganggo sandhangan suku.'],
              ['Pepet', 'Sandhangan swara "ê" lemah (kaya: sega, bener)', 'Tembung "sega" nganggo pepet ing aksara sa.'],
              ['Taling / Taling Tarung', 'Sandhangan swara "é/è" (taling) lan "o" (taling tarung)', 'Tembung "soto" nganggo taling tarung.'],
            ],
            penjelasan: [
              {
                subjudul: 'Aja Kliru Pepet lan Taling!',
                paragraf: [
                  'Bedakna unine: "pepet" unine ê (sega, kebon, weteng, petis), dene "taling" unine é/è (sate, lele, kene, jahe). Yen salah sandhangan, wacane uga dadi beda!',
                ],
              },
            ],
            tabel: {
              judul: 'Lima Sandhangan Swara Aksara Jawa',
              kolom: ['Jeneng Sandhangan', 'Swara Vokal', 'Papan Pasang & Tuladha'],
              baris: [
                ['Wulu', 'i', 'Ndhuwur aksara (pipi, pari)'],
                ['Suku', 'u', 'Ngisor aksara (buku, guru)'],
                ['Pepet', 'ê (lemah)', 'Ndhuwur aksara (sega, petis)'],
                ['Taling', 'é / è (jelas)', 'Ngarep/kiwa aksara (sate, lele)'],
                ['Taling tarung', 'o', 'Ngapit kiwa–tengen (soto, loro)'],
              ],
            },
            hafalkan: [
              'Cacahing aksara Jawa legena (Dentawyanjana) ana 20 (ha na ca ra ka ... nga).',
              'Sandhangan swara cacahe ana 5: wulu, suku, pepet, taling, lan taling tarung.',
              'Wulu = i (ing ndhuwur); Suku = u (ing ngisor).',
              'Pepet = ê kaya "sega, petis" (ing ndhuwur).',
              'Taling = é/è kaya "sate, lele" (ing kiwa/ngarep).',
              'Taling tarung = o kaya "soto, toko" (ngapit kiwa lan tengen aksara).',
            ],
            tahukahKamu: 'Tembung "Porong" lan "Sidoarjo" menawa ditulis nganggo aksara Jawa padha-padha nganggo sandhangan taling tarung (o)!',
            rangkuman: [
              'Lima sandhangan swara ngowahi vokal a dadi i, u, ê, é/è, lan o.',
              'Bedakake pepet (ê) lan taling (é/è) kanthi ngrungokake unine.',
            ],
            extraPg: [
              {
                soal: 'Tembung "sate" lan "lele" yen ditulis nganggo aksara Jawa mbutuhake sandhangan swara ....',
                benar: 'Taling (é)',
                salah: ['Pepet (ê)', 'Wulu (i)', 'Suku (u)'],
                pembahasan: 'Swara é sing cetha ing tembung sate lan lele ditulis nganggo taling.',
                level: 'mudah',
              },
              {
                soal: 'Sandhangan swara kanggo swara "o" (tuladha: soto, toko) kang ngapit aksara kiwa lan tengen diarani ....',
                benar: 'Taling tarung',
                salah: ['Wulu', 'Suku', 'Pepet'],
                pembahasan: 'Taling tarung dipasang ing kiwa lan tengen aksara kanggo ngasilake swara "o".',
                level: 'mudah',
              },
            ],
          },
          {
            subBabNo: 2,
            subBabJudul: 'Sandhangan Panyigeg Wanda lan Sandhangan Wyanjana',
            halaman: '130–138',
            cp: 'Peserta didik mengenal sandhangan panyigeg wanda (sigeg/huruf mati akhir suku kata) dan sandhangan wyanjana (cakra, keret, pengkal).',
            atp: 'Membedakan wignyan (-h), layar (-r), cecak (-ng), pangkon, sarta cakra (-ra-), keret (-re-), lan pengkal (-ya-).',
            pemantik: [
              'Ing tembung "Porong", ana swara mati "-ng" ing mburi. Sandhangan apa sing dienggo?',
              'Kepriye carane nulis gugus konsonan ing tembung "krupuk", "sregep", utawa "kyai"?',
            ],
            pengertian: 'Sandhangan panyigeg wanda yaiku tandha kanggo menehi swara konsonan mati ing pungkasaning wanda (wignyan -h, layar -r, cecak -ng, pangkon). Dene sandhangan wyanjana yaiku tandha gugus konsonan ing tengah wanda (cakra -ra-, keret -re-, pengkal -ya-).',
            contoh: [
              'Wignyan (-h): "sawah", "gajah", "omah", "bocah".',
              'Layar (-r): "pasar", "layar", "sekar", "sumur"; Cecak (-ng): "Porong", "bandeng", "kupang".',
              'Pangkon (mateni konsonan liyane ing pungkasaning ukara): "bapak", "petis", "jeruk".',
              'Wyanjana: Cakra (-ra- ing "krupuk, krama"), Keret (-re- ing "sregep, kreteg"), Pengkal (-ya- ing "kyai, setya").',
            ],
            kosakata: [
              ['Panyigeg Wanda', 'Sandhangan panutup/pemati konsonan ing mburi suku kata', 'Ana 4 sandhangan panyigeg wanda: wignyan, layar, cecak, pangkon.'],
              ['Wignyan & Layar', 'Wignyan panyigeg "-h" (omah); Layar panyigeg "-r" (pasar)', 'Tembung "sawah" nganggo wignyan, dene "pasar" nganggo layar.'],
              ['Cecak & Pangkon', 'Cecak panyigeg "-ng" (Porong); Pangkon pemati konsonan pungkasan', 'Pangkon ora kena dipasang ing tengah ukara.'],
              ['Cakra & Keret', 'Sandhangan wyanjana: Cakra (-ra-) lan Keret (-re-)', '"Krupuk" nganggo Cakra + suku, dene "sregep" nganggo Keret.'],
              ['Pengkal', 'Sandhangan wyanjana kanggo sisipan bunyi "-ya-"', 'Tembung "kyai" lan "setya" nganggo sandhangan Pengkal.'],
            ],
            penjelasan: [
              {
                subjudul: 'Aturan Pangkon lan Pengenalan Sandhangan Wyanjana',
                paragraf: [
                  'Pangkon mung dienggo mateni huruf konsonan (kaya k, t, p, l, s, m, n) ing pungkasaning tembung/ukara. Aja nganggo pangkon kanggo mateni h, r, utawa ng amarga wis duwe wignyan, layar, lan cecak dhewe!',
                  'Kanggo gugus konsonan ing tengah wanda, sinau telung sandhangan wyanjana ing Tantri Basa: Cakra (-ra-, tuladha: krupuk, praja), Keret (-re-, tuladha: sregep, kreteg), lan Pengkal (-ya-, tuladha: kyai, setya).',
                ],
                latihanSingkat: {
                  pertanyaan: 'Yen arep nulis tembung "krupuk" lan "sregep" nganggo aksara Jawa, sandhangan wyanjana apa sing dienggo?',
                  jawaban: '"krupuk" nganggo Cakra (ditambah suku), dene "sregep" nganggo Keret.',
                },
              },
            ],
            tabel: {
              judul: 'Sandhangan Panyigeg Wanda (4) dan Sandhangan Wyanjana (3)',
              kolom: ['Jeneng Sandhangan', 'Swara / Fungsi', 'Tuladha Tembung Sidoarjo/Tantri'],
              baris: [
                ['Wignyan (Panyigeg)', 'Swara mati -h', 'sawah, omah, gajah'],
                ['Layar (Panyigeg)', 'Swara mati -r', 'pasar, sekar, sumur'],
                ['Cecak (Panyigeg)', 'Swara mati -ng', 'Porong, bandeng, kupang'],
                ['Pangkon (Panyigeg)', 'Mateni konsonan liya ing akhir ukara', 'petis, bapak, jeruk'],
                ['Cakra / Keret / Pengkal', 'Wyanjana: -ra- / -re- / -ya-', 'krupuk (cakra), sregep (keret), kyai (pengkal)'],
              ],
            },
            hafalkan: [
              'Sandhangan panyigeg wanda ana 4: wignyan (-h), layar (-r), cecak (-ng), lan pangkon.',
              'Huruf mati h, r, ng ORA oleh nganggo pangkon.',
              'Sandhangan wyanjana ana 3: Cakra (-ra-), Keret (-re-), lan Pengkal (-ya-).',
              'Tuladha Cakra: krupuk, praja, krama; tuladha Keret: sregep, kreteg; tuladha Pengkal: kyai, setya.',
              'Tembung "Porong", "bandeng", lan "kupang" kabeh nganggo cecak (-ng).',
              'Pangkon mung dipasang ing pungkasaning ukara utawa tembung kanggo mateni konsonan liyane.',
            ],
            tahukahKamu: 'Nulis tembung "Candi Sumur" ing Porong nganggo sandhangan suku (u) lan layar (-r), dene "Krupuk Udang" nganggo Cakra lan Cecak!',
            rangkuman: [
              'Wignyan (-h), layar (-r), cecak (-ng), lan pangkon nutup swara konsonan ing aksara Jawa.',
              'Sandhangan wyanjana (cakra, keret, pengkal) nulisake gugus konsonan -ra-, -re-, lan -ya-.',
            ],
            extraPg: [
              {
                soal: 'Tembung "Porong" lan "bandeng" mbutuhake sandhangan panyigeg wanda ....',
                benar: 'Cecak (-ng)',
                salah: ['Layar (-r)', 'Wignyan (-h)', 'Pangkon'],
                pembahasan: 'Swara konsonan mati "-ng" ing pungkasaning suku kata ditulis nganggo cecak.',
                level: 'mudah',
              },
              {
                soal: 'Sandhangan wyanjana kanggo nulis tembung "krupuk" (-ra-) lan "sregep" (-re-) secara urut yaiku ....',
                benar: 'Cakra lan Keret',
                salah: ['Wulu lan Suku', 'Layar lan Wignyan', 'Pengkal lan Pangkon'],
                pembahasan: 'Cakra ngasilake sisipan -ra- (krupuk), dene Keret ngasilake sisipan -re- (sregep).',
                level: 'sedang',
              },
            ],
          },
        ],
      },
      {
        babNo: 8,
        babJudul: 'Wulangan 8: Unggah-Ungguh Basa, Panganan Sehat, lan Tembung Wuwuhan',
        ikon: 'message',
        halaman: '139–156',
        verifikasi: true,
        deskripsi: 'Penerapan basa ngoko–krama lan tata krama saben dina, sarta kawruh tembung lingga lan tembung wuwuhan (Tantri Basa Panganan lan Gizi).',
        subBab: [
          {
            subBabNo: 1,
            subBabJudul: 'Basa Ngoko lan Basa Krama ing Pacelathon',
            halaman: '139–147',
            cp: 'Peserta didik menggunakan unggah-ungguh basa Jawa secara santun sesuai lawan bicara.',
            atp: 'Membedakan penggunaan basa ngoko (kanca sapantaran) dan basa krama (wong sing luwih tuwa).',
            pemantik: [
              'Basa apa sing kokenggo yen matur marang bapak/ibu guru ing sekolah?',
              'Kenapa basa Jawa mbedakake cara ngomong karo kanca lan karo wong tuwa?',
            ],
            pengertian: 'Unggah-ungguh basa yaiku tata krama utawa aturan sopan santun nggunakake basa Jawa miturut sapa sing diajak guneman. Sing pokok ana loro: basa Ngoko (akrab/sapantaran) lan basa Krama (alus/ngajeni wong luwih tuwa).',
            bacaanInti: {
              judul: 'Pacelathon Pamit Sekolah (Basa Krama Alus)',
              teks: 'Raka: "Bu, nyuwun pangapunten, kula sampun nedha sekulipun. Ibu sampun dhahar?" Ibu: "Sampun, Le. Kowe budhal jam pira?" Raka: "Kula nyuwun pamit badhe bidhal sekolah samenika, Bu. Assalamu’alaikum." — Elinga: "dhahar" lan "tindak" mung kanggo wong tuwa/guru, dene kanggo awake dhewe nganggo "nedha" lan "bidhal/kesah".',
            },
            contoh: [
              'Ngoko (marang kanca): "Kowe wis mangan, ta?"',
              'Krama alus (marang ibu/guru): "Panjenengan sampun dhahar, Bu?"',
              'Ngoko (marang kanca): "Aku arep turu."',
              'Krama alus (kanggo awake dhewe marang ibu): "Kula badhe tilem, Bu." (Ora kena: "kula badhe sare!")',
            ],
            kosakata: [
              ['Unggah-Ungguh', 'Tata krama lan sopan santun ing basa sarta tumindak', 'Bocah Jawa kudu ngerti unggah-ungguh.'],
              ['Basa Ngoko', 'Basa akrab kanggo kanca sapantaran utawa wong luwih enom', 'Aja nganggo basa ngoko lugu marang guru.'],
              ['Basa Krama Alus', 'Basa paling sopan kanggo ngajeni wong tuwa lan guru', 'Matur marang simbah nganggo basa krama alus.'],
              ['Pacelathon', 'Dialog utawa omong-omongan antarane wong loro utawa luwih', 'Gawea pacelathon pamit sekolah.'],
              ['Krama Inggil', 'Tembung alus khusus kanggo ngajeni wong liya sing luwih tuwa', '"Dhahar" lan "sare" iku tembung krama inggil.'],
            ],
            penjelasan: [
              {
                subjudul: 'Aturan Emas Krama Inggil!',
                paragraf: [
                  'Tembung krama inggil (dhahar, sare, tindak, rawuh, mundhut) MUNG kanggo wong tuwa/guru/wong sing diajeni, ORA kena kanggo awake dhewe! Kanggo awake dhewe nganggo krama lugu/madya (nedha, tilem, kesah/bidhal, dugi, tumbas).',
                ],
              },
            ],
            tabel: {
              judul: 'Kamus Mini Ngoko – Krama Lugu – Krama Inggil',
              kolom: ['Ngoko (Kanca)', 'Krama Lugu (Awake Dhewe)', 'Krama Inggil (Wong Tuwa/Guru)'],
              baris: [
                ['Mangan (makan)', 'Nedha', 'Dhahar'],
                ['Turu (tidur)', 'Tilem', 'Sare'],
                ['Lunga (pergi)', 'Kesah / bidhal', 'Tindak'],
                ['Tuku (beli)', 'Tumbas', 'Mundhut'],
                ['Ngombe (minum)', 'Nginum', 'Ngunjuk'],
                ['Aku / Kowe', 'Kula / Sampeyan', 'Dalem / Panjenengan'],
              ],
            },
            hafalkan: [
              'Basa Ngoko dienggo marang kanca sapantaran utawa wong sing luwih enom.',
              'Basa Krama Alus dienggo marang wong tuwa, guru, simbah, lan wong anyar.',
              'Mangan → nedha (aku) → dhahar (ibu/guru).',
              'Turu → tilem (aku) → sare (ibu/guru).',
              'Lunga → kesah (aku) → tindak (bapak/guru).',
              'Tuku → tumbas (aku) → mundhut (ibu). Aja ngkramakake inggil awake dhewe!',
            ],
            tahukahKamu: 'Ngucapake "nyuwun sewu" (permisi), "matur nuwun" (terima kasih), lan "nyuwun pangapunten" (minta maaf) iku telung tembung ajaib sopan santun basa Jawa!',
            rangkuman: [
              'Unggah-ungguh basa nuduhake rasa hormat lan andhap asor.',
              'Bedakake tembung krama lugu (kanggo awak dhewe) lan krama inggil (kanggo wong tuwa).',
            ],
            extraPg: [
              {
                soal: 'Ukara basa krama sing PALING BENER nalika matur marang ibu yaiku ....',
                benar: 'Ibu sampun dhahar, dene kula nembe nedha.',
                salah: [
                  'Ibu sampun nedha, dene kula nembe dhahar.',
                  'Ibu sampun mangan, aku lagi dhahar.',
                  'Kula sampun dhahar, ibu dereng mangan.',
                ],
                pembahasan: 'Ibu (luwih tuwa) nganggo krama inggil "dhahar"; kula (awake dhewe) nganggo krama lugu "nedha".',
                level: 'sulit',
              },
            ],
          },
          {
            subBabNo: 2,
            subBabJudul: 'Tata Krama, Panganan Sehat, lan Tembung Wuwuhan',
            halaman: '148–156',
            cp: 'Peserta didik mempraktikkan tata krama berbahasa krama serta mengenali tembung lingga dan tembung andhahan (wuwuhan) bertema panganan sehat.',
            atp: 'Menyusun kalimat pamit dan terima kasih yang sopan serta membedakan ater-ater, seselan, lan panambang pada tembung Jawa.',
            pemantik: [
              'Kepriye carane matur izin menyang toilet marang guru nganggo basa Jawa alus?',
              'Apa bedane tembung "pangan" (lingga) karo "panganan" (oleh wuwuhan) ing bab panganan lan gizi?',
            ],
            pengertian: 'Ngetrapake tata krama yaiku nggabungake basa krama alus karo solah bawa sopan (pamit, nyuwun tulung, matur nuwun). Dene ing Tantri Basa Wulangan Panganan lan Gizi, siswa uga sinau tembung lingga (kata dasar) kang owah dadi tembung andhahan (kata berimbuhan) amarga entuk wuwuhan (ater-ater, seselan, lan panambang).',
            contoh: [
              'Pamit sekolah: "Bu, Pak, kula nyuwun pamit badhe bidhal sekolah."',
              'Izin guru menyang toilet: "Nuwun sewu, Bu Guru, kula nyuwun izin badhe dhateng wingking."',
              'Tembung lingga "pangan" + panambang "-an" → "panganan" (makanan bergizi kaya sega, bandeng, kupang).',
              'Tembung lingga "tulis" + ater-ater "n-" → "nulis"; "guyu" + seselan "-um-" → "gumuyu".',
            ],
            kosakata: [
              ['Nuwun sewu', 'Permisi / mohon maaf sebelum bertanya atau lewat', 'Nuwun sewu, Bu, kula badhe tanglet.'],
              ['Matur nuwun', 'Terima kasih', 'Matur nuwun sampun diparingi pitulungan.'],
              ['Tembung Lingga', 'Tembung asli sing durung owah utawa durung oleh wuwuhan (kata dasar)', 'Tuladha tembung lingga: pangan, tulis, turu, ombe.'],
              ['Ater-ater', 'Wuwuhan ing ngareping tembung (awalan: n-, m-, ny-, ng-, di-, dak-, kok-)', 'Goreng + ater-ater ng- dadi nggoreng iwak bandeng.'],
              ['Panambang & Seselan', 'Wuwuhan ing mburi (akhiran: -an, -i, -ake) lan ing tengah (sisipan: -um-, -in-)', 'Pangan + panambang -an dadi panganan sehat.'],
            ],
            penjelasan: [
              {
                subjudul: 'Tindak Tanduk Sopan & Jinising Wuwuhan (Tantri Basa)',
                paragraf: [
                  'Basa sing alus bakal luwih endah yen dibarengi solah bawa sopan: nganggo tangan tengen nalika nampa utawa menehi barang, ora medhot omongane wong tuwa, lan ngucapake matur nuwun.',
                  'Ing piwulang Tantri Basa bab Panganan lan Gizi, panganan sehat iku kudu resik lan seimbang gizine (karbohidrat, protein, vitamin). Tembung-tembung bab panganan kerep nganggo wuwuhan: Ater-ater (ngarep: di- + olah = diolah), Seselan (tengah: -in- + goreng = ginoreng), lan Panambang (mburi: pangan + -an = panganan, ombe + -n = omben).',
                ],
                latihanSingkat: {
                  pertanyaan: 'Tembung "panganan" asale saka tembung lingga "pangan". Wuwuhan "-an" ing mburi diarani apa?',
                  jawaban: 'Diarani panambang (akhiran).',
                },
              },
            ],
            tabel: {
              judul: 'Tata Krama Saben Dina lan Jinis Tembung Wuwuhan',
              kolom: ['Jinis / Kahanan', 'Tuladha Ukara / Tembung', 'Katerangan'],
              baris: [
                ['Pamit & Liwat Ngarep Wong Tuwa', 'Nuwun sewu, ndherek langkung / nyuwun pamit.', 'Diucapake kanthi ndhingkluk sithik lan sopan'],
                ['Ater-ater (Awalan)', 'nulis (n- + tulis), diolah (di- + olah)', 'Wuwuhan dipasang ing ngarep tembung lingga'],
                ['Seselan (Sisipan)', 'gumuyu (-um- + guyu), tinulis (-in- + tulis)', 'Wuwuhan diseselake ing tengah tembung'],
                ['Panambang (Akhiran)', 'panganan (pangan + -an), jupukna (jupuk + -na)', 'Wuwuhan dipasang ing pungkasaning tembung'],
              ],
            },
            hafalkan: [
              'Pamit sekolah: "Kula nyuwun pamit badhe bidhal sekolah." lan liwat: "Nuwun sewu, ndherek langkung."',
              'Minta maaf: "Kula nyuwun pangapunten." lan terima kasih: "Matur nuwun sanget."',
              'Tembung lingga yaiku tembung asli sing durung entuk wuwuhan (tuladha: pangan, goreng, ombe).',
              'Tembung andhahan yaiku tembung sing wis owah amarga entuk wuwuhan (tuladha: panganan, nggoreng).',
              'Telung jinis wuwuhan: Ater-ater (ing ngarep), Seselan (ing tengah: -um-, -in-, -el-, -er-), Panambang (ing mburi).',
              'Panganan sehat lan bergizi (sega, bandeng, sayur, buah) kudu dijaga karesikane.',
            ],
            tahukahKamu: 'Istilah "dhateng wingking" (ke belakang) dipakai sebagai ungkapan halus dan sopan saat izin ke kamar mandi, dene "panganan sehat" khas Sidoarjo akeh sing ngandhut protein iwak bandeng lan kupang!',
            rangkuman: [
              'Tata krama Jawa nyawijikake basa alus (unggah-ungguh) lan sikap andhap asor.',
              'Tembung lingga sing diwenehi wuwuhan (ater-ater, seselan, panambang) bakal dadi tembung andhahan.',
            ],
            extraPg: [
              {
                soal: 'Yen arep liwat ing ngarepe wong tuwa sing lagi lungguh, kita ndhingkluk sithik karo ngucap ....',
                benar: 'Nuwun sewu, ndherek langkung',
                salah: [
                  'Minggir, aku arep liwat!',
                  'Kula badhe sare dhisik',
                  'Sampun dhahar durung?',
                ],
                pembahasan: '"Nuwun sewu, ndherek langkung" tegese permisi numpang lewat kanthi sopan.',
                level: 'mudah',
              },
              {
                soal: 'Tembung "panganan" iku kalebu tembung andhahan amarga tembung lingga "pangan" entuk wuwuhan ing mburi kang diarani ....',
                benar: 'Panambang (-an)',
                salah: ['Ater-ater', 'Seselan', 'Guru gatra'],
                pembahasan: 'Wuwuhan sing manggon ing pungkasaning (mburi) tembung lingga diarani panambang.',
                level: 'mudah',
              },
            ],
          },
        ],
      },
    ],
  },
];
