import { IMG } from './helpers.mjs';

export const SUBJECTS_PART_4 = [
  // =========================================================================
  // 10. MUATAN LOKAL BTQ (BACA TULIS AL-QUR'AN) — 4 BAB, 8 SUB BAB (Sidoarjo)
  // =========================================================================
  {
    slug: 'btq',
    nama: 'Baca Tulis Al-Qur’an (BTQ)',
    namaPendek: 'BTQ',
    ikon: 'book-open',
    warnaBlok: '#0F766E',
    warnaAksen: '#115E59',
    agama: 'islam',
    defaultImg: IMG.btqMengaji,
    deskripsi: 'Mulok BTQ SD/MI Sidoarjo Semester Genap: Hukum Nun Sukun & Tanwin, Hukum Mim Sukun, Qalqalah & Tanda Waqaf, serta Kaidah Menulis & Menyambung Huruf Al-Qur’an.',
    bukuUtama: 'Buku Panduan Muatan Lokal Baca Tulis Al-Qur’an (BTQ) SD/MI Kelas IV Semester Genap',
    penulisBuku: 'Tim Penyusun KKG PAI & Guru BTQ Kabupaten Sidoarjo',
    penerbitBuku: 'Dinas Pendidikan & KKG Sidoarjo · Modul SIBER',
    tahunBuku: 2024,
    bab: [
      {
        babNo: 1,
        babJudul: 'Hukum Bacaan Nun Sukun (نْ) dan Tanwin (ـً ـٍ ـٌ)',
        ikon: 'book',
        halaman: '1–24',
        verifikasi: true,
        deskripsi: 'Mengenal serta membedakan Izhar Halqi, Iqlab, Idgham Bighunnah, Idgham Bilaghunnah, dan Ikhfa Haqiqi dengan bacaan tartil.',
        subBab: [
          {
            subBabNo: 1,
            subBabJudul: 'Hukum Bacaan Izhar Halqi dan Iqlab',
            gambarFile: IMG.btqMengaji,
            halaman: '1–12',
            cp: 'Peserta didik mampu membaca ayat Al-Qur’an yang mengandung hukum bacaan Izhar Halqi dan Iqlab secara tepat dan tartil.',
            atp: 'Menyebutkan pengertian, jumlah huruf, cara membaca, dan contoh Izhar Halqi serta Iqlab.',
            pemantik: [
              'Saat mengaji di TPQ Porong, mengapa bunyi "n" pada kata "min khaufin" terdengar sangat jelas, sedangkan pada "min ba’di" terdengar seperti huruf "m"?',
              'Apa perbedaan huruf Izhar Halqi yang keluar dari tenggorokan dengan huruf Iqlab?',
            ],
            pengertian: 'Izhar Halqi adalah hukum bacaan apabila nun sukun (نْ) atau tanwin (ـً ـٍ ـٌ) bertemu salah satu dari 6 huruf tenggorokan (ا ح خ ع غ هـ), dibaca jelas tanpa dengung. Iqlab adalah apabila nun sukun atau tanwin bertemu huruf Ba (ب), dibaca dengan mengubah bunyi "n" menjadi bunyi "m" disertai dengung 2 harakat.',
            bacaanInti: {
              judul: 'Catatan Kilat BTQ: Rumus Tenggorokan & Bibir',
              teks: 'Di TPQ Baitul Muttaqin Porong, Ustazah Nadia mengajarkan cara cepat menghafal tajwid. Jika nun sukun atau tanwin bertemu huruf tenggorokan (Alif, Ha, Kha, Ain, Ghain, Ha besar), suara "n" wajib dibaca JELAS dan terang—itulah Izhar Halqi. Namun jika nun sukun atau tanwin bertemu satu-satunya huruf Ba (ب), kedua bibir dirapatkan lembut sehingga bunyi "n" berubah menjadi "m" mendengung 2 ketukan—itulah Iqlab.',
            },
            contoh: [
              'Izhar Halqi (نْ + خ): مَنْ خَافَ (man khaafa — huruf "n" dibaca jelas tanpa dengung).',
              'Izhar Halqi (tanwin + ع): سَمِيْعٌ عَلِيْمٌ (samii’un ‘aliim — tanwin dibaca jelas).',
              'Iqlab (نْ + ب): مِنْ بَعْدِ (mim ba’di — bunyi "n" berubah jadi "m" mendengung).',
              'Iqlab (tanwin + ب): سَمِيْعٌ بَصِيْرٌ (samii’um bashiir — tanwin berubah jadi bunyi "m").',
            ],
            kosakata: [
              ['Nun Sukun (نْ)', 'Huruf nun yang berharakat mati/sukun', 'Hukum tajwid ini berlaku saat nun sukun bertemu huruf hijaiyah.'],
              ['Tanwin (ـً ـٍ ـٌ)', 'Baris dua (fathatain, kasratain, dammatain) yang berbunyi akhiran "n"', 'Tanwin mengikuti hukum bacaan yang sama dengan nun sukun.'],
              ['Izhar Halqi', 'Membaca bunyi nun sukun/tanwin dengan jelas dan terang (halqi = tenggorokan)', 'Huruf Izhar Halqi berjumlah enam: ا ح خ ع غ هـ.'],
              ['Iqlab', 'Mengubah bunyi nun sukun/tanwin menjadi bunyi "mim" mendengung', 'Huruf Iqlab hanya ada satu, yaitu Ba (ب).'],
              ['Ghunnah', 'Suara dengung yang keluar dari pangkal hidung selama 2 harakat', 'Bacaan Iqlab disertai suara ghunnah yang lembut.'],
            ],
            penjelasan: [
              {
                subjudul: 'Cara Cepat Ingat: Izhar Halqi vs Iqlab',
                paragraf: [
                  '1) IZHAR HALQI = JELAS. Ada 6 huruf tenggorokan: ا (Alif/Hamzah), ح (Ha kecil), خ (Kha), ع (‘Ain), غ (Ghain), هـ (Ha besar). Cara baca: Jelas, tidak boleh mendengung, tidak boleh memantul.',
                  '2) IQLAB = BALIK/UBAH JADI MIM. Hurufnya cuma 1: ب (Ba). Dalam mushaf Al-Qur’an standar, di atas nun sukun atau sebelah tanwin biasanya diberi huruf mim kecil (م) sebagai penanda.',
                ],
                poin: [
                  'Izhar = jelas; Halqi = tenggorokan (6 huruf).',
                  'Iqlab = mengganti bunyi N → M disertai dengung (hanya huruf ب).',
                ],
                latihanSingkat: {
                  pertanyaan: 'Pada lafal Q.S. Al-Bayyinah ayat 4 terdapat kata مِنْ بَعْدِ (min ba’di). Bagaimana cara membacanya yang benar?',
                  jawaban: 'Dibaca "mim ba’di" dengan merapatkan bibir dan mendengung 2 harakat karena nun sukun bertemu Ba (Iqlab).',
                },
              },
            ],
            tabel: {
              judul: 'Ringkasan Hukum Izhar Halqi dan Iqlab',
              kolom: ['Hukum Bacaan', 'Huruf Pertemuan', 'Cara Membaca & Contoh'],
              baris: [
                ['Izhar Halqi (6 huruf)', 'ا ح خ ع غ هـ', 'Dibaca JELAS tanpa dengung — مَنْ أَعْطَى / مِنْ خَوْفٍ'],
                ['Iqlab (1 huruf)', 'ب (Ba)', 'Bunyi "n" diubah jadi "m" + dengung 2 ketukan — مِنْ بَعْدِ'],
                ['Ciri di Mushaf', 'Iqlab bertanda mim kecil (م)', 'Tanda م kecil membantu siswa mengenali Iqlab'],
              ],
            },
            hafalkan: [
              'Izhar artinya jelas; Halqi artinya tenggorokan.',
              'Huruf Izhar Halqi berjumlah 6: Alif (ا), Ha kecil (ح), Kha (خ), Ain (ع), Ghain (غ), Ha besar (هـ).',
              'Cara membaca Izhar Halqi adalah terang dan jelas tanpa dengung.',
              'Iqlab artinya membalik/mengubah bunyi nun sukun atau tanwin menjadi bunyi "mim" (m).',
              'Huruf Iqlab hanya 1, yaitu Ba (ب).',
              'Bacaan Iqlab dibaca mendengung (ghunnah) selama 2 harakat dengan bibir tertutup rapat.',
            ],
            tahukahKamu: 'Istilah "Halqi" berasal dari kata bahasa Arab "Al-Halq" yang artinya tenggorokan, karena keenam huruf Izhar memang keluar dari tenggorokan!',
            rangkuman: [
              'Izhar Halqi (6 huruf tenggorokan) dibaca jelas tanpa dengung.',
              'Iqlab (1 huruf: Ba) mengubah bunyi nun/tanwin menjadi "m" mendengung.',
            ],
            extraPg: [
              {
                bacaan: {
                  judul: 'Petikan Catatan Tajwid TPQ Porong',
                  teks: 'Dalam Q.S. Quraisy ayat 4 terdapat potongan ayat "wa aamanahum min khauf" (وَاٰمَنَهُمْ مِّنْ خَوْفٍ). Pada lafal "min khauf", huruf nun sukun (نْ) bertemu huruf Kha (خ).',
                },
                soal: 'Berdasarkan petikan di atas, hukum bacaan pada lafal "min khauf" (مِنْ خَوْفٍ) adalah ....',
                benar: 'Izhar Halqi (dibaca jelas)',
                salah: ['Iqlab', 'Idgham Bighunnah', 'Qalqalah Kubra'],
                pembahasan: 'Nun sukun bertemu huruf Kha (خ), salah satu dari 6 huruf tenggorokan Izhar Halqi.',
                level: 'mudah',
              },
              {
                soal: 'Lafal "samii’un bashiirun" (سَمِيْعٌ بَصِيْرٌ) mengandung hukum bacaan Iqlab sehingga cara membacanya yang tepat adalah ....',
                benar: 'Samii’um bashiirun (dengan dengung)',
                salah: [
                  'Samii’un bashiirun (tanpa dengung)',
                  'Samii’ub bashiirun (dipantulkan)',
                  'Samii’ul bashiirun (lebur ke lam)',
                ],
                pembahasan: 'Tanwin bertemu huruf Ba (ب) dibaca Iqlab: bunyi tanwin diubah menjadi "m" mendengung 2 harakat.',
                level: 'sedang',
              },
            ],
          },
          {
            subBabNo: 2,
            subBabJudul: 'Idgham Bighunnah, Idgham Bilaghunnah, dan Ikhfa Haqiqi',
            gambarFile: IMG.btqMengaji,
            halaman: '13–24',
            cp: 'Peserta didik memahami perbedaan Idgham Bighunnah, Idgham Bilaghunnah, dan Ikhfa Haqiqi dalam Al-Qur’an.',
            atp: 'Mengelompokkan huruf Idgham (ي ن م و dan ل ر) serta 15 huruf Ikhfa Haqiqi dengan contoh lafal.',
            pemantik: [
              'Apa maksud kalimat "Yanmu" dan "Laa Ra" saat ustaz menjelaskan hukum Idgham?',
              'Mengapa jumlah huruf Ikhfa Haqiqi paling banyak di antara semua hukum nun sukun?',
            ],
            pengertian: 'Idgham adalah memasukkan bunyi nun sukun atau tanwin ke huruf sesudahnya: Idgham Bighunnah (dengan dengung, huruf ي ن م و) dan Idgham Bilaghunnah (tanpa dengung, huruf ل ر). Ikhfa Haqiqi adalah menyamarkan bunyi nun sukun/tanwin disertai dengung 2 harakat saat bertemu 15 huruf sisa selain Izhar, Idgham, dan Iqlab.',
            bacaanInti: {
              judul: 'Trik Menghafal 4+2+15 Huruf Tajwid',
              teks: 'Hafalkan dengan singkatan super cepat: Idgham Bighunnah ada 4 huruf disingkat "YANMU" (ي ن م و = Ya, Nun, Mim, Wau) yang dibaca lebur mendengung. Idgham Bilaghunnah ada 2 huruf yaitu Lam dan Ra (ل ر) dibaca lebur TANPA dengung. Sisanya sebanyak 15 huruf (ت ث ج د ذ ز س ش ص ض ط ظ ف ق ك) masuk ke Ikhfa Haqiqi yang dibaca SAMAR antara "n" dan "ng" sambil mendengung!',
            },
            contoh: [
              'Idgham Bighunnah (نْ + ي): مَنْ يَعْمَلْ (may-ya’mal — lebur + dengung 2 harakat).',
              'Idgham Bilaghunnah (نْ + ر): مِنْ رَبِّهِمْ (mir-robbihim — lebur tanpa dengung).',
              'Ikhfa Haqiqi (نْ + ش): مِنْ شَرِّ (ming-syarri — samar + dengung).',
              'Ikhfa Haqiqi (نْ + ك): مِنْكُمْ (ming-kum — dibaca samar mengarah ke huruf Kaf).',
            ],
            kosakata: [
              ['Idgham Bighunnah', 'Meleburkan nun/tanwin ke huruf ي ن م و disertai dengung 2 harakat', 'Rumus cepat huruf Idgham Bighunnah adalah YANMU.'],
              ['Idgham Bilaghunnah', 'Meleburkan nun/tanwin ke huruf ل atau ر tanpa dengung', 'Lafal "mir-robbihim" adalah contoh Idgham Bilaghunnah.'],
              ['Ikhfa Haqiqi', 'Menyamarkan bunyi nun sukun/tanwin menuju makhraj 15 huruf Ikhfa', 'Ikhfa Haqiqi dibaca samar-samar dan berdengung.'],
              ['Makhraj', 'Tempat keluarnya huruf hijaiyah saat dilafalkan', 'Bunyi samar Ikhfa menyesuaikan makhraj huruf sesudahnya.'],
              ['Tartil', 'Membaca Al-Qur’an perlahan, jelas makhraj dan tajwidnya', 'Membaca Al-Qur’an dengan tartil bernilai pahala besar.'],
            ],
            penjelasan: [
              {
                subjudul: 'Cara Cepat Ingat Pembagian 28 Huruf (Setelah Nun/Tanwin)',
                paragraf: [
                  'Total huruf hijaiyah setelah nun sukun/tanwin terbagi rapi: Izhar Halqi = 6 huruf (ا ح خ ع غ هـ); Idgham Bighunnah = 4 huruf (ي ن م و); Idgham Bilaghunnah = 2 huruf (ل ر); Iqlab = 1 huruf (ب); Ikhfa Haqiqi = 15 huruf sisanya (ت ث ج د ذ ز س ش ص ض ط ظ ف ق ك).',
                  'Pengecualian khusus: jika nun sukun bertemu ي atau و dalam SATU KATA (seperti الدُّنْيَا ad-dunya, بُنْيَانٌ bunyaanun), dibaca jelas (Izhar Wajib/Mutlaq), tidak dilebur!',
                ],
                latihanSingkat: {
                  pertanyaan: 'Di dalam Q.S. Al-Falaq ayat 2 ada lafal مِنْ شَرِّ مَا خَلَقَ. Hukum bacaan apa yang terjadi pada نْ bertemu ش?',
                  jawaban: 'Ikhfa Haqiqi, karena huruf Syin (ش) termasuk 15 huruf Ikhfa sehingga dibaca samar mendengung ("ming syarri").',
                },
              },
            ],
            tabel: {
              judul: 'Perbandingan Idgham Bighunnah, Bilaghunnah, dan Ikhfa Haqiqi',
              kolom: ['Hukum Bacaan', 'Huruf Pertemuan', 'Cara Membaca'],
              baris: [
                ['Idgham Bighunnah (4)', 'ي ن م و (YANMU)', 'Lebur ke huruf depan + DENGUNG 2 harakat'],
                ['Idgham Bilaghunnah (2)', 'ل dan ر (Lam, Ra)', 'Lebur ke huruf depan TANPA dengung'],
                ['Ikhfa Haqiqi (15)', 'ت ث ج د ذ ز س ش ص ض ط ظ ف ق ك', 'SAMAR + dengung 2 harakat'],
              ],
            },
            hafalkan: [
              'Idgham artinya memasukkan/meleburkan; Bighunnah artinya dengan dengung.',
              'Huruf Idgham Bighunnah ada 4: Ya (ي), Nun (ن), Mim (م), Wau (و) — singkat: YANMU.',
              'Huruf Idgham Bilaghunnah ada 2: Lam (ل) dan Ra (ر), dibaca lebur TANPA dengung.',
              'Ikhfa Haqiqi artinya samar-samar, berlaku bila bertemu 15 huruf Ikhfa.',
              'Ikhfa dibaca samar disertai dengung 2 harakat (seperti bunyi "ng" lembut menuju huruf berikutnya).',
              'Jika nun sukun + Ya/Wau dalam satu kata (contoh: الدُّنْيَا), dibaca jelas (Izhar Wajib).',
            ],
            tahukahKamu: 'Penjumlahan huruf hukum nun sukun dan tanwin sangat pas: 6 (Izhar) + 4 (Idgham Bighunnah) + 2 (Idgham Bilaghunnah) + 1 (Iqlab) + 15 (Ikhfa) = 28 huruf!',
            rangkuman: [
              'Idgham Bighunnah (ي ن م و) dibaca lebur berdengung; Bilaghunnah (ل ر) lebur tanpa dengung.',
              'Ikhfa Haqiqi (15 huruf) dibaca samar disertai dengung 2 harakat.',
            ],
            extraPg: [
              {
                soal: 'Pada lafal Q.S. Al-Zalzalah ayat 7 "fa may ya’mal" (فَمَنْ يَّعْمَلْ), nun sukun bertemu Ya (ي) dibaca ....',
                benar: 'Idgham Bighunnah (lebur dengan dengung)',
                salah: ['Izhar Halqi', 'Idgham Bilaghunnah', 'Iqlab'],
                pembahasan: 'Huruf Ya (ي) termasuk kelompok YANMU (Idgham Bighunnah), jadi suara nun dilebur disertai dengung.',
                level: 'mudah',
              },
              {
                bacaan: {
                  judul: 'Ayat Hafalan Anak Shaleh',
                  teks: 'Perhatikan lafal Q.S. Al-Ikhlas ayat 4: "Wa lam yakul lahu kufuwan ahad" dan Q.S. Al-Fatihah pembuka: "Bismillahir rahmanir rahim". Dalam ayat lain terdapat lafal "Min robbihim" (مِنْ رَّبِّهِمْ).',
                },
                soal: 'Pada lafal "min robbihim" (مِنْ رَّبِّهِمْ), nun sukun bertemu Ra (ر) termasuk hukum bacaan ....',
                benar: 'Idgham Bilaghunnah (lebur tanpa dengung)',
                salah: ['Ikhfa Haqiqi', 'Idgham Bighunnah', 'Iqlab'],
                pembahasan: 'Pertemuan nun sukun/tanwin dengan Lam (ل) atau Ra (ر) disebut Idgham Bilaghunnah.',
                level: 'sedang',
              },
            ],
          },
        ],
      },
      {
        babNo: 2,
        babJudul: 'Hukum Bacaan Mim Sukun (مْ)',
        ikon: 'layers',
        halaman: '25–42',
        verifikasi: true,
        deskripsi: 'Memahami tiga hukum bacaan mim sukun: Ikhfa Syafawi, Idgham Mimi (Mitslain), dan Izhar Syafawi.',
        subBab: [
          {
            subBabNo: 1,
            subBabJudul: 'Hukum Bacaan Ikhfa Syafawi dan Idgham Mimi',
            gambarFile: IMG.btqMengaji,
            halaman: '25–33',
            cp: 'Peserta didik memahami hukum bacaan Ikhfa Syafawi dan Idgham Mimi serta mempraktikkannya.',
            atp: 'Membedakan Ikhfa Syafawi (مْ + ب) dan Idgham Mimi/Mitslain (مْ + م) dalam bacaan ayat.',
            pemantik: [
              'Apa arti kata "Syafawi" dalam istilah ilmu tajwid?',
              'Mengapa pertemuan mim sukun dengan mim bertasydid disebut Idgham Mitslain?',
            ],
            pengertian: 'Hukum Mim Sukun (مْ) terbagi menjadi tiga jenis, dua di antaranya dibaca mendengung: Ikhfa Syafawi (mim sukun bertemu huruf Ba ب, dibaca samar di bibir dengan dengung) dan Idgham Mimi/Mitslain (mim sukun bertemu huruf Mim م, dibaca lebur menjadi satu tasydid dengan dengung 2 harakat).',
            bacaanInti: {
              judul: 'Kata Kunci Syafawi: Bibir Bertemu Bibir!',
              teks: 'Berbeda dengan hukum nun sukun, hukum mim sukun lebih mudah karena jumlah hukumnya hanya TIGA! Istilah "Syafawi" artinya bibir, sebab huruf Mim (م) dan Ba (ب) sama-sama diucapkan dengan merapatkan dua bibir. Jika مْ bertemu ب disebut Ikhfa Syafawi; jika مْ bertemu م disebut Idgham Mimi (Mitslain).',
            },
            contoh: [
              'Ikhfa Syafawi (مْ + ب): تَرْمِيْهِمْ بِحِجَارَةٍ (tarmiihim bihijaarah — bunyi mim samar + dengung di bibir).',
              'Ikhfa Syafawi (مْ + ب): وَمَا هُمْ بِمُؤْمِنِيْنَ (wa maa hum bimu’miniin).',
              'Idgham Mimi (مْ + م): لَهُمْ مَّغْفِرَةٌ (lahum maghfirah — lebur ke mim tasydid + dengung).',
              'Idgham Mimi (مْ + م): أَطْعَمَهُمْ مِّنْ جُوْعٍ (ath’amahum min juu’ — pada Q.S. Quraisy).',
            ],
            kosakata: [
              ['Syafawi', 'Berhubungan dengan bibir (tempat keluarnya huruf Mim dan Ba)', 'Ikhfa Syafawi diucapkan lewat pertemuan bibir.'],
              ['Ikhfa Syafawi', 'Mim sukun (مْ) bertemu Ba (ب), dibaca samar dan berdengung', 'Contoh Ikhfa Syafawi ada pada Q.S. Al-Fil ayat 4.'],
              ['Idgham Mimi', 'Mim sukun (مْ) bertemu Mim (م), dilebur dan didengungkan', 'Idgham Mimi juga sering disebut Idgham Mitslain.'],
              ['Mitslain', 'Dua huruf yang sama bentuk dan sifatnya bertemu (مْ + م)', 'Karena kembar sama-sama mim, disebut Idgham Mitslain.'],
              ['Tasydid (ـّ)', 'Tanda baca ganda di atas huruf', 'Pada Idgham Mimi, mim kedua biasanya bertanda tasydid.'],
            ],
            penjelasan: [
              {
                subjudul: 'Cara Cepat Ingat: Pintu 1-1-26 Mim Sukun',
                paragraf: [
                  'Untuk membedakan Ikhfa Syafawi dan Idgham Mimi, lihat huruf tepat sesudah mim sukun (مْ):',
                  '• Ketemu Ba (ب) → Ikhfa Syafawi (samar + dengung 2 harakat).',
                  '• Ketemu Mim (م) → Idgham Mimi / Mitslain (lebur bertasydid + dengung 2 harakat).',
                ],
                latihanSingkat: {
                  pertanyaan: 'Dalam Q.S. Al-Fil ayat 4 terdapat bacaan تَرْمِيْهِمْ بِحِجَارَةٍ. Huruf apa yang bertemu setelah mim sukun dan apa nama hukumnya?',
                  jawaban: 'Mim sukun (مْ) bertemu huruf Ba (ب), hukum bacaannya adalah Ikhfa Syafawi.',
                },
              },
            ],
            tabel: {
              judul: 'Perbandingan Ikhfa Syafawi dan Idgham Mimi',
              kolom: ['Hukum Mim Sukun', 'Pertemuan Huruf', 'Cara Baca & Contoh'],
              baris: [
                ['Ikhfa Syafawi', 'مْ + ب (Ba)', 'Samar di bibir + dengung 2 harakat — تَرْمِيْهِمْ بِحِجَارَةٍ'],
                ['Idgham Mimi (Mitslain)', 'مْ + م (Mim)', 'Melebur jadi satu mim tasydid + dengung — لَهُمْ مَّغْفِرَةٌ'],
                ['Kesamaan Keduanya', 'Hanya huruf ب atau م', 'Sama-sama dibaca dengan ghunnah (berdengung)'],
              ],
            },
            hafalkan: [
              'Hukum bacaan mim sukun (مْ) terbagi menjadi 3: Ikhfa Syafawi, Idgham Mimi, dan Izhar Syafawi.',
              'Ikhfa Syafawi terjadi apabila mim sukun (مْ) bertemu huruf Ba (ب).',
              'Cara baca Ikhfa Syafawi: samar di kedua bibir sambil didengungkan 2 harakat.',
              'Idgham Mimi terjadi apabila mim sukun (مْ) bertemu huruf Mim (م).',
              'Nama lain Idgham Mimi adalah Idgham Mitslain (atau Idgham Mutamatsilain).',
              'Cara baca Idgham Mimi: meleburkan mim pertama ke mim kedua dengan dengung 2 harakat.',
            ],
            tahukahKamu: 'Banyak santri menghafal hukum Ikhfa Syafawi langsung lewat ayat hafalan Q.S. Al-Fil ("tarmiihim bihijaarah") dan Idgham Mimi lewat Q.S. Quraisy ("ath’amahum min juu’")!',
            rangkuman: [
              'مْ bertemu ب disebut Ikhfa Syafawi; مْ bertemu م disebut Idgham Mimi/Mitslain.',
              'Keduanya dibaca mendengung (ghunnah) selama 2 ketukan.',
            ],
            extraPg: [
              {
                bacaan: {
                  judul: 'Petikan Q.S. Al-Fil Ayat 4',
                  teks: 'Dalam Q.S. Al-Fil ayat 4 berbunyi "Tarmiihim bihijaaratim min sijjiil" (تَرْمِيْهِمْ بِحِجَارَةٍ). Perhatikan pertemuan mim sukun pada akhir kata tarmiihim dengan huruf berikutnya.',
                },
                soal: 'Hukum bacaan mim sukun bertemu Ba pada kata "tarmiihim bihijaarah" adalah ....',
                benar: 'Ikhfa Syafawi',
                salah: ['Izhar Syafawi', 'Idgham Mimi', 'Izhar Halqi'],
                pembahasan: 'Mim sukun bertemu Ba (ب) dibaca samar mendengung disebut Ikhfa Syafawi.',
                level: 'mudah',
              },
              {
                soal: 'Apabila mim sukun (مْ) bertemu dengan huruf Mim (م) seperti pada "lahum maghfirah", maka hukum bacaannya disebut ....',
                benar: 'Idgham Mimi (Idgham Mitslain)',
                salah: ['Ikhfa Haqiqi', 'Ikhfa Syafawi', 'Izhar Halqi'],
                pembahasan: 'Pertemuan dua huruf mim yang sama disebut Idgham Mimi atau Idgham Mitslain.',
                level: 'mudah',
              },
            ],
          },
          {
            subBabNo: 2,
            subBabJudul: 'Izhar Syafawi dan Penerapan pada Ayat Pendek',
            gambarFile: IMG.btqMengaji,
            halaman: '34–42',
            cp: 'Peserta didik memahami hukum Izhar Syafawi serta mengidentifikasi seluruh hukum mim sukun dalam surah pendek.',
            atp: 'Menyebutkan 26 huruf Izhar Syafawi, cara membacanya dengan jelas, dan membedakan 3 hukum mim sukun.',
            pemantik: [
              'Jika bertemu ب jadi Ikhfa Syafawi dan bertemu م jadi Idgham Mimi, bagaimana jika mim sukun bertemu 26 huruf hijaiyah lainnya?',
              'Mengapa saat membaca lafal "alhamdu" dan "lakum diinukum" tidak boleh mendengung lama?',
            ],
            pengertian: 'Izhar Syafawi adalah hukum bacaan apabila mim sukun (مْ) bertemu salah satu dari 26 huruf hijaiyah selain Mim (م) dan Ba (ب), dan cara membacanya harus JELAS di bibir tanpa dengung.',
            bacaanInti: {
              judul: 'Waspada Huruf Waw (و) dan Fa (ف) pada Izhar Syafawi!',
              teks: 'Pada Q.S. Al-Fatihah ayat 7 terdapat lafal "ghairil maghdhuubi ‘alaihim wa ladh-dhaalliin" dan pada Q.S. Al-Kafirun terdapat "lakum diinukum waliya diin". Hati-hati! Saat mim sukun bertemu huruf Wau (و) atau Fa (ف), bunyi "m" sering tidak sengaja ikut mendengung. Pastikan bibir cepat terkatup lalu langsung jelas tanpa mendengung.',
            },
            contoh: [
              'Izhar Syafawi (مْ + ت): أَنْعَمْتَ (an’amta — jelas, tanpa dengung).',
              'Izhar Syafawi (مْ + د): لَكُمْ دِيْنُكُمْ (lakum diinukum — jelas).',
              'Izhar Syafawi (مْ + و): عَلَيْهِمْ وَلَا الضَّالِّيْنَ (‘alaihim wa ladh-dhaalliin — sangat jelas tanpa dengung).',
              'Izhar Syafawi (مْ + ف): هُمْ فِيْهَا (hum fiihaa — dibaca terang tanpa ghunnah).',
            ],
            kosakata: [
              ['Izhar Syafawi', 'Mim sukun (مْ) bertemu 26 huruf selain م dan ب, dibaca jelas tanpa dengung', 'Lafal "an’amta" adalah contoh Izhar Syafawi.'],
              ['26 Huruf Sisa', 'Seluruh huruf hijaiyah selain huruf Mim (م) dan Ba (ب)', 'Huruf Dal, Ta, Wau, dan Fa termasuk huruf Izhar Syafawi.'],
              ['Tanpa Dengung', 'Suara dimatikan tegas di bibir tanpa ditahan 2 harakat', 'Izhar Syafawi wajib dibaca cepat jelas tanpa dengung.'],
              ['Asyaddul Izhar', 'Izhar paling ketat saat mim sukun bertemu Wau (و) dan Fa (ف)', 'Wau dan Fa sangat dekat tempat keluarnya dengan Mim.'],
              ['Surah Juz Amma', 'Surah-surah pendek di juz 30 sebagai bahan latihan tajwid', 'Q.S. Al-Kafirun kaya contoh Izhar Syafawi.'],
            ],
            penjelasan: [
              {
                subjudul: 'Tiga Hukum Mim Sukun Dalam Satu Peta Hafalan',
                paragraf: [
                  'Ingat angka sakti 28 huruf: Mim Sukun bertemu (1) Ba ب → Ikhfa Syafawi (samar + dengung), bertemu (1) Mim م → Idgham Mimi (lebur + dengung), dan bertemu (26) huruf lainnya → Izhar Syafawi (jelas TANPA dengung).',
                  'Tips Zenius/Ruangguru untuk ujian BTQ: kalau ditanya mana yang BUKAN berdengung pada hukum mim sukun, jawabannya pasti IZHAR SYAFAWI!',
                ],
              },
            ],
            tabel: {
              judul: 'Peta Lengkap 3 Hukum Mim Sukun (مْ)',
              kolom: ['Nama Hukum', 'Huruf Pertemuan (Total 28)', 'Sifat Bacaan'],
              baris: [
                ['Ikhfa Syafawi', '1 huruf: ب (Ba)', 'Samar + berdengung 2 harakat'],
                ['Idgham Mimi (Mitslain)', '1 huruf: م (Mim)', 'Lebur tasydid + berdengung 2 harakat'],
                ['Izhar Syafawi', '26 huruf selain م dan ب', 'JELAS di bibir TANPA dengung'],
              ],
            },
            hafalkan: [
              'Izhar Syafawi terjadi apabila mim sukun (مْ) bertemu salah satu dari 26 huruf selain م dan ب.',
              'Cara membaca Izhar Syafawi: jelas dan terang di bibir tanpa dengung.',
              'Contoh Izhar Syafawi: أَنْعَمْتَ (an’amta), اَلْحَمْدُ (alhamdu), لَكُمْ دِيْنُكُمْ (lakum diinukum).',
              'Saat mim sukun bertemu Wau (و) atau Fa (ف), suara harus tetap sangat jelas tanpa dengung.',
              'Perbedaan utama: Ikhfa Syafawi & Idgham Mimi didengungkan; Izhar Syafawi tidak didengungkan.',
              'Total huruf Izhar Syafawi adalah 26 huruf.',
            ],
            tahukahKamu: 'Dalam kitab tajwid Tuhfatul Athfal, Imam Sulaiman Al-Jamzuri memberi pesan khusus agar sangat berhati-hati membaca Izhar Syafawi ketika mim sukun bertemu huruf Wau dan Fa!',
            rangkuman: [
              'Izhar Syafawi berlaku ketika مْ bertemu 26 huruf selain م dan ب.',
              'Bacaan Izhar Syafawi harus jelas dan tidak boleh didengungkan.',
            ],
            extraPg: [
              {
                soal: 'Jumlah huruf hijaiyah yang termasuk huruf bacaan Izhar Syafawi adalah ....',
                benar: '26 huruf (selain Mim dan Ba)',
                salah: ['6 huruf tenggorokan', '15 huruf samar', '4 huruf YANMU'],
                pembahasan: 'Dari 28 huruf hijaiyah, selain Mim (Idgham Mimi) dan Ba (Ikhfa Syafawi), 26 huruf sisanya adalah Izhar Syafawi.',
                level: 'mudah',
              },
              {
                bacaan: {
                  judul: 'Petikan Q.S. Al-Fatihah Ayat 7',
                  teks: 'Perhatikan bacaan berikut: "Shiraathalladziina an’amta ‘alaihim ghairil maghdhuubi ‘alaihim wa ladh-dhaalliin" (أَنْعَمْتَ عَلَيْهِمْ غَيْرِ). Pada kata an’amta, mim sukun bertemu Ta (ت).',
                },
                soal: 'Pada petikan Q.S. Al-Fatihah di atas, lafal "an’amta" (أَنْعَمْتَ) harus dibaca secara ....',
                benar: 'Jelas di bibir tanpa dengung (Izhar Syafawi)',
                salah: [
                  'Samar dengan dengung lama (Ikhfa Syafawi)',
                  'Dipantulkan keras (Qalqalah)',
                  'Diubah menjadi huruf Ba (Iqlab)',
                ],
                pembahasan: 'Mim sukun bertemu Ta (ت) adalah hukum Izhar Syafawi sehingga wajib dibaca jelas tanpa dengung.',
                level: 'sedang',
              },
            ],
          },
        ],
      },
      {
        babNo: 3,
        babJudul: 'Hukum Bacaan Qalqalah dan Tanda Waqaf',
        ikon: 'volume',
        halaman: '43–64',
        verifikasi: true,
        deskripsi: 'Membedakan Qalqalah Sughra dan Kubra (5 huruf Baju Di Toko) serta mengenal tanda berhenti (Waqaf) dalam mushaf Al-Qur’an.',
        subBab: [
          {
            subBabNo: 1,
            subBabJudul: 'Hukum Bacaan Qalqalah Sughra dan Qalqalah Kubra',
            gambarFile: IMG.btqMengaji,
            halaman: '43–53',
            cp: 'Peserta didik memahami huruf-huruf Qalqalah serta membedakan Qalqalah Sughra dan Kubra saat membaca Al-Qur’an.',
            atp: 'Menyebutkan 5 huruf Qalqalah dan membedakan pantulan ringan (Sughra) dengan pantulan besar di akhir ayat/waqaf (Kubra).',
            pemantik: [
              'Mengapa bacaan "Qul huwallahu ahad" terdengar memantul di akhir huruf Dal?',
              'Bagaimana cara mudah mengingat 5 huruf Qalqalah dengan kata "Baju Di Toko"?',
            ],
            pengertian: 'Qalqalah adalah getaran atau pantulan suara saat membaca salah satu dari lima huruf Qalqalah (ق ط ب ج د) yang berharakat sukun asli maupun sukun karena waqaf (berhenti).',
            bacaanInti: {
              judul: 'Jurus Jitu "BAJU DI TOKO" (ق ط ب ج د)',
              teks: 'Agar hafal selamanya, ingat kalimat Indonesia: BA-JU DI TO-KO (Ba ب, Jim ج, Dal د, Tha ط, Qaf ق). Jika salah satu huruf ini mati ASLI di tengah kata atau kalimat, pantulannya ringan—disebut Qalqalah SUGHRA (kecil). Jika berada di akhir ayat atau tanda berhenti (waqaf), pantulannya lebih kuat dan mantap—disebut Qalqalah KUBRA (besar)!',
            },
            contoh: [
              'Qalqalah Sughra (sukun tengah kata): يَدْخُلُوْنَ (yad-khuluuna), لَمْ يَلِدْ وَلَمْ يُوْلَدْ (ketika dibaca lanjut pada yalid).',
              'Qalqalah Sughra: يَجْعَلْ (yaj-‘al), أَبْصَارُ (ab-shaaru), أَطْعَمَهُمْ (ath-‘amahum).',
              'Qalqalah Kubra (akhir ayat/waqaf): قُلْ هُوَ اللّٰهُ أَحَدٌ ← dibaca ahad(e) (Q.S. Al-Ikhlas: 1).',
              'Qalqalah Kubra: قُلْ أَعُوْذُ بِرَبِّ الْفَلَقِ ← dibaca al-falaq(e) (Q.S. Al-Falaq: 1).',
            ],
            kosakata: [
              ['Qalqalah', 'Pantulan suara saat huruf ق ط ب ج د dibaca mati/sukun', 'Huruf Qalqalah berjumlah tepat lima huruf.'],
              ['Qalqalah Sughra', 'Pantulan ringan karena sukun asli di tengah kata atau kalimat', 'Sughra artinya kecil atau ringan.'],
              ['Qalqalah Kubra', 'Pantulan kuat karena huruf Qalqalah disukunkan di akhir bacaan/waqaf', 'Kubra artinya besar atau kuat.'],
              ['Sukun Asli', 'Tanda sukun (ـْ) yang sudah tertulis sejak awal pada huruf tengah', 'Sukun asli di tengah menandai Qalqalah Sughra.'],
              ['Sukun Aridh (Waqaf)', 'Huruf hidup yang dimatikan sementara karena berhenti di akhir ayat', 'Waqaf pada huruf Qalqalah melahirkan Qalqalah Kubra.'],
            ],
            penjelasan: [
              {
                subjudul: 'Membedakan Sughra dan Kubra Dalam Sekejap',
                paragraf: [
                  'Sughra = Kecil (di tengah jalan, pantulan ringan). Contoh pada Q.S. At-Tin ayat 4: لَقَدْ خَلَقْنَا (laqad khalaqnaa) memiliki dua Qalqalah Sughra: huruf دْ pada laqad dan قْ pada khalaqnaa!',
                  'Kubra = Besar (di ujung/tempat berhenti, pantulan lebih jelas). Contoh Q.S. Al-Ikhlas ayat 1–4 hampir seluruh ujung ayatnya berakhir huruf Dal (د) sehingga dibaca Qalqalah Kubra: ahad, shamad, yuulad, ahad!',
                ],
                latihanSingkat: {
                  pertanyaan: 'Sebutkan dua contoh Qalqalah Kubra dari akhir ayat Q.S. Al-Falaq!',
                  jawaban: 'Ayat 1 berakhir huruf ق (al-falaq), ayat 2 berakhir huruf ق (khalaq), ayat 3 berakhir huruf ب (waqab), ayat 4–5 juga ق dan د (hasad).',
                },
              },
            ],
            tabel: {
              judul: 'Perbandingan Qalqalah Sughra dan Qalqalah Kubra',
              kolom: ['Jenis Qalqalah', 'Letak & Kondisi', 'Kekuatan Pantulan & Contoh'],
              baris: [
                ['Qalqalah Sughra', 'Sukun asli di tengah kata/kalimat', 'Ringan/sedang — يَدْخُلُوْنَ / خَلَقْنَا'],
                ['Qalqalah Kubra', 'Berhenti (waqaf) di akhir ayat/tanda berhenti', 'Lebih kuat & jelas — أَحَدٌ / الْفَلَقِ'],
                ['5 Huruf Wajib Hafal', 'ق ط ب ج د', 'Singkatan mudah: BA-JU DI TO-KO'],
              ],
            },
            hafalkan: [
              'Qalqalah artinya memantul atau bergetar.',
              'Lima huruf Qalqalah adalah Qaf (ق), Tha (ط), Ba (ب), Jim (ج), Dal (د) — "Baju Di Toko".',
              'Qalqalah Sughra (kecil): huruf Qalqalah berharakat sukun asli di tengah kata/kalimat.',
              'Qalqalah Kubra (besar): huruf Qalqalah di akhir kata/ayat yang dimatikan karena berhenti (waqaf).',
              'Contoh Sughra: لَقَدْ خَلَقْنَا (laqad khalaqnaa).',
              'Contoh Kubra: قُلْ هُوَ اللّٰهُ أَحَدٌ (ahad) dan بِرَبِّ الْفَلَقِ (al-falaq).',
            ],
            tahukahKamu: 'Banyak siswa menghafal 5 huruf Qalqalah memakai jembatan keledai "Qutbujadin" (قُطْبُ جَدٍّ) dalam kitab tajwid klasik maupun "Baju Di Toko" agar langsung ingat di kepala!',
            rangkuman: [
              'Qalqalah adalah pantulan pada 5 huruf ق ط ب ج د saat bersukun.',
              'Sughra memantul ringan di tengah; Kubra memantul kuat saat berhenti di akhir.',
            ],
            extraPg: [
              {
                soal: 'Kelompok lima huruf Qalqalah yang tepat adalah ....',
                benar: 'ق ط ب ج د (Qaf, Tha, Ba, Jim, Dal)',
                salah: [
                  'ي ن م و ل (Ya, Nun, Mim, Wau, Lam)',
                  'ا ح خ ع غ هـ (Enam huruf tenggorokan)',
                  'ت ث س ش ص (Huruf desis dan lidah)',
                ],
                pembahasan: 'Lima huruf Qalqalah disingkat "Baju Di Toko" / "Qutbujadin": ق ط ب ج د.',
                level: 'mudah',
              },
              {
                bacaan: {
                  judul: 'Petikan Q.S. At-Tin Ayat 4 & Q.S. Al-Ikhlas Ayat 1',
                  teks: 'Dalam Q.S. At-Tin ayat 4 tertulis "Laqad khalaqnal insaana..." (لَقَدْ خَلَقْنَا). Sementara Q.S. Al-Ikhlas ayat 1 diakhiri kata "ahad" (أَحَدٌ) saat pembaca berhenti.',
                },
                soal: 'Berdasarkan bacaan di atas, pasangan jenis Qalqalah pada "khalaqnaa" dan akhir "ahad" secara berurutan adalah ....',
                benar: 'Qalqalah Sughra dan Qalqalah Kubra',
                salah: [
                  'Qalqalah Kubra dan Qalqalah Sughra',
                  'Izhar Halqi dan Idgham Mimi',
                  'Iqlab dan Ikhfa Syafawi',
                ],
                pembahasan: '"Khalaqnaa" bersukun asli di tengah kata (Sughra); "ahad" di akhir ayat karena waqaf (Kubra).',
                level: 'sedang',
              },
            ],
          },
          {
            subBabNo: 2,
            subBabJudul: 'Tanda-Tanda Waqaf dan Membaca Tartil Surah Pendek',
            gambarFile: IMG.btqMengaji,
            halaman: '54–64',
            cp: 'Peserta didik mengenal arti tanda-tanda waqaf utama dan mampu berhenti atau melanjutkan bacaan dengan tepat.',
            atp: 'Membedakan tanda waqaf wajib berhenti (م), dilarang berhenti (لا), boleh berhenti/lanjut (ج), lebih utama berhenti (قلى), dan lebih utama lanjut (صلى).',
            pemantik: [
              'Saat membaca ayat panjang, bolehkah kita berhenti mengambil napas di sembarang tempat atau melihat tanda kecil di atas huruf?',
              'Apa arti huruf kecil "لا" dan huruf "مـ" di atas ayat Al-Qur’an?',
            ],
            pengertian: 'Waqaf berarti berhenti sejenak saat membaca Al-Qur’an untuk mengambil napas sekaligus menjaga keutuhan makna ayat. Kebalikannya adalah Washal yang berarti menyambung bacaan ke kata berikutnya.',
            bacaanInti: {
              judul: 'Rambu-Rambu Lalu Lintas Al-Qur’an (Waqaf)',
              teks: 'Sama seperti rambu jalan raya di Porong (lampu merah berhenti, hijau jalan terus), mushaf Al-Qur’an memiliki tanda Waqaf agar makna ayat tidak terpotong keliru! Tanda Mim kecil (مـ) artinya lampu merah: WAJIB berhenti. Tanda Lam Alif (لا) artinya dilarang berhenti—lanjutkan bacaan. Tanda Qof-Lam-Ya (قلى) lebih baik berhenti, sedangkan Shad-Lam-Ya (صلى) lebih baik terus (washal).',
            },
            contoh: [
              'Waqaf Lazim (مـ): harus berhenti agar makna kalimat tidak berubah.',
              'Waqaf Mamnu’ / Laa Waqfa (لا): tidak boleh berhenti, lanjutkan bacaan.',
              'Waqaf Jaiz (ج): boleh berhenti, boleh juga disambung.',
              'Waqaf Mu’anaqah (∴ ... ∴): titik tiga sepasang; berhenti di salah satu tanda saja (seperti di awal Q.S. Al-Baqarah ayat 2).',
            ],
            kosakata: [
              ['Waqaf', 'Berhenti sejenak saat membaca ayat Al-Qur’an untuk mengambil napas', 'Memperhatikan tanda waqaf menjaga makna Al-Qur’an.'],
              ['Washal', 'Menyambung bacaan dari satu kata ke kata berikutnya tanpa berhenti', 'Tanda صلى menganjurkan washal (terus).'],
              ['Waqaf Lazim (مـ)', 'Tanda harus/wajib berhenti di tempat tersebut', 'Bentuknya huruf mim kecil dengan ekor mendatar.'],
              ['Laa Waqfa (لا)', 'Tanda dilarang berhenti di tengah-tengah ayat', 'Jika terpaksa kehabisan napas di tanda لا, ulangi dari kata sebelumnya.'],
              ['Waqaf Jaiz (ج)', 'Tanda boleh berhenti atau terus dengan hukum seimbang', 'Siswa boleh memilih berhenti atau lanjut pada tanda ج.'],
            ],
            penjelasan: [
              {
                subjudul: 'Cara Cepat Mengingat 6 Tanda Waqaf',
                paragraf: [
                  'Gunakan jembatan ingatan ini: (1) مـ = Musti berhenti (Lazim); (2) لا = Larangan berhenti; (3) ج = Jadi boleh berhenti, boleh lanjut (Jaiz); (4) ط = Tepat/mutlak berhenti; (5) قلى = al-waQfu aula (utama berhenti); (6) صلى = al-waShlu aula (utama lanjut/washal).',
                  'Jangan lupa selalu memulai bacaan Al-Qur’an dengan Ta’awuz ("A’uudzu billaahi minasy-syaithaanir-rajiim") dan Basmalah dengan tartil!',
                ],
              },
            ],
            tabel: {
              judul: 'Daftar Tanda Waqaf Utama dalam Mushaf Al-Qur’an',
              kolom: ['Simbol', 'Nama Waqaf', 'Aturan Membaca'],
              baris: [
                ['مـ', 'Waqaf Lazim', 'HARUS berhenti'],
                ['لا', 'Waqaf Mamnu’ / Laa', 'DILARANG berhenti (lanjut terus)'],
                ['ج', 'Waqaf Jaiz', 'BOLEH berhenti atau lanjut'],
                ['قلى', 'Al-Waqfu Aula', 'Lebih UTAMA berhenti'],
                ['صلى', 'Al-Washlu Aula', 'Lebih UTAMA lanjut (terus)'],
                ['∴ ... ∴', 'Waqaf Mu’anaqah', 'Berhenti di SALAH SATU titik tiga saja'],
              ],
            },
            hafalkan: [
              'Waqaf artinya berhenti; Washal artinya menyambung/terus membaca.',
              'Tanda مـ (Waqaf Lazim) artinya harus berhenti.',
              'Tanda لا (Laa Waqfa) artinya tidak boleh berhenti.',
              'Tanda ج (Waqaf Jaiz) artinya boleh berhenti dan boleh terus.',
              'Tanda قلى (Al-Waqfu Aula) artinya berhenti lebih utama.',
              'Tanda صلى (Al-Washlu Aula) artinya menyambung/terus lebih utama.',
            ],
            tahukahKamu: 'Istilah Waqaf Mu’anaqah (تَعَانُق) artinya "berpelukan" karena dua tanda titik tiga (∴) selalu datang berpasangan, dan kita cukup berhenti di salah satunya!',
            rangkuman: [
              'Tanda waqaf berfungsi menjaga kelengkapan arti ayat Al-Qur’an.',
              'Hafalkan 6 tanda utama (مـ, لا, ج, قلى, صلى, ∴) sebelum tadarus rutin.',
            ],
            extraPg: [
              {
                soal: 'Apabila saat mengaji kamu menemukan tanda waqaf "لا" (lam alif) di atas sebuah kata, maka yang tepat dilakukan adalah ....',
                benar: 'Tidak berhenti di tempat itu, melainkan menyambung bacaan (washal)',
                salah: [
                  'Wajib menghentikan bacaan lalu menutup mushaf',
                  'Membaca huruf tersebut dengan pantulan Qalqalah keras',
                  'Mengulang dari awal surah',
                ],
                pembahasan: 'Tanda "لا" berarti dilarang waqaf (laa waqfa) karena pemenggalan kata dapat merusak arti ayat.',
                level: 'mudah',
              },
              {
                soal: 'Pasangan tanda waqaf yang memiliki arti "lebih utama melanjutkan bacaan (al-washlu aula)" adalah ....',
                benar: 'صلى',
                salah: ['قلى', 'مـ', 'ط'],
                pembahasan: 'Huruf depan "ص" pada صلى berasal dari kata washal (terus/sambung lebih utama), sedangkan قلى berasal dari waqaf (berhenti lebih utama).',
                level: 'sedang',
              },
            ],
          },
        ],
      },
      {
        babNo: 4,
        babJudul: 'Kaidah Menulis Huruf dan Ayat Al-Qur’an (Khat/Imla’)',
        ikon: 'pen',
        halaman: '65–88',
        verifikasi: true,
        deskripsi: 'Kaidah menyambung huruf hijaiyah (posisi awal, tengah, akhir), 6 huruf pemisah, serta praktik menyalin ayat pendek dengan rapi.',
        subBab: [
          {
            subBabNo: 1,
            subBabJudul: 'Menyambung Huruf Hijaiyah dan 6 Huruf Pemisah',
            gambarFile: IMG.menulisArabRapi,
            halaman: '65–76',
            cp: 'Peserta didik memahami aturan menulis huruf hijaiyah dari kanan ke kiri serta membedakan huruf yang dapat disambung dan huruf pemisah.',
            atp: 'Menyebutkan 6 huruf pemisah (ا د ذ ر ز و) dan bentuk perubahan huruf saat di awal, tengah, serta akhir kata.',
            pemantik: [
              'Mengapa tulisan Arab selalu dimulai dari sebelah kanan ke kiri?',
              'Kenapa huruf Alif (ا) atau Ra (ر) mau disambung dari kanan, tetapi tidak mau menyambung huruf setelahnya di sebelah kiri?',
            ],
            pengertian: 'Menulis Al-Qur’an (Imla’/Khat dasar) selalu dimulai dari kanan ke kiri. Sebagian besar huruf hijaiyah berubah bentuk menjadi lebih ringkas saat bersambung di awal, tengah, atau akhir, kecuali 6 huruf pemisah yang tidak dapat disambung ke huruf sebelah kirinya.',
            bacaanInti: {
              judul: 'Rahasia 6 Huruf Pemisah: "A-DA DZA-RA ZA-WA"',
              teks: 'Dari seluruh huruf hijaiyah, ada 6 huruf berkarakter unik yang disebut Huruf Pemisah (huruf non-sambung ke kiri): Alif (ا), Dal (د), Dzal (ذ), Ra (ر), Zai (ز), dan Wau (و). Keenam huruf ini bisa menerima sambungan dari huruf sebelumnya (kanan), tetapi DILARANG menyambung huruf sesudahnya (sebelah kiri)!',
            },
            contoh: [
              'Huruf dapat disambung kanan-kiri (seperti ك ت ب): menjadi كَتَبَ (kataba — Ka berubah di awal, Ta di tengah, Ba di akhir).',
              'Huruf Alif pemisah: kata قَالَ (qaala) → Qaf menyambung Alif, tetapi Alif berpisah dengan Lam!',
              'Huruf Dal & Ra pemisah: kata دَرَسَ (darasa) → semua terpisah karena Dal dan Ra sama-sama huruf pemisah.',
              'Huruf Wau pemisah: kata رَسُوْلٌ (rasuulun) → Sin menyambung Wau, tetapi Wau terpisah dari Lam.',
            ],
            kosakata: [
              ['Kanan ke Kiri', 'Arah resmi penulisan dan pembacaan huruf hijaiyah Arab', 'Jangan lupa mulai menulis ayat di sisi kanan buku bergaris.'],
              ['Huruf Pemisah', 'Enam huruf (ا د ذ ر ز و) yang tidak menyambung ke huruf di sebelah kirinya', 'Setelah menulis huruf Ra (ر), beri jarak sedikit sebelum huruf berikutnya.'],
              ['Posisi Awal / Tengah / Akhir', 'Bentuk huruf saat berada di depan, tengah, atau ujung kata', 'Huruf Ha (هـ / ـهـ / ـه) dan Kaf (كـ / ـكـ / ـك) sangat berubah bentuknya.'],
              ['Garis Pijak (Sathr)', 'Garis dasar buku tulis agar huruf Arab rata dan rapi', 'Bagian perut huruf seperti ن، ص، ق، ي turun sedikit di bawah garis.'],
              ['Khat / Imla’', 'Seni menulis huruf Arab yang benar kaidah sambungan dan harakatnya', 'Siswa berlatih khat Naskhi sederhana di buku tulis.'],
            ],
            penjelasan: [
              {
                subjudul: 'Aturan Emas Menyambung dan Posisi Garis',
                paragraf: [
                  '1) Huruf yang berdiri DI ATAS garis: ا ب ت ث د ذ ر ز ط ظ ف ك.',
                  '2) Huruf yang bagian ekornya turun SEDIKIT DI BAWAH garis saat di akhir/tunggal: ج ح خ س ش ص ض ع غ ق ل م ن و ي.',
                  '3) Khusus 6 huruf pemisah (ا د ذ ر ز و): dapat digandeng oleh huruf sebelumnya, namun tidak menggandeng huruf sesudahnya.',
                ],
                latihanSingkat: {
                  pertanyaan: 'Jika huruf-huruf ب – ر – ك – هـ (Ba – Ra – Kaf – Ta marbutah) dirangkai menjadi satu kata "barakah", bagaimana sambungannya?',
                  jawaban: 'Menjadi بَرَكَةٌ — Ba disambung Ra, lalu Ra terpisah dengan Kaf (karena Ra huruf pemisah), kemudian Kaf disambung Ta marbutah.',
                },
              },
            ],
            tabel: {
              judul: 'Enam Huruf Pemisah dan Contoh Penyambungan',
              kolom: ['Huruf Pemisah', 'Sambung Kanan (Sebelum)', 'Sambung Kiri (Sesudah)'],
              baris: [
                ['ا (Alif)', 'Ya, bisa (contoh: قَا)', 'Tidak bisa (berpisah)'],
                ['د dan ذ (Dal, Dzal)', 'Ya, bisa (contoh: عَبْدُ)', 'Tidak bisa (berpisah)'],
                ['ر dan ز (Ra, Zai)', 'Ya, bisa (contoh: مَرْ)', 'Tidak bisa (berpisah)'],
                ['و (Wau)', 'Ya, bisa (contoh: يَوْمَ)', 'Tidak bisa (berpisah)'],
              ],
            },
            hafalkan: [
              'Menulis huruf Arab/Al-Qur’an selalu dimulai dari arah KANAN ke KIRI.',
              'Ada 6 huruf pemisah yang tidak bisa disambung dengan huruf sesudahnya (sebelah kiri): ا د ذ ر ز و.',
              'Cara menghafal 6 huruf pemisah: "A-DA DZA-RA ZA-WA" (Alif, Dal, Dzal, Ra, Zai, Wau).',
              'Keenam huruf pemisah tetap bisa disambung oleh huruf sebelumnya (sebelah kanan).',
              'Huruf Ta Marbutah (ة) hanya muncul di akhir kata benda.',
              'Perhatikan jumlah dan letak titik huruf (misalnya: ب 1 bawah, ت 2 atas, ث 3 atas) agar tidak salah arti.',
            ],
            tahukahKamu: 'Gaya tulisan yang paling mudah dibaca dan dipakai untuk mencetak buku paket serta Al-Qur’an anak adalah Khat Naskhi!',
            rangkuman: [
              'Menulis Arab dimulai dari kanan ke kiri dengan memperhatikan garis pijak.',
              'Enam huruf pemisah (ا د ذ ر ز و) tidak menyambung ke sebelah kiri.',
            ],
            extraPg: [
              {
                soal: 'Kelompok 6 huruf hijaiyah yang tidak dapat disambung dengan huruf sesudahnya (sebelah kiri) adalah ....',
                benar: 'ا د ذ ر ز و',
                salah: ['ب ت ث ن ي', 'ق ط ب ج د', 'س ش ص ض ط'],
                pembahasan: 'Keenam huruf pemisah adalah Alif (ا), Dal (د), Dzal (ذ), Ra (ر), Zai (ز), dan Wau (و).',
                level: 'mudah',
              },
              {
                bacaan: {
                  judul: 'Latihan Merangkai Kata Bahasa Arab',
                  teks: 'Ustaz menuliskan empat huruf terpisah di papan tulis dari kanan ke kiri: مَ – سْ – جِ – دٌ (Mim – Sin – Jim – Dal). Tidak ada huruf pemisah di tiga huruf pertama.',
                },
                soal: 'Hasil rangkaian sambung yang tepat untuk huruf مَ – سْ – جِ – دٌ adalah ....',
                benar: 'مَسْجِدٌ (semua bersambung rapi menjadi satu kata)',
                salah: [
                  'مَ سْجِدٌ (Mim terpisah sendiri)',
                  'مَسْ جِدٌ (Sin tidak bisa menyambung Jim)',
                  'دٌ جِ سْ مَ (terbalik dari kiri ke kanan)',
                ],
                pembahasan: 'Mim, Sin, Jim, dan Dal semuanya bisa disambung dari sebelah kanan sehingga membentuk مَسْجِدٌ (masjidun).',
                level: 'sedang',
              },
            ],
          },
          {
            subBabNo: 2,
            subBabJudul: 'Menulis Per Kata dan Merangkai Ayat Pendek (Q.S. Al-Ikhlas & An-Nasr)',
            gambarFile: IMG.menulisArabRapi,
            halaman: '77–88',
            cp: 'Peserta didik terampil menyalin dan merangkai ayat pendek Al-Qur’an secara lengkap beserta harakat yang benar.',
            atp: 'Menyalin kalimat Bismillah, Q.S. Al-Ikhlas, dan Q.S. An-Nasr dengan tanda baca, harakat, dan pemisahan kata yang benar.',
            pemantik: [
              'Mengapa saat menulis satu ayat Al-Qur’an kita perlu memberi jarak antarkata dan meletakkan harakat di tempat yang tepat?',
              'Apa kesalahan yang sering terjadi saat anak menyalin Q.S. Al-Ikhlas?',
            ],
            pengertian: 'Menyalin dan merangkai ayat pendek berarti menuliskan kata demi kata Al-Qur’an dari kanan ke kiri dengan bentuk sambungan tepat, jarak antarkata jelas, titik huruf akurat, serta harakat (fathah, kasrah, dammah, sukun, tasydid) lengkap.',
            bacaanInti: {
              judul: 'Empat Langkah Menyalin Ayat Tanpa Salah Titik',
              teks: 'Saat menyalin Q.S. Al-Ikhlas ("Qul huwallaahu ahad") atau Basmalah, ikuti 4 urutan praktis: (1) Tulis kerangka huruf satu kata penuh dari kanan ke kiri terlebih dahulu; (2) Pasang titik-titik huruf dengan teliti (jangan tertukar 1, 2, atau 3 titik); (3) Beri harakat di atas atau bawah huruf tepat di posisinya; (4) Beri tanda nomor akhir ayat di ujung kiri.',
            },
            contoh: [
              'Menyalin Basmalah: بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ (terdiri dari 4 kata yang dipisah rapi).',
              'Menulis Q.S. Al-Ikhlas ayat 1: قُلْ هُوَ اللّٰهُ أَحَدٌ (4 kata jelas; أَحَدٌ dipisah karena Alif & Dal).',
              'Menulis Q.S. An-Nasr ayat 1: إِذَا جَاءَ نَصْرُ اللّٰهِ وَالْفَتْحُ.',
              'Memeriksa ulang huruf Ha (ح) vs Kha (خ) serta Sin (س) vs Syin (ش) sebelum dikumpulkan.',
            ],
            kosakata: [
              ['Harakat', 'Tanda bunyi vokal dan mati pada tulisan Arab (َ ِ ُ ْ ّ)', 'Tulisan ayat Al-Qur’an siswa SD wajib diberi harakat lengkap.'],
              ['Fathah & Kasrah', 'Garis miring di atas (bunyi "a") dan di bawah (bunyi "i")', 'Huruf pertama pada بِسْمِ memakai harakat kasrah.'],
              ['Dammah (ـُ)', 'Tanda seperti huruf wau kecil di atas huruf (bunyi "u")', 'Kata قُلْ diawali Qaf berharakat dammah.'],
              ['Gigi Huruf (Sin/Syin)', 'Tiga lengkungan kecil pada awal/tengah huruf س dan ش', 'Kata بِسْمِ memiliki tiga gigi huruf Sin sebelum Mim.'],
              ['Lafal Jalalah (اللّٰهُ)', 'Penulisan khusus nama Allah dengan tasydid di atas Lam kedua', 'Berilah tanda tasydid dan harakat jelas pada اللّٰهُ.'],
            ],
            penjelasan: [
              {
                subjudul: 'Cek Ketelitian Sebelum Mengumpulkan Tugas BTQ',
                paragraf: [
                  'Kesalahan paling sering saat menyalin ayat adalah: lupa memberi jarak antarkata sehingga seluruh kalimat menyatu, tertukar jumlah gigi huruf Sin (3 gigi), atau lupa meletakkan harakat sukun (ـْ) dan tasydid (ـّ).',
                  'Biasakan membacanya kembali setelah selesai menulis! Jika bisa dibaca persis sesuai bunyi Q.S. Al-Ikhlas atau An-Nasr, berarti tulisanmu sudah akurat.',
                ],
              },
            ],
            tabel: {
              judul: 'Panduan Menyalin Kata Kunci Surah Pendek',
              kolom: ['Lafal', 'Jumlah Kata', 'Hal yang Wajib Diperhatikan'],
              baris: [
                ['بِسْمِ اللّٰهِ', '2 kata', 'Tiga gigi Sin pada بِسْمِ & tasydid pada اللّٰهُ'],
                ['قُلْ هُوَ اللّٰهُ أَحَدٌ', '4 kata', 'Harakat dammah pada قُلْ, Wau di هُوَ tidak menyambung ke kiri'],
                ['إِذَا جَاءَ نَصْرُ اللّٰهِ', '4 kata', 'Hamzah bawah di إِذَا, Alif pemisah sebelum ء pada جَاءَ'],
              ],
            },
            hafalkan: [
              'Urutan menulis Arab yang rapi: tulis kerangka kata → pasang titik huruf → pasang harakat.',
              'Harakat dasar terdiri atas fathah (a), kasrah (i), dammah (u), sukun (mati), dan tasydid (ganda).',
              'Kata demi kata dipisahkan dengan spasi yang cukup agar mudah dibaca.',
              'Huruf Sin (س) dan Syin (ش) memiliki 3 gigi kecil sebelum huruf berikutnya.',
              'Huruf Alif pada إِذَا atau أَحَدٌ tidak boleh disambung dengan huruf sesudahnya.',
              'Membaca ulang tulisan sendiri memastikan titik, harakat, dan sambungan huruf sudah benar.',
            ],
            tahukahKamu: 'Menyalin ayat Al-Qur’an dengan tangan melatih ketelitian mata, konsentrasi otak, dan keindahan tulisan sekaligus menambah pahala belajar!',
            rangkuman: [
              'Menyalin ayat pendek menuntut ketepatan arah kanan-ke-kiri, sambungan, titik, dan harakat.',
              'Selalu baca kembali hasil salinan ayat untuk memeriksa ketepatannya.',
            ],
            extraPg: [
              {
                soal: 'Agar titik dan tanda harakat tidak tertinggal saat menyalin sebuah kata Arab, langkah paling rapi adalah ....',
                benar: 'Menulis kerangka sambung kata dari kanan ke kiri dahulu, lalu memasang titik dan harakatnya',
                salah: [
                  'Menulis harakat dulu sebelum hurufnya ada',
                  'Menulis dari sebelah kiri ke kanan seperti tulisan Latin',
                  'Menggabungkan semua kata dalam satu ayat tanpa spasi sama sekali',
                ],
                pembahasan: 'Menulis kerangka kata lalu memberi titik dan harakat mencegah tinta berantakan dan harakat bergeser.',
                level: 'mudah',
              },
              {
                soal: 'Pada ayat pertama Q.S. Al-Ikhlas (قُلْ هُوَ اللّٰهُ أَحَدٌ), berapakah jumlah kata yang terpisah dengan spasi?',
                benar: '4 kata (قُلْ – هُوَ – اللّٰهُ – أَحَدٌ)',
                salah: ['2 kata', '3 kata', '6 kata'],
                pembahasan: 'Ayat tersebut terdiri atas 4 kata: قُلْ, هُوَ, اللّٰهُ, dan أَحَدٌ.',
                level: 'sedang',
              },
            ],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // 11. SENI DAN BUDAYA — SENI MUSIK (OPSIONAL) — 2 BAB, 4 SUB BAB (Unit 3 & 4)
  // =========================================================================
  {
    slug: 'seni-musik',
    nama: 'Seni dan Budaya (Seni Musik)',
    namaPendek: 'Seni Musik',
    ikon: 'music',
    warnaBlok: '#BE185D',
    warnaAksen: '#9D174D',
    opsional: true,
    defaultImg: IMG.seniMusikTari,
    deskripsi: 'SIBI Seni Musik SD Kelas IV Unit 3 & 4: Dinamika keras–lembut, tempo lagu, birama 2/4–3/4–4/4 & dirigen, lagu daerah Nusantara/Jawa Timur, dan ansambel musik kreatif.',
    bukuUtama: 'Buku Panduan Guru Seni Musik untuk SD Kelas IV',
    penulisBuku: 'A.M. Susilo Pratomo dan Ayu Tresna Yunita',
    penerbitBuku: 'Pusat Kurikulum dan Perbukuan, Kemendikbudristek',
    tahunBuku: 2021,
    bab: [
      {
        babNo: 3,
        babJudul: 'Unit 3: Dinamika, Tempo, Ketukan, dan Menjadi Dirigen',
        ikon: 'music',
        halaman: '97–144',
        verifikasi: true,
        deskripsi: 'Memahami keras-lembutnya suara (dinamika), cepat-lambatnya lagu (tempo), serta pola gerak dirigen pada birama 2/4, 3/4, dan 4/4.',
        subBab: [
          {
            subBabNo: 1,
            subBabJudul: 'Dinamika (Keras–Lembut) dan Tempo Lagu',
            gambarFile: IMG.seniMusikTari,
            halaman: '97–118',
            cp: 'Peserta didik memahami dan mempraktikkan unsur ekspresi musik berupa dinamika dan tempo saat bernyanyi.',
            atp: 'Membedakan tanda dinamika (f, mf, p) serta jenis tempo lambat (Largo), sedang (Moderato), dan cepat (Allegro).',
            pemantik: [
              'Mengapa lagu "Hari Merdeka" dinyanyikan cepat dan keras, sedangkan lagu "Syukur" dinyanyikan lambat dan lembut?',
              'Apa istilah musik untuk keras-lembut dan cepat-lambat?',
            ],
            pengertian: 'Dinamika adalah tingkat keras dan lembutnya suara saat menyanyikan atau memainkan musik. Tempo adalah ukuran cepat atau lambatnya ketukan suatu lagu.',
            bacaanInti: {
              judul: 'Dua Bumbu Ekspresi Lagu: Dinamika dan Tempo',
              teks: 'Bayangkan jika seluruh lagu di dunia dinyanyikan dengan suara datar dan kecepatan yang sama—pasti membosankan! Dalam seni musik, dua unsur utama pemberi jiwa pada lagu adalah DINAMIKA (mengatur suara keras seperti forte [f] atau lembut seperti piano [p]) dan TEMPO (mengatur kecepatan lagu, dari lambat/Largo, sedang/Moderato, hingga cepat/Allegro).',
            },
            contoh: [
              'Dinamika forte (f = keras/lantang) dipakai saat menyanyikan bagian puncak lagu "Berkibarlah Benderaku".',
              'Dinamika piano (p = lembut) dipakai saat menyanyikan lagu pengantar tidur "Nina Bobo" atau bagian lembut lagu "Syukur".',
              'Tempo cepat (Allegro): lagu "Maju Tak Gentar" dan "Rek Ayo Rek" khas Jawa Timur.',
              'Tempo lambat (Largo/Adagio): lagu "Mengheningkan Cipta" dan "Bagimu Negeri".',
            ],
            kosakata: [
              ['Dinamika', 'Keras atau lembutnya penyajian suara/bunyi dalam musik', 'Tanda dinamika mencegah nyanyian terdengar datar.'],
              ['Forte (f)', 'Tanda dinamika yang berarti dinyanyikan dengan suara keras/kuat', 'Huruf "f" pada partitur dibaca forte.'],
              ['Piano (p)', 'Tanda dinamika yang berarti dinyanyikan dengan suara lembut', 'Huruf "p" pada partitur berarti lembut, bukan nama alat musik.'],
              ['Crescendo', 'Perubahan suara dari lembut menjadi semakin keras (<)', 'Bagian reff sering memakai efek crescendo.'],
              ['Tempo', 'Cepat atau lambatnya lagu yang diukur dalam ketukan per menit', 'Alat pengukur ketukan tempo disebut metronom.'],
            ],
            penjelasan: [
              {
                subjudul: 'Cara Cepat Hafal Tanda Dinamika & Tempo (Istilah Italia)',
                paragraf: [
                  'Untuk DINAMIKA: p = piano (lembut/pelan), mp = mezzo piano (agak lembut), mf = mezzo forte (agak keras), f = forte (keras), ff = fortissimo (sangat keras). Perubahan makin keras disebut crescendo (<), makin lembut disebut decrescendo (>).',
                  'Untuk TEMPO: Lambat (Largo/Lento/Adagio), Sedang (Andante = seperti berjalan santai; Moderato = sedang), Cepat (Allegro = cepat & gembira; Presto = sangat cepat).',
                ],
                latihanSingkat: {
                  pertanyaan: 'Jika dalam buku lagu tertulis huruf "mf" dan keterangan tempo "Moderato", bagaimana cara menyanyikannya?',
                  jawaban: 'Nyanyikan dengan suara agak keras (mezzo forte) dan kecepatan sedang (Moderato).',
                },
              },
            ],
            tabel: {
              judul: 'Istilah Pokok Dinamika dan Tempo Musik',
              kolom: ['Unsur', 'Istilah / Simbol', 'Arti & Contoh Lagu'],
              baris: [
                ['Dinamika', 'p (Piano) / pp', 'Lembut / sangat lembut — "Syukur", "Nina Bobo"'],
                ['Dinamika', 'f (Forte) / mf', 'Keras / agak keras — "Hari Merdeka"'],
                ['Tempo Lambat', 'Largo / Adagio', 'Lambat dan khidmat — "Mengheningkan Cipta"'],
                ['Tempo Sedang', 'Andante / Moderato', 'Sedang — "Ibu Kita Kartini"'],
                ['Tempo Cepat', 'Allegro / Presto', 'Cepat & bersemangat — "Maju Tak Gentar", "Rek Ayo Rek"'],
              ],
            },
            hafalkan: [
              'Dinamika adalah keras lembutnya lagu; Tempo adalah cepat lambatnya lagu.',
              'f (forte) = keras; mf (mezzo forte) = agak keras; p (piano) = lembut.',
              'Crescendo (<) = suara makin keras; Decrescendo (>) = suara makin lembut.',
              'Tempo lambat = Largo / Adagio; Tempo sedang = Moderato / Andante; Tempo cepat = Allegro.',
              'Alat pengukur kecepatan ketukan tempo disebut metronom.',
              'Pemilihan dinamika dan tempo harus sesuai dengan makna lirik lagunya.',
            ],
            tahukahKamu: 'Banyak istilah musik memakai bahasa Italia karena standar notasi musik modern pertama kali disusun dan dibukukan di Italia ratusan tahun lalu!',
            rangkuman: [
              'Dinamika (f, mf, p) dan tempo (Largo, Moderato, Allegro) membuat lagu terdengar ekspresif.',
              'Sesuaikan suara dan kecepatan bernyanyi dengan pesan emosional lagu.',
            ],
            extraPg: [
              {
                soal: 'Saat lomba paduan suara SD di Sidoarjo, dirigen memberi tanda "f" (forte). Artinya peserta harus menyanyi dengan suara ....',
                benar: 'Keras dan lantang',
                salah: ['Sangat pelan hampir berbisik', 'Terputus-putus sambil diam', 'Diperlambat hingga berhenti'],
                pembahasan: 'Tanda dinamika forte (f) menuntut bunyi dinyanyikan dengan kuat/keras.',
                level: 'mudah',
              },
              {
                soal: 'Lagu "Mengheningkan Cipta" yang khidmat dan syahdu dinyanyikan menggunakan tempo ....',
                benar: 'Lambat (Largo / Adagio)',
                salah: ['Sangat cepat (Presto)', 'Tergesa-gesa', 'Cepat gembira (Allegro)'],
                pembahasan: 'Suasana hening dan khidmat dibawakan dengan tempo lambat.',
                level: 'mudah',
              },
            ],
          },
          {
            subBabNo: 2,
            subBabJudul: 'Ketukan Birama (2/4, 3/4, 4/4) dan Menjadi Dirigen',
            gambarFile: IMG.seniMusikTari,
            halaman: '119–144',
            cp: 'Peserta didik mengenal tanda birama dan mempraktikkan pola ayunan tangan dirigen untuk memimpin nyanyian bersama.',
            atp: 'Menjelaskan arti tanda birama 2/4, 3/4, 4/4 dan gerakan tangan dirigen sesuai jumlah ketukan.',
            pemantik: [
              'Mengapa saat upacara hari Senin di sekolah ada seorang teman berdiri di depan mengayunkan tangan?',
              'Apa perbedaan jumlah ketukan setiap ruas pada lagu "Indonesia Raya" (4/4) dan "Burung Kakaktua" (3/4)?',
            ],
            pengertian: 'Birama adalah banyaknya ketukan teratur dalam setiap satu ruas (bar) musik, misalnya 2/4, 3/4, dan 4/4. Dirigen (konduktor) adalah pemimpin paduan suara atau orkestra yang mengatur tempo, masuknya suara, dan dinamika lewat gerakan tangan.',
            bacaanInti: {
              judul: 'Tugas Penting Dirigen di Upacara Sekolah',
              teks: 'Setiap Senin pagi saat upacara di halaman SD Kecamatan Porong, petugas dirigen berdiri menghadap seluruh peserta upacara. Angka atas pada tanda birama menunjukkan jumlah ketukan per ruas: 2/4 (2 ketukan, gerak tangan turun–naik), 3/4 (3 ketukan, pola segitiga turun–kanan–atas), dan 4/4 (4 ketukan, pola turun–kiri–kanan–atas)!',
            },
            contoh: [
              'Birama 2/4 (2 ketukan/birama): lagu "Hari Merdeka", "Cicak di Dinding", gerak dirigen turun–naik.',
              'Birama 3/4 (3 ketukan/birama): lagu "Burung Kakaktua", "Desaku", "Tanah Airku".',
              'Birama 4/4 (4 ketukan/birama): lagu "Indonesia Raya", "Bagimu Negeri", "Rek Ayo Rek".',
              'Gerak dirigen selalu diawali aba-aba persiapan (in-take/upbeat) agar penyanyi mulai serempak.',
            ],
            kosakata: [
              ['Birama', 'Jumlah ketukan tetap dalam setiap satu ruas (bar) lagu', 'Garis tegak pemisah antar-ruas disebut garis birama.'],
              ['Dirigen', 'Pemimpin penyanyi/pemusik dengan isyarat gerak tangan dan wajah', 'Dirigen upacara harus hafal ketukan lagu Indonesia Raya.'],
              ['Birama 2/4', 'Setiap satu birama terdiri atas 2 ketukan seperempat', 'Ketukan baris-berbaris biasanya berbirama 2/4.'],
              ['Birama 3/4', 'Setiap satu birama terdiri atas 3 ketukan (pola segitiga)', 'Lagu "Burung Kakaktua" berbirama 3/4.'],
              ['Birama 4/4', 'Setiap satu birama terdiri atas 4 ketukan (ketukan 1 paling kuat)', 'Sebagian besar lagu wajib Indonesia berbirama 4/4.'],
            ],
            penjelasan: [
              {
                subjudul: 'Aturan Wajib Ketukan Pertama dan Arah Tangan Dirigen',
                paragraf: [
                  'Ingat selalu aturan dasar birama: KETUKAN PERTAMA selalu bergerak TURUN lurus ke bawah sebagai aksen terkuat! Lalu ketukan TERAKHIR selalu bergerak NAIK kembali ke atas bersiap masuk ke birama berikutnya.',
                  '• Pola 2/4: (1) Turun – (2) Naik.',
                  '• Pola 3/4 (Segitiga): (1) Turun – (2) Samping luar (kanan) – (3) Naik serong ke tengah atas.',
                  '• Pola 4/4: (1) Turun – (2) Masuk ke kiri – (3) Keluar ke kanan – (4) Naik ke atas.',
                ],
              },
            ],
            tabel: {
              judul: 'Pola Tanda Birama dan Gerakan Tangan Dirigen',
              kolom: ['Birama', 'Jumlah Ketukan', 'Arah Gerak Dirigen & Contoh Lagu'],
              baris: [
                ['2/4', '2 ketukan per birama', 'Turun – Naik ("Hari Merdeka", "Ampar-Ampar Pisang")'],
                ['3/4', '3 ketukan per birama', 'Turun – Kanan – Naik ("Burung Kakaktua", "Desaku")'],
                ['4/4', '4 ketukan per birama', 'Turun – Kiri – Kanan – Naik ("Indonesia Raya", "Garuda Pancasila")'],
              ],
            },
            hafalkan: [
              'Birama adalah jumlah ketukan berulang teratur di setiap ruas lagu.',
              'Dirigen adalah orang yang memimpin nyanyian bersama atau orkestra dengan isyarat tangan.',
              'Birama 2/4 memiliki 2 ketukan per birama (contoh: "Hari Merdeka").',
              'Birama 3/4 memiliki 3 ketukan per birama membentuk pola segitiga (contoh: "Burung Kakaktua").',
              'Birama 4/4 memiliki 4 ketukan per birama (contoh: "Indonesia Raya").',
              'Ketukan ke-1 pada semua pola dirigen selalu mengayun ke bawah.',
            ],
            tahukahKamu: 'Pada lagu kebangsaan "Indonesia Raya" (4/4), nada pembuka "In-do-ne-sia..." dimulai pada ketukan lemah ke-4 sebelum jatuh ke ketukan kuat ke-1!',
            rangkuman: [
              'Tanda birama menentukan jumlah ketukan tiap ruas (2, 3, atau 4 ketukan).',
              'Dirigen membantu seluruh peserta menyanyi tepat waktu, kompak, dan bersemangat.',
            ],
            extraPg: [
              {
                soal: 'Pada tanda birama 3/4, gerakan tangan dirigen untuk memimpin lagu "Burung Kakaktua" membentuk pola ....',
                benar: 'Segitiga (1 turun, 2 ke samping kanan, 3 kembali naik)',
                salah: [
                  'Lingkaran penuh tanpa berhenti',
                  'Tangan diam lurus di samping badan',
                  'Hanya naik turun satu ketukan',
                ],
                pembahasan: 'Birama 3/4 memiliki 3 ketukan sehingga lintasan tangan dirigen membentuk pola segitiga.',
                level: 'sedang',
              },
              {
                soal: 'Lagu kebangsaan "Indonesia Raya" ciptaan W.R. Supratman memiliki tanda birama ....',
                benar: '4/4',
                salah: ['2/4', '3/4', '6/8'],
                pembahasan: 'Indonesia Raya dinyanyikan dalam birama 4/4 (empat ketukan setiap satu birama).',
                level: 'mudah',
              },
            ],
          },
        ],
      },
      {
        babNo: 4,
        babJudul: 'Unit 4: Lagu Daerah Nusantara dan Ansambel Musik Kreatif',
        ikon: 'sparkles',
        halaman: '145–190',
        verifikasi: true,
        deskripsi: 'Menyanyikan lagu wajib serta lagu daerah Jawa Timur & Nusantara, dan memainkan musik ansambel dengan alat ritmis serta melodis.',
        subBab: [
          {
            subBabNo: 1,
            subBabJudul: 'Lagu Wajib Nasional dan Lagu Daerah Nusantara / Jawa Timur',
            gambarFile: IMG.seniMusikTari,
            halaman: '145–167',
            cp: 'Peserta didik mengenal perbedaan lagu wajib nasional dan lagu daerah Nusantara serta menyanyikannya sesuai artikulasi dan rasa.',
            atp: 'Menyebutkan judul lagu daerah Jawa Timur serta asal daerah lagu Nusantara dan makna liriknya.',
            pemantik: [
              'Apa lagu daerah terkenal dari Jawa Timur yang bercerita tentang jalan-jalan di Tunjungan atau perahu nelayan?',
              'Mengapa lagu daerah memakai bahasa daerah setempat dan penciptanya sering tidak diketahui (NN)?',
            ],
            pengertian: 'Lagu Wajib Nasional adalah lagu bertema cinta tanah air, perjuangan, dan persatuan bangsa Indonesia yang wajib diketahui seluruh warga. Lagu Daerah adalah lagu tradisional milik suatu daerah yang memakai bahasa dan cengkok daerah untuk menyertai permainan, tarian, atau adat istiadat.',
            bacaanInti: {
              judul: 'Kekayaan Lagu Daerah dari Jawa Timur hingga Nusantara',
              teks: 'Setiap provinsi di Indonesia memiliki lagu daerah kebanggaan! Dari Jawa Timur dan Madura, kita mengenal lagu ceria "Rek Ayo Rek" (Is Haryanto), "Tanjung Perak", dan "Tanduk Majeng" tentang kegigihan nelayan melaut. Menguasai lagu daerah membiasakan lidah menghargai keanekaragaman budaya Nusantara.',
            },
            contoh: [
              'Jawa Timur: "Rek Ayo Rek", "Tanjung Perak", "Gai Bintang" (Madura), "Tanduk Majeng" (Madura).',
              'Jawa Tengah: "Gundhul-Gundhul Pacul", "Cublak-Cublak Suweng", "Suwe Ora Jamu".',
              'Daerah lain: "Ampar-Ampar Pisang" (Kalimantan Selatan), "Apuse" (Papua), "Bungong Jeumpa" (Aceh).',
              'Lagu Wajib Nasional: "Satu Nusa Satu Bangsa" (L. Manik), "Rayuan Pulau Kelapa" (Ismail Marzuki).',
            ],
            kosakata: [
              ['Lagu Daerah', 'Lagu tradisional yang lahir dan berkembang di suatu daerah memakai bahasa lokal', 'Lagu "Tanduk Majeng" berkisah tentang nelayan Madura.'],
              ['Lagu Wajib Nasional', 'Lagu kebangsaan dan patriotisme untuk menumbuhkan cinta tanah air', 'Lagu "Bagimu Negeri" diciptakan oleh Kusbini.'],
              ['Artikulasi', 'Kejelasan pengucapan huruf vokal dan konsonan lirik saat bernyanyi', 'Artikulasi yang jelas membuat makna lagu tersampaikan.'],
              ['Intonasi', 'Ketepatan tinggi rendahnya nada (pitch) saat menyanyi agar tidak sumbang', 'Latihan solmisasi melatih ketepatan intonasi.'],
              ['Anonim (NN)', 'No Name — pencipta lagu daerah yang bersifat turun-temurun tidak tercatat', 'Banyak lagu dolanan klasik berstatus NN.'],
            ],
            penjelasan: [
              {
                subjudul: 'Tiga Teknik Bernyanyi yang Baik',
                paragraf: [
                  '1) Pernapasan Diafragma: tarik napas hingga perut terasa mengembang agar suara stabil dan napas panjang.',
                  '2) Artikulasi: buka mulut dengan wajar saat mengucapkan a-i-u-e-o agar lirik bahasa daerah atau Indonesia terdengar jelas.',
                  '3) Intonasi: dengarkan nada awal dari pianika atau gitar dengan cermat supaya tidak meleset (fals).',
                ],
              },
            ],
            tabel: {
              judul: 'Daftar Lagu Daerah Populer dan Asal Provinsinya',
              kolom: ['Judul Lagu', 'Asal Provinsi', 'Tema / Makna Singkat'],
              baris: [
                ['Rek Ayo Rek & Tanduk Majeng', 'Jawa Timur', 'Semangat persahabatan & kehidupan nelayan pesisir'],
                ['Gundhul-Gundhul Pacul', 'Jawa Tengah', 'Amanat menjadi pemimpin yang rendah hati & jujur'],
                ['Ampar-Ampar Pisang', 'Kalimantan Selatan', 'Permainan mengolah makanan pisang rimpi'],
                ['Bungong Jeumpa', 'Aceh', 'Keindahan bunga cempaka kebanggaan Aceh'],
                ['Apuse', 'Papua', 'Perpisahan mengharukan cucu dengan kakek-nenek'],
              ],
            },
            hafalkan: [
              'Lagu daerah menggunakan bahasa daerah setempat dan sering berstatus turun-temurun (NN).',
              'Contoh lagu daerah Jawa Timur: "Rek Ayo Rek", "Tanjung Perak", dan "Tanduk Majeng".',
              'Contoh lagu daerah Nusantara: "Bungong Jeumpa" (Aceh), "Ampar-Ampar Pisang" (Kalsel), "Apuse" (Papua).',
              'Artikulasi adalah kejelasan pengucapan kata-kata lagu; Intonasi adalah ketepatan tinggi rendah nada.',
              'Teknik pernapasan terbaik dalam bernyanyi adalah pernapasan diafragma (perut).',
              'Komponis lagu wajib terkenal: W.R. Supratman, Ibu Sud, H. Mutahar, L. Manik, Kusbini.',
            ],
            tahukahKamu: 'Pada lirik "Tanduk Majeng", dua layar perahu nelayan Madura tampak seperti tanduk ("tanduk majeng") saat mereka melaut mencari ikan di malam hari!',
            rangkuman: [
              'Lagu daerah dan lagu wajib menumbuhkan cinta budaya dan tanah air.',
              'Bernyanyi merdu memadukan intonasi tepat, artikulasi jelas, dan pernapasan diafragma.',
            ],
            extraPg: [
              {
                soal: 'Pasangan lagu daerah dan asalnya yang TEPAT di bawah ini adalah ....',
                benar: 'Tanduk Majeng dari Jawa Timur dan Apuse dari Papua',
                salah: [
                  'Ampar-Ampar Pisang dari Aceh dan Bungong Jeumpa dari Bali',
                  'Rek Ayo Rek dari Papua dan Yamko Rambe Yamko dari Jawa Timur',
                  'Gundhul-Gundhul Pacul dari Kalimantan Barat',
                ],
                pembahasan: 'Tanduk Majeng berasal dari Jawa Timur (Madura) dan Apuse berasal dari Papua.',
                level: 'mudah',
              },
              {
                soal: 'Dalam teknik vokal, kejelasan pengucapan huruf hidup dan huruf mati lirik lagu saat bernyanyi disebut ....',
                benar: 'Artikulasi',
                salah: ['Tempo', 'Birama', 'Forte'],
                pembahasan: 'Artikulasi memastikan kata-kata syair dapat didengar dengan jelas oleh pendengar.',
                level: 'mudah',
              },
            ],
          },
          {
            subBabNo: 2,
            subBabJudul: 'Bermain Ansambel Musik (Alat Melodis dan Ritmis)',
            gambarFile: IMG.seniMusikTari,
            halaman: '168–190',
            cp: 'Peserta didik memahami jenis ansambel serta membedakan fungsi alat musik ritmis, melodis, dan harmonis dalam permainan kelompok.',
            atp: 'Mengelompokkan alat musik ritmis (kendang, marakas, tamborin) dan melodis (pianika, rekorder, angklung) serta kekompakan ansambel.',
            pemantik: [
              'Jika temanmu meniup pianika sambil yang lain mengetuk tamborin atau botol berisi beras, suara apa yang dihasilkan?',
              'Apa perbedaan alat musik yang bisa memainkan melodi do-re-mi dengan alat musik pengatur ketukan?',
            ],
            pengertian: 'Ansambel musik adalah kegiatan bermain musik secara bersama-sama menggunakan beberapa alat musik yang sejenis atau bermacam-macam jenis. Dalam ansambel, kita memadukan alat musik ritmis (pengatur ketukan tanpa nada do-re-mi) dan alat musik melodis (penghasil nada melodi).',
            bacaanInti: {
              judul: 'Ansambel Kelas 4: Paduan Botol Pasir, Pianika, dan Rekorder',
              teks: 'Untuk membentuk kelompok musik di kelas tidak harus membeli alat mahal! Alat musik RITMIS dapat dibuat dari barang daur ulang seperti botol air mineral diisi biji kacang hijau sebagai marakas, atau galon air bekas sebagai drum perkusi. Ketika dipadukan dengan alat musik MELODIS seperti pianika dan rekorder yang membawa nada lagu, jadilah ansambel campuran yang kompak dan merdu!',
            },
            contoh: [
              'Ansambel SEJENIS: sekelompok siswa seluruhnya memainkan alat musik yang sama, misalnya kelompok rekorder semua atau kelompok angklung semua.',
              'Ansambel CAMPURAN: gabungan berbagai alat musik berbeda, misalnya pianika + rekorder + gitar + tamborin/marakas.',
              'Alat musik RITMIS (tidak bernada): kendang, rebana, tamborin, triangel, marakas, kastanyet, drum.',
              'Alat musik MELODIS (bernada do-re-mi): pianika, rekorder (suling), angklung, saron gamelan, kolintang.',
            ],
            kosakata: [
              ['Ansambel', 'Bermain musik secara bersama-sama dalam satu kelompok terpadu', 'Ansambel berasal dari kata Prancis "ensemble" (bersama-sama).'],
              ['Ansambel Sejenis', 'Kelompok musik yang memainkan satu jenis alat musik yang sama', 'Ensembel rekorder SD bermain serempak di panggung.'],
              ['Ansambel Campuran', 'Kelompok musik yang memadukan beberapa alat musik berbeda jenis', 'Pianika, gitar, dan tamborin membentuk ansambel campuran.'],
              ['Alat Musik Ritmis', 'Alat musik tidak bernada yang berfungsi mengatur ketukan dan irama', 'Marakas dan kendang merupakan alat musik ritmis.'],
              ['Alat Musik Melodis', 'Alat musik bernada untuk membawakan melodi utama lagu', 'Pianika dan suling rekorder adalah alat musik melodis.'],
            ],
            penjelasan: [
              {
                subjudul: 'Tiga Fungsi Alat Musik dan Kunci Sukses Ansambel',
                paragraf: [
                  '1) Alat Ritmis = pengatur ketukan/tempo (kendang, drum, tamborin, marakas, triangel).',
                  '2) Alat Melodis = pembawa nada lagu utama (pianika, rekorder, seruling, biola).',
                  '3) Alat Harmonis = pengiring akor penambah keindahan (gitar, piano, sasando).',
                  'Kunci sukses ansambel kelas: patuhi aba-aba dirigen/tempo, jaga kebersihan alat tiup masing-masing, dan JANGAN bermain terlalu keras hingga menutupi teman lain!',
                ],
              },
            ],
            tabel: {
              judul: 'Pengelompokan Alat Musik Menurut Fungsinya',
              kolom: ['Fungsi', 'Ciri Khas', 'Contoh Alat Musik'],
              baris: [
                ['Ritmis', 'Tidak bernada, pengatur irama/ketukan', 'Kendang, rebana, tamborin, marakas, triangel, drum'],
                ['Melodis', 'Bernada (do–re–mi), memainkan melodi utama', 'Pianika, rekorder, seruling, saron, angklung'],
                ['Harmonis', 'Dapat memproduksi beberapa nada sekaligus (akor)', 'Gitar, piano, keyboard, sasando'],
              ],
            },
            hafalkan: [
              'Ansambel adalah bermain musik secara bersama-sama dengan harmonis.',
              'Ansambel sejenis memakai satu macam alat musik; ansambel campuran memadukan berbagai alat musik.',
              'Alat musik RITMIS tidak bernada dan berfungsi mengatur ketukan (kendang, tamborin, marakas, triangel).',
              'Alat musik MELODIS bernada dan memainkan nada utama lagu (pianika, rekorder, suling, angklung).',
              'Alat musik HARMONIS memainkan pengiring akor (gitar, piano, sasando).',
              'Kekompakan tempo dan saling mendengarkan adalah kunci bermain ansambel.',
            ],
            tahukahKamu: 'Angklung dari Jawa Barat adalah alat musik bambu melodis tradisional Indonesia yang telah diakui UNESCO sebagai Warisan Budaya Dunia sejak tahun 2010!',
            rangkuman: [
              'Ansambel dibagi menjadi ansambel sejenis dan ansambel campuran.',
              'Alat ritmis menjaga irama ketukan, alat melodis membawa melodi, alat harmonis memperkaya akor.',
            ],
            extraPg: [
              {
                soal: 'Di bawah ini yang seluruhnya merupakan contoh alat musik RITMIS (pengatur ketukan tanpa nada do-re-mi) adalah ....',
                benar: 'Kendang, tamborin, marakas, dan triangel',
                salah: [
                  'Pianika, rekorder, dan angklung',
                  'Gitar, biola, dan seruling',
                  'Piano, kolintang, dan saron',
                ],
                pembahasan: 'Kendang, tamborin, marakas, dan triangel memproduksi bunyi ketukan berirama tanpa tangga nada melodis.',
                level: 'mudah',
              },
              {
                soal: 'Kelompok musik siswa kelas 4 yang memadukan permainan pianika, gitar, dan tamborin botol plastik disebut ansambel ....',
                benar: 'Campuran',
                salah: ['Sejenis', 'Solo / tunggal', 'Akapela'],
                pembahasan: 'Karena memakai lebih dari satu jenis alat musik berbeda (melodis, harmonis, ritmis), disebut ansambel campuran.',
                level: 'mudah',
              },
            ],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // 12. SENI DAN BUDAYA — SENI TARI (OPSIONAL) — 2 BAB, 4 SUB BAB (Unit 2 & 3)
  // =========================================================================
  {
    slug: 'seni-tari',
    nama: 'Seni dan Budaya (Seni Tari)',
    namaPendek: 'Seni Tari',
    ikon: 'sparkles',
    warnaBlok: '#0EA5E9',
    warnaAksen: '#0369A1',
    opsional: true,
    defaultImg: IMG.seniMusikTari,
    deskripsi: 'SIBI Seni Tari SD Kelas IV Unit 2 & 3: Tari bertema permainan tradisional, pola lantai & level gerak, unsur utama tari (Wiraga-Wirama-Wirasa), serta tari Jawa Timur & Sidoarjo.',
    bukuUtama: 'Buku Panduan Guru Seni Tari untuk SD Kelas IV',
    penulisBuku: 'Dinda Satya Upaja Budi dan Eny Kusumastuti',
    penerbitBuku: 'Pusat Kurikulum dan Perbukuan, Kemendikbudristek',
    tahunBuku: 2021,
    bab: [
      {
        babNo: 2,
        babJudul: 'Unit 2: Tari Bertema Permainan Tradisional',
        ikon: 'users',
        halaman: '53–104',
        verifikasi: true,
        deskripsi: 'Mengubah gerak permainan tradisional (Gobak Sodor, Cublak-Cublak Suweng) menjadi gerak tari bermakna serta mengenal pola lantai dan level gerak.',
        subBab: [
          {
            subBabNo: 1,
            subBabJudul: 'Mengolah Gerak Permainan Tradisional Menjadi Gerak Tari',
            gambarFile: IMG.seniMusikTari,
            halaman: '53–78',
            cp: 'Peserta didik mengidentifikasi dan merangkai gerak permainan tradisional menjadi gerak tari sederhana yang indah.',
            atp: 'Menyebutkan contoh permainan tradisional Jawa Timur serta konsep tenaga, ruang, dan waktu (TRW) dalam gerak tari.',
            pemantik: [
              'Gerak berlari menghindar di permainan Gobak Sodor kalau diperindah mengikuti musik bisa jadi tarian apa?',
              'Apa bedanya gerak sehari-hari (gerak murni/olahraga) dengan gerak tari (gerak stilisasi)?',
            ],
            pengertian: 'Tari bertema permainan tradisional adalah rangkaian gerak tari kreatif yang bersumber dari aktivitas bermain anak-anak Nusantara (seperti Gobak Sodor, Cublak-Cublak Suweng, Engklek, dan Lompat Tali) yang diperhalus keindahannya (distilisasi) dengan unsur tenaga, ruang, dan waktu.',
            bacaanInti: {
              judul: 'Tiga Elemen Rahasia Gerak Tari: Tenaga – Ruang – Waktu',
              teks: 'Mengapa gerak berjalan biasa belum tentu disebut menari? Karena gerak tari telah melewati proses penghalusan keindahan dan diatur oleh tiga elemen dasar: TENAGA (kuat saat melompat, lembut saat melenggang), RUANG (lebar saat merentangkan tangan, sempit saat berkerumun), dan WAKTU/TEMPO (cepat saat kejar-kejaran, lambat saat mengendap)!',
            },
            contoh: [
              'Permainan Gobak Sodor → gerak menghadang dengan rentangan tangan kuat dan kaki melangkah ke samping kanan–kiri.',
              'Permainan Cublak-Cublak Suweng → gerak duduk melingkar, menepuk punggung ringan berirama, dan jari menunjuk ceria.',
              'Permainan Engklek → gerak meloncat satu kaki dengan keseimbangan rapi sesuai ketukan.',
              'Permainan Egrang/Bakiak → gerak berjalan serempak melatih kekompakan anggota kelompok.',
            ],
            kosakata: [
              ['Tenaga (Tari)', 'Intensitas kuat atau lemahnya otot saat menggerakkan tubuh', 'Gerak menepis angin membutuhkan tenaga yang kuat.'],
              ['Ruang (Tari)', 'Ukuran jangkauan gerak tubuh (luas/besar atau sempit/kecil)', 'Merentangkan kedua tangan menciptakan ruang gerak luas.'],
              ['Waktu (Tari)', 'Cepat atau lambatnya durasi suatu gerakan (tempo)', 'Gerak kejar-kejaran diiringi tempo cepat.'],
              ['Stilisasi', 'Penghalusan gerak keseharian menjadi gerak tari yang estetis', 'Gerak berjalan biasa distilisasi menjadi lenggok tari.'],
              ['Permainan Tradisional', 'Permainan warisan daerah yang dimainkan berkelompok tanpa gawai', 'Gobak Sodor dan Engklek adalah permainan tradisional sehat.'],
            ],
            penjelasan: [
              {
                subjudul: 'Dari Halaman Sekolah ke Panggung Tari',
                paragraf: [
                  'Untuk menyusun tari permainan tradisional kelompok: (1) Pilih 1 permainan daerah yang dikenal baik; (2) Pecah menjadi 3 bagian gerak—gerak persiapan mengajak teman, gerak inti permainan, dan gerak penutup merayakan kemenangan/kerukunan; (3) Ulangi sesuai hitungan 1 × 8 dengan diiringi tembang dolanan.',
                ],
              },
            ],
            tabel: {
              judul: 'Mengubah Gerak Permainan Tradisional ke Gerak Tari',
              kolom: ['Nama Permainan', 'Gerak Asli', 'Pengolahan Unsur Tari'],
              baris: [
                ['Gobak Sodor', 'Berlari, berkelit, merentang menghadang', 'Tenaga kuat, ruang lebar, tempo cepat'],
                ['Cublak-Cublak Suweng', 'Duduk melingkar, menebak tangan', 'Tenaga ringan, ruang sempit, irama ceria'],
                ['Engklek / Sunda Manda', 'Melompat satu kaki di petak', 'Keseimbangan tubuh & tempo teratur'],
                ['Lompat Tali Karet', 'Memutar lengan & melompat berirama', 'Koordinasi tangan-kaki mengikuti hitungan 1–8'],
              ],
            },
            hafalkan: [
              'Tiga elemen dasar gerak tari adalah Tenaga, Ruang, dan Waktu (TRW).',
              'Gerak tari berasal dari gerak sehari-hari atau permainan yang diperindah (distilisasi).',
              'Contoh permainan tradisional penggerak tari: Gobak Sodor, Cublak-Cublak Suweng, Engklek, Bakiak.',
              'Tenaga kuat cocok untuk gerak tegas/menghadang; tenaga lemah untuk gerak lembut.',
              'Ruang gerak sempit dibuat dengan merapat ke badan; ruang gerak luas dengan merentang.',
              'Musik pengiring tari permainan tradisional biasanya memakai tembang dolanan yang riang.',
            ],
            tahukahKamu: 'Permainan tradisional seperti Gobak Sodor dan Bakiak sebenarnya bukan sekadar hiburan, tetapi latihan kebugaran, kecermatan, dan gotong royong tanpa layar HP!',
            rangkuman: [
              'Permainan tradisional kaya akan gerak alami yang menarik diubah menjadi tari kreatif.',
              'Variasi tenaga, ruang, dan waktu membuat tarian hidup dan tidak membosankan.',
            ],
            extraPg: [
              {
                soal: 'Tiga elemen dasar yang membentuk dan membedakan gerak tari dalam ruang pentas adalah ....',
                benar: 'Tenaga, ruang, dan waktu',
                salah: [
                  'Warna, cahaya, dan kertas',
                  'Sisi, sudut, dan keliling',
                  'Gaya tarik, massa, dan berat',
                ],
                pembahasan: 'Setiap gerak tari selalu melibatkan intensitas tenaga, jangkauan ruang, dan kecepatan waktu.',
                level: 'mudah',
              },
              {
                soal: 'Ketika penari merentangkan kedua lengan selebar mungkin dan melangkah besar, ia sedang memanfaatkan unsur ruang tari yang bersifat ....',
                benar: 'Luas / lebar',
                salah: ['Sempit / kecil', 'Mengecil di satu titik', 'Diam tanpa gerak'],
                pembahasan: 'Gerakan membuka tangan dan langkah melebar menggunakan ruang gerak yang luas.',
                level: 'mudah',
              },
            ],
          },
          {
            subBabNo: 2,
            subBabJudul: 'Pola Lantai dan Level Gerak dalam Tari Kelompok',
            gambarFile: IMG.seniMusikTari,
            halaman: '79–104',
            cp: 'Peserta didik memahami berbagai bentuk pola lantai garis lurus dan garis lengkung serta tingkatan level gerak tari.',
            atp: 'Membedakan pola lantai vertikal, horizontal, diagonal, melingkar, serta level tinggi, sedang, dan rendah.',
            pemantik: [
              'Mengapa penari kelompok di panggung sering berpindah dari barisan lurus menjadi bentuk lingkaran atau huruf V?',
              'Apa perbedaan tinggi tubuh penari saat berjongkok dengan saat melompat?',
            ],
            pengertian: 'Pola lantai adalah garis imajiner di lantai yang dilalui penari atau formasi barisan penari saat menari di panggung. Level gerak tari adalah tingkatan tinggi rendahnya posisi tubuh penari (level tinggi, level sedang, dan level rendah).',
            bacaanInti: {
              judul: 'Peta Formasi Penari: Garis Lurus vs Garis Lengkung',
              teks: 'Agar tarian berkelompok terlihat memukau dari depan, penari mengatur perpindahan tempat mengikuti dua pola lantai induk: (1) GARIS LURUS — meliputi Horizontal (berderet ke samping), Vertikal (memanjang ke belakang), Diagonal (menyerong), dan Zig-zag — berkesan kuat dan kokoh; (2) GARIS LENGKUNG — meliputi Lingkaran, Huruf U, Angka 8 — berkesan lembut, akrab, dan ceria seperti formasi permainan Cublak-Cublak Suweng.',
            },
            contoh: [
              'Pola horizontal (sejajar ke samping) digunakan pada Tari Saman Aceh yang penuh kekompakan.',
              'Pola garis lengkung / melingkar dipakai pada Tari Kecak Bali dan tari permainan anak ceria.',
              'Level rendah: penari duduk bersimpuh atau berjongkok di atas panggung.',
              'Level sedang: penari berdiri tegak atau merendahkan lutut (mendak); Level tinggi: penari melompat atau berjinjit sambil mengangkat tangan.',
            ],
            kosakata: [
              ['Pola Lantai', 'Garis lintasan langkah atau formasi posisi penari di atas lantai pentas', 'Pergantian pola lantai membuat pertunjukan tidak menoton.'],
              ['Pola Lurus', 'Formasi vertikal, horizontal, diagonal, atau zig-zag yang berkesan tegas', 'Tari Saman terkenal dengan pola lantai horizontal rapat.'],
              ['Pola Lengkung', 'Formasi lingkaran, melengkung ke depan/belakang yang berkesan luwes/akrab', 'Pola lingkaran cocok saat penari saling berinteraksi.'],
              ['Level Tinggi', 'Posisi tubuh terangkat ke atas (jinjit, melompat, atau diangkat)', 'Gerak melompat menciptakan level tinggi yang dinamis.'],
              ['Level Rendah', 'Posisi tubuh dekat atau menyentuh lantai (duduk, bersimpuh, jongkok)', 'Penari duduk melingkar berada di level rendah.'],
            ],
            penjelasan: [
              {
                subjudul: 'Mengatur Kekompakan Pola Lantai dan Level',
                paragraf: [
                  'Bayangkan sebuah regu tari berisi 6 siswa di Porong: di hitungan 1–8 awal mereka membentuk dua baris horizontal (level sedang), kemudian bergeser serempak ke formasi lingkaran di mana 3 anak duduk (level rendah) dan 3 anak berdiri mengitari mereka (level tinggi). Perbedaan pola lantai dan level inilah yang membuat penonton bertepuk tangan!',
                ],
              },
            ],
            tabel: {
              judul: 'Jenis Pola Lantai dan Level Gerak Tari',
              kolom: ['Kategori', 'Bentuk Spesifik', 'Kesan / Contoh'],
              baris: [
                ['Pola Lurus', 'Vertikal, Horizontal, Diagonal, Zig-Zag', 'Tegas, kuat, kompak — contoh Tari Saman'],
                ['Pola Lengkung', 'Lingkaran, Setengah Lingkaran, Angka 8', 'Lembut, hangat, gembira — contoh Tari Kecak'],
                ['Level Rendah', 'Duduk, bersimpuh, jongkok, berguling', 'Tenang, membumi, mengendap'],
                ['Level Sedang & Tinggi', 'Berdiri tegak/mendak & Melompat/berjinjit', 'Siap siaga (sedang) & riang gagah (tinggi)'],
              ],
            },
            hafalkan: [
              'Pola lantai adalah garis lintasan atau formasi posisi penari di lantai panggung.',
              'Dua kelompok induk pola lantai: pola garis lurus dan pola garis lengkung.',
              'Contoh pola garis lurus: vertikal (depan-belakang), horizontal (kiri-kanan), diagonal, zig-zag.',
              'Contoh pola garis lengkung: lingkaran, setengah lingkaran (huruf U), dan spiral.',
              'Tiga tingkatan level gerak tari: level rendah (duduk/jongkok), level sedang (berdiri), level tinggi (lompat/jinjit).',
              'Kombinasi pola lantai dan level membuat tari kelompok tampak rapi dan indah.',
            ],
            tahukahKamu: 'Dalam tarian daerah Jawa Timur seperti Tari Banjar Kemuning dari Sidoarjo, perpindahan penari membentuk barisan diagonal dan melingkar melambangkan gelombang ombak laut pesisir!',
            rangkuman: [
              'Pola lantai garis lurus berkesan kuat; pola garis lengkung berkesan akrab dan dinamis.',
              'Level rendah, sedang, dan tinggi memberi variasi ketinggian gerak penari.',
            ],
            extraPg: [
              {
                soal: 'Saat bermain dan menari dalam lingkaran seperti tari bertema permainan Cublak-Cublak Suweng, para penari menggunakan pola lantai ....',
                benar: 'Garis lengkung (lingkaran)',
                salah: ['Garis vertikal memanjang', 'Garis diagonal bersilangan', 'Garis zig-zag patah-patah'],
                pembahasan: 'Lingkaran dan lengkungan huruf U termasuk pola lantai garis lengkung.',
                level: 'mudah',
              },
              {
                soal: 'Berikut ini merupakan contoh gerak tari yang berada pada LEVEL TINGGI adalah ....',
                benar: 'Melompat dengan kedua tangan diangkat ke atas kepala',
                salah: [
                  'Duduk bersimpuh sambil menangkupkan tangan',
                  'Berjongkok mengamati kelereng di lantai',
                  'Berdiri tegak biasa tanpa berjinjit',
                ],
                pembahasan: 'Melompat dan berjinjit mengangkat tubuh ke posisi tertinggi di atas lantai (level tinggi).',
                level: 'mudah',
              },
            ],
          },
        ],
      },
      {
        babNo: 3,
        babJudul: 'Unit 3: Tari Bertema Cerita Rakyat dan Tari Tradisional Daerah',
        ikon: 'theater',
        halaman: '105–158',
        verifikasi: true,
        deskripsi: 'Ekspresi tokoh cerita rakyat lewat 3 unsur tari (Wiraga, Wirama, Wirasa) serta mengenal properti dan tarian khas Jawa Timur dan Sidoarjo.',
        subBab: [
          {
            subBabNo: 1,
            subBabJudul: 'Unsur Utama Tari (Wiraga, Wirama, Wirasa) & Ekspresi Tokoh',
            gambarFile: IMG.seniMusikTari,
            halaman: '105–131',
            cp: 'Peserta didik memahami tiga unsur pokok keindahan tari (Wiraga, Wirama, Wirasa) dalam mengekspresikan karakter cerita rakyat.',
            atp: 'Membedakan arti Wiraga, Wirama, dan Wirasa serta menerapkannya untuk menirukan watak tokoh cerita rakyat.',
            pemantik: [
              'Jika kamu menari memerankan tokoh nelayan tangguh dari Sidoarjo, seperti apa raut wajah dan tenaga gerakmu?',
              'Mengapa penari yang hafal gerakan namun melamun tanpa senyum terasa kurang hidup?',
            ],
            pengertian: 'Tari bertema cerita rakyat mengekspresikan watak dan peristiwa kisah daerah (seperti asal-usul Candi Pari, Sura dan Baya, atau Timun Mas) dengan menyatukan tiga unsur utama tari: Wiraga (keterampilan gerak tubuh), Wirama (kesesuaian irama musik), dan Wirasa (penghayatan ekspresi dan rasa).',
            bacaanInti: {
              judul: 'Rumus Tiga "W" Penari Hebat: Wi-RAGA, Wi-RAMA, Wi-RASA',
              teks: 'Setiap guru tari tradisional mengajarkan tiga pilar utama penari: (1) WIRAGA = raga/tubuh yang hafal dan luwes melakukan setiap gerak; (2) WIRAMA = gerak tubuh kompak tepat jatuh pada ketukan irama musik/gamelan; (3) WIRASA = ekspresi wajah dan penghayatan jiwa sesuai watak tokoh (gagah, ceria, takut, atau sedih)! Tanpa salah satu dari ketiganya, tarian belum sempurna.',
            },
            contoh: [
              'Wiraga: kaki mendak kokoh, tangan melentik atau mengepal rapi sesuai bentuk gerak tokoh.',
              'Wirama: perpindahan langkah tepat mengikuti pukulan kendang dan gong pengiring tari.',
              'Wirasa: wajah ceria penuh syukur saat menari bertema panen padi di desa Porong, atau tegas pemberani saat menari tokoh kesatria.',
              'Menghidupkan adegan cerita rakyat Candi Pari melalui gerak menanam, memanen padi, dan bersyukur.',
            ],
            kosakata: [
              ['Wiraga', 'Kemampuan dan keluwesan fisik/tubuh penari menampilkan rangkaian gerak', 'Latihan rutin membuat wiraga penari makin terampil.'],
              ['Wirama', 'Ketepatan gerak tubuh menyatu dengan irama dan ketukan musik pengiring', 'Kendang gamelan sering menjadi patokan wirama penari.'],
              ['Wirasa', 'Penghayatan emosi, ekspresi wajah, dan pendalaman karakter tokoh', 'Wirasa membuat penonton ikut merasakan cerita tarian.'],
              ['Ekspresi (Mimik)', 'Raut wajah penari sesuai watak dan suasana adegan tari', 'Jangan lupa tersenyum atau bersikap tegas sesuai karakter!'],
              ['Tari Naratif', 'Tarian yang menceritakan alur kisah atau legenda daerah', 'Sendratari Ramayana adalah contoh tari bertema cerita.'],
            ],
            penjelasan: [
              {
                subjudul: 'Memerankan Karakter Cerita Rakyat Lewat Gerak',
                paragraf: [
                  'Untuk mengubah cerita rakyat (misalnya Sura & Baya atau Legenda Candi Pari) menjadi gerak tari pendek, bedakan gerakannya: tokoh bijak bergerak tenang-lembut dengan senyum ramah; tokoh hewan laut (ikan/buaya) memakai gerak meliuk atau menerjang tegas; rakyat bergotong royong bergerak kompak berpola melingkar.',
                ],
              },
            ],
            tabel: {
              judul: 'Tiga Unsur Utama Seni Tari (3W)',
              kolom: ['Unsur', 'Akar Kata', 'Makna & Contoh Praktik'],
              baris: [
                ['Wiraga', 'Raga (Tubuh)', 'Hafal urutan gerak, kelenturan tangan, sikap kaki tepat'],
                ['Wirama', 'Irama (Ketukan)', 'Gerakan selaras dengan tempo musik, gendang, dan ketukan'],
                ['Wirasa', 'Rasa (Penghayatan)', 'Mimik wajah & penjiwaan suasana sedih, ceria, atau gagah'],
              ],
            },
            hafalkan: [
              'Tiga unsur pokok penilaian seni tari adalah Wiraga, Wirama, dan Wirasa.',
              'Wiraga = penguasaan dan keterampilan gerak raga/tubuh.',
              'Wirama = ketepatan gerak mengikuti tempo dan irama musik.',
              'Wirasa = penghayatan jiwa dan ekspresi wajah (mimik) sesuai cerita.',
              'Cerita rakyat lokal (seperti Candi Pari atau Sura & Baya) dapat diwujudkan menjadi gerak tari.',
              'Ketiganya (Wiraga, Wirama, Wirasa) harus berpadu serempak saat tampil.',
            ],
            tahukahKamu: 'Banyak siswa sering bingung antara Wiraga (dalam Tari = gerak tubuh) dengan Wiraga dalam Geguritan! Kuncinya sama: Raga selalu berarti tubuh fisik, Irama = ketukan, Rasa = penghayatan emosi.',
            rangkuman: [
              'Wiraga (tubuh), Wirama (irama), dan Wirasa (ekspresi) wajib menyatu dalam tari.',
              'Penghayatan watak tokoh membantu cerita rakyat tersampaikan tanpa kata-kata.',
            ],
            extraPg: [
              {
                soal: 'Penari yang menguasai gerak dengan luwes dan tepat ketukan musik, tetapi wajahnya tampak kaku tanpa penghayatan watak tokoh, berarti masih kurang pada unsur ....',
                benar: 'Wirasa',
                salah: ['Wiraga', 'Wirama', 'Pola lantai'],
                pembahasan: 'Wirasa menyangkut penjiwaan karakter, ekspresi wajah, dan rasa cerita.',
                level: 'sedang',
              },
              {
                soal: 'Kesesuaian perubahan gerak penari dengan ketukan gendang dan irama musik pengiring disebut unsur ....',
                benar: 'Wirama',
                salah: ['Wiraga', 'Wirasa', 'Properti'],
                pembahasan: 'Wirama adalah keselarasan gerak dengan irama dan tempo musik.',
                level: 'mudah',
              },
            ],
          },
          {
            subBabNo: 2,
            subBabJudul: 'Properti, Tata Busana, serta Tari Remo dan Banjar Kemuning Sidoarjo',
            gambarFile: IMG.seniMusikTari,
            halaman: '132–158',
            cp: 'Peserta didik mengenal unsur pendukung tari (properti, tata busana, tata rias) serta tarian tradisional kebanggaan Jawa Timur dan Sidoarjo.',
            atp: 'Menyebutkan fungsi properti tari serta ciri khas Tari Remo (Jawa Timur) dan Tari Banjar Kemuning (Sidoarjo).',
            pemantik: [
              'Mengapa penari Tari Remo memakai gelang lonceng (gongseng) di pergelangan kakinya?',
              'Pernahkah kamu menonton Tari Banjar Kemuning yang berasal dari Kabupaten Sidoarjo?',
            ],
            pengertian: 'Unsur pendukung tari meliputi properti (benda yang dibawa penari seperti selendang, kipas, piring, atau topeng), tata busana (kostum), tata rias, dan iringan musik. Di Jawa Timur dan Sidoarjo, kita berbangga memiliki Tari Remo dan Tari Banjar Kemuning.',
            bacaanInti: {
              judul: 'Mengenal Tari Banjar Kemuning dari Sidoarjo & Tari Remo',
              teks: 'Kabupaten Sidoarjo punya tarian kreasi daerah yang sangat terkenal bernama Tari Banjar Kemuning! Tarian ini terinspirasi dari ketangguhan istri-istri nelayan di Desa Banjar Kemuning, Kecamatan Sedati, Sidoarjo yang tekun bekerja menjaga keluarga saat suami melaut. Sementara di tingkat Provinsi Jawa Timur, Tari Remo populer sebagai tarian penyambutan tamu dengan hentakan kaki berkait gongseng (lonceng kecil) dan sampur (selendang) yang gagah.',
            },
            contoh: [
              'Tari Banjar Kemuning (Sidoarjo): memakai selendang cerah, sanggul khas pesisir, mengisahkan perempuan pesisir Sidoarjo yang gigih.',
              'Tari Remo (Jawa Timur): memakai ikat kepala merah (udheng), sampur (selendang), dan gongseng (gelang lonceng di kaki kanan).',
              'Properti Tari Nusantara lainnya: piring pada Tari Piring (Sumbar), topeng pada Tari Topeng Malangan, payung pada Tari Payung.',
              'Properti buatan sederhana di sekolah: selendang kain, kipas kertas, atau topi caping petani.',
            ],
            kosakata: [
              ['Properti Tari', 'Alat atau benda pelengkap yang dipegang dan dimainkan penari', 'Sampur (selendang) dan piring adalah contoh properti tari.'],
              ['Sampur', 'Selendang panjang yang disampirkan di pinggang atau bahu penari', 'Penari mengibaskan sampur sesuai irama gamelan.'],
              ['Gongseng', 'Gelang berisi lonceng-lonceng kecil di pergelangan kaki penari Remo', 'Hentakan kaki membuat gongseng berbunyi nyaring berirama.'],
              ['Tari Banjar Kemuning', 'Tarian tradisional khas Kabupaten Sidoarjo tentang perempuan pesisir tangguh', 'Tari Banjar Kemuning sering dibawakan pada acara resmi Sidoarjo.'],
              ['Tata Busana & Rias', 'Pakaian kostum serta riasan wajah agar karakter penari jelas terlihat', 'Tata rias panggung membantu ekspresi terlihat dari jauh.'],
            ],
            penjelasan: [
              {
                subjudul: 'Fungsi Unsur Pendukung dalam Pertunjukan Tari',
                paragraf: [
                  'Properti tari bukan sekadar pajangan—ia harus dimainkan selaras gerak! Contohnya: kipas dibuka-tutup pada Tari Pakarena, piring diayun lincah pada Tari Piring, dan gongseng dibunyikan dengan hentakan kaki pada Tari Remo.',
                  'Sementara tata busana & rias harus tetap nyaman agar anak-anak SD leluasa bergerak tanpa terpeleset.',
                ],
              },
            ],
            tabel: {
              judul: 'Tari Daerah Jawa Timur / Nusantara beserta Propertinya',
              kolom: ['Nama Tari', 'Daerah Asal', 'Properti / Ciri Khas'],
              baris: [
                ['Tari Banjar Kemuning', 'Sidoarjo, Jawa Timur', 'Sampur & gerak lincah menggambarkan warga pesisir Sedati'],
                ['Tari Remo', 'Jawa Timur', 'Sampur (selendang), udheng, gongseng kaki (lonceng)'],
                ['Tari Piring', 'Sumatra Barat', 'Dua piring yang dipegang di telapak tangan'],
                ['Tari Topeng Malangan', 'Malang, Jawa Timur', 'Topeng kayu berkarakter tokoh Panji'],
              ],
            },
            hafalkan: [
              'Properti tari adalah benda/perlengkapan yang digunakan dan dimainkan saat menari.',
              'Contoh properti tari: selendang (sampur), kipas, piring, payung, keris mainan, dan topeng.',
              'Tari Banjar Kemuning berasal dari Desa Banjar Kemuning, Sedati, Kabupaten Sidoarjo.',
              'Tari Remo adalah tarian khas Jawa Timur penyambutan tamu dengan ciri khas gongseng (lonceng kaki) dan sampur.',
              'Tari Piring memakai properti piring dan berasal dari Sumatra Barat.',
              'Tata busana dan tata rias berfungsi memperjelas tokoh dan memperindah penampilan tari.',
            ],
            tahukahKamu: 'Nama Desa Banjar Kemuning di Kecamatan Sedati terletak di pesisir timur Sidoarjo dekat kawasan tambak—tidak jauh dari tempat kita tinggal di Sidoarjo!',
            rangkuman: [
              'Properti, busana, tata rias, dan iringan memperkuat pesan suatu pertunjukan tari.',
              'Tari Remo dan Tari Banjar Kemuning adalah kebanggaan seni tari Jawa Timur dan Sidoarjo.',
            ],
            extraPg: [
              {
                soal: 'Tarian daerah kebanggaan Kabupaten Sidoarjo yang menceritakan ketangguhan perempuan pesisir Desa Sedati adalah ....',
                benar: 'Tari Banjar Kemuning',
                salah: ['Tari Kecak', 'Tari Saman', 'Tari Jaipong'],
                pembahasan: 'Tari Banjar Kemuning merupakan ikon tari daerah khas Kabupaten Sidoarjo.',
                level: 'mudah',
              },
              {
                soal: 'Gelang lonceng kecil di pergelangan kaki yang berbunyi nyaring saat kaki penari Tari Remo menghentak lantai disebut ....',
                benar: 'Gongseng',
                salah: ['Sampur', 'Caping', 'Kastanyet'],
                pembahasan: 'Gongseng adalah ciri khas unik properti/aksesoris kaki pada Tari Remo Jawa Timur.',
                level: 'sedang',
              },
            ],
          },
        ],
      },
    ],
  },
];
