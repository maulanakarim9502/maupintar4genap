import { IMG } from './helpers.mjs';

export const SUBJECTS_PART_1 = [
  // =========================================================================
  // 1. PENDIDIKAN AGAMA ISLAM DAN BUDI PEKERTI (PAI) — 5 BAB, 10 SUB BAB
  // =========================================================================
  {
    slug: 'pai',
    nama: 'Pendidikan Agama Islam dan Budi Pekerti',
    namaPendek: 'PAI & Budi Pekerti',
    ikon: 'crescent',
    warnaBlok: '#2E7D32',
    warnaAksen: '#1B5E20',
    agama: 'islam',
    defaultImg: IMG.ibadah,
    deskripsi: 'Q.S. At-Tin, hadis silaturahmi, iman kepada rasul, akhlak anak saleh, salat sunah & Jumat, dan hijrah membangun Madinah.',
    bukuUtama: 'Pendidikan Agama Islam dan Budi Pekerti untuk SD Kelas IV',
    penulisBuku: 'Ahmad Faozan dan Jamaluddin',
    penerbitBuku: 'Pusat Kurikulum dan Perbukuan, Kemendikbudristek',
    tahunBuku: 2021,
    bab: [
      {
        babNo: 6,
        babJudul: 'Mari Mengaji dan Mengkaji Q.S. At-Tin dan Hadis tentang Silaturahmi',
        ikon: 'book',
        halaman: '97–116',
        verifikasi: true,
        deskripsi: 'Membaca, menghafal, memahami pesan pokok Q.S. At-Tin, hukum nun sukun/tanwin, dan hadis silaturahmi.',
        subBab: [
          {
            subBabNo: 1,
            subBabJudul: 'Membaca, Arti, dan Pesan Pokok Q.S. At-Tin',
            halaman: '97–108',
            cp: 'Peserta didik mampu membaca, menghafal, dan memahami pesan pokok surah-surah pendek Al-Qur’an dengan tartil.',
            atp: 'Menjelaskan identitas, hukum bacaan dasar, dan pesan pokok Q.S. At-Tin (8 ayat).',
            pemantik: [
              'Pernahkah kamu mendengar nama buah tin dan buah zaitun saat mengaji di TPQ Porong?',
              'Mengapa manusia disebut makhluk yang diciptakan dalam bentuk sebaik-baiknya?',
            ],
            pengertian: 'Q.S. At-Tin adalah surah ke-95 dalam Al-Qur’an yang terdiri atas 8 ayat, termasuk golongan surah Makkiyah, dan berisi pesan bahwa manusia diciptakan dalam bentuk terbaik serta dimuliakan karena iman dan amal saleh.',
            bacaanInti: {
              judul: 'Ringkasan Cepat Q.S. At-Tin (Surah ke-95, 8 Ayat)',
              teks: 'Dalam Q.S. At-Tin, Allah bersumpah dengan 4 hal mulia: buah tin, buah zaitun, Bukit Sinai (tempat Nabi Musa menerima wahyu), dan Kota Makkah yang aman. Inti pesannya: manusia diciptakan paling sempurna (ahsani taqwim), tetapi derajatnya bisa jatuh jika melupakan iman. Hanya orang beriman dan beramal saleh yang mendapat pahala tanpa putus di sisi Allah Hakim Yang Paling Adil.',
            },
            contoh: [
              'Membaca Q.S. At-Tin dengan tartil bersama teman saat tadarus pagi di SD/MI Kecamatan Porong.',
              'Bersyukur atas nikmat tubuh yang sehat dengan menjaga kebersihan diri dan rajin salat.',
              'Berbuat baik kepada orang tua, guru, dan tetangga sebagai wujud amal saleh.',
              'Memperhatikan hukum bacaan izhar dan idgam saat melafalkan ayat Al-Qur’an di TPQ.',
            ],
            kosakata: [
              ['At-Tin', 'Nama buah tin yang dijadikan sumpah Allah pada ayat pertama surah ke-95', 'Q.S. At-Tin terdiri atas delapan ayat yang mudah dihafalkan.'],
              ['Makkiyah', 'Golongan surah Al-Qur’an yang diturunkan sebelum Nabi Muhammad saw. hijrah ke Madinah', 'Q.S. At-Tin termasuk surah Makkiyah.'],
              ['Ahsani Taqwim', 'Bentuk penciptaan yang sebaik-baiknya bagi manusia', 'Manusia diberi akal dan hati sehingga disebut ahsani taqwim.'],
              ['Amal Saleh', 'Perbuatan baik yang sesuai ajaran agama dan bermanfaat bagi sesama', 'Membantu membersihkan musala merupakan contoh amal saleh.'],
              ['Al-Hakimin', 'Para hakim; Allah adalah hakim yang paling adil', 'Allah Maha Adil dalam membalas setiap perbuatan manusia.'],
            ],
            penjelasan: [
              {
                subjudul: 'Mengenal Surah At-Tin',
                paragraf: [
                  'Ayo kita mengenal Q.S. At-Tin! Nama At-Tin diambil dari ayat pertama yang artinya buah tin. Surah ini berada di urutan ke-95 dalam Al-Qur’an dan memiliki 8 ayat.',
                  'Allah bersumpah dengan empat hal mulia: buah tin, buah zaitun, Bukit Sinai, dan kota yang aman yaitu Makkah. Sumpah itu mengingatkan kita pada tempat-tempat turunnya wahyu kepada para nabi.',
                ],
              },
              {
                subjudul: 'Pesan Pokok dan Hukum Bacaan Tajwid',
                paragraf: [
                  'Manusia diciptakan dalam bentuk paling sempurna dibandingkan makhluk lain karena dikaruniai akal dan budi pekerti. Namun, derajat manusia dapat turun jika tidak beriman dan tidak berbuat baik.',
                  'Saat membaca Al-Qur’an, perhatikan tajwid nun sukun atau tanwin seperti izhar halqi (dibaca jelas), idgam (dimasukkan), iqlab (diubah menjadi mim), dan ikhfa (dibaca samar).',
                ],
                poin: [
                  'Ayat 1–3: Sumpah Allah atas buah tin, zaitun, Bukit Sinai, dan Kota Makkah.',
                  'Ayat 4: Manusia diciptakan dalam bentuk sebaik-baiknya (ahsani taqwim).',
                  'Ayat 5–6: Hanya orang beriman dan beramal saleh yang mendapat pahala tanpa putus.',
                  'Ayat 7–8: Allah adalah hakim yang paling adil atas segala perbuatan manusia.',
                ],
                latihanSingkat: {
                  pertanyaan: 'Siapakah yang tidak akan diturunkan derajatnya menurut Q.S. At-Tin ayat 6?',
                  jawaban: 'Orang-orang yang beriman dan mengerjakan amal saleh.',
                },
              },
            ],
            tabel: {
              judul: 'Ringkasan Pokok Kandungan Q.S. At-Tin',
              kolom: ['Ayat', 'Isi Singkat', 'Contoh Sikap'],
              baris: [
                ['Ayat 1–2', 'Demi buah tin, buah zaitun, dan Bukit Sinai', 'Bersyukur atas nikmat alam ciptaan Allah'],
                ['Ayat 3', 'Demi negeri yang aman (Kota Makkah)', 'Menjaga keamanan dan ketertiban lingkungan'],
                ['Ayat 4', 'Manusia diciptakan sebaik-baik bentuk', 'Merawat akal dan tubuh dengan hal baik'],
                ['Ayat 5–6', 'Balasan pahala abadi bagi yang beriman & beramal saleh', 'Rajin salat, jujur, dan suka menolong'],
                ['Ayat 7–8', 'Allah adalah hakim yang paling adil', 'Berlaku adil saat bermain bersama teman'],
              ],
            },
            hafalkan: [
              'Q.S. At-Tin adalah surah ke-95 dalam Al-Qur’an dan terdiri atas 8 ayat.',
              'At-Tin artinya buah tin, dan termasuk golongan surah Makkiyah.',
              'Empat sumpah Allah di Q.S. At-Tin: buah tin, buah zaitun, Bukit Sinai, dan Kota Makkah.',
              'Manusia diciptakan dalam bentuk sebaik-baiknya (ahsani taqwim).',
              'Orang yang beriman dan beramal saleh memperoleh pahala yang tidak terputus.',
              'Allah Swt. adalah hakim yang paling adil (ahkamul hakimin).',
            ],
            tahukahKamu: 'Pohon zaitun dikenal sangat kuat dan bisa hidup hingga ratusan tahun, sedangkan buah tin dan zaitun banyak tumbuh subur di kawasan Syam dan Timur Tengah.',
            rangkuman: [
              'Q.S. At-Tin merupakan surah Makkiyah urutan ke-95 berjumlah 8 ayat.',
              'Keistimewaan manusia terletak pada akal, iman, dan amal salehnya.',
              'Meyakini hari pembalasan mendorong kita selalu jujur dan adil.',
            ],
            extraPg: [
              {
                soal: 'Q.S. At-Tin terletak pada urutan ke-... dalam Al-Qur’an.',
                benar: '95',
                salah: ['93', '94', '96'],
                pembahasan: 'Q.S. At-Tin adalah surah ke-95 yang terletak di juz ke-30.',
                level: 'mudah',
              },
              {
                soal: 'Jumlah ayat dalam Q.S. At-Tin adalah ....',
                benar: '8 ayat',
                salah: ['6 ayat', '7 ayat', '9 ayat'],
                pembahasan: 'Q.S. At-Tin terdiri atas tepat 8 ayat.',
                level: 'mudah',
              },
              {
                soal: 'Negeri yang aman (al-baladil amin) yang disebut pada Q.S. At-Tin ayat 3 adalah Kota ....',
                benar: 'Makkah',
                salah: ['Kairo', 'Baghdad', 'Damaskus'],
                pembahasan: 'Kota Makkah disebut negeri yang aman karena terdapat Ka’bah dan dilindungi Allah.',
                level: 'mudah',
              },
              {
                soal: 'Hukum bacaan nun sukun bertemu huruf halqi sehingga dibaca jelas disebut ....',
                benar: 'Izhar halqi',
                salah: ['Ikhfa haqiqi', 'Iqlab', 'Idgam bilagunnah'],
                pembahasan: 'Izhar berarti jelas, berlaku saat nun sukun/tanwin bertemu huruf tenggorokan (alif, ha, kha, ain, gain, ha).',
                level: 'sedang',
              },
            ],
          },
          {
            subBabNo: 2,
            subBabJudul: 'Hadis tentang Silaturahmi dan Menjaga Persaudaraan',
            halaman: '109–116',
            cp: 'Peserta didik memahami hadis tentang kewajiban menyambung silaturahmi dan menerapkannya.',
            atp: 'Menyebutkan arti, hikmah, dan cara nyata menyambung silaturahmi dalam kehidupan sehari-hari.',
            pemantik: [
              'Bagaimana perasaanmu ketika berkunjung ke rumah kakek-nenek saat hari raya di Sidoarjo?',
              'Apa yang terjadi jika sesama teman saling memutus hubungan dan bertengkar?',
            ],
            pengertian: 'Silaturahmi adalah kegiatan menyambung dan menjaga tali persaudaraan, kasih sayang, serta hubungan baik dengan keluarga, kerabat, guru, dan tetangga.',
            contoh: [
              'Berkunjung ke rumah paman dan bibi di desa sebelah di Kecamatan Porong saat akhir pekan.',
              'Menjenguk teman sekelas yang sedang sakit sambil mendoakan kesembuhannya.',
              'Berbagi makanan khas seperti kue atau bandeng presto kepada tetangga dekat.',
              'Mengucapkan salam dan menyapa guru dengan ramah saat bertemu di jalan.',
            ],
            kosakata: [
              ['Silaturahmi', 'Menyambung tali kasih sayang dan persaudaraan antarsesama', 'Kita menjaga silaturahmi dengan saling mengunjungi.'],
              ['Hadis', 'Perkataan, perbuatan, dan ketetapan Nabi Muhammad saw.', 'Hadis riwayat Bukhari menjelaskan keutamaan silaturahmi.'],
              ['Kerabat', 'Orang-orang yang masih memiliki hubungan keluarga dekat', 'Saat Lebaran, seluruh kerabat berkumpul bersama.'],
              ['Rezeki', 'Segala karunia Allah yang bermanfaat bagi kehidupan', 'Menyambung silaturahmi dapat melapangkan rezeki.'],
              ['Ukhuwah', 'Persaudaraan yang rukun dan saling menyayangi', 'Gotong royong memperkuat ukhuwah di kampung.'],
            ],
            penjelasan: [
              {
                subjudul: 'Keutamaan Silaturahmi Menurut Hadis',
                paragraf: [
                  'Silaturahmi merupakan salah satu akhlak paling terpuji dalam Islam. Rasulullah saw. bersabda dalam hadis sahih riwayat Imam Bukhari dan Muslim bahwa barang siapa ingin diluaskan rezekinya serta dipanjangkan atau diberkahi umurnya, hendaklah ia menyambung tali silaturahmi.',
                  'Menyambung silaturahmi tidak harus menunggu jarak jauh atau biaya besar. Membiasakan tersenyum ramah saat bertemu teman, menyapa guru dengan salam, menanyakan kabar kakek-nenek lewat telepon, dan saling memaafkan sudah termasuk amal silaturahmi yang bernilai pahala.',
                ],
              },
              {
                subjudul: 'Cara Menjaga Silaturahmi bagi Anak SD',
                paragraf: [
                  'Dalam pergaulan di sekolah, kadang muncul perbedaan pendapat dengan teman. Islam mengajarkan agar sesama muslim tidak boleh saling mendiamkan lebih dari tiga hari. Hati yang pemaaf membuat suasana kelas menjadi tenang, kompak, dan penuh sahabat.',
                ],
                poin: [
                  'Mengunjungi saudara, kakek, dan nenek secara berkala bersama orang tua.',
                  'Menjenguk teman atau tetangga yang sakit dan mendoakan kesembuhannya.',
                  'Berbicara sopan dan menghindari ejekan maupun julukan buruk.',
                  'Saling berbagi makanan dan menolong ketika teman atau tetangga kesusahan.',
                ],
                latihanSingkat: {
                  pertanyaan: 'Menurut hadis Nabi Muhammad saw., paling lama berapa hari sesama muslim diperbolehkan saling mendiamkan saat berselisih?',
                  jawaban: 'Tidak lebih dari tiga hari; yang paling baik adalah yang lebih dahulu menyapa dan meminta maaf.',
                },
              },
            ],
            tabel: {
              judul: 'Hikmah Silaturahmi dan Akibat Memutusnya',
              kolom: ['Sikap', 'Dampak di Keluarga & Sekolah', 'Contoh Nyata'],
              baris: [
                ['Menyambung silaturahmi', 'Rezeki dilapangkan dan hidup berkah', 'Mengunjungi kakek-nenek'],
                ['Menjenguk yang sakit', 'Menumbuhkan empati dan kasih sayang', 'Membawa buah & mendoakan teman'],
                ['Saling memaafkan', 'Hati tenang dan persahabatan awet', 'Meminta maaf setelah berselisih'],
                ['Memutus silaturahmi', 'Timbul permusuhan dan dijauhi teman', 'Mendiamkan saudara karena marah'],
              ],
            },
            hafalkan: [
              'Silaturahmi artinya menyambung tali persaudaraan dan kasih sayang.',
              'Dua keutamaan silaturahmi (HR. Bukhari): diluaskan rezeki dan dipanjangkan/diberkahi umur.',
              'Silaturahmi juga membuat kita dicintai Allah dan disayangi sesama manusia.',
              'Cara silaturahmi: berkunjung, menyapa dengan salam, menjenguk orang sakit, dan berbagi.',
              'Sesama muslim tidak boleh saling mendiamkan lebih dari tiga hari.',
              'Mendoakan kebaikan untuk saudara dan guru termasuk bentuk menjaga silaturahmi.',
            ],
            tahukahKamu: 'Tradisi halalbihalal di Indonesia yang dilakukan setelah Idulfitri merupakan bentuk indah dari anjuran silaturahmi dan saling memaafkan.',
            rangkuman: [
              'Silaturahmi merupakan perintah agama untuk mempererat persaudaraan.',
              'Manfaatnya antara lain dilapangkan rezeki, diberkahi umur, dan tercipta kerukunan.',
              'Memutus tali silaturahmi adalah perbuatan yang tidak disukai Allah.',
            ],
            extraPg: [
              {
                soal: 'Menurut hadis Nabi Muhammad saw., dua keutamaan menyambung silaturahmi adalah ....',
                benar: 'Diluaskan rezeki dan diberkahi/dipanjangkan umurnya',
                salah: [
                  'Menjadi paling kaya dan tidak pernah belajar',
                  'Selalu menang lomba tanpa berlatih',
                  'Terbebas dari kewajiban beribadah harian',
                ],
                pembahasan: 'HR. Bukhari dan Muslim menyebutkan bahwa silaturahmi melapangkan rezeki dan memanjangkan (memberkahi) umur.',
                level: 'mudah',
              },
              {
                soal: 'Ketika kakek tinggal di luar kota dan belum bisa dikunjungi, cara silaturahmi yang tepat adalah ....',
                benar: 'Menghubungi lewat telepon atau video call untuk menanyakan kabar',
                salah: [
                  'Melupakannya sampai bertahun-tahun',
                  'Menunggu kakek datang sendiri tanpa memberi kabar',
                  'Tidak mau berbicara saat kakek menelepon',
                ],
                pembahasan: 'Menanyakan kabar dan mendoakan lewat telepon menjaga tali silaturahmi meski berjauhan.',
                level: 'sedang',
              },
            ],
          },
        ],
      },
      {
        babNo: 7,
        babJudul: 'Beriman kepada Rasul-Rasul Allah',
        ikon: 'star',
        halaman: '117–134',
        verifikasi: true,
        deskripsi: 'Makna iman kepada rasul, 4 sifat wajib & mustahil rasul, serta meneladani kejujuran dan amanah.',
        subBab: [
          {
            subBabNo: 1,
            subBabJudul: 'Makna Iman kepada Rasul dan Tugasnya',
            halaman: '117–125',
            cp: 'Peserta didik memahami sifat-sifat bagi rasul dan makna beriman kepada rasul-rasul Allah.',
            atp: 'Menjelaskan pengertian iman kepada rasul, perbedaan nabi dan rasul, serta tugas utama rasul.',
            pemantik: [
              'Rukun iman ke berapakah beriman kepada rasul-rasul Allah?',
              'Mengapa Allah mengutus para rasul untuk membimbing manusia?',
            ],
            pengertian: 'Iman kepada rasul adalah meyakini dengan sepenuh hati bahwa Allah Swt. mengutus laki-laki pilihan yang diberi wahyu untuk disampaikan kepada umat manusia sebagai pedoman hidup.',
            contoh: [
              'Mempelajari kisah keteladanan 25 nabi dan rasul yang wajib diketahui.',
              'Mengikuti ajaran Nabi Muhammad saw. dengan rajin salat lima waktu dan berbuat jujur.',
              'Berucap salawat ketika mendengar nama Nabi Muhammad saw. disebut.',
              'Menghormati guru yang menyampaikan ilmu kebaikan di sekolah.',
            ],
            kosakata: [
              ['Rasul', 'Utusan Allah yang menerima wahyu dan wajib menyampaikannya kepada umat', 'Nabi Muhammad saw. adalah rasul terakhir bagi seluruh umat manusia.'],
              ['Nabi', 'Laki-laki pilihan Allah yang menerima wahyu untuk dirinya sendiri', 'Setiap rasul pasti seorang nabi.'],
              ['Wahyu', 'Petunjuk atau firman Allah yang diturunkan kepada nabi dan rasul', 'Wahyu Al-Qur’an diturunkan melalui Malaikat Jibril.'],
              ['Ulul Azmi', 'Lima rasul yang memiliki ketabahan dan kesabaran luar biasa', 'Nabi Nuh, Ibrahim, Musa, Isa, dan Muhammad termasuk Ulul Azmi.'],
              ['Mukjizat', 'Kejadian luar biasa atas izin Allah untuk membuktikan kerasulan', 'Al-Qur’an adalah mukjizat terbesar Nabi Muhammad saw.'],
            ],
            penjelasan: [
              {
                subjudul: 'Beriman kepada Rasul Sebagai Rukun Iman Keempat',
                paragraf: [
                  'Beriman kepada rasul adalah rukun iman yang keempat setelah iman kepada Allah, malaikat, dan kitab-kitab suci. Jumlah nabi dan rasul yang wajib kita ketahui namanya ada 25, dimulai dari Nabi Adam a.s. sebagai nabi pertama hingga Nabi Muhammad saw. sebagai penutup para nabi (Khatamul Anbiya).',
                  'Semua nabi dan rasul membawa ajaran pokok yang sama, yaitu tauhid—mengajak manusia menyembah hanya kepada Allah Swt. dan berakhlak mulia kepada sesama.',
                ],
              },
              {
                subjudul: 'Perbedaan Nabi dan Rasul serta Tugas Utamanya',
                paragraf: [
                  'Setiap rasul pasti seorang nabi, namun tidak semua nabi menjadi rasul. Seorang nabi menerima wahyu dari Allah untuk dirinya sendiri dan tidak wajib menyampaikannya secara luas kepada umat baru, sedangkan seorang rasul menerima wahyu sekaligus wajib menyampaikannya kepada umat manusia sebagai teladan hidup (uswatun hasanah).',
                ],
                poin: [
                  'Menyampaikan wahyu Allah Swt. secara utuh kepada umat manusia.',
                  'Mengajarkan tata cara beribadah yang benar sesuai perintah Allah.',
                  'Menjadi contoh nyata akhlak mulia dalam ucapan, kejujuran, dan perbuatan.',
                  'Membawa kabar gembira bagi orang beriman serta peringatan bagi pelaku keburukan.',
                ],
                latihanSingkat: {
                  pertanyaan: 'Sebutkan lima rasul yang mendapat gelar Ulul Azmi karena ketabahannya yang luar biasa!',
                  jawaban: 'Nabi Nuh a.s., Nabi Ibrahim a.s., Nabi Musa a.s., Nabi Isa a.s., dan Nabi Muhammad saw. (disingkat NIMIM).',
                },
              },
            ],
            tabel: {
              judul: 'Lima Rasul Ulul Azmi',
              kolom: ['Nama Rasul', 'Gelar/Ciri', 'Teladan Utama'],
              baris: [
                ['Nabi Nuh a.s.', 'Ulul Azmi pertama', 'Sabar berdakwah ratusan tahun'],
                ['Nabi Ibrahim a.s.', 'Khalilullah', 'Taat dan teguh mencari kebenaran'],
                ['Nabi Musa a.s.', 'Kalimullah', 'Berani membela kebenaran'],
                ['Nabi Isa a.s.', 'Ruhullah', 'Penyayang dan rendah hati'],
                ['Nabi Muhammad saw.', 'Khatamul Anbiya', 'Jujur (Al-Amin) dan rahmat bagi semesta'],
              ],
            },
            hafalkan: [
              'Iman kepada rasul adalah rukun iman yang keempat.',
              'Nabi menerima wahyu untuk dirinya sendiri; rasul wajib menyampaikannya kepada umat.',
              'Jumlah nabi dan rasul yang wajib diketahui namanya ada 25.',
              'Nabi pertama adalah Nabi Adam a.s. dan rasul terakhir adalah Nabi Muhammad saw.',
              'Lima rasul Ulul Azmi: Nuh, Ibrahim, Musa, Isa, dan Muhammad (disingkat NIMIM).',
              'Tugas utama rasul adalah menyampaikan wahyu dan menjadi teladan akhlak mulia.',
            ],
            tahukahKamu: 'Nabi Muhammad saw. mendapat julukan "Al-Amin" yang artinya dapat dipercaya bahkan sejak sebelum beliau diangkat menjadi rasul.',
            rangkuman: [
              'Iman kepada rasul merupakan rukun iman keempat.',
              'Terdapat 25 nabi dan rasul yang wajib diketahui, lima di antaranya bergelar Ulul Azmi.',
              'Kita meneladani rasul dengan menjalankan ibadah dan berakhlak baik.',
            ],
            extraPg: [
              {
                soal: 'Beriman kepada rasul-rasul Allah merupakan rukun iman yang ke-....',
                benar: 'empat',
                salah: ['dua', 'tiga', 'lima'],
                pembahasan: 'Urutan rukun iman: (1) Allah, (2) Malaikat, (3) Kitab, (4) Rasul, (5) Hari Akhir, (6) Qada dan Qadar.',
                level: 'mudah',
              },
              {
                soal: 'Kelompok lima rasul yang memiliki ketabahan luar biasa (Ulul Azmi) adalah ....',
                benar: 'Nuh, Ibrahim, Musa, Isa, dan Muhammad',
                salah: [
                  'Adam, Idris, Nuh, Hud, dan Saleh',
                  'Yusuf, Ayub, Daud, Sulaiman, dan Yunus',
                  'Ismail, Ishaq, Yakub, Harun, dan Zulkifli',
                ],
                pembahasan: 'Lima rasul Ulul Azmi mudah diingat dengan singkatan NIMIM: Nuh, Ibrahim, Musa, Isa, Muhammad.',
                level: 'mudah',
              },
            ],
          },
          {
            subBabNo: 2,
            subBabJudul: 'Sifat Wajib, Mustahil, dan Jaiz bagi Rasul',
            halaman: '126–134',
            cp: 'Peserta didik mengenal sifat wajib dan mustahil rasul serta meneladaninya dalam kehidupan sehari-hari.',
            atp: 'Membedakan 4 sifat wajib dan 4 sifat mustahil rasul serta memberikan contoh penerapannya.',
            pemantik: [
              'Jika kamu dititipi uang kas kelas oleh bendahara, sikap apa yang harus kamu lakukan?',
              'Mengapa seorang rasul tidak mungkin bersifat pembohong?',
            ],
            pengertian: 'Sifat wajib rasul adalah 4 sifat mulia yang pasti dimiliki setiap rasul (siddiq, amanah, tablig, fatanah), sedangkan sifat mustahil adalah 4 sifat tercela yang tidak mungkin ada pada diri rasul (kizib, khianat, kitman, baladah).',
            bacaanInti: {
              judul: 'Cara Cepat Hafal: S-A-T-F Lawan K-K-K-B',
              teks: 'Agar langsung hafal di luar kepala: ingat singkatan S-A-T-F untuk Sifat Wajib (Siddiq = jujur, Amanah = dapat dipercaya, Tablig = menyampaikan, Fatanah = cerdas). Pasangan lawannya adalah K-K-K-B (Kizib = bohong, Khianat = curang, Kitman = menyembunyikan, Baladah = bodoh). Semua rasul juga punya 1 sifat jaiz: makan, minum, dan tidur seperti manusia biasa.',
            },
            contoh: [
              'Siddiq: Mengerjakan soal ulangan sendiri dengan jujur tanpa mencontek.',
              'Amanah: Menyampaikan surat edaran dari sekolah di Porong kepada orang tua dengan utuh.',
              'Tablig: Mengingatkan teman dengan sopan agar tidak membuang sampah sembarangan.',
              'Fatanah: Rajin belajar, membaca buku, dan berpikir bijak saat memecahkan masalah.',
            ],
            kosakata: [
              ['Siddiq', 'Selalu berkata dan berbuat benar atau jujur', 'Siswa yang siddiq tidak pernah berbohong kepada guru.'],
              ['Amanah', 'Dapat dipercaya dalam menjaga titipan atau tanggung jawab', 'Ketua kelas harus amanah menjalankan tugasnya.'],
              ['Tablig', 'Menyampaikan wahyu dan pesan kebaikan', 'Rasul memiliki sifat tablig sehingga tidak menyembunyikan wahyu.'],
              ['Fatanah', 'Cerdas dan bijaksana dalam berpikir serta bertindak', 'Rajin membaca membantu kita meneladani sifat fatanah.'],
              ['Kizib', 'Berdusta atau berbohong (lawan dari siddiq)', 'Kizib adalah sifat mustahil bagi para rasul.'],
            ],
            penjelasan: [
              {
                subjudul: 'Empat Sifat Wajib dan Lawannya',
                paragraf: [
                  'Setiap sifat wajib rasul memiliki pasangan sifat mustahil sebagai lawannya: Siddiq ↔ Kizib, Amanah ↔ Khianat, Tablig ↔ Kitman, dan Fatanah ↔ Baladah.',
                  'Selain itu, rasul memiliki satu sifat jaiz, yaitu a’radul basyariyah (bersifat manusiawi seperti makan, minum, tidur, dan merasa lelah) yang tidak mengurangi kemuliaan tugas kenabiannya.',
                ],
              },
            ],
            tabel: {
              judul: 'Pasangan Sifat Wajib dan Sifat Mustahil Rasul',
              kolom: ['Sifat Wajib (Arti)', 'Sifat Mustahil (Arti)', 'Contoh Meneladani'],
              baris: [
                ['Siddiq (Jujur)', 'Kizib (Dusta)', 'Berkata apa adanya saat memecahkan gelas'],
                ['Amanah (Dapat dipercaya)', 'Khianat (Tidak dapat dipercaya)', 'Menjaga barang pinjaman dari perpustakaan'],
                ['Tablig (Menyampaikan)', 'Kitman (Menyembunyikan)', 'Menyampaikan pesan guru kepada orang tua'],
                ['Fatanah (Cerdas)', 'Baladah (Bodoh)', 'Belajar sungguh-sungguh dan bijak memilih teman'],
              ],
            },
            hafalkan: [
              'Sifat wajib rasul ada 4: Siddiq, Amanah, Tablig, dan Fatanah.',
              'Siddiq artinya jujur/benar, lawannya Kizib (dusta).',
              'Amanah artinya dapat dipercaya, lawannya Khianat (berkhianat).',
              'Tablig artinya menyampaikan, lawannya Kitman (menyembunyikan).',
              'Fatanah artinya cerdas, lawannya Baladah (bodoh).',
              'Sifat jaiz rasul adalah a’radul basyariyah (berperilaku seperti manusia biasa yang wajar).',
            ],
            tahukahKamu: 'Dengan menerapkan sifat siddiq dan amanah sejak SD, kita akan mudah dipercaya oleh orang tua, guru, dan teman di mana pun berada.',
            rangkuman: [
              'Rasul memiliki 4 sifat wajib, 4 sifat mustahil, dan 1 sifat jaiz.',
              'Meneladani sifat rasul membuat kita menjadi anak yang jujur, bertanggung jawab, komunikatif, dan cerdas.',
            ],
            extraPg: [
              {
                soal: 'Dina menemukan uang di halaman sekolah lalu menyerahkannya kepada guru piket. Sikap Dina meneladani sifat rasul ....',
                benar: 'Amanah dan siddiq',
                salah: ['Kitman dan kizib', 'Khianat dan baladah', 'Kizib dan tablig'],
                pembahasan: 'Mengembalikan barang temuan menunjukkan kejujuran (siddiq) dan dapat dipercaya (amanah).',
                level: 'sedang',
              },
              {
                soal: 'Lawan dari sifat wajib tablig (menyampaikan) adalah sifat mustahil ....',
                benar: 'Kitman (menyembunyikan)',
                salah: ['Kizib (dusta)', 'Khianat (curang)', 'Baladah (bodoh)'],
                pembahasan: 'Kitman artinya menyembunyikan wahyu, lawan dari tablig.',
                level: 'mudah',
              },
            ],
          },
        ],
      },
      {
        babNo: 8,
        babJudul: 'Aku Anak Saleh',
        ikon: 'heart',
        halaman: '135–152',
        verifikasi: true,
        deskripsi: 'Membiasakan salam, sikap senang menolong sesama, serta mengenal dan menjauhi ciri-ciri orang munafik.',
        subBab: [
          {
            subBabNo: 1,
            subBabJudul: 'Salam dan Senang Menolong Sesama',
            halaman: '135–143',
            cp: 'Peserta didik memahami arti salam dan perilaku senang menolong sebagai cerminan akhlak mulia.',
            atp: 'Mempraktikkan adab mengucapkan salam dan contoh sikap tolong-menolong dalam kebaikan.',
            pemantik: [
              'Apa kalimat yang kamu ucapkan saat masuk ke dalam rumah atau bertemu guru?',
              'Pernahkah kamu menolong teman yang jatuh atau lupa membawa pensil?',
            ],
            pengertian: 'Salam adalah doa keselamatan dan kedamaian yang diucapkan saat bertemu atau berpisah (Assalamu’alaikum warahmatullahi wabarakatuh), sedangkan senang menolong berarti ikhlas membantu orang lain dalam kebaikan.',
            contoh: [
              'Mengucapkan salam dengan tersenyum ketika tiba di gerbang sekolah.',
              'Menjawab salam dengan ucapan "Wa’alaikumussalam warahmatullahi wabarakatuh".',
              'Meminjamkan penghapus atau pensil kepada teman yang lupa membawa.',
              'Membantu ibu mengangkat belanjaan sepulang dari Pasar Porong.',
            ],
            kosakata: [
              ['Salam', 'Ucapan doa keselamatan, rahmat, dan keberkahan bagi sesama', 'Mengucapkan salam hukumnya sunah, menjawabnya wajib.'],
              ['Ikhlas', 'Melakukan kebaikan dengan tulus hanya karena Allah tanpa pamrih', 'Tolong-menolong harus dilakukan dengan hati ikhlas.'],
              ['Ta’awun', 'Sikap saling tolong-menolong dalam kebaikan dan ketakwaan', 'Kerja bakti membersihkan kelas adalah wujud ta’awun.'],
              ['Sunah', 'Perbuatan yang apabila dikerjakan mendapat pahala', 'Memulai ucapan salam hukumnya sunah.'],
              ['Wajib', 'Perbuatan yang harus dilakukan dan mendapat pahala jika dikerjakan', 'Menjawab salam dari sesama muslim hukumnya wajib.'],
            ],
            penjelasan: [
              {
                subjudul: 'Indahnya Mengucap Salam',
                paragraf: [
                  'Salam artinya "Semoga keselamatan, rahmat Allah, dan keberkahan-Nya tercurah kepada kalian." Jadi, setiap kali kita mengucap salam, kita sedang mendoakan teman kita!',
                  'Adab salam: yang lebih muda memberi salam kepada yang lebih tua, yang berjalan kepada yang duduk, dan yang berkendara kepada yang berjalan kaki.',
                ],
              },
              {
                subjudul: 'Tolong-Menolong dalam Kebaikan',
                paragraf: [
                  'Al-Qur’an (Q.S. Al-Ma’idah: 2) mengajarkan kita saling menolong dalam kebaikan dan takwa, bukan dalam dosa atau permusuhan. Memberi contekan saat ujian BUKAN tolong-menolong yang baik.',
                ],
              },
            ],
            tabel: {
              judul: 'Contoh Tolong-Menolong yang Benar dan yang Salah',
              kolom: ['Kegiatan', 'Status', 'Alasan'],
              baris: [
                ['Mengajari teman cara menghitung luas setelah sekolah', 'Benar (Baik)', 'Membantu teman benar-benar paham'],
                ['Memberi contekan saat ulangan berlangsung', 'Salah (Dilarang)', 'Termasuk perbuatan tidak jujur'],
                ['Membantu kerja bakti membersihkan selokan kampung', 'Benar (Baik)', 'Menjaga kebersihan dan mencegah banjir'],
                ['Ikut mengejek teman agar terlihat kompak', 'Salah (Dilarang)', 'Menyakiti hati orang lain'],
              ],
            },
            hafalkan: [
              'Mengucapkan salam hukumnya sunah, sedangkan menjawab salam hukumnya wajib.',
              'Salam adalah doa keselamatan, rahmat, dan berkah dari Allah Swt.',
              'Yang lebih muda dianjurkan mendahului salam kepada yang lebih tua.',
              'Tolong-menolong (ta’awun) hanya boleh dilakukan dalam kebaikan dan ketakwaan.',
              'Dilarang tolong-menolong dalam perbuatan buruk seperti mencontek atau mengejek.',
              'Menolong harus dilakukan dengan ikhlas tanpa mengharap pujian.',
            ],
            tahukahKamu: 'Menebarkan salam dan senyum tulus terbukti membuat suasana kelas terasa lebih ramah dan mengurangi pertengkaran antarteman.',
            rangkuman: [
              'Salam adalah doa mulia yang mempererat kasih sayang.',
              'Senang menolong dalam kebaikan dengan ikhlas adalah ciri anak saleh.',
            ],
            extraPg: [
              {
                soal: 'Hukum mengucapkan salam adalah ..., sedangkan hukum menjawab salam adalah ....',
                benar: 'sunah; wajib',
                salah: ['wajib; sunah', 'mubah; makruh', 'haram; wajib'],
                pembahasan: 'Memulai salam sangat dianjurkan (sunah) dan wajib dijawab oleh yang mendengarnya.',
                level: 'mudah',
              },
            ],
          },
          {
            subBabNo: 2,
            subBabJudul: 'Mengenal dan Menjauhi Ciri-Ciri Munafik',
            halaman: '144–152',
            cp: 'Peserta didik memahami ciri-ciri orang munafik dan berkomitmen menghindarinya.',
            atp: 'Menyebutkan 3 ciri orang munafik berdasarkan hadis Nabi dan cara menjauhinya.',
            pemantik: [
              'Bagaimana perasaanmu jika teman berjanji datang belajar kelompok lalu tidak datang tanpa alasan?',
              'Mengapa ucapan dan perbuatan kita harus selalu sama?',
            ],
            pengertian: 'Munafik adalah sifat tercela seseorang yang ucapan atau tampilan luarnya berbeda dengan isi hati dan perbuatannya (berpura-pura baik di depan, tetapi tidak jujur di belakang).',
            contoh: [
              'Menjauhi dusta: berkata jujur ketika terlambat masuk kelas.',
              'Menepati janji: datang tepat waktu saat berjanji bermain sepeda di lapangan Porong.',
              'Menjaga amanah: mengembalikan buku cerita milik teman dalam keadaan bersih.',
              'Mengucapkan "Insyaallah" ketika berjanji dan berusaha menepatinya.',
            ],
            kosakata: [
              ['Munafik', 'Orang yang berbeda antara ucapan di lisan dan isi hatinya', 'Kita harus menjauhi sifat munafik sejak kecil.'],
              ['Nifak', 'Sikap atau perbuatan berpura-pura dan tidak jujur', 'Nifak merusak kepercayaan antar sahabat.'],
              ['Dusta', 'Perkataan yang tidak sesuai dengan kenyataan (bohong)', 'Berdusta adalah salah satu ciri orang munafik.'],
              ['Ingkar Janji', 'Tidak menepati kesepakatan yang sudah diucapkan', 'Jika berhalangan hadir, segera beri tahu agar tidak ingkar janji.'],
              ['Khianat', 'Tidak menjaga kepercayaan atau titipan orang lain', 'Membocorkan rahasia teman termasuk perbuatan khianat.'],
            ],
            penjelasan: [
              {
                subjudul: 'Tiga Ciri Orang Munafik (HR. Bukhari dan Muslim)',
                paragraf: [
                  'Rasulullah saw. mengingatkan ada tiga tanda orang munafik: (1) apabila berbicara ia berdusta, (2) apabila berjanji ia mengingkari, dan (3) apabila dipercaya ia berkhianat.',
                  'Agar terhindar dari sifat munafik, biasakan berbicara jujur, berjanji seperlunya disertai "Insyaallah", dan menjaga setiap amanah dengan penuh tanggung jawab.',
                ],
              },
            ],
            tabel: {
              judul: 'Tiga Ciri Munafik dan Lawan Sikap Terpujinya',
              kolom: ['Ciri Munafik', 'Akibat Buruk', 'Sikap Terpuji Penggantinya'],
              baris: [
                ['Berbicara dusta', 'Tidak dipercaya lagi oleh teman', 'Selalu berkata jujur (siddiq)'],
                ['Ingkar janji', 'Membuat orang lain kecewa', 'Menepati janji dan tepat waktu'],
                ['Berkhianat saat dipercaya', 'Merusak persahabatan & amanah', 'Menjaga titipan dengan amanah'],
                ['Berpura-pura baik', 'Hati gelisah dan takut ketahuan', 'Berbuat tulus dan ikhlas'],
              ],
            },
            hafalkan: [
              'Munafik artinya orang yang tidak sesuai antara ucapan dan isi hatinya.',
              'Ciri munafik ke-1: Apabila berbicara, ia berdusta (berbohong).',
              'Ciri munafik ke-2: Apabila berjanji, ia mengingkari.',
              'Ciri munafik ke-3: Apabila dipercaya, ia berkhianat.',
              'Cara menjauhi sifat munafik: jujur, menepati janji, dan menjaga amanah.',
              'Saat berjanji, biasakan mengucapkan "Insyaallah" dan sungguh-sungguh memenuhinya.',
            ],
            tahukahKamu: 'Sekali seseorang ketahuan berbohong, butuh waktu lama untuk mengembalikan kepercayaan teman dan orang tua.',
            rangkuman: [
              'Tiga ciri orang munafik menurut hadis: berdusta, ingkar janji, dan berkhianat.',
              'Anak saleh selalu menjaga kejujuran, menepati janji, dan dapat dipercaya.',
            ],
            extraPg: [
              {
                soal: 'Berikut ini yang BUKAN termasuk tiga ciri orang munafik menurut hadis Nabi adalah ....',
                benar: 'Apabila berbuat salah segera meminta maaf',
                salah: [
                  'Apabila berbicara ia berdusta',
                  'Apabila berjanji ia mengingkari',
                  'Apabila dipercaya ia berkhianat',
                ],
                pembahasan: 'Meminta maaf saat bersalah adalah sikap terpuji dan rendah hati, bukan ciri munafik.',
                level: 'mudah',
              },
            ],
          },
        ],
      },
      {
        babNo: 9,
        babJudul: 'Mengenal Salat Jumat, Duha, dan Tahajud',
        ikon: 'clock',
        halaman: '153–172',
        verifikasi: true,
        deskripsi: 'Ketentuan, syarat, rukun, dan hikmah Salat Jumat serta salat sunah Duha dan Tahajud.',
        subBab: [
          {
            subBabNo: 1,
            subBabJudul: 'Ketentuan dan Tata Cara Salat Jumat',
            halaman: '153–162',
            cp: 'Peserta didik memahami ketentuan salat Jumat dan mempraktikkan adabnya.',
            atp: 'Menjelaskan hukum, syarat wajib, rukun khotbah, dan adab Salat Jumat.',
            pemantik: [
              'Apa yang biasanya dilakukan ayah atau kakak laki-lakimu pada Jumat siang di masjid?',
              'Mengapa kita tidak boleh mengobrol saat khatib sedang berkhotbah?',
            ],
            pengertian: 'Salat Jumat adalah salat wajib dua rakaat yang dilaksanakan secara berjamaah pada hari Jumat di waktu Zuhur, didahului oleh dua khotbah.',
            contoh: [
              'Mandi bersih, memotong kuku, dan memakai baju koko rapi sebelum berangkat ke masjid di Porong.',
              'Datang lebih awal ke masjid lalu melaksanakan salat sunah tahiyatul masjid.',
              'Duduk tenang mendengarkan dua khotbah Jumat tanpa berbicara atau bermain.',
              'Siswa perempuan tetap melaksanakan salat Zuhur empat rakaat di rumah atau sekolah.',
            ],
            kosakata: [
              ['Khatib', 'Orang yang menyampaikan khotbah Jumat di mimbar', 'Jamaah mendengarkan nasihat khatib dengan tenang.'],
              ['Khotbah', 'Ceramah agama berisi nasihat takwa sebelum Salat Jumat', 'Salat Jumat didahului oleh dua khotbah.'],
              ['Fardu Ain', 'Kewajiban bagi setiap muslim yang memenuhi syarat', 'Salat Jumat hukumnya fardu ain bagi laki-laki balig.'],
              ['Mukim', 'Orang yang menetap di suatu tempat, bukan musafir', 'Salah satu syarat wajib Salat Jumat adalah mukim.'],
              ['Berjamaah', 'Melaksanakan salat bersama-sama dipimpin seorang imam', 'Salat Jumat wajib dikerjakan secara berjamaah.'],
            ],
            penjelasan: [
              {
                subjudul: 'Ketentuan, Syarat Wajib, dan Syarat Sah Salat Jumat',
                paragraf: [
                  'Salat Jumat hukumnya fardu ain (wajib dikerjakan setiap individu) bagi laki-laki muslim yang memenuhi syarat wajib: beragama Islam, balig (sudah cukup umur), berakal sehat, merdeka, sehat (tidak sakit berat), dan mukim (menetap, bukan musafir dalam perjalanan jauh).',
                  'Agar sah secara syariat, Salat Jumat harus memenuhi syarat sah: dilaksanakan di tempat pemukiman warga pada waktu Zuhur hari Jumat, dilakukan secara berjamaah, dan didahului oleh dua khotbah yang disampaikan khatib.',
                ],
                latihanSingkat: {
                  pertanyaan: 'Jika seorang ayah sedang sakit berat atau melakukan perjalanan jauh (musafir), apakah wajib Salat Jumat? Apa gantinya?',
                  jawaban: 'Tidak wajib Salat Jumat, namun tetap wajib melaksanakan Salat Zuhur 4 rakaat.',
                },
              },
            ],
            tabel: {
              judul: 'Perbedaan Salat Jumat dan Salat Zuhur',
              kolom: ['Aspek', 'Salat Jumat', 'Salat Zuhur'],
              baris: [
                ['Jumlah rakaat', '2 rakaat', '4 rakaat'],
                ['Pelaksanaan', 'Wajib berjamaah', 'Boleh berjamaah atau sendiri'],
                ['Khotbah', 'Didahului 2 khotbah', 'Tanpa khotbah'],
                ['Kewajiban', 'Laki-laki muslim memenuhi syarat', 'Semua muslim (saat tidak Salat Jumat)'],
              ],
            },
            hafalkan: [
              'Salat Jumat berjumlah 2 rakaat dan menggantikan Salat Zuhur di hari Jumat.',
              'Hukum Salat Jumat adalah fardu ain bagi laki-laki muslim yang memenuhi syarat.',
              'Syarat wajib Salat Jumat: Islam, balig, berakal, laki-laki, sehat, dan mukim.',
              'Salat Jumat wajib dilaksanakan berjamaah dan didahului dua khotbah.',
              'Saat khatib berkhotbah, jamaah wajib diam dan mendengarkan dengan khusyuk.',
              'Sunah sebelum Jumat: mandi, berpakaian bersih/putih, memotong kuku, dan datang awal.',
            ],
            tahukahKamu: 'Hari Jumat disebut "Sayyidul Ayyam" yang berarti penghulu atau hari paling mulia di antara seluruh hari dalam sepekan.',
            rangkuman: [
              'Salat Jumat adalah salat wajib 2 rakaat berjamaah pada waktu Zuhur hari Jumat.',
              'Adab mendengarkan khotbah dengan tenang membuat pahala Salat Jumat sempurna.',
            ],
            extraPg: [
              {
                soal: 'Jumlah rakaat Salat Jumat dan jumlah khotbah yang mendahuluinya adalah ....',
                benar: '2 rakaat dan 2 khotbah',
                salah: ['4 rakaat dan 1 khotbah', '2 rakaat dan 1 khotbah', '4 rakaat dan 2 khotbah'],
                pembahasan: 'Salat Jumat terdiri atas 2 rakaat dan didahului 2 khotbah.',
                level: 'mudah',
              },
            ],
          },
          {
            subBabNo: 2,
            subBabJudul: 'Mengenal Salat Sunah Duha dan Tahajud',
            halaman: '163–172',
            cp: 'Peserta didik memahami ketentuan dan keutamaan salat sunah Duha serta Tahajud.',
            atp: 'Membedakan waktu, jumlah rakaat, dan keutamaan Salat Duha dan Salat Tahajud.',
            pemantik: [
              'Apakah sekolahmu rutin mengadakan Salat Duha berjamaah saat jam istirahat pagi?',
              'Mengapa salat di sepertiga malam terasa sangat tenang dan khusyuk?',
            ],
            pengertian: 'Salat Duha adalah salat sunah yang dikerjakan pada waktu pagi setelah matahari naik sepenggalah hingga menjelang Zuhur, sedangkan Salat Tahajud adalah salat sunah malam yang dikerjakan setelah bangun tidur.',
            contoh: [
              'Melaksanakan Salat Duha 2 atau 4 rakaat di musala sekolah sekitar pukul 07.30–09.30 pagi.',
              'Berdoa memohon kemudahan belajar dan kelancaran rezeki orang tua setelah Salat Duha.',
              'Mencoba bangun lebih awal sebelum Subuh di akhir pekan untuk Salat Tahajud bersama ayah dan ibu.',
              'Tidur tidak terlalu malam agar mudah bangun Subuh dan berlatih Salat Tahajud.',
            ],
            kosakata: [
              ['Salat Duha', 'Salat sunah di waktu pagi setelah matahari naik sepenggalah', 'Siswa kelas 4 melaksanakan Salat Duha setiap pagi Jumat.'],
              ['Salat Tahajud', 'Salat sunah malam hari yang dikerjakan setelah tidur terlebih dahulu', 'Salat Tahajud sangat utama dilakukan pada sepertiga malam terakhir.'],
              ['Sunah Muakad', 'Amalan sunah yang sangat dianjurkan oleh Rasulullah saw.', 'Duha dan Tahajud termasuk salat sunah yang utama.'],
              ['Sepenggalah', 'Kira-kira 15–20 menit setelah matahari terbit', 'Waktu Duha dimulai saat matahari naik sepenggalah.'],
              ['Sedekah Persendian', 'Kebaikan sebagai tanda syukur atas sehatnya sendi tubuh', 'Dua rakaat Salat Duha bernilai seperti sedekah seluruh persendian.'],
            ],
            penjelasan: [
              {
                subjudul: 'Waktu dan Jumlah Rakaat',
                paragraf: [
                  'Salat Duha dikerjakan minimal 2 rakaat dan maksimal 12 rakaat (dua rakaat satu salam). Waktunya kira-kira mulai pukul 07.00 hingga sebelum masuk waktu Zuhur.',
                  'Salat Tahajud dikerjakan setelah tidur di malam hari (usai salat Isya hingga sebelum terbit fajar Subuh), minimal 2 rakaat dan jumlah maksimalnya tidak terbatas (dikerjakan 2 rakaat salam, ditutup Witir).',
                ],
              },
            ],
            tabel: {
              judul: 'Perbandingan Salat Duha dan Salat Tahajud',
              kolom: ['Aspek', 'Salat Duha', 'Salat Tahajud'],
              baris: [
                ['Hukum', 'Sunah', 'Sunah muakad'],
                ['Waktu', 'Pagi (matahari naik sepenggalah) s.d. menjelang Zuhur', 'Malam setelah tidur (utama sepertiga malam terakhir)'],
                ['Syarat tidur', 'Tidak harus tidur dahulu', 'Harus didahului tidur walau sebentar'],
                ['Jumlah rakaat', 'Minimal 2, maksimal 12 rakaat', 'Minimal 2 rakaat, tidak dibatasi'],
              ],
            },
            hafalkan: [
              'Salat Duha adalah salat sunah pada waktu pagi hingga menjelang Zuhur.',
              'Jumlah rakaat Salat Duha minimal 2 rakaat dan umumnya maksimal 12 rakaat.',
              'Keutamaan Salat Duha: dicukupkan rezeki dan setara sedekah bagi persendian tubuh.',
              'Salat Tahajud adalah salat sunah pada malam hari setelah bangun tidur.',
              'Waktu paling utama Salat Tahajud adalah sepertiga malam terakhir.',
              'Keutamaan Salat Tahajud: doa mudah dikabulkan, hati tenang, dan diangkat derajatnya.',
            ],
            tahukahKamu: 'Dalam hadis Nabi disebutkan tubuh manusia memiliki 360 persendian, dan dua rakaat Salat Duha mencukupi sedekah syukur bagi semuanya.',
            rangkuman: [
              'Salat Duha dikerjakan di pagi hari, minimal 2 rakaat.',
              'Salat Tahajud dikerjakan di malam hari setelah tidur, minimal 2 rakaat.',
              'Keduanya melatih kedisiplinan, rasa syukur, dan kedekatan dengan Allah Swt.',
            ],
            extraPg: [
              {
                soal: 'Syarat khusus sebelum melaksanakan Salat Tahajud adalah ....',
                benar: 'Sudah tidur terlebih dahulu pada malam hari',
                salah: [
                  'Harus dilaksanakan setelah matahari terbit',
                  'Wajib didahului dua khotbah',
                  'Hanya boleh dikerjakan oleh laki-laki',
                ],
                pembahasan: 'Tahajud berasal dari kata yang bermakna bangun dari tidur di malam hari.',
                level: 'mudah',
              },
            ],
          },
        ],
      },
      {
        babNo: 10,
        babJudul: 'Kisah Nabi Muhammad saw. Membangun Kota Madinah',
        ikon: 'compass',
        halaman: '173–190',
        verifikasi: true,
        deskripsi: 'Langkah strategis Nabi Muhammad saw. membangun Masjid Nabawi, mempersaudarakan Muhajirin-Ansar, dan Piagam Madinah.',
        subBab: [
          {
            subBabNo: 1,
            subBabJudul: 'Membangun Masjid dan Mempersaudarakan Muhajirin–Ansar',
            halaman: '173–181',
            cp: 'Peserta didik memahami kisah Nabi Muhammad saw. membangun Kota Madinah dengan semangat persaudaraan.',
            atp: 'Menjelaskan peran Masjid Nabawi dan makna persaudaraan kaum Muhajirin serta Ansar.',
            pemantik: [
              'Apa yang biasanya dilakukan warga jika ada tetangga baru yang pindah ke desa kita di Porong?',
              'Mengapa masjid menjadi bangunan pertama yang dibangun Nabi di Madinah?',
            ],
            pengertian: 'Setelah hijrah dari Makkah ke Yatsrib (Madinah), langkah awal Nabi Muhammad saw. adalah membangun Masjid Nabawi sebagai pusat ibadah dan pendidikan, serta mempersaudarakan kaum Muhajirin dan kaum Ansar.',
            contoh: [
              'Menyambut siswa pindahan di kelas dengan ramah dan mengajaknya bermain bersama.',
              'Memakmurkan masjid atau musala sekitar rumah untuk salat berjamaah dan mengaji.',
              'Berbagi bekal makanan kepada teman yang membutuhkan seperti keteladanan kaum Ansar.',
              'Bekerja sama membersihkan ruang kelas tanpa membeda-bedakan asal daerah teman.',
            ],
            kosakata: [
              ['Hijrah', 'Perpindahan Nabi Muhammad saw. dan sahabat dari Makkah ke Madinah', 'Peristiwa hijrah menjadi awal penanggalan tahun Hijriah.'],
              ['Muhajirin', 'Kaum muslim Makkah yang berhijrah menuju Madinah', 'Kaum Muhajirin rela meninggalkan harta demi mempertahankan iman.'],
              ['Ansar', 'Penduduk asli Madinah yang menolong kaum Muhajirin', 'Kaum Ansar menyambut saudara Muhajirin dengan penuh kasih.'],
              ['Masjid Nabawi', 'Masjid yang dibangun Nabi Muhammad saw. di Kota Madinah', 'Masjid Nabawi berfungsi sebagai tempat ibadah dan musyawarah.'],
              ['Yatsrib', 'Nama lama Kota Madinah sebelum Nabi hijrah', 'Yatsrib berubah nama menjadi Madinah al-Munawwarah.'],
            ],
            penjelasan: [
              {
                subjudul: 'Tiga Fungsi Utama Masjid Nabawi',
                paragraf: [
                  'Masjid Nabawi dibangun secara gotong royong oleh Nabi dan para sahabat di atas tanah milik dua anak yatim (Sahl dan Suhail) yang dibeli secara sah oleh Nabi.',
                  'Masjid ini tidak hanya tempat salat, melainkan juga tempat belajar (pendidikan), bermusyawarah, serta menyalurkan bantuan bagi fakir miskin.',
                ],
              },
              {
                subjudul: 'Persaudaraan Muhajirin dan Ansar',
                paragraf: [
                  'Nabi mempersaudarakan setiap sahabat Muhajirin dengan sahabat Ansar, misalnya Abdurrahman bin Auf dengan Sa’ad bin Rabi’. Kaum Ansar tulus berbagi tempat tinggal, sementara Muhajirin tetap giat bekerja mandiri.',
                ],
              },
            ],
            tabel: {
              judul: 'Langkah Awal Nabi Membangun Madinah',
              kolom: ['Langkah Nabi', 'Pihak Terlibat', 'Nilai Teladan'],
              baris: [
                ['Membangun Masjid Quba', 'Nabi dan sahabat saat singgah', 'Mendahulukan ibadah'],
                ['Membangun Masjid Nabawi', 'Muhajirin dan Ansar bergotong royong', 'Kerja sama dan persatuan'],
                ['Mempersaudarakan umat', 'Kaum Muhajirin & kaum Ansar', 'Kasih sayang dan suka berbagi'],
                ['Membangun pasar yang jujur', 'Pedagang Madinah', 'Kejujuran dan kemandirian ekonomi'],
              ],
            },
            hafalkan: [
              'Nama lama Kota Madinah sebelum hijrah adalah Yatsrib.',
              'Masjid pertama yang dibangun saat perjalanan hijrah adalah Masjid Quba.',
              'Langkah pertama Nabi di Madinah adalah membangun Masjid Nabawi.',
              'Muhajirin adalah kaum muslim dari Makkah yang ikut berhijrah ke Madinah.',
              'Ansar adalah penduduk asli Madinah yang menolong kaum Muhajirin.',
              'Fungsi Masjid Nabawi: pusat ibadah, pendidikan, musyawarah, dan kegiatan sosial.',
            ],
            tahukahKamu: 'Ketika ditawari sebagian harta oleh Sa’ad bin Rabi’, sahabat Abdurrahman bin Auf memilih meminta ditunjukkan jalan menuju pasar agar bisa berdagang secara mandiri.',
            rangkuman: [
              'Masjid Nabawi dibangun bergotong royong sebagai pusat peradaban umat.',
              'Persaudaraan Muhajirin dan Ansar menjadi teladan kerukunan dan kemandirian.',
            ],
            extraPg: [
              {
                soal: 'Penduduk asli Madinah yang dengan tulus menyambut dan menolong kaum Muhajirin disebut kaum ....',
                benar: 'Ansar',
                salah: ['Quraisy', 'Muhajirin', 'Badui'],
                pembahasan: 'Ansar berarti para penolong, yaitu penduduk muslim asli Madinah.',
                level: 'mudah',
              },
            ],
          },
          {
            subBabNo: 2,
            subBabJudul: 'Kerukunan dan Piagam Madinah',
            halaman: '182–190',
            cp: 'Peserta didik meneladani sikap toleransi dan musyawarah dari peristiwa Piagam Madinah.',
            atp: 'Menjelaskan pengertian, isi pokok, dan teladan toleransi dalam Piagam Madinah.',
            pemantik: [
              'Di sekolah kita ada teman yang berbeda suku atau kebiasaan. Bagaimana cara agar semua tetap rukun?',
              'Mengapa suatu kota atau kelas membutuhkan kesepakatan aturan bersama?',
            ],
            pengertian: 'Piagam Madinah (Shahifah Madinah) adalah perjanjian tertulis yang dibuat Nabi Muhammad saw. bersama seluruh penduduk Madinah (muslim maupun nonmuslim) untuk hidup rukun, saling menghormati, dan menjaga keamanan kota bersama.',
            contoh: [
              'Membuat kesepakatan kelas bersama wali kelas di awal semester agar semua tertib.',
              'Menghormati tetangga atau teman yang berbeda agama saat mereka beribadah.',
              'Menyelesaikan perbedaan pendapat di kelompok belajar melalui musyawarah.',
              'Bersama-sama menjaga keamanan dan kebersihan kampung di Sidoarjo.',
            ],
            kosakata: [
              ['Piagam Madinah', 'Perjanjian tertulis pertama yang mengatur kerukunan warga Madinah', 'Piagam Madinah menjamin kebebasan beragama warganya.'],
              ['Toleransi', 'Sikap saling menghormati dan menghargai perbedaan', 'Toleransi membuat lingkungan sekolah damai dan nyaman.'],
              ['Musyawarah', 'Berdiskusi bersama untuk mencapai keputusan terbaik', 'Keputusan piket kelas ditetapkan lewat musyawarah.'],
              ['Keamanan Bersama', 'Tanggung jawab seluruh warga melindungi tempat tinggalnya', 'Warga Madinah sepakat membela kota jika diserang.'],
              ['Adil', 'Memberikan hak kepada setiap orang sesuai porsinya', 'Hukum di Madinah berlaku adil bagi semua golongan.'],
            ],
            penjelasan: [
              {
                subjudul: 'Isi Pokok Piagam Madinah',
                paragraf: [
                  'Penduduk Madinah sangat beragam, terdiri dari suku Aus, Khazraj, kaum Muhajirin, dan beberapa kabilah Yahudi. Agar tidak terjadi konflik, Nabi merumuskan Piagam Madinah.',
                  'Piagam ini mengakui semua warga sebagai satu kesatuan masyarakat yang bebas menjalankan ajaran agamanya masing-masing, wajib saling menolong, dan wajib membela Kota Madinah.',
                ],
              },
            ],
            tabel: {
              judul: 'Nilai Luhur Piagam Madinah',
              kolom: ['Nilai Piagam Madinah', 'Isi Kesepakatan', 'Penerapan di Sekolah'],
              baris: [
                ['Kebebasan beragama', 'Bebas beribadah sesuai keyakinan', 'Tidak mengganggu teman yang berdoa'],
                ['Persatuan', 'Satu kesatuan warga yang saling bantu', 'Bermain bersama tanpa pilih-pilih suku'],
                ['Keadilan hukum', 'Hak setiap warga dilindungi', 'Aturan kelas berlaku bagi semua siswa'],
                ['Bela kota bersama', 'Saling menjaga keamanan lingkungan', 'Saling menjaga barang & fasilitas sekolah'],
              ],
            },
            hafalkan: [
              'Piagam Madinah adalah perjanjian tertulis yang menyatukan seluruh warga Madinah.',
              'Piagam Madinah menjamin kebebasan beribadah bagi muslim dan nonmuslim.',
              'Seluruh warga Madinah wajib hidup rukun, saling menolong, dan saling menghormati.',
              'Jika Kota Madinah diserang musuh, semua golongan wajib bekerja sama membelanya.',
              'Piagam Madinah menyelesaikan perselisihan suku Aus dan Khazraj.',
              'Meneladani Piagam Madinah di Indonesia berarti menjaga Bhinneka Tunggal Ika.',
            ],
            tahukahKamu: 'Banyak sejarawan dunia menyebut Piagam Madinah sebagai salah satu konstitusi tertulis tertua di dunia yang memuat prinsip hak asasi dan toleransi.',
            rangkuman: [
              'Piagam Madinah menjadi dasar kehidupan damai masyarakat Madinah yang beragam.',
              'Nilai toleransi, keadilan, dan persatuan sangat relevan dengan kehidupan di Indonesia.',
            ],
            extraPg: [
              {
                soal: 'Tujuan utama Nabi Muhammad saw. menyusun Piagam Madinah adalah ....',
                benar: 'Mewujudkan kerukunan, keadilan, dan keamanan bagi seluruh warga Madinah yang beragam',
                salah: [
                  'Mengusir seluruh penduduk asli dari Kota Madinah',
                  'Melarang warga untuk berdagang di pasar',
                  'Mengutamakan satu suku saja di atas suku lain',
                ],
                pembahasan: 'Piagam Madinah menyatukan seluruh penduduk Madinah agar hidup damai dan saling melindungi.',
                level: 'sedang',
              },
            ],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // 2. PENDIDIKAN PANCASILA — 2 BAB, 4 SUB BAB (SIBI 2023 Bab 3 & Bab 4)
  // =========================================================================
  {
    slug: 'pancasila',
    nama: 'Pendidikan Pancasila',
    namaPendek: 'Pend. Pancasila',
    ikon: 'shield',
    warnaBlok: '#B91C1C',
    warnaAksen: '#991B1B',
    defaultImg: IMG.gotongRoyong,
    deskripsi: 'Kerja sama di lingkunganku (kebinekaan, gotong royong, bahasa persatuan) serta Pancasila dalam diriku (makna sila, sejarah perumusan, & teladan tokoh).',
    bukuUtama: 'Pendidikan Pancasila untuk SD/MI Kelas IV',
    penulisBuku: 'Dede Kurniawan, Dwi Nanta Priharto, dan Yusnawan Lubis',
    penerbitBuku: 'Pusat Perbukuan, Kemendikbudristek',
    tahunBuku: 2023,
    bab: [
      {
        babNo: 3,
        babJudul: 'Kerja Sama di Lingkunganku',
        ikon: 'users',
        halaman: '63–96',
        verifikasi: true,
        deskripsi: 'Mengenal keberagaman sosial budaya Nusantara, mempraktikkan gotong royong, serta menjaga persatuan dengan Bahasa Indonesia.',
        subBab: [
          {
            subBabNo: 1,
            subBabJudul: 'Keberagaman Sosial Budaya dan Semangat Gotong Royong',
            halaman: '65–78',
            cp: 'Peserta didik membedakan dan menghargai identitas diri, keluarga, dan teman-temannya sesuai budaya, suku bangsa, dan bahasa serta menampilkan sikap kerja sama.',
            atp: 'Mengidentifikasi keberagaman sosial budaya di Sidoarjo/Nusantara dan mempraktikkan gotong royong di rumah, sekolah, dan masyarakat.',
            pemantik: [
              'Makanan dan tarian khas apa dari Sidoarjo yang paling kamu banggakan?',
              'Lebih cepat mana: membersihkan halaman kelas sendirian atau bersama regu piket?',
            ],
            pengertian: 'Keberagaman sosial budaya adalah kekayaan bangsa Indonesia berupa bermacam-macam suku, bahasa daerah, pakaian adat, rumah adat, tarian, dan tradisi. Untuk menjaga keharmonisan di tengah keberagaman itu, kita menjunjung semangat gotong royong—bekerja bersama secara sukarela demi kepentingan bersama.',
            contoh: [
              'Mengenal budaya lokal Sidoarjo: Tari Banjar Kemuning, Batik Jetis, dan kuliner lontong kupang serta bandeng asap.',
              'Mengikuti jadwal piket kelas setiap hari bersama teman tanpa membeda-bedakan suku atau agama.',
              'Kerja bakti membersihkan selokan dan taman desa bersama warga Kecamatan Porong.',
              'Menghormati perbedaan rumah adat dan pakaian tradisional Nusantara seperti Joglo (Jawa), Rumah Gadang (Sumbar), dan Honai (Papua).',
            ],
            kosakata: [
              ['Gotong Royong', 'Bekerja bersama secara sukarela dan saling menolong demi tujuan bersama', 'Gotong royong membuat pekerjaan berat terasa ringan.'],
              ['Kebinekaan', 'Keadaan masyarakat yang beraneka ragam budaya, suku, dan agama', 'Semboyan Bhinneka Tunggal Ika menyatukan kebinekaan kita.'],
              ['Gugur Gunung / Sambatan', 'Istilah tradisional Jawa untuk kegiatan gotong royong bersama', 'Warga desa di Sidoarjo melestarikan tradisi sambatan membangun rumah.'],
              ['Toleransi', 'Sikap saling menghormati dan menghargai perbedaan antarsesama', 'Toleransi mencegah perselisihan di kelas dan lingkungan.'],
              ['Tari Banjar Kemuning', 'Tarian khas Kabupaten Sidoarjo tentang ketangguhan masyarakat pesisir', 'Siswa SD di Sidoarjo bangga berlatih Tari Banjar Kemuning.'],
            ],
            penjelasan: [
              {
                subjudul: 'Kekayaan Budaya yang Diikat Gotong Royong',
                paragraf: [
                  'Indonesia adalah negara kepulauan yang dihuni ratusan suku bangsa dari Sabang sampai Merauke. Perbedaan letak geografis dan tradisi melahirkan keragaman rumah adat, bahasa daerah, tarian, dan kuliner yang indah—termasuk di Kabupaten Sidoarjo.',
                  'Pepatah Jawa dan Indonesia mengajarkan, "Berat sama dipikul, ringan sama dijinjing." Lewat gotong royong, pekerjaan besar cepat selesai, biaya lebih hemat, dan persaudaraan antarwarga makin erat.',
                ],
                poin: [
                  'Nama tradisi gotong royong di daerah Indonesia: Gugur Gunung/Sambatan (Jawa), Ngayah (Bali), Mapalus (Minahasa), Marsiadapari (Batak).',
                  'Gotong royong dilakukan dalam kebaikan dan kegiatan bersama—TIDAK boleh dilakukan saat ulangan/ujian karena ujian menuntut kejujuran mandiri.',
                ],
                latihanSingkat: {
                  pertanyaan: 'Mengapa kerja sama memberi contekan saat ulangan tidak boleh disebut gotong royong?',
                  jawaban: 'Karena gotong royong hanya dilakukan untuk kebaikan bersama, sedangkan mencontek merusak kejujuran dan tata tertib sekolah.',
                },
              },
            ],
            tabel: {
              judul: 'Keragaman Nusantara dan Tradisi Gotong Royong Daerah',
              kolom: ['Daerah / Asal', 'Budaya / Rumah Adat Khas', 'Istilah Gotong Royong'],
              baris: [
                ['Jawa Timur (Sidoarjo)', 'Joglo / Tari Banjar Kemuning / Lontong Kupang', 'Gugur gunung / sambatan'],
                ['Sumatra Utara (Batak)', 'Rumah Bolon / Tari Tor-Tor', 'Marsiadapari'],
                ['Sulawesi Utara (Minahasa)', 'Rumah Walewangko / Tari Maengket', 'Mapalus'],
                ['Bali', 'Gapura Candi Bentar / Tari Pendet', 'Ngayah'],
                ['Papua', 'Rumah Honai / Papeda', 'Helem foi kenambai umbai'],
              ],
            },
            hafalkan: [
              'Bhinneka Tunggal Ika artinya berbeda-beda tetapi tetap satu jua (dari Kitab Sutasoma karya Mpu Tantular).',
              'Keragaman Indonesia meliputi suku, bahasa daerah, rumah adat, pakaian adat, tarian, dan kuliner.',
              'Budaya khas Sidoarjo: Tari Banjar Kemuning, Batik Jetis, kerajinan kulit Tanggulangin, lontong kupang, dan bandeng asap.',
              'Gotong royong adalah bekerja bersama secara sukarela demi kepentingan bersama.',
              'Istilah gotong royong daerah: Gugur Gunung (Jawa), Ngayah (Bali), Mapalus (Minahasa), Marsiadapari (Batak).',
              'Manfaat gotong royong: pekerjaan cepat selesai, terasa ringan, hemat biaya, dan memperkuat persatuan.',
            ],
            tahukahKamu: 'Semboyan "Bhinneka Tunggal Ika" tertulis di cengkeraman kaki burung Garuda Pancasila dan diambil dari Kitab Sutasoma yang ditulis pada era Majapahit di Jawa Timur!',
            rangkuman: [
              'Keberagaman sosial budaya Indonesia adalah kekayaan bersama yang wajib dihargai.',
              'Gotong royong menyatukan perbedaan dan mempercepat penyelesaian masalah bersama.',
            ],
            wrongExamples: [
              'Menertawakan logat bicara teman yang berasal dari suku lain',
              'Menghindar saat jadwal piket kebersihan kelas berlangsung',
              'Mencontek jawaban teman ketika sedang ujian di kelas',
              'Membuang sampah sembarangan ke selokan kampung saat orang lain kerja bakti',
            ],
            extraPg: [
              {
                soal: 'Semboyan "Bhinneka Tunggal Ika" diambil dari Kitab Sutasoma karya ....',
                benar: 'Mpu Tantular',
                salah: ['Mpu Prapanca', 'Mpu Gandring', 'Mpu Sendok'],
                pembahasan: 'Mpu Tantular menulis Kitab Sutasoma pada masa Kerajaan Majapahit di Jawa Timur.',
                level: 'sedang',
              },
              {
                soal: 'Istilah tradisi gotong royong yang berasal dari masyarakat Jawa adalah ....',
                benar: 'Gugur gunung / sambatan',
                salah: ['Mapalus', 'Ngayah', 'Marsiadapari'],
                pembahasan: 'Gugur gunung/sambatan berasal dari Jawa, Ngayah dari Bali, Mapalus dari Minahasa, dan Marsiadapari dari Batak.',
                level: 'sedang',
              },
            ],
          },
          {
            subBabNo: 2,
            subBabJudul: 'Kompak, Bersatu, dan Bahasa Indonesia sebagai Pemersatu',
            halaman: '79–96',
            cp: 'Peserta didik mengidentifikasi makna keutuhan NKRI serta peran Bahasa Indonesia dan sikap kompak sebagai pemersatu bangsa.',
            atp: 'Menjelaskan peran Sumpah Pemuda, Bahasa Indonesia sebagai bahasa persatuan, dan identitas pemersatu NKRI.',
            pemantik: [
              'Jika dua anak dari suku Jawa dan suku Bugis bertemu di kelas, bahasa apa yang memudahkan mereka berkomunikasi?',
              'Kapan para pemuda Indonesia mengucapkan ikrar Sumpah Pemuda?',
            ],
            pengertian: 'Kompak dan bersatu berarti menjaga kerukunan dan keutuhan Negara Kesatuan Republik Indonesia (NKRI) dari Sabang sampai Merauke dengan menjunjung identitas pemersatu bangsa—terutama Bahasa Indonesia sebagai bahasa persatuan dan bahasa resmi negara.',
            contoh: [
              'Menggunakan Bahasa Indonesia yang baik dan santun saat berdiskusi kelompok bersama teman yang berbeda daerah asal.',
              'Mengikuti upacara bendera hari Senin dan menyanyikan lagu "Indonesia Raya" dengan khidmat.',
              'Membeli dan bangga menggunakan produk lokal Indonesia, seperti tas kulit buatan Tanggulangin, Sidoarjo.',
              'Menolak sikap diskriminasi (pilih kasih) dan menjaga kerukunan antarteman di sekolah maupun kampung.',
            ],
            kosakata: [
              ['Bahasa Persatuan', 'Bahasa Indonesia yang menghubungkan komunikasi seluruh suku di Indonesia', 'Sumpah Pemuda menetapkan Bahasa Indonesia sebagai bahasa persatuan.'],
              ['NKRI', 'Negara Kesatuan Republik Indonesia yang merdeka pada 17 Agustus 1945', 'Pasal 1 Ayat (1) UUD 1945 menegaskan Indonesia negara kesatuan berbentuk republik.'],
              ['Sumpah Pemuda', 'Ikrar persatuan pemuda Indonesia pada 28 Oktober 1928', 'Sumpah Pemuda menegaskan satu tanah air, satu bangsa, dan satu bahasa Indonesia.'],
              ['Diskriminasi', 'Perlakuan membeda-bedakan orang secara tidak adil berdasarkan suku/agama/ras', 'Sekolah ramah anak menolak segala bentuk diskriminasi.'],
              ['Patriotisme', 'Sikap cinta tanah air dan rela membela kehormatan bangsa', 'Belajar tekun adalah wujud patriotisme pelajar.'],
            ],
            penjelasan: [
              {
                subjudul: 'Bahasa Indonesia Mengikat Ribuan Pulau',
                paragraf: [
                  'Indonesia memiliki lebih dari 700 bahasa daerah. Agar seluruh warga negara tetap kompak dan saling memahami, para pemuda Nusantara mengucapkan ikrar Sumpah Pemuda pada 28 Oktober 1928 untuk menjunjung Bahasa Indonesia sebagai bahasa persatuan—kemudian dikukuhkan dalam Pasal 36 UUD NRI Tahun 1945 sebagai bahasa negara.',
                  'Selain Bahasa Indonesia, alat pemersatu NKRI mencakup Dasar Negara Pancasila, UUD 1945, Bendera Sang Merah Putih, Lambang Garuda Pancasila, dan Lagu Kebangsaan Indonesia Raya ciptaan W.R. Supratman.',
                ],
                poin: [
                  'Tiga isi Sumpah Pemuda (28 Oktober 1928): Satu Tanah Air Indonesia, Satu Bangsa Indonesia, dan Menjunjung Bahasa Persatuan Bahasa Indonesia.',
                  'Tetap bangga berbicara bahasa daerah (seperti Bahasa Jawa di rumah), sambil terampil berbahasa Indonesia yang sopan di sekolah.',
                ],
                latihanSingkat: {
                  pertanyaan: 'Bagaimana hubungan antara melestarikan bahasa daerah dengan menggunakan Bahasa Indonesia?',
                  jawaban: 'Keduanya saling melengkapi: bahasa daerah menjaga budaya lokal kita, sedangkan Bahasa Indonesia menyatukan seluruh rakyat Indonesia.',
                },
              },
            ],
            tabel: {
              judul: 'Alat Pemersatu Negara Kesatuan Republik Indonesia',
              kolom: ['Alat Pemersatu', 'Nama / Simbol Resmi', 'Dasar / Keterangan'],
              baris: [
                ['Dasar Negara', 'Pancasila', 'Disahkan 18 Agustus 1945'],
                ['Bahasa Persatuan', 'Bahasa Indonesia', 'Ikrar Sumpah Pemuda 28 Okt 1928 & Pasal 36 UUD 1945'],
                ['Bendera Negara', 'Sang Merah Putih', 'Merah (berani) dan Putih (suci)'],
                ['Lambang Negara', 'Garuda Pancasila', 'Semboyan Bhinneka Tunggal Ika'],
                ['Lagu Kebangsaan', 'Indonesia Raya', 'Ciptaan Wage Rudolf Supratman'],
              ],
            },
            hafalkan: [
              'Sumpah Pemuda diucapkan pada tanggal 28 Oktober 1928 oleh pemuda dari berbagai daerah.',
              'Sumpah Pemuda menetapkan Bahasa Indonesia sebagai bahasa persatuan bangsa.',
              'Indonesia memproklamasikan kemerdekaan pada 17 Agustus 1945 oleh Soekarno–Hatta.',
              'Pasal 1 Ayat (1) UUD 1945: Indonesia adalah negara kesatuan yang berbentuk republik (NKRI).',
              'Enam pemersatu bangsa: Pancasila, UUD 1945, Merah Putih, Bahasa Indonesia, Garuda Pancasila, Indonesia Raya.',
              'Sikap kompak menjaga keutuhan bangsa dimulai dengan hidup rukun di rumah dan sekolah.',
            ],
            tahukahKamu: 'Hari Sumpah Pemuda diperingati setiap tanggal 28 Oktober, dan bulan Oktober juga diperingati sebagai Bulan Bahasa dan Sastra Indonesia!',
            rangkuman: [
              'Bahasa Indonesia memudahkan komunikasi antarsuku sehingga menjaga kekompakan NKRI.',
              'Nilai Sumpah Pemuda dan alat pemersatu negara harus dijaga oleh setiap pelajar.',
            ],
            wrongExamples: [
              'Mengucilkan siswa pindahan karena berbeda logat bicara',
              'Mengobrol dan bercanda saat upacara bendera hari Senin berlangsung',
              'Menganggap budaya daerah sendiri paling unggul sambil mengejek daerah lain',
              'Menolak bekerja sama dalam kelompok piket yang berbeda suku',
            ],
            extraPg: [
              {
                soal: 'Bahasa persatuan yang disepakati para pemuda Indonesia dalam Sumpah Pemuda tanggal 28 Oktober 1928 adalah ....',
                benar: 'Bahasa Indonesia',
                salah: ['Bahasa Jawa', 'Bahasa Melayu Kuno', 'Bahasa Sunda'],
                pembahasan: 'Butir ketiga Sumpah Pemuda berbunyi menjunjung bahasa persatuan, Bahasa Indonesia.',
                level: 'mudah',
              },
              {
                soal: 'Saat berdiskusi kelompok dengan teman yang berasal dari suku berbeda, sebaiknya kamu menggunakan ....',
                benar: 'Bahasa Indonesia yang sopan agar semua teman mengerti',
                salah: [
                  'Bahasa daerah sendiri dengan nada keras supaya teman bingung',
                  'Diam saja dan menolak berbicara selama diskusi',
                  'Kata-kata ejekan untuk menguji kesabaran teman',
                ],
                pembahasan: 'Bahasa Indonesia berfungsi sebagai alat komunikasi pemersatu antarsuku.',
                level: 'mudah',
              },
            ],
          },
        ],
      },
      {
        babNo: 4,
        babJudul: 'Pancasila dalam Diriku',
        ikon: 'flag',
        halaman: '97–136',
        verifikasi: true,
        deskripsi: 'Memahami makna dan pengamalan sila-sila Pancasila serta sejarah perumusan dan keteladanan para tokoh perumus Pancasila.',
        subBab: [
          {
            subBabNo: 1,
            subBabJudul: 'Makna dan Pengamalan Sila-Sila Pancasila',
            halaman: '99–117',
            cp: 'Peserta didik memahami dan menjelaskan makna sila-sila Pancasila serta menceritakan contoh penerapannya dalam kehidupan sehari-hari.',
            atp: 'Menghubungkan 5 simbol perisai Garuda Pancasila dengan bunyi, makna, dan pengamalan sila ke-1 hingga ke-5.',
            pemantik: [
              'Gambar apa saja yang terdapat pada perisai di dada burung Garuda Pancasila?',
              'Jika kelasmu memilih ketua kelas lewat musyawarah, itu pengamalan sila ke berapa?',
            ],
            pengertian: 'Pancasila adalah dasar negara dan pandangan hidup bangsa Indonesia yang terdiri atas lima sila saling berkaitan. Setiap sila dilambangkan pada perisai Garuda Pancasila serta menjadi pedoman sikap kita di rumah, sekolah, dan masyarakat.',
            bacaanInti: {
              judul: 'Cara Cepat Mengingat 5 Simbol & Inti Sila Pancasila',
              teks: 'Agar hafal urutan sila sekaligus maknanya: (1) Bintang = Ketuhanan & toleransi beribadah; (2) Rantai Emas = Kemanusiaan & saling menolong; (3) Pohon Beringin = Persatuan & cinta tanah air; (4) Kepala Banteng = Musyawarah mufakat; (5) Padi dan Kapas = Keadilan pangan-sandang serta hidup hemat. Kelima sila itu satu kesatuan utuh dalam perisai Garuda Pancasila.',
            },
            contoh: [
              'Sila 1 (Bintang): Berdoa sebelum dan sesudah belajar serta menghormati teman yang sedang beribadah.',
              'Sila 2 (Rantai Emas): Menjenguk teman yang sakit di kelas dan membantu korban bencana secara tulus.',
              'Sila 3 (Pohon Beringin): Mengikuti upacara bendera tertib dan mencintai produk lokal Sidoarjo.',
              'Sila 4 (Kepala Banteng): Bermusyawarah menentukan jadwal piket dan menerima hasil voting dengan lapang dada.',
              'Sila 5 (Padi dan Kapas): Berlaku adil saat membagi tugas kelompok dan tidak hidup boros.',
            ],
            kosakata: [
              ['Pancasila', 'Lima dasar pedoman hidup bangsa dan dasar negara Republik Indonesia', 'Pancasila tercantum dalam Pembukaan UUD NRI 1945 alinea keempat.'],
              ['Garuda Pancasila', 'Lambang resmi negara Indonesia dengan 17-8-19-45 helai bulu', 'Perisai di dada Garuda memuat lima simbol sila Pancasila.'],
              ['Musyawarah', 'Berdiskusi bersama untuk mencapai kesepakatan (mufakat)', 'Musyawarah adalah ciri utama sila keempat Pancasila.'],
              ['Kemanusiaan', 'Sikap saling menyayangi, menghormati hak, dan menjunjung martabat sesama', 'Sila kedua mengajarkan kemanusiaan yang adil dan beradab.'],
              ['Keadilan Sosial', 'Perlakuan adil atas hak dan kewajiban seluruh warga', 'Padi dan kapas melambangkan pangan dan sandang yang adil bagi rakyat.'],
            ],
            penjelasan: [
              {
                subjudul: 'Lima Simbol Perisai dan Maknanya',
                paragraf: [
                  'Perhatikan lambang Garuda Pancasila: jumlah bulunya melambangkan hari kemerdekaan 17 Agustus 1945 (17 bulu sayap, 8 bulu ekor, 19 pangkal ekor, dan 45 bulu leher). Di dadanya terdapat perisai berisi lima simbol yang mewakili kelima sila Pancasila.',
                  'Kelima sila itu merupakan satu kesatuan utuh: beriman kepada Tuhan (Sila 1) mendorong kita memanusiakan sesama (Sila 2), menjaga persatuan (Sila 3), bermusyawarah dengan bijaksana (Sila 4), demi mewujudkan keadilan dan kemakmuran bersama (Sila 5).',
                ],
                latihanSingkat: {
                  pertanyaan: 'Apa makna lambang Padi dan Kapas pada sila kelima Pancasila?',
                  jawaban: 'Padi melambangkan pangan (kebutuhan makanan) dan kapas melambangkan sandang (pakaian) sebagai wujud keadilan sosial dan kesejahteraan rakyat.',
                },
              },
            ],
            tabel: {
              judul: 'Simbol, Bunyi, dan Pengamalan Lima Sila Pancasila',
              kolom: ['Sila & Simbol', 'Bunyi Sila', 'Contoh Pengamalan Siswa'],
              baris: [
                ['Sila 1 — Bintang Emas', 'Ketuhanan Yang Maha Esa', 'Rajin beribadah, jujur, tidak mengganggu ibadah teman'],
                ['Sila 2 — Rantai Emas', 'Kemanusiaan yang Adil dan Beradab', 'Menolong teman jatuh, tidak merundung (anti-bullying)'],
                ['Sila 3 — Pohon Beringin', 'Persatuan Indonesia', 'Rukun dengan semua suku, cinta tanah air & produk lokal'],
                ['Sila 4 — Kepala Banteng', 'Kerakyatan yang Dipimpin oleh Hikmat Kebijaksanaan dalam Permusyawaratan/Perwakilan', 'Musyawarah mufakat, menghargai pendapat teman'],
                ['Sila 5 — Padi dan Kapas', 'Keadilan Sosial bagi Seluruh Rakyat Indonesia', 'Berbagi adil, rajin menabung, menghargai hasil karya teman'],
              ],
            },
            hafalkan: [
              'Lima simbol perisai Pancasila: (1) Bintang, (2) Rantai Emas, (3) Pohon Beringin, (4) Kepala Banteng, (5) Padi & Kapas.',
              'Bulu Garuda Pancasila melambangkan 17-8-1945 (17 sayap, 8 ekor, 19 pangkal ekor, 45 leher).',
              'Sila 1 (Bintang): ketuhanan, ibadah, doa, dan toleransi beragama.',
              'Sila 2 (Rantai): kemanusiaan, sopan santun, empati, dan saling menolong.',
              'Sila 3 (Pohon Beringin): persatuan, kerja bakti, dan cinta tanah air.',
              'Sila 4 (Kepala Banteng): musyawarah mufakat dan menghormati pendapat.',
              'Sila 5 (Padi & Kapas): keadilan, hidup hemat, dan menghargai hak orang lain.',
            ],
            tahukahKamu: 'Pada sila kedua, mata rantai berbentuk persegi melambangkan laki-laki dan mata rantai lingkaran melambangkan perempuan yang saling terkait tanpa putus!',
            rangkuman: [
              'Setiap sila Pancasila memiliki simbol dan nilai luhur yang harus diterapkan setiap hari.',
              'Menghafal Pancasila harus diiringi dengan mempraktikkannya dalam tindakan nyata.',
            ],
            wrongExamples: [
              'Memaksakan pendapat sendiri ketika diskusi kelas sedang berlangsung',
              'Mengejek teman yang berbeda agama atau menghalangi ibadahnya',
              'Memilih teman hanya berdasarkan kekayaan atau suku yang sama',
              'Menghamburkan uang jajan dan merusak fasilitas kelas secara sengaja',
            ],
            extraPg: [
              {
                soal: 'Jumlah bulu sayap, ekor, pangkal ekor, dan leher pada Garuda Pancasila (17, 8, 19, 45) melambangkan ....',
                benar: 'Tanggal Proklamasi Kemerdekaan Indonesia (17 Agustus 1945)',
                salah: [
                  'Jumlah provinsi awal ketika Indonesia merdeka',
                  'Tanggal pengesahan Sumpah Pemuda',
                  'Banyaknya pulau besar di Negara Kesatuan Republik Indonesia',
                ],
                pembahasan: '17 sayap = tanggal 17, 8 ekor = bulan ke-8 (Agustus), 19 pangkal ekor + 45 leher = tahun 1945.',
                level: 'mudah',
              },
              {
                soal: 'Kelas 4 SD di Porong memilih ketua kelas dengan berdiskusi lalu mengambil suara terbanyak ketika belum sepakat. Perilaku tersebut mengamalkan sila ....',
                benar: 'Keempat (Kepala Banteng)',
                salah: [
                  'Kesatu (Bintang)',
                  'Kedua (Rantai)',
                  'Kelima (Padi dan Kapas)',
                ],
                pembahasan: 'Musyawarah untuk mufakat maupun pemungutan suara secara adil merupakan pengamalan sila ke-4.',
                level: 'sedang',
              },
            ],
          },
          {
            subBabNo: 2,
            subBabJudul: 'Sejarah Perumusan dan Keteladanan Tokoh Pancasila',
            halaman: '118–136',
            cp: 'Peserta didik mengenal sejarah perumusan Pancasila serta meneladani karakter mulia para tokoh perumus Pancasila.',
            atp: 'Menyebutkan peran BPUPKI, Panitia Sembilan, 1 Juni 1945, 18 Agustus 1945, dan meneladani sikap luhur para tokoh perumus Pancasila.',
            pemantik: [
              'Tahukah kamu mengapa setiap tanggal 1 Juni kita memperingati Hari Lahir Pancasila?',
              'Sikap baik apa yang bisa kita contoh dari para pahlawan perumus dasar negara?',
            ],
            pengertian: 'Sejarah perumusan Pancasila dimulai dari sidang BPUPKI (29 Mei–1 Juni 1945) hingga disahkan oleh PPKI pada 18 Agustus 1945 sebagai dasar negara. Para tokoh perumus menunjukkan keteladanan luhur berupa musyawarah, rela berkorban, toleransi, dan mendahulukan persatuan bangsa.',
            contoh: [
              'Ir. Soekarno menyampaikan pidato tentang lima asas dasar negara dan menamakannya "Pancasila" pada 1 Juni 1945.',
              'Panitia Sembilan menghasilkan rumusan Piagam Jakarta pada tanggal 22 Juni 1945.',
              'Pada 18 Agustus 1945, Drs. Moh. Hatta bersama tokoh PPKI berjiwa besar menyepakati rumusan sila ke-1 menjadi "Ketuhanan Yang Maha Esa" demi persatuan seluruh rakyat Indonesia.',
              'Meneladani tokoh perumus di sekolah: berdiskusi dengan kepala dingin, menghargai suara teman, dan tidak egois.',
            ],
            kosakata: [
              ['BPUPKI', 'Badan Penyelidik Usaha-usaha Persiapan Kemerdekaan Indonesia', 'BPUPKI membahas rancangan dasar negara pada sidang pertamanya.'],
              ['PPKI', 'Panitia Persiapan Kemerdekaan Indonesia yang mengesahkan UUD 1945 & Pancasila', 'PPKI mengesahkan Pancasila secara resmi pada 18 Agustus 1945.'],
              ['Panitia Sembilan', 'Sembilan tokoh yang merumuskan Piagam Jakarta pada 22 Juni 1945', 'Panitia Sembilan diketuai oleh Ir. Soekarno.'],
              ['Piagam Jakarta', 'Naskah rancangan pembukaan UUD hasil Panitia Sembilan', 'Piagam Jakarta menjadi cikal bakal Pembukaan UUD 1945.'],
              ['Rela Berkorban', 'Kesediaan mengutamakan kepentingan umum di atas kepentingan pribadi/golongan', 'Para tokoh perumus rela berkorban demi persatuan bangsa.'],
            ],
            penjelasan: [
              {
                subjudul: 'Linimasa Lahir dan Pengesahan Pancasila',
                paragraf: [
                  'Dalam sidang pertama BPUPKI (29 Mei–1 Juni 1945) yang diketuai dr. K.R.T. Radjiman Wedyodiningrat, tiga tokoh menyampaikan gagasan dasar negara: Mr. Muhammad Yamin (29 Mei), Prof. Dr. Mr. Soepomo (31 Mei), dan Ir. Soekarno (1 Juni 1945). Pada 1 Juni 1945 inilah istilah "Pancasila" lahir dan kini diperingati sebagai Hari Lahir Pancasila.',
                  'Setelah Panitia Sembilan merumuskan Piagam Jakarta (22 Juni 1945), pada sidang PPKI tanggal 18 Agustus 1945 para pendiri bangsa menunjukkan kebesaran hati. Untuk menjaga persatuan dari Sabang sampai Merauke, sila pertama disepakati berbunyi "Ketuhanan Yang Maha Esa" dan Pancasila resmi disahkan dalam Pembukaan UUD NRI Tahun 1945.',
                ],
                poin: [
                  'Teladan karakter tokoh perumus Pancasila: cinta tanah air (nasionalisme), mengutamakan musyawarah, rendah hati, toleran, dan bersedia berkompromi demi keutuhan Indonesia.',
                  'Contoh penerapan siswa SD: mendengarkan pendapat seluruh anggota kelompok dan rela mengalah demi keputusan terbaik kelas.',
                ],
                latihanSingkat: {
                  pertanyaan: 'Mengapa pada tanggal 18 Agustus 1945 para tokoh bangsa sepakat mengubah kalimat sila pertama dari Piagam Jakarta menjadi "Ketuhanan Yang Maha Esa"?',
                  jawaban: 'Untuk menjaga persatuan dan keutuhan seluruh rakyat Indonesia yang beragam agama dan daerah.',
                },
              },
            ],
            tabel: {
              judul: 'Tonggak Penting Sejarah Perumusan Pancasila (1945)',
              kolom: ['Tanggal', 'Peristiwa / Lembaga', 'Tokoh & Hasil Utama'],
              baris: [
                ['29 Mei – 1 Juni 1945', 'Sidang I BPUPKI', 'Moh. Yamin, Soepomo, dan Ir. Soekarno mengusulkan dasar negara'],
                ['1 Juni 1945', 'Hari Lahir Pancasila', 'Ir. Soekarno memperkenalkan istilah "Pancasila"'],
                ['22 Juni 1945', 'Panitia Sembilan', 'Menghasilkan naskah Piagam Jakarta (Jakarta Charter)'],
                ['18 Agustus 1945', 'Sidang PPKI', 'Mengesahkan UUD 1945 & rumusan resmi Pancasila sebagai dasar negara'],
              ],
            },
            hafalkan: [
              'Tiga tokoh pengusul dasar negara pada Sidang I BPUPKI: Muhammad Yamin, Soepomo, dan Ir. Soekarno.',
              'Hari Lahir Pancasila diperingati setiap tanggal 1 Juni (pidato Ir. Soekarno tahun 1945).',
              'Panitia Sembilan beranggotakan 9 tokoh dan merumuskan Piagam Jakarta pada 22 Juni 1945.',
              'Pancasila disahkan secara resmi sebagai dasar negara oleh PPKI pada tanggal 18 Agustus 1945.',
              'Ketua BPUPKI adalah dr. K.R.T. Radjiman Wedyodiningrat; ketua PPKI adalah Ir. Soekarno.',
              'Nilai keteladanan para tokoh: bermusyawarah, toleransi, rela berkorban, dan mengutamakan persatuan.',
            ],
            tahukahKamu: 'Anggota Panitia Sembilan berasal dari golongan kebangsaan dan golongan Islam—mereka duduk semeja dan bermusyawarah demi masa depan Indonesia bersama!',
            rangkuman: [
              'Pancasila dirumuskan melalui proses musyawarah panjang oleh para pendiri bangsa di BPUPKI, Panitia Sembilan, dan PPKI.',
              'Kita meneladani para tokoh dengan bersikap toleran, cinta tanah air, dan gemar bermusyawarah.',
            ],
            wrongExamples: [
              'Memaksa seluruh kelompok mengikuti keinginan pribadi tanpa berdiskusi',
              'Meninggalkan rapat kelas karena usulan sendiri tidak terpilih',
              'Menghina tokoh sejarah yang berjasa memperjuangkan kemerdekaan',
              'Lebih mementingkan kelompok sendiri daripada persatuan sekolah',
            ],
            extraPg: [
              {
                soal: 'Hari Lahir Pancasila diperingati setiap tanggal 1 Juni karena pada tanggal tersebut tahun 1945 ....',
                benar: 'Ir. Soekarno menyampaikan pidato dan memperkenalkan nama "Pancasila" dalam sidang BPUPKI',
                salah: [
                  'PPKI menetapkan UUD 1945 setelah Proklamasi',
                  'Sumpah Pemuda dibacakan di Jakarta',
                  'Panitia Sembilan membubarkan BPUPKI',
                ],
                pembahasan: 'Pada 1 Juni 1945, Ir. Soekarno mengusulkan lima asas dasar negara dan menamainya Pancasila.',
                level: 'mudah',
              },
              {
                soal: 'Rumusan resmi Pancasila sebagai dasar negara Republik Indonesia disahkan oleh PPKI pada tanggal ....',
                benar: '18 Agustus 1945',
                salah: ['1 Juni 1945', '22 Juni 1945', '17 Agustus 1945'],
                pembahasan: 'Sehari setelah Proklamasi, tanggal 18 Agustus 1945 PPKI mengesahkan UUD 1945 beserta Pancasila.',
                level: 'sedang',
              },
            ],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // 3. BAHASA INDONESIA — 4 BAB, 8 SUB BAB
  // =========================================================================
  {
    slug: 'bahasa-indonesia',
    nama: 'Bahasa Indonesia',
    namaPendek: 'Bhs. Indonesia',
    ikon: 'feather',
    warnaBlok: '#0284C7',
    warnaAksen: '#0369A1',
    defaultImg: IMG.pasar,
    deskripsi: 'Fabel & nilai uang, teks prosedur, kalimat efektif & puisi, rima & konjungsi, teks informasi & paragraf.',
    bukuUtama: 'Bahasa Indonesia: Lihat Sekitar untuk SD/MI Kelas IV (Edisi Revisi)',
    penulisBuku: 'Eva Y. Nukman dan Cicilia Erni Setyowati',
    penerbitBuku: 'Pusat Perbukuan, Kemendikbudristek',
    tahunBuku: 2023,
    bab: [
      {
        babNo: 5,
        babJudul: 'Bertukar atau Membayar',
        ikon: 'wallet',
        halaman: '101–126',
        verifikasi: true,
        deskripsi: 'Memahami cerita fabel, infografik sejarah uang, penulisan nilai uang, dan teks prosedur menabung.',
        subBab: [
          {
            subBabNo: 1,
            subBabJudul: 'Cerita Fabel, Barter, dan Penulisan Nilai Uang',
            gambarFile: IMG.literasiUangKoperasi,
            halaman: '101–113',
            cp: 'Peserta didik memahami pesan dan informasi dari teks narasi fabel serta kaidah penulisan nilai mata uang.',
            atp: 'Menjelaskan isi fabel, konsep barter, dan menuliskan nilai uang rupiah sesuai EYD V.',
            pemantik: [
              'Bagaimana cara orang dahulu bertransaksi sebelum ada uang kertas dan logam?',
              'Apakah kamu tahu cara menulis "dua puluh lima ribu rupiah" dalam bentuk angka yang benar?',
            ],
            pengertian: 'Fabel adalah cerita fiksi dengan tokoh hewan yang berperilaku seperti manusia untuk menyampaikan pesan moral. Dalam penulisan nilai uang rupiah sesuai EYD V, lambang "Rp" ditulis tanpa titik dan tanpa spasi di depan angka.',
            bacaanInti: {
              judul: 'Fabel Koperasi Hutan: Dari Barter ke Uang Rupiah',
              teks: 'Dalam fabel "Ditukar dengan Apa?", hewan-hewan hutan awalnya menukar hasil kebun secara langsung (barter). Namun Kelinci kesulitan karena wortelnya belum tentu disukai Beruang yang mencari ikan. Sejak memakai uang sebagai alat tukar sah, jual beli jadi adil. Kini di Indonesia kita memakai Rupiah dan menuliskannya rapi sesuai EYD V: Rp tanpa titik dan tanpa spasi, contohnya Rp15.000,00.',
            },
            contoh: [
              'Penulisan benar: Rp5.000,00 (bukan Rp. 5.000,-).',
              'Harga sebungkus kerupuk udang khas Sidoarjo adalah Rp15.000,00 (lima belas ribu rupiah).',
              'Barter: menukar satu keranjang ikan bandeng dengan satu karung beras tanpa memakai uang.',
              'Memeriksa keaslian uang rupiah dengan metode 3D: Dilihat, Diraba, Diterawang.',
            ],
            kosakata: [
              ['Fabel', 'Cerita rekaan dengan tokoh binatang yang membawa amanat', 'Fabel "Ditukar dengan Apa?" mengajarkan asal-usul uang.'],
              ['Barter', 'Kegiatan tukar-menukar barang secara langsung tanpa uang', 'Barter sulit dilakukan jika kebutuhan kedua pihak tidak cocok.'],
              ['Amanat', 'Pesan moral atau pelajaran baik yang disampaikan cerita', 'Amanat cerita tersebut adalah kita harus rajin menabung.'],
              ['Infografik', 'Penyajian informasi dengan perpaduan teks singkat dan gambar', 'Infografik memudahkan kita memahami ciri keaslian uang.'],
              ['Nominal', 'Nilai angka yang tertera pada uang atau barang', 'Nominal uang kertas berwarna biru adalah Rp50.000,00.'],
            ],
            penjelasan: [
              {
                subjudul: 'Aturan Menulis Nilai Uang Rupiah (EYD V)',
                paragraf: [
                  'Tulis huruf "R" kapital dan "p" kecil (Rp), langsung diikuti angka tanpa tanda titik dan tanpa spasi. Gunakan tanda titik sebagai pemisah ribuan, lalu tambahkan ",00" di belakang untuk nilai bulat.',
                  'Contoh: harga satu porsi lontong kupang di Porong Rp12.000,00. Jika ditulis dengan huruf menjadi: dua belas ribu rupiah.',
                ],
                latihanSingkat: {
                  pertanyaan: 'Tuliskan "tiga puluh tujuh ribu lima ratus rupiah" dalam angka yang benar!',
                  jawaban: 'Rp37.500,00',
                },
              },
            ],
            tabel: {
              judul: 'Contoh Penulisan Nilai Uang Sesuai EYD V',
              kolom: ['Salah', 'Benar (EYD V)', 'Dibaca dengan Huruf'],
              baris: [
                ['Rp. 2.000,-', 'Rp2.000,00', 'Dua ribu rupiah'],
                ['Rp 10.500', 'Rp10.500,00', 'Sepuluh ribu lima ratus rupiah'],
                ['rp.25000', 'Rp25.000,00', 'Dua puluh lima ribu rupiah'],
                ['Rp. 100.000', 'Rp100.000,00', 'Seratus ribu rupiah'],
              ],
            },
            hafalkan: [
              'Fabel adalah cerita fiksi dengan tokoh hewan yang memiliki pesan moral (amanat).',
              'Barter adalah tukar-menukar barang dengan barang sebelum uang diciptakan.',
              'Aturan EYD V: "Rp" ditulis tanpa titik dan tanpa spasi sebelum angka (contoh: Rp5.000,00).',
              'Tanda titik (.) memisahkan setiap tiga angka ribuan; ",00" menunjukkan sen.',
              'Cara cek keaslian uang rupiah: 3D (Dilihat, Diraba, Diterawang).',
              'Mata uang resmi negara Indonesia adalah Rupiah (Rp).',
            ],
            tahukahKamu: 'Pada zaman dahulu di beberapa daerah, benda seperti kerang, garam, dan batu mulia pernah dipakai sebagai alat tukar sebelum uang logam dibuat.',
            rangkuman: [
              'Uang diciptakan untuk memudahkan jual beli yang sebelumnya memakai barter.',
              'Menulis nilai uang yang benar mengikuti kaidah EYD V: Rp tanpa titik dan tanpa spasi.',
            ],
            extraPg: [
              {
                soal: 'Penulisan harga tas kerajinan Tanggulangin sebesar tujuh puluh lima ribu rupiah sesuai EYD V adalah ....',
                benar: 'Rp75.000,00',
                salah: ['Rp. 75.000,-', 'Rp 75.000', 'rp75.000,00'],
                pembahasan: 'Sesuai EYD V, lambang Rp tidak diberi titik dan tidak diberi spasi sebelum angka.',
                level: 'mudah',
              },
              {
                soal: 'Cara memeriksa keaslian uang kertas rupiah yang dianjurkan Bank Indonesia adalah 3D, yaitu ....',
                benar: 'Dilihat, Diraba, Diterawang',
                salah: [
                  'Dilipat, Dicuci, Disetrika',
                  'Dibuka, Dicatat, Disimpan',
                  'Diukur, Ditimbang, Difoto',
                ],
                pembahasan: 'Metode 3D (Dilihat, Diraba, Diterawang) membantu mengenali tanda air dan tekstur uang asli.',
                level: 'mudah',
              },
            ],
          },
          {
            subBabNo: 2,
            subBabJudul: 'Teks Prosedur dan Bijak Menabung',
            gambarFile: IMG.literasiUangKoperasi,
            halaman: '114–126',
            cp: 'Peserta didik memahami dan menulis teks prosedur sederhana dengan bahasa yang runtut.',
            atp: 'Mengidentifikasi ciri, struktur, dan kata kerja perintah pada teks prosedur menabung.',
            pemantik: [
              'Apakah kamu memiliki celengan atau tabungan sekolah?',
              'Mengapa langkah-langkah dalam resep masakan harus ditulis berurutan?',
            ],
            pengertian: 'Teks prosedur adalah teks yang berisi petunjuk atau langkah-langkah berurutan untuk melakukan atau membuat sesuatu agar hasilnya tepat dan berhasil.',
            bacaanInti: {
              judul: 'Prosedur Membuka Tabungan Pelajar di Koperasi Sekolah',
              teks: '1. Siapkan kartu pelajar dan uang setoran awal tabungan secukupnya. 2. Datangi meja petugas koperasi sekolah saat jam istirahat dengan tertib mengantre. 3. Serahkan uang kepada petugas dan sebutkan nama serta kelasmu. 4. Simpan buku tabungan dengan rapi dan periksa catatan saldonya sebelum pulang!',
            },
            contoh: [
              'Langkah-langkah membuka rekening tabungan pelajar di bank atau koperasi sekolah.',
              'Petunjuk membuat celengan dari botol bekas di kelas 4.',
              'Resep membuat teh hangat atau menggoreng kerupuk udang Sidoarjo.',
              'Aturan mencuci tangan pakai sabun yang benar dalam 6 langkah.',
            ],
            kosakata: [
              ['Teks Prosedur', 'Teks berisi tujuan, bahan/alat, dan langkah-langkah berurutan', 'Bacalah teks prosedur sebelum merakit layang-layang.'],
              ['Kalimat Perintah', 'Kalimat yang meminta atau menyuruh melakukan suatu tindakan', '"Siapkan buku tabunganmu!" adalah kalimat perintah.'],
              ['Menabung', 'Menyisihkan sebagian uang untuk disimpan demi kebutuhan masa depan', 'Rani rajin menabung sisa uang jajannya setiap hari.'],
              ['Runtut', 'Tersusun secara teratur dan berurutan dari awal hingga akhir', 'Langkah teks prosedur harus ditulis secara runtut.'],
              ['Konjungsi Urutan', 'Kata penghubung penanda urutan seperti pertama, lalu, kemudian, akhirnya', 'Gunakan kata "kemudian" untuk menyambung langkah berikutnya.'],
            ],
            penjelasan: [
              {
                subjudul: 'Struktur dan Ciri Teks Prosedur',
                paragraf: [
                  'Struktur teks prosedur meliputi: (1) Judul, (2) Tujuan, (3) Alat dan bahan (jika membuat sesuatu), serta (4) Langkah-langkah yang diberi nomor.',
                  'Cirinya memakai kalimat perintah (akhiran -lah atau -kan, seperti "siapkan", "masukkan"), kata keterangan cara, dan bahasa singkat yang jelas.',
                ],
              },
            ],
            tabel: {
              judul: 'Bagian Penting Teks Prosedur',
              kolom: ['Struktur', 'Isi', 'Contoh (Cara Menabung di Celengan)'],
              baris: [
                ['Judul', 'Nama kegiatan yang dilakukan', 'Cara Cerdas Menabung di Rumah'],
                ['Tujuan', 'Hasil yang ingin dicapai', 'Agar terkumpul uang untuk membeli tas sekolah'],
                ['Alat & Bahan', 'Perlengkapan yang dibutuhkan', 'Celengan, buku catatan, pensil'],
                ['Langkah-langkah', 'Urutan tindakan bernomor', '1. Sisihkan uang jajan. 2. Masukkan ke celengan. 3. Catat tanggalnya.'],
              ],
            },
            hafalkan: [
              'Teks prosedur berisi langkah-langkah berurutan untuk melakukan atau membuat sesuatu.',
              'Struktur teks prosedur: Judul, Tujuan, Alat/Bahan, dan Langkah-langkah.',
              'Ciri kebahasaan: menggunakan kalimat perintah (misalnya: siapkan, potong, masukkan).',
              'Langkah-langkah ditulis runtut memakai angka (1, 2, 3) atau kata urutan (lalu, kemudian).',
              'Menabung sebaiknya menyisihkan uang di awal, bukan menunggu sisa jika habis.',
              'Keuntungan menabung di bank/koperasi: lebih aman dan tercatat rapi di buku tabungan.',
            ],
            tahukahKamu: 'Kebiasaan menyisihkan Rp2.000,00 setiap hari akan terkumpul Rp60.000,00 dalam sebulan dan lebih dari Rp700.000,00 dalam setahun!',
            rangkuman: [
              'Teks prosedur membantu pembaca menyelesaikan pekerjaan dengan urutan yang benar.',
              'Menabung melatih hidup hemat, sabar, dan siap menghadapi kebutuhan mendadak.',
            ],
            extraPg: [
              {
                soal: 'Kalimat berikut yang merupakan kalimat perintah dalam teks prosedur adalah ....',
                benar: 'Masukkan uang tabunganmu ke dalam celengan dengan rapi!',
                salah: [
                  'Adik sedang menabung di kamarnya setiap sore.',
                  'Di manakah kamu membeli celengan kucing itu?',
                  'Menabung sangat bermanfaat bagi masa depan kita.',
                ],
                pembahasan: 'Kalimat perintah diawali kata kerja imperatif ("Masukkan") dan diakhiri tanda seru (!).',
                level: 'mudah',
              },
            ],
          },
        ],
      },
      {
        babNo: 6,
        babJudul: 'Satu Titik',
        ikon: 'compass',
        halaman: '127–150',
        verifikasi: true,
        deskripsi: 'Membaca teks narasi perjalanan, menyusun kalimat efektif, majas metafora, dan menulis puisi alam.',
        subBab: [
          {
            subBabNo: 1,
            subBabJudul: 'Kalimat Efektif dan Majas Metafora',
            halaman: '127–138',
            cp: 'Peserta didik memahami penggunaan kalimat efektif dan ungkapan majas dalam teks bacaan.',
            atp: 'Memperbaiki kalimat tidak efektif menjadi efektif serta mengenali majas metafora.',
            pemantik: [
              'Pernahkah kamu mendengar ungkapan "bintang kelas" atau "raja siang"? Apa maksudnya?',
              'Mengapa kalimat yang singkat dan jelas lebih mudah dipahami daripada kalimat bertele-tele?',
            ],
            pengertian: 'Kalimat efektif adalah kalimat yang disusun secara jelas, singkat, hemat kata, dan sesuai kaidah bahasa (minimal memiliki subjek dan predikat). Majas metafora adalah gaya bahasa yang membandingkan dua hal secara langsung tanpa kata "seperti".',
            contoh: [
              'Efektif: "Semua siswa mengikuti upacara." (Bukan: "Para semua siswa-siswa mengikuti upacara.")',
              'Efektif: "Ayah pergi ke tambak bandeng." (Bukan: "Ayah naik pergi menuju ke tambak bandeng.")',
              'Metafora: "Raja siang" = matahari; "buah tangan" = oleh-oleh.',
              'Metafora: "Sidoarjo dijuluki Kota Delta karena diapit dua cabang Sungai Brantas."',
            ],
            kosakata: [
              ['Kalimat Efektif', 'Kalimat yang jelas, hemat kata, dan tepat kaidah tata bahasa', 'Gunakan kalimat efektif saat menjawab soal uraian.'],
              ['Majas Metafora', 'Perbandingan langsung suatu benda dengan hal lain yang punya sifat mirip', '"Dewi malam" adalah metafora untuk bulan.'],
              ['Subjek (S)', 'Pelaku atau pokok yang dibicarakan dalam kalimat', 'Pada kalimat "Ibu memasak", subjeknya adalah Ibu.'],
              ['Predikat (P)', 'Tindakan atau keadaan yang dilakukan subjek', 'Pada kalimat "Ibu memasak", predikatnya adalah memasak.'],
              ['Hemat Kata', 'Tidak mengulang kata yang maknanya sama (pleonasme)', 'Hindari gabungan "sangat sekali" atau "naik ke atas".'],
            ],
            penjelasan: [
              {
                subjudul: 'Ciri Kalimat Efektif dan Majas Metafora',
                paragraf: [
                  'Kalimat efektif memiliki struktur jelas (minimal Subjek dan Predikat, dapat ditambah Objek dan Keterangan), tidak boros kata, tidak bermakna ganda (ambigu), dan menggunakan ejaan yang tepat. Dalam bacaan perjalanan seperti kisah keindahan alam Raja Ampat maupun Sungai Porong, kalimat efektif membuat pembaca mudah membayangkan suasana.',
                  'Hindari pemborosan kata (pleonasme) seperti "agar supaya", "sangat indah sekali", "turun ke bawah", atau "para bapak-bapak". Sementara itu, majas metafora membandingkan dua hal secara langsung (seperti "bintang kelas" atau "buah tangan") untuk memperindah tulisan.',
                ],
                latihanSingkat: {
                  pertanyaan: 'Perbaikilah kalimat boros berikut menjadi kalimat efektif: "Semua siswa-siswa kelas 4 naik ke atas panggung."',
                  jawaban: '"Semua siswa kelas 4 naik ke panggung." (hapus pengulangan "siswa-siswa" dan kata "ke atas").',
                },
              },
            ],
            tabel: {
              judul: 'Perbandingan Kalimat Tidak Efektif dan Efektif',
              kolom: ['Kalimat Tidak Efektif', 'Kalimat Efektif', 'Perbaikan'],
              baris: [
                ['Para siswa-siswa belajar di kelas.', 'Para siswa belajar di kelas.', 'Hapus pengulangan jamak'],
                ['Burung itu terbang naik ke atas.', 'Burung itu terbang ke atas.', 'Hapus kata boros "naik"'],
                ['Dia sangat pintar sekali.', 'Dia sangat pintar.', 'Pilih satu: sangat atau sekali'],
                ['Demi untuk kesehatan, rajinlah olahraga.', 'Untuk kesehatan, rajinlah olahraga.', 'Hapus "demi" yang bermakna sama'],
              ],
            },
            hafalkan: [
              'Kalimat efektif adalah kalimat yang singkat, padat, jelas, dan hemat kata.',
              'Syarat kalimat efektif: minimal ada Subjek (S) dan Predikat (P), tidak boros kata.',
              'Hindari kata ganda: "para siswa-siswa", "sangat indah sekali", "agar supaya".',
              'Majas metafora membandingkan langsung tanpa kata "seperti" atau "bagai".',
              'Contoh metafora: buah tangan (oleh-oleh), bintang kelas (siswa berprestasi), kutu buku (gemar membaca).',
              'Raja siang berarti matahari; dewi malam berarti bulan.',
            ],
            tahukahKamu: 'Banyak penulis cerita anak menggunakan majas metafora agar pembaca bisa membayangkan keindahan alam dengan lebih hidup.',
            rangkuman: [
              'Kalimat efektif mencegah salah paham dan membuat tulisan enak dibaca.',
              'Majas metafora memperindah kalimat cerita maupun puisi.',
            ],
            extraPg: [
              {
                soal: 'Kalimat "Ayah membawa buah tangan berupa petis udang dari Sidoarjo." Arti ungkapan buah tangan adalah ....',
                benar: 'Oleh-oleh',
                salah: ['Buah mangga', 'Anak kesayangan', 'Hasil lukisan'],
                pembahasan: 'Buah tangan adalah metafora/ungkapan yang berarti oleh-oleh.',
                level: 'mudah',
              },
              {
                soal: 'Manakah kalimat efektif yang paling tepat di bawah ini?',
                benar: 'Banyak nelayan memanen ikan bandeng di tambak.',
                salah: [
                  'Banyak para nelayan-nelayan memanen ikan bandeng di tambak.',
                  'Banyak nelayan semuanya memanen ikan bandeng di tambak.',
                  'Para banyak nelayan-nelayan sedang memanen ikan bandeng.',
                ],
                pembahasan: 'Kata "banyak" sudah bermakna jamak sehingga tidak perlu "para" atau pengulangan "nelayan-nelayan".',
                level: 'sedang',
              },
            ],
          },
          {
            subBabNo: 2,
            subBabJudul: 'Laporan Perjalanan dan Menulis Puisi Alam',
            halaman: '139–150',
            cp: 'Peserta didik menulis teks laporan perjalanan singkat dan puisi sederhana tentang keindahan alam.',
            atp: 'Menentukan unsur ADiKSiMBa pada laporan perjalanan serta bait, larik, dan pilihan kata puisi.',
            pemantik: [
              'Tempat wisata atau bersejarah mana yang pernah kamu kunjungi bersama keluarga?',
              'Apa bedanya tulisan cerita biasa dengan puisi?',
            ],
            pengertian: 'Laporan perjalanan adalah tulisan yang menceritakan pengalaman mengunjungi suatu tempat secara runtut berdasarkan fakta. Puisi adalah karya sastra berbentuk bait dan larik dengan pilihan kata indah untuk mengungkapkan perasaan.',
            contoh: [
              'Laporan kunjungan belajar kelas 4 ke Candi Pari di Kecamatan Porong.',
              'Menyusun pertanyaan laporan dengan rumus ADiKSiMBa (Apa, Di mana, Kapan, Siapa, Mengapa, Bagaimana).',
              'Puisi 2 bait tentang tenangnya aliran Sungai Porong di pagi hari.',
              'Membaca puisi dengan lafal jelas, intonasi tepat, dan ekspresi sesuai isi.',
            ],
            kosakata: [
              ['ADiKSiMBa', 'Singkatan kata tanya: Apa, Di mana, Kapan, Siapa, Mengapa, Bagaimana', 'Gunakan ADiKSiMBa untuk melengkapi laporan perjalanan.'],
              ['Bait', 'Kumpulan beberapa baris (larik) dalam satu kesatuan puisi', 'Puisi tentang sawah itu terdiri atas tiga bait.'],
              ['Larik', 'Satu baris kalimat atau frasa di dalam puisi', 'Setiap bait pada puisi tersebut berisi empat larik.'],
              ['Diksi', 'Pilihan kata yang tepat dan indah dalam puisi', 'Diksi yang indah membuat puisi menyentuh hati.'],
              ['Intonasi', 'Tinggi rendah dan naik turunnya nada suara saat membaca', 'Membaca puisi memerlukan intonasi yang sesuai emosi.'],
            ],
            penjelasan: [
              {
                subjudul: 'Merangkai Laporan dan Puisi',
                paragraf: [
                  'Laporan perjalanan harus faktual (benar-benar terjadi), menyebut nama tempat, tanggal kunjungan, peserta, dan hal menarik yang diamati.',
                  'Sementara itu, puisi bebas mengekspresikan kekaguman lewat diksi, irama, dan majas.',
                ],
              },
            ],
            tabel: {
              judul: 'Panduan ADiKSiMBa untuk Laporan Perjalanan',
              kolom: ['Kata Tanya', 'Hal yang Dijelaskan', 'Contoh (Wisata Candi Pari)'],
              baris: [
                ['Apa', 'Nama kegiatan atau objek', 'Kunjungan belajar ke Candi Pari'],
                ['Di mana', 'Lokasi tempat dikunjungi', 'Desa Candi Pari, Kec. Porong, Sidoarjo'],
                ['Kapan', 'Waktu pelaksanaan', 'Sabtu pagi pukul 08.00 WIB'],
                ['Siapa', 'Peserta kegiatan', 'Siswa kelas 4 dan wali kelas'],
                ['Mengapa & Bagaimana', 'Tujuan dan jalannya kegiatan', 'Belajar sejarah lokal; mengamati dan mencatat'],
              ],
            },
            hafalkan: [
              'Laporan perjalanan berisi cerita pengalaman nyata saat mengunjungi suatu tempat.',
              'ADiKSiMBa: Apa, Di mana, Kapan, Siapa, Mengapa, Bagaimana.',
              'Puisi tersusun atas bait (kumpulan baris) dan larik (baris).',
              'Diksi adalah pilihan kata yang indah dalam penulisan puisi.',
              'Saat membaca puisi perhatikan: lafal (kejelasan), intonasi (nada), dan ekspresi (mimik).',
              'Laporan perjalanan bersifat faktual, sedangkan puisi bersifat ekspresif dan imajinatif.',
            ],
            tahukahKamu: 'Taman Nasional Raja Ampat di Papua dan Candi Pari di Porong sama-sama menjadi objek menarik yang sering diangkat siswa dalam puisi tentang keindahan Indonesia.',
            rangkuman: [
              'Laporan perjalanan disusun berdasarkan fakta memakai panduan ADiKSiMBa.',
              'Puisi memadukan bait, larik, diksi, dan irama untuk melukiskan perasaan.',
            ],
            extraPg: [
              {
                soal: 'Kumpulan beberapa baris (larik) yang membentuk satu kesatuan dalam puisi disebut ....',
                benar: 'Bait',
                salah: ['Paragraf', 'Judul', 'Kalimat majemuk'],
                pembahasan: 'Puisi tersusun atas bait, dan tiap bait terdiri atas beberapa larik (baris).',
                level: 'mudah',
              },
            ],
          },
        ],
      },
      {
        babNo: 7,
        babJudul: 'Asal-Usul',
        ikon: 'book',
        halaman: '151–174',
        verifikasi: true,
        deskripsi: 'Memahami rima lagu/puisi, konjungsi antarkalimat, dan menulis cerita asal-usul keluarga/daerah.',
        subBab: [
          {
            subBabNo: 1,
            subBabJudul: 'Rima dalam Lagu dan Syair',
            halaman: '151–162',
            cp: 'Peserta didik mengidentifikasi bunyi akhir (rima) dalam lagu, pantun, dan puisi.',
            atp: 'Menentukan pola rima a-a-a-a dan a-b-a-b pada teks syair, pantun, atau lagu anak.',
            pemantik: [
              'Pernahkah kamu menyanyikan lagu "Nenek Moyangku Seorang Pelaut"?',
              'Mengapa pantun dan lagu terdengar merdu saat diucapkan?',
            ],
            pengertian: 'Rima adalah pengulangan bunyi yang berselang atau sama di akhir baris (larik) pada puisi, pantun, syair, maupun lirik lagu sehingga terdengar merdu dan berirama.',
            contoh: [
              'Pola rima sama (a-a-a-a): akhir baris berbunyi -ku, -ku, -ku, -ku.',
              'Pola rima silang (a-b-a-b) pada pantun: "Jalan-jalan ke Kota Sidoarjo / Membeli bandeng dan juga roti / Ayo belajar janganlah bodoh / Agar tercapai cita di hati." (o-i-o-i).',
              'Lagu "Nenek Moyangku" ciptaan Ibu Sud menceritakan keberanian pelaut Nusantara.',
              'Pasangan kata berima sama: laut–pelaut, layar–debur/badai, biru–rindu.',
            ],
            kosakata: [
              ['Rima', 'Persamaan bunyi di akhir baris puisi, pantun, atau lagu', 'Rima membuat pantun mudah dihafalkan.'],
              ['Pantun', 'Puisi lama 4 baris bersajak a-b-a-b (2 sampiran, 2 isi)', 'Kami berbalas pantun tentang kerukunan.'],
              ['Syair', 'Puisi lama 4 baris bersajak a-a-a-a yang semuanya berupa isi', 'Syair nasihat itu berakhir dengan bunyi yang sama.'],
              ['Sampiran', 'Baris 1 dan 2 pantun sebagai pengantar bunyi/rima', 'Sampiran pantun biasanya bertema alam atau kegiatan.'],
              ['Nenek Moyang', 'Leluhur atau generasi terdahulu suatu bangsa atau keluarga', 'Nenek moyang bangsa Indonesia dikenal tangguh melaut.'],
            ],
            penjelasan: [
              {
                subjudul: 'Mengenal Pola Rima',
                paragraf: [
                  'Untuk menentukan rima, perhatikan suku kata terakhir di setiap baris! Jika bunyi akhirnya sama semua disebut rima terus (a-a-a-a). Jika baris 1 sama dengan baris 3 dan baris 2 sama dengan baris 4 disebut rima silang (a-b-a-b).',
                  'Ada juga rima pasangan (a-a-b-b) dan rima peluk (a-b-b-a).',
                ],
              },
            ],
            tabel: {
              judul: 'Jenis Pola Rima Sederhana',
              kolom: ['Nama Pola Rima', 'Kode Pola', 'Contoh Bunyi Akhir Baris 1–4'],
              baris: [
                ['Rima terus (sama)', 'a-a-a-a', '-an, -an, -an, -an'],
                ['Rima silang', 'a-b-a-b', '-ra, -ti, -ra, -ti'],
                ['Rima pasangan', 'a-a-b-b', '-ku, -ku, -mu, -mu'],
                ['Rima peluk', 'a-b-b-a', '-la, -ri, -ri, -la'],
              ],
            },
            hafalkan: [
              'Rima adalah persamaan bunyi pada akhir larik puisi, pantun, syair, atau lagu.',
              'Pantun memiliki 4 baris dengan pola rima silang (a-b-a-b).',
              'Baris 1–2 pantun disebut sampiran; baris 3–4 disebut isi.',
              'Syair memiliki 4 baris dengan pola rima terus (a-a-a-a) dan semua baris adalah isi.',
              'Lagu "Nenek Moyangku Seorang Pelaut" diciptakan oleh Ibu Sud.',
              'Kata berima memiliki bunyi vokal/suku kata akhir yang mirip (contoh: padi–jadi).',
            ],
            tahukahKamu: 'Pantun Indonesia telah diakui UNESCO sebagai Warisan Budaya Takbenda Kemanusiaan sejak tahun 2020!',
            rangkuman: [
              'Rima menciptakan keindahan bunyi pada puisi, pantun, syair, dan lagu.',
              'Pola rima ditentukan dengan mencermati bunyi suku kata terakhir tiap baris.',
            ],
            extraPg: [
              {
                soal: 'Sebuah puisi 4 baris memiliki akhir kata: pagi – cerah – berbagi – ramah. Pola rimanya adalah ....',
                benar: 'a-b-a-b (rima silang)',
                salah: ['a-a-a-a (rima terus)', 'a-a-b-b (rima pasangan)', 'a-b-b-a (rima peluk)'],
                pembahasan: 'Baris 1 (pagi) berima dengan baris 3 (berbagi); baris 2 (cerah) berima dengan baris 4 (ramah).',
                level: 'sedang',
              },
            ],
          },
          {
            subBabNo: 2,
            subBabJudul: 'Konjungsi Antarkalimat dan Cerita Asal-Usul',
            halaman: '163–174',
            cp: 'Peserta didik menggunakan konjungsi antarkalimat dengan tepat dalam paragraf narasi.',
            atp: 'Memilih konjungsi antarkalimat yang tepat dan menyertakan tanda koma sesudahnya.',
            pemantik: [
              'Dari daerah mana asal kakek dan nenekmu?',
              'Mengapa dua kalimat dalam paragraf perlu disambungkan dengan kata penghubung?',
            ],
            pengertian: 'Konjungsi antarkalimat adalah kata penghubung yang terletak di awal kalimat baru untuk menghubungkan makna dengan kalimat sebelumnya, dan selalu diikuti tanda koma (,).',
            contoh: [
              'Oleh karena itu, kita wajib menjaga kelestarian Candi Pari.',
              'Akan tetapi, perjalanan ke tambak tetap dilanjutkan meski mendung.',
              'Setelah itu, ibu meniriskan kerupuk udang yang sudah matang.',
              'Selain itu, Sidoarjo juga terkenal dengan kerajinan kulit di Tanggulangin.',
            ],
            kosakata: [
              ['Konjungsi', 'Kata penghubung antarkata, antarklausa, atau antarkalimat', '"Namun," adalah contoh konjungsi antarkalimat.'],
              ['Akibat', 'Hasil yang timbul karena suatu sebab', '"Oleh karena itu," menyatakan hubungan sebab-akibat.'],
              ['Pertentangan', 'Makna yang berlawanan dengan kalimat sebelumnya', '"Akan tetapi," menunjukkan pertentangan.'],
              ['Silsilah', 'Bagan asal-usul keturunan suatu keluarga', 'Kami membuat bagan silsilah keluarga mulai dari kakek.'],
              ['Tanda Koma (,)', 'Tanda baca jeda singkat yang wajib dipasang setelah konjungsi antarkalimat', 'Jangan lupa tanda koma setelah kata "Namun".'],
            ],
            penjelasan: [
              {
                subjudul: 'Aturan Penulisan Konjungsi Antarkalimat',
                paragraf: [
                  'Karena berada di awal kalimat, huruf pertama konjungsi antarkalimat wajib ditulis kapital, dan tepat setelah konjungsi diberi tanda koma (,).',
                  'Pilih konjungsi sesuai maknanya: pertentangan (Namun, Akan tetapi), urutan waktu (Setelah itu, Kemudian), penambahan (Selain itu), atau akibat (Oleh karena itu, Jadi).',
                ],
              },
            ],
            tabel: {
              judul: 'Jenis Konjungsi Antarkalimat',
              kolom: ['Makna Hubungan', 'Contoh Konjungsi', 'Contoh Kalimat'],
              baris: [
                ['Pertentangan', 'Namun, / Akan tetapi,', 'Bima lelah. Namun, ia tetap menyelesaikan PR.'],
                ['Urutan waktu', 'Setelah itu, / Selanjutnya,', 'Cuci beras dahulu. Setelah itu, masak di penanak nasi.'],
                ['Sebab-akibat', 'Oleh karena itu, / Jadi,', 'Hujan deras turun. Oleh karena itu, jalanan licin.'],
                ['Penambahan', 'Selain itu, / Bahkan,', 'Rara pandai melukis. Selain itu, ia ramah.'],
              ],
            },
            hafalkan: [
              'Konjungsi antarkalimat berada di awal kalimat dan diikuti tanda koma (,).',
              'Huruf pertama konjungsi antarkalimat ditulis kapital.',
              'Konjungsi pertentangan: Namun, Akan tetapi, Meskipun demikian.',
              'Konjungsi sebab-akibat: Oleh karena itu, Jadi, Dengan demikian.',
              'Konjungsi penambahan: Selain itu, Tambahan pula.',
              'Konjungsi urutan waktu: Setelah itu, Selanjutnya, Kemudian.',
            ],
            tahukahKamu: 'Banyak kata serapan dalam Bahasa Indonesia berasal dari berbagai bahasa dunia karena nenek moyang kita aktif berdagang di jalur maritim!',
            rangkuman: [
              'Konjungsi antarkalimat membuat paragraf mengalir runtut dan mudah dipahami.',
              'Selalu tulis huruf kapital di awal dan tanda koma setelah konjungsi antarkalimat.',
            ],
            extraPg: [
              {
                soal: 'Penulisan konjungsi antarkalimat yang paling tepat di bawah ini adalah ....',
                benar: 'Halaman sekolah kotor. Oleh karena itu, kami bergotong royong membersihkannya.',
                salah: [
                  'Halaman sekolah kotor. oleh karena itu kami bergotong royong membersihkannya.',
                  'Halaman sekolah kotor. Oleh karena itu kami bergotong royong membersihkannya.',
                  'Halaman sekolah kotor, Oleh karena itu, kami bergotong royong membersihkannya.',
                ],
                pembahasan: 'Konjungsi antarkalimat diawali huruf kapital setelah titik dan diikuti tanda koma.',
                level: 'sedang',
              },
            ],
          },
        ],
      },
      {
        babNo: 8,
        babJudul: 'Sehatlah Ragaku',
        ikon: 'heart',
        halaman: '175–202',
        verifikasi: true,
        deskripsi: 'Teks informasi kesehatan, membedakan fakta dan opini, serta paragraf deduktif, induktif, dan campuran.',
        subBab: [
          {
            subBabNo: 1,
            subBabJudul: 'Membedakan Fakta dan Opini dalam Teks Kesehatan',
            halaman: '175–188',
            cp: 'Peserta didik membedakan informasi yang bersifat fakta dan opini pada teks informasi.',
            atp: 'Mengidentifikasi ciri-ciri kalimat fakta dan kalimat opini tentang hidup sehat.',
            pemantik: [
              'Berapa gelas air putih yang kamu minum setiap hari?',
              'Jika ada berita bahwa suatu minuman "paling enak sedunia", apakah itu fakta atau pendapat?',
            ],
            pengertian: 'Fakta adalah pernyataan yang benar-benar terjadi, pasti, dan dapat dibuktikan kebenarannya. Opini adalah pendapat, pikiran, atau penilaian seseorang yang kebenarannya belum tentu sama bagi orang lain.',
            bacaanInti: {
              judul: 'Air Putih dan Ikan Bandeng untuk Anak Hebat',
              teks: 'Tubuh manusia memerlukan sedikitnya 6–8 gelas air putih per hari agar tidak terkena dehidrasi, terutama saat cuaca terik di Sidoarjo. Selain minum cukup, ikan bandeng tambak mengandung protein tinggi yang membantu pertumbuhan tulang. Menurut Nanda, olahan otak-otak bandeng jauh lebih nikmat disantap selagi hangat bersama keluarga.',
            },
            contoh: [
              'Fakta: Tubuh manusia memerlukan air putih agar tidak mengalami dehidrasi.',
              'Fakta: Ikan bandeng mengandung protein yang baik untuk pertumbuhan anak.',
              'Opini: Menurutku, jus mangga adalah minuman yang paling segar di siang hari.',
              'Opini: Sebaiknya semua siswa membawa botol minum berwarna biru.',
            ],
            kosakata: [
              ['Fakta', 'Kenyataan yang benar terjadi dan bisa dibuktikan dengan data', 'Indonesia merdeka 17 Agustus 1945 adalah fakta.'],
              ['Opini', 'Pendapat atau anggapan pribadi seseorang', 'Kalimat "menurutku" biasanya menandakan opini.'],
              ['Dehidrasi', 'Kondisi tubuh kekurangan cairan', 'Kurang minum saat cuaca panas di Sidoarjo memicu dehidrasi.'],
              ['Gizi Seimbang', 'Susunan asupan zat makanan yang beragam dan cukup bagi pertumbuhan tubuh', 'Sayur, buah, dan ikan bandeng kaya akan gizi seimbang.'],
              ['Objektif', 'Berdasarkan kenyataan tanpa dipengaruhi perasaan pribadi', 'Kalimat fakta bersifat objektif.'],
            ],
            penjelasan: [
              {
                subjudul: 'Cara Cepat Mengenali Fakta dan Opini',
                paragraf: [
                  'Saat membaca artikel kesehatan tentang pentingnya minum air putih dan makan bergizi seimbang, kita harus pandai memilah antara fakta dan opini. Fakta memuat data akurat (angka, tanggal, tempat, hasil pengamatan) dan dapat dibuktikan kebenarannya oleh siapa saja.',
                  'Sebaliknya, opini berisi pendapat, anjuran, atau penilaian pribadi yang sering ditandai kata sifat relatif atau penanda pendapat seperti: menurutku, sebaiknya, mungkin, kira-kira, paling enak, atau sangat bagus.',
                ],
                latihanSingkat: {
                  pertanyaan: 'Kalimat "Sebanyak 6–8 gelas air putih membantu mencegah dehidrasi" termasuk fakta atau opini?',
                  jawaban: 'Fakta, karena berdasarkan anjuran kesehatan yang jelas dan dapat dibuktikan.',
                },
              },
            ],
            tabel: {
              judul: 'Perbedaan Fakta dan Opini',
              kolom: ['Ciri', 'Fakta', 'Opini'],
              baris: [
                ['Sifat', 'Objektif (sama bagi semua orang)', 'Subjektif (tergantung orangnya)'],
                ['Pembuktian', 'Dapat dibuktikan kebenarannya', 'Belum tentu dapat dibuktikan'],
                ['Kata penanda', 'Angka pasti, tanggal, hasil ukur', 'Menurut saya, sebaiknya, mungkin, paling'],
                ['Contoh', 'Air mendidih pada suhu 100°C.', 'Mandi air hangat terasa paling nyaman.'],
              ],
            },
            hafalkan: [
              'Fakta adalah hal yang benar-benar terjadi dan dapat dibuktikan kebenarannya.',
              'Opini adalah pendapat, saran, atau penilaian pribadi seseorang.',
              'Fakta bersifat objektif dan sering memuat angka, waktu, atau tempat yang pasti.',
              'Opini bersifat subjektif dan memakai kata: menurutku, sebaiknya, mungkin, paling, kira-kira.',
              'Tubuh anak membutuhkan sekitar 6–8 gelas air putih sehari agar tidak dehidrasi.',
              'Kita harus selalu memeriksa fakta sebelum mempercayai informasi kesehatan.',
            ],
            tahukahKamu: 'Sekitar 60–70% bagian tubuh manusia terdiri atas air, sehingga kekurangan air sedikit saja bisa membuat kita sulit berkonsentrasi belajar!',
            rangkuman: [
              'Fakta berbasis kenyataan dan bukti; opini berbasis pendapat pribadi.',
              'Keterampilan membedakan fakta dan opini melindungi kita dari berita bohong (hoaks).',
            ],
            extraPg: [
              {
                soal: 'Manakah pernyataan di bawah ini yang merupakan kalimat OPINI?',
                benar: 'Menurut Edo, pepes bandeng buatan ibu adalah lauk paling lezat.',
                salah: [
                  'Demam berdarah ditularkan oleh nyamuk Aedes aegypti.',
                  'Suhu tubuh normal manusia berkisar 36,5°C–37,5°C.',
                  'Pemeriksaan kesehatan kelas 4 dilaksanakan hari Selasa.',
                ],
                pembahasan: 'Kata "Menurut Edo" dan "paling lezat" menunjukkan penilaian pribadi (opini).',
                level: 'mudah',
              },
            ],
          },
          {
            subBabNo: 2,
            subBabJudul: 'Paragraf Deduktif, Induktif, dan Campuran',
            halaman: '189–202',
            cp: 'Peserta didik menentukan ide pokok dan jenis paragraf berdasarkan letak kalimat utamanya.',
            atp: 'Membedakan paragraf deduktif, induktif, dan campuran dalam teks bacaan.',
            pemantik: [
              'Di bagian mana biasanya letak kalimat terpenting dalam sebuah paragraf?',
              'Bagaimana cara membedakan kalimat utama dan kalimat penjelas?',
            ],
            pengertian: 'Berdasarkan letak kalimat utamanya, paragraf dibedakan menjadi tiga: paragraf deduktif (kalimat utama di awal), paragraf induktif (kalimat utama di akhir), dan paragraf campuran (kalimat utama di awal dan ditegaskan kembali di akhir).',
            bacaanInti: {
              judul: 'Trik Cepat Deduktif vs Induktif: DE-pan vs IN-duk Akhir',
              teks: 'Cukup ingat dua kode singkat ini! DEDUKTIF = DEpan (kalimat utama di awal paragraf, pola Umum → Khusus). INDUKTIF = INduk di akhir (kalimat utama berada di akhir sebagai kesimpulan dengan kata "Jadi," atau "Oleh karena itu,", pola Khusus → Umum). Jika awal dan akhir sama-sama menegaskan ide pokok, disebut paragraf CAMPURAN.',
            },
            contoh: [
              'Deduktif: "Olahraga pagi sangat menyehatkan. Tubuh menjadi bugar. Pikiran pun terasa segar."',
              'Induktif: "Sayur mengandung vitamin. Ikan kaya protein. Oleh karena itu, makanlah gizi seimbang."',
              'Campuran: "Membaca buku banyak manfaatnya. Wawasan bertambah luas. Jadi, rajin membaca sangat berguna."',
              'Cara mengingat mudah: De = Depan (awal), In = Induk di akhir.',
            ],
            kosakata: [
              ['Kalimat Utama', 'Kalimat yang memuat gagasan pokok dalam sebuah paragraf', 'Satu paragraf memiliki satu gagasan pokok.'],
              ['Kalimat Penjelas', 'Kalimat yang mendukung atau merinci kalimat utama', 'Kalimat penjelas berisi contoh, alasan, atau rincian.'],
              ['Paragraf Deduktif', 'Paragraf dengan kalimat utama terletak di awal paragraf', 'Paragraf deduktif bergerak dari umum ke khusus.'],
              ['Paragraf Induktif', 'Paragraf dengan kalimat utama terletak di akhir paragraf', 'Paragraf induktif sering diakhiri kata "jadi" atau "oleh karena itu".'],
              ['Paragraf Campuran', 'Paragraf dengan kalimat utama di awal dan diulang/ditegaskan di akhir', 'Kalimat penutup menegaskan kembali kalimat pertama.'],
            ],
            penjelasan: [
              {
                subjudul: 'Tips Cepat Menentukan Jenis Paragraf',
                paragraf: [
                  'Bacalah kalimat pertama dan kalimat terakhir terlebih dahulu! Jika kalimat terakhir berisi kesimpulan dengan kata "Jadi,", "Oleh karena itu,", atau "Dengan demikian,", periksa apakah kalimat pertama bersifat khusus (induktif) atau juga umum (campuran).',
                ],
              },
            ],
            tabel: {
              judul: 'Tiga Jenis Paragraf Berdasarkan Letak Kalimat Utama',
              kolom: ['Jenis Paragraf', 'Letak Kalimat Utama', 'Pola Pengembangan'],
              baris: [
                ['Deduktif', 'Awal paragraf (Depan)', 'Umum → Khusus'],
                ['Induktif', 'Akhir paragraf (Belakang)', 'Khusus → Umum (kesimpulan)'],
                ['Campuran', 'Awal dan Akhir paragraf', 'Umum → Khusus → Umum'],
              ],
            },
            hafalkan: [
              'Ide pokok (gagasan utama) berada di dalam kalimat utama.',
              'Kalimat penjelas berfungsi menjelaskan dan merinci kalimat utama.',
              'Paragraf DEDUKTIF: kalimat utama di AWAL paragraf (pola umum–khusus).',
              'Paragraf INDUKTIF: kalimat utama di AKHIR paragraf (pola khusus–umum).',
              'Paragraf CAMPURAN: kalimat utama di AWAL dan ditegaskan kembali di AKHIR.',
              'Paragraf induktif sering ditandai kata simpulan: Jadi, Oleh karena itu, Maka.',
            ],
            tahukahKamu: 'Dalam surat kabar dan buku pelajaran, paragraf deduktif paling sering dipakai karena pembaca bisa langsung menangkap inti bacaan sejak kalimat pertama.',
            rangkuman: [
              'Letak kalimat utama menentukan jenis paragraf: deduktif, induktif, atau campuran.',
              'Menemukan kalimat utama membantu kita meringkas bacaan dengan cepat.',
            ],
            extraPg: [
              {
                soal: 'Bacalah: "Mencuci tangan membunuh kuman. Menggosok gigi mencegah gigi berlubang. Mandi dua kali membuat badan segar. Oleh karena itu, menjaga kebersihan diri sangat penting." Paragraf tersebut berjenis ....',
                benar: 'Induktif',
                salah: ['Deduktif', 'Campuran', 'Ineratif'],
                pembahasan: 'Kalimat utamanya berada di akhir sebagai kesimpulan ("Oleh karena itu, menjaga kebersihan diri sangat penting.").',
                level: 'sedang',
              },
            ],
          },
        ],
      },
    ],
  },
];
