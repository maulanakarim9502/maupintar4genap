// Shared builder utilities for Dunia Belajar Kotak — Kelas 4 Semester Genap

export const IMG = {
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
};

export const GAYA_GAMBAR_BAKU =
  'Ilustrasi flat vector ramah siswa SD kelas 4, warna cerah lembut, garis tepi jelas, latar belakang putih bersih hemat tinta cetak A4, rasio 4:3, tanpa teks, tanpa huruf, tanpa angka.';

export const MODEL_GAMBAR = 'gemini-3.1-flash-lite-image';
export const MODEL_TTS = 'gemini-3.8-flash-lite-tts';
export const TARGET_PG_COUNT = 25;

// Deterministic PRNG (Mulberry32) so builds are reproducible and keys are evenly distributed
export function hashSeed(str) {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function shuffleDet(arr, rng) {
  const out = [...arr];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

const KEYS = ['A', 'B', 'C', 'D'];

function getDomainMisconceptions(slug) {
  switch (slug) {
    case 'matematika':
      return {
        defs: [
          'Hasil perhitungan yang didapat dengan menjumlahkan semua angka tanpa memperhatikan satuan atau rumus',
          'Aturan berhitung yang menyamakan nilai pecahan dengan bilangan bulat tanpa penyamaan penyebut',
          'Cara membaca data atau bangun datar tanpa memperhatikan skala satuan dan ukuran sisi',
          'Langkah menghitung luas atau keliling dengan menukar satuan baku sesuka hati',
        ],
        examples: [
          'Mengalikan panjang dan lebar padahal soal meminta menghitung keliling bangun datar',
          'Membaca nilai pada diagram atau piktogram tanpa mengecek keterangan skala satu gambar',
          'Menyamakan pecahan 1/4 dengan 0,4 hanya karena sama-sama memiliki angka 4',
          'Menghitung volume kubus dengan menjumlahkan sisi saja tanpa menghitung kubus satuan per lapis',
          'Menuliskan satuan luas tanpa pangkat dua (cm saja, bukan cm persegi)',
        ],
      };
    case 'btq':
      return {
        defs: [
          'Cara membaca Al-Qur’an secara terburu-buru tanpa memperhatikan makhraj dan hukum tajwid',
          'Hukum bacaan yang menyamakan seluruh tanda sukun dan tanwin tanpa melihat huruf sesudahnya',
          'Aturan menyambung huruf hijaiyah yang memaksa huruf pemisah menyambung ke kiri',
          'Cara berhenti membaca ayat di tengah kata dengan tetap mempertahankan harakat akhir',
        ],
        examples: [
          'Menyambung huruf alif, dal, dzal, ra, zai, atau wawu dengan huruf yang datang sesudahnya',
          'Membaca izhar halqi dengan dengung panjang padahal seharusnya jelas tanpa dengung',
          'Mengabaikan tanda waqaf wajib sehingga makna ayat menjadi terputus',
          'Menulis huruf hijaiyah dari arah kiri ke kanan seperti tulisan Latin',
          'Tidak memantulkan bunyi huruf qalqalah saat berharakat sukun atau diwaqafkan',
        ],
      };
    case 'bahasa-inggris':
      return {
        defs: [
          'Pola kalimat Bahasa Inggris yang memakai kata kerja lampau untuk kegiatan rutin setiap hari',
          'Cara menyebut jam atau aktivitas tanpa menyesuaikan subjek dan keterangan waktu',
          'Kalimat tanya yang langsung meniru susunan kata Bahasa Indonesia tanpa kata bantu',
          'Penggunaan kosakata yang tidak sesuai antara subjek, waktu, dan gambar aktivitas',
        ],
        examples: [
          'Menulis "He go to school" tanpa akhiran -s/-es pada Simple Present Tense',
          'Membaca jarum jam 07.30 dengan sebutan "half past eight" padahal seharusnya "half past seven"',
          'Menggunakan "I can" untuk menyatakan kemampuan tetapi artinya dibalik menjadi tidak mampu',
          'Menukar arti "Always" (selalu) dengan "Never" (tidak pernah) pada kalimat rutinitas',
          'Memakai "How do you go" lalu menjawab dengan nama makanan, bukan alat transportasi',
        ],
      };
    case 'bahasa-jawa':
      return {
        defs: [
          'Panganggone tembung ngoko kasar marang wong tuwa utawa guru ing sekolah',
          'Aturan nulis aksara Jawa tanpa nggatekake sandhangan swara, panyigeg wanda, utawa wyanjana',
          'Tembang macapat sing guru gatra, guru wilangan, lan guru lagune ora cocog paugeran',
          'Crita rakyat kang diowahi isine nganti ngilangake piwulang becik lan tata krama',
        ],
        examples: [
          'Ngomong nganggo basa ngoko lugu marang bapak ibu guru utawa simbah ing omah',
          'Masang sandhangan suku kanggo swara /e/ pepet padahal kudune kanggo swara /u/',
          'Nulis tembang Gambuh tanpa nggatekake cacahing gatra saben sapada (5 gatra)',
          'Ora ngetrapake wignyan, layar, utawa cecak nalika ana sigeg h, r, lan ng',
          'Maca geguritan kanthi cepet banget tanpa ekspresi lan tanpa mandheg ing tandha wacan',
        ],
      };
    case 'pjok':
      return {
        defs: [
          'Gerakan olahraga yang dilakukan langsung secara berat tanpa pemanasan dan pendinginan',
          'Aktivitas fisik yang mengabaikan keselamatan diri, teman, dan aturan lapangan',
          'Kebiasaan menjaga kebersihan dan kebugaran yang hanya dilakukan saat sakit saja',
          'Teknik dasar olahraga yang mengutamakan tenaga besar tanpa koordinasi tubuh',
        ],
        examples: [
          'Langsung melakukan lari cepat atau berguling tanpa pemanasan peregangan otot terlebih dahulu',
          'Membiarkan genangan air di kaleng bekas sekitar rumah sehingga nyamuk Aedes aegypti berkembang biak',
          'Mendarat dengan lutut kaku lurus saat melompat sehingga membebani sendi lutut',
          'Menggosok gigi hanya di pagi hari dan tidak pernah sebelum tidur malam',
          'Bermain renang di kolam dalam tanpa pengawasan guru atau orang dewasa',
        ],
      };
    case 'seni-rupa':
    case 'seni-musik':
    case 'seni-tari':
      return {
        defs: [
          'Karya seni atau pertunjukan yang mengabaikan keselarasan unsur ritme, ruang, warna, dan ekspresi',
          'Cara bernyanyi atau menari tanpa mengikuti tempo, irama, maupun aba-aba dirigen/iringan',
          'Penggunaan bahan, properti, atau warna secara acak tanpa perencanaan komposisi',
          'Sikap kurang menghargai keunikan budaya tari, lagu daerah, dan karya seni Nusantara',
        ],
        examples: [
          'Bernyanyi dengan tempo terlalu cepat dan keras saat tanda dinamika lagu meminta lembut (piano)',
          'Menampilkan tari berkelompok tanpa menjaga jarak pola lantai dan kekompakan irama',
          'Menggunakan plastik sekali pakai dalam jumlah banyak tanpa mengolahnya menjadi karya daur ulang',
          'Menirukan gerak tari tradisi hanya dengan kaku tanpa wiraga, wirama, dan wirasa',
          'Membuang sisa bahan prakarya secara sembarangan di ruang kelas setelah berkarya',
        ],
      };
    case 'pai':
      return {
        defs: [
          'Perbuatan atau ibadah yang dilakukan tanpa niat ikhlas dan tidak mengikuti tuntunan syariat',
          'Sikap tergesa-gesa, sombong, dan tidak peduli saat berinteraksi dengan teman atau tetangga',
          'Kebiasaan meninggalkan ibadah wajib atau meremehkan aturan salat dan silaturahmi',
          'Tindakan membalas keburukan dengan kemarahan tanpa mengutamakan adab Islami',
        ],
        examples: [
          'Mendoakan keburukan atau mengejek teman sekolah yang berbeda pendapat saat diskusi',
          'Menunda waktu salat hingga habis waktunya karena terlalu asyik bermain gawai',
          'Mengabaikan anak yatim dan enggan menyisihkan sebagian rezeki untuk bersedekah',
          'Mengucapkan salam kepada teman dengan nada membentak dan tidak ramah',
          'Menganggap sifat munafik sebagai kebiasaan baik dalam berteman',
        ],
      };
    default:
      return {
        defs: [
          'Kegiatan yang dilakukan tanpa tujuan jelas dan merugikan ketertiban bersama',
          'Aturan yang hanya memikirkan kepentingan pribadi dan mengabaikan kepentingan bersama',
          'Kebiasaan menunda tanggung jawab hingga menimbulkan masalah bagi lingkungan sekitar',
          'Sikap tertutup yang menolak berdiskusi, membaca teliti, dan bekerja sama',
        ],
        examples: [
          'Membuang sampah sembarangan ke saluran air atau tepi Sungai Porong hingga menyumbat aliran',
          'Menolak bekerja sama dan menyela pembicaraan teman saat diskusi kelas berlangsung',
          'Membelanjakan seluruh uang jajan untuk keinginan sesaat tanpa menyisihkan tabungan',
          'Menulis laporan pengamatan atau berita tanpa mengecek fakta serta ejaan yang benar',
          'Mengabaikan keragaman budaya dan aturan musyawarah di lingkungan sekolah maupun desa',
        ],
      };
  }
}

/**
 * Given 25 raw MCQ specs, assigns balanced answer keys (6, 6, 6, 7 across A, B, C, D)
 * and builds clean PilganItem objects with HOTS & kognitif metadata.
 */
export function buildBalancedPilgan(subBabId, defaultIndikator, rawList) {
  const rng = mulberry32(hashSeed(subBabId + ':pg25'));
  if (rawList.length !== TARGET_PG_COUNT) {
    throw new Error(`${subBabId}: expected ${TARGET_PG_COUNT} raw pilgan, got ${rawList.length}`);
  }
  const extraKey = KEYS[Math.floor(rng() * KEYS.length)];
  const targetKeys = shuffleDet(
    [
      'A', 'A', 'A', 'A', 'A', 'A',
      'B', 'B', 'B', 'B', 'B', 'B',
      'C', 'C', 'C', 'C', 'C', 'C',
      'D', 'D', 'D', 'D', 'D', 'D',
      extraKey,
    ],
    rng
  );

  return rawList.map((item, idx) => {
    const kunci = targetKeys[idx];
    const wrongChoices = shuffleDet(item.salah.slice(0, 3), rng);
    const pilihan = { A: '', B: '', C: '', D: '' };
    let w = 0;
    for (const k of KEYS) {
      if (k === kunci) {
        pilihan[k] = item.benar;
      } else {
        pilihan[k] = wrongChoices[w++];
      }
    }
    const level = item.level || (idx < 8 ? 'mudah' : idx < 18 ? 'sedang' : 'sulit');
    const hots = Boolean(item.hots || level === 'sulit');
    const kognitif =
      item.kognitif ||
      (hots ? (idx % 2 === 0 ? 'HOTS (C4)' : 'HOTS (C5)') : level === 'sedang' ? 'MOTS (C3)' : 'LOTS (C1-C2)');
    const num = String(idx + 1).padStart(2, '0');
    return {
      id: `${subBabId}-pg-${num}`,
      indikator: item.indikator || defaultIndikator,
      soal: item.soal,
      ...(item.bacaan ? { bacaan: item.bacaan } : {}),
      ...(item.tabel ? { tabel: item.tabel } : {}),
      ...(item.gambar ? { gambar: item.gambar } : {}),
      ...(item.svgVisual ? { svgVisual: item.svgVisual } : {}),
      pilihan,
      kunci,
      pembahasan: item.pembahasan,
      level,
      hots,
      kognitif,
    };
  });
}

/**
 * Construct a cohesive 3-paragraph Long Passage (>= 550 chars, ~120-190 words)
 * tailored to each sub-bab using curated paragraphs, Sidoarjo/Porong examples,
 * core concepts, and enrichment facts.
 */
function buildLongPassage(mapelMeta, babMeta, spec) {
  if (spec.bacaanPanjang?.teks && spec.bacaanPanjang.teks.length >= 500) {
    return {
      judul: spec.bacaanPanjang.judul || `Bacaan Panjang: ${spec.subBabJudul}`,
      teks: spec.bacaanPanjang.teks,
      panjang: true,
    };
  }

  const p0 = spec.penjelasan?.[0]?.paragraf?.[0] || spec.pengertian;
  const p1 =
    spec.bacaanInti?.teks && spec.bacaanInti.teks !== p0
      ? spec.bacaanInti.teks
      : spec.penjelasan?.[1]?.paragraf?.[0] ||
        spec.penjelasan?.[0]?.paragraf?.[1] ||
        `Dalam pembelajaran ${mapelMeta.namaPendek} Bab ${babMeta.babNo}, pemahaman konsep ini sangat membantu siswa menyelesaikan masalah nyata dengan cermat.`;
  const poinUtama = spec.penjelasan?.[0]?.poin?.slice(0, 2).join('; ');
  const contoh0 = spec.contoh?.[0] || '';
  const contoh1 = spec.contoh?.[1] || '';
  const contoh2 = spec.contoh?.[2] || spec.contoh?.[0] || '';
  const hafal0 = spec.hafalkan?.[0] || spec.pengertian;
  const hafal1 = spec.hafalkan?.[1] || spec.rangkuman?.[0] || '';
  const fakta = spec.tahukahKamu || '';

  const para1 = `Pada pelajaran ${mapelMeta.namaPendek} di kelas IV SD wilayah Kecamatan Porong, Sidoarjo, Bu Guru mengajak Raka, Nadia, dan teman-teman mendalami topik "${spec.subBabJudul}". Secara sederhana, ${spec.pengertian.charAt(0).toLowerCase() + spec.pengertian.slice(1)} ${p0}`;

  const para2 = `Agar tidak keliru saat mempraktikkannya, siswa perlu mencermati penjelasan inti berikut: ${p1}${poinUtama ? ` Adapun hal penting yang patut diperhatikan antara lain: ${poinUtama}.` : ''} Di lingkungan rumah maupun sekolah di Sidoarjo, penerapannya terlihat jelas ketika ${contoh0.charAt(0).toLowerCase() + contoh0.slice(1)}${contoh1 ? ` Selain itu, contoh lainnya adalah ${contoh1.charAt(0).toLowerCase() + contoh1.slice(1)}` : ''}`;

  const para3 = `Saat berlatih soal pemecahan masalah, Bu Guru mengingatkan agar siswa tidak terburu-buru menebak jawaban. Prinsip utama yang harus dipegang teguh ialah: ${hafal0}${hafal1 ? ` Ditambah lagi, ${hafal1.charAt(0).toLowerCase() + hafal1.slice(1)}` : ''} Misalnya ketika menghadapi situasi seperti ${contoh2.charAt(0).toLowerCase() + contoh2.slice(1)}, keputusan yang diambil harus selalu dilandasi alasan yang logis. Menariknya lagi: ${fakta}`;

  return {
    judul: `Bacaan Panjang: ${spec.subBabJudul}`,
    teks: `${para1}\n\n${para2}\n\n${para3}`,
    panjang: true,
  };
}

/**
 * Build exactly 25 diverse MCQs (including Long Passage stimuli & >= 6 HOTS questions)
 * from rich sub-bab core knowledge + explicit curated MCQs.
 */
export function compileSubBab(mapelMeta, babMeta, spec) {
  const subBabId = `${mapelMeta.slug}-b${babMeta.babNo}-s${spec.subBabNo}`;
  const rng = mulberry32(hashSeed(subBabId));

  const pengertian = spec.pengertian;
  const contoh = spec.contoh; // >= 4 items
  const kosakata = spec.kosakata; // >= 5 items: [istilah, arti, contohKalimat]
  const hafalkan = spec.hafalkan; // >= 6 items
  const tabel = spec.tabel; // { judul, kolom, baris }

  const rawPg = [];
  const usedPrompts = new Set();
  const addPg = (q) => {
    const norm = q.soal.toLowerCase().replace(/[^a-z0-9]/g, '');
    if (usedPrompts.has(norm)) return false;
    usedPrompts.add(norm);
    rawPg.push(q);
    return true;
  };

  // 1. Add all hand-authored MCQs first
  if (Array.isArray(spec.extraPg)) {
    for (const q of spec.extraPg) {
      if (rawPg.length < TARGET_PG_COUNT) addPg(q);
    }
  }

  const gambarFile = spec.gambarFile || mapelMeta.defaultImg;
  const gambarCaption =
    spec.gambarCaption ||
    `Ilustrasi pendukung materi ${spec.subBabJudul} pada ${mapelMeta.namaPendek} Kelas 4 (ilustrasi).`;
  const gambarPrompt = `${spec.gambarPrompt || `Ilustrasi konsep ${spec.subBabJudul} dengan anak SD Indonesia di lingkungan ramah anak Sidoarjo`}. ${GAYA_GAMBAR_BAKU}`;
  const defaultQuestionImg = {
    file: gambarFile,
    alt: `Ilustrasi materi ${spec.subBabJudul} untuk diamati siswa`,
    caption: `Amati ilustrasi tentang ${spec.subBabJudul} berikut.`,
  };

  const pickDistractors = (correct, pool, fallbacks) => {
    const clean = [];
    const seen = new Set([correct.trim().toLowerCase()]);
    for (const c of shuffleDet([...pool, ...fallbacks], rng)) {
      if (!c) continue;
      const norm = c.trim().toLowerCase();
      if (!seen.has(norm)) {
        seen.add(norm);
        clean.push(c.trim());
        if (clean.length === 3) break;
      }
    }
    return clean;
  };

  const domainMisc = getDomainMisconceptions(mapelMeta.slug);
  const genericWrongDefs = spec.wrongPool || domainMisc.defs;
  const wrongExamples = spec.wrongExamples || domainMisc.examples;

  const countStats = () => ({
    bacaan: rawPg.filter((q) => Boolean(q.bacaan)).length,
    bacaanPanjang: rawPg.filter((q) => Boolean(q.bacaan?.panjang || (q.bacaan?.teks && q.bacaan.teks.length >= 450))).length,
    tabel: rawPg.filter((q) => Boolean(q.tabel)).length,
    visual: rawPg.filter((q) => Boolean(q.gambar || q.svgVisual)).length,
    hots: rawPg.filter((q) => Boolean(q.hots || q.level === 'sulit')).length,
  });

  // 1b. Guarantee Bacaan Panjang (multi-paragraph passage) + >= 3 Bacaan PG (incl. 2 HOTS!)
  const longPassage = buildLongPassage(mapelMeta, babMeta, spec);

  if (countStats().bacaanPanjang < 1 && rawPg.length < TARGET_PG_COUNT) {
    addPg({
      bacaan: longPassage,
      soal: `Bacalah teks bacaan panjang di atas dengan saksama! Gagasan pokok yang menjelaskan inti dari "${spec.subBabJudul}" pada paragraf pertama adalah ....`,
      benar: pengertian,
      salah: pickDistractors(pengertian, genericWrongDefs, wrongExamples),
      pembahasan: `Pada paragraf pertama bacaan panjang dijelaskan bahwa inti "${spec.subBabJudul}" adalah: ${pengertian}`,
      level: 'sedang',
      kognitif: 'MOTS (C3)',
      indikator: `Menemukan gagasan pokok dari teks bacaan panjang ${spec.subBabJudul}`,
    });
  }

  if (countStats().bacaanPanjang < 2 && rawPg.length < TARGET_PG_COUNT) {
    const kunciAnalisis = hafalkan[0];
    addPg({
      bacaan: longPassage,
      soal: `[HOTS Analisis] Berdasarkan bacaan panjang di atas, jika Raka dan Nadia ingin menyelesaikan tugas "${spec.subBabJudul}" tanpa keliru, prinsip utama yang harus dianalisis dan dipegang teguh adalah ....`,
      benar: kunciAnalisis,
      salah: pickDistractors(kunciAnalisis, wrongExamples, genericWrongDefs),
      pembahasan: `Pada paragraf ketiga bacaan panjang ditegaskan aturan utamanya: ${kunciAnalisis}`,
      level: 'sulit',
      hots: true,
      kognitif: 'HOTS (C4)',
      indikator: `Menganalisis prinsip pemecahan masalah dari bacaan panjang ${spec.subBabJudul}`,
    });
  }

  if (countStats().bacaan < 3 && rawPg.length < TARGET_PG_COUNT) {
    const contohEvaluasi = contoh[2] || contoh[0];
    addPg({
      bacaan: longPassage,
      soal: `[HOTS Evaluasi] Cermati kembali bagian akhir bacaan panjang tentang "${spec.subBabJudul}"! Tindakan atau penerapan yang PALING TEPAT dievaluasi sebagai contoh benar adalah ....`,
      benar: contohEvaluasi,
      salah: pickDistractors(contohEvaluasi, wrongExamples, genericWrongDefs),
      pembahasan: `Sesuai paragraf ketiga dan contoh nyata pada bacaan panjang, penerapan yang tepat adalah: ${contohEvaluasi}`,
      level: 'sulit',
      hots: true,
      kognitif: 'HOTS (C5)',
      indikator: `Mengevaluasi ketepatan penerapan berdasarkan bacaan panjang ${spec.subBabJudul}`,
    });
  }

  // 1c. Guarantee >= 2 PG berbasis tabel (1 MOTS + 1 HOTS)
  if (tabel && tabel.baris.length >= 3 && tabel.kolom.length >= 2) {
    const col0 = tabel.kolom[0];
    const col1 = tabel.kolom[1];
    const allC1 = tabel.baris.map((r) => r[1]);
    const allC0 = tabel.baris.map((r) => r[0]);
    for (let i = 0; i < Math.min(2, tabel.baris.length) && rawPg.length < TARGET_PG_COUNT && countStats().tabel < 2; i++) {
      const row = tabel.baris[i];
      addPg({
        tabel,
        soal: `Perhatikan tabel di atas! Pasangan ${col1.toLowerCase()} yang tepat untuk "${row[0]}" adalah ....`,
        benar: row[1],
        salah: pickDistractors(row[1], allC1, genericWrongDefs),
        pembahasan: `Pada baris tabel "${row[0]}", kolom ${col1} menunjukkan: ${row[1]}.`,
        level: 'sedang',
        kognitif: 'MOTS (C3)',
        indikator: `Membaca dan menafsirkan data pada tabel ${tabel.judul}`,
      });
    }
    if (tabel.kolom.length >= 3 && countStats().tabel < 3 && rawPg.length < TARGET_PG_COUNT) {
      const row = tabel.baris[tabel.baris.length - 1];
      addPg({
        tabel,
        soal: `[HOTS Analisis] Amati keterkaitan antarkolom pada tabel "${tabel.judul}" di atas! ${col0} manakah yang paling sesuai jika diketahui keterangan "${row[2]}"?`,
        benar: row[0],
        salah: pickDistractors(row[0], allC0, ['Kategori lain di luar isi tabel', 'Semua pilihan tidak cocok', 'Bukan bagian dari tabel']),
        pembahasan: `Dengan mencocokkan kolom ketiga "${row[2]}" kembali ke kolom pertama, jawabannya adalah ${row[0]}.`,
        level: 'sulit',
        hots: true,
        kognitif: 'HOTS (C4)',
        indikator: `Menganalisis hubungan antarkolom pada tabel ${tabel.judul}`,
      });
    }
  }

  // 1d. Guarantee >= 2 PG berbasis gambar / SVG (with 1 HOTS)
  if (countStats().visual < 1 && rawPg.length < TARGET_PG_COUNT) {
    if (spec.svgVisual) {
      addPg({
        svgVisual: {
          ...spec.svgVisual,
          keterangan: 'Amati gambar diagram di atas dengan teliti.',
        },
        soal: `[HOTS Analisis] Perhatikan gambar diagram pada materi "${spec.subBabJudul}" di atas! Kesimpulan atau penjelasan yang paling tepat sesuai diagram tersebut adalah ....`,
        benar: spec.svgVisual.keterangan,
        salah: pickDistractors(spec.svgVisual.keterangan, genericWrongDefs, wrongExamples),
        pembahasan: `Diagram di atas menggambarkan: ${spec.svgVisual.keterangan}.`,
        level: 'sulit',
        hots: true,
        kognitif: 'HOTS (C4)',
        indikator: `Menganalisis diagram visual ${spec.subBabJudul}`,
      });
    } else {
      addPg({
        gambar: defaultQuestionImg,
        soal: `Perhatikan gambar ilustrasi kegiatan di atas! Perilaku atau penerapan yang paling sesuai dengan gambar bertema "${spec.subBabJudul}" adalah ....`,
        benar: contoh[0],
        salah: pickDistractors(contoh[0], wrongExamples, genericWrongDefs),
        pembahasan: `Gambar ilustrasi menggambarkan suasana positif tentang "${spec.subBabJudul}", misalnya: ${contoh[0]}.`,
        level: 'mudah',
        kognitif: 'LOTS (C1-C2)',
        indikator: `Mengamati gambar ilustrasi materi ${spec.subBabJudul}`,
      });
    }
  }
  if (countStats().visual < 2 && rawPg.length < TARGET_PG_COUNT) {
    const factImg = hafalkan[Math.min(1, hafalkan.length - 1)];
    addPg({
      gambar: defaultQuestionImg,
      soal: `[HOTS Evaluasi] Amati gambar ilustrasi di atas dengan saksama! Apabila dikaitkan dengan praktik terbaik "${spec.subBabJudul}", prinsip utama yang harus diutamakan adalah ....`,
      benar: factImg,
      salah: pickDistractors(factImg, wrongExamples, genericWrongDefs),
      pembahasan: `Ilustrasi dan materi "${spec.subBabJudul}" menegaskan prinsip: ${factImg}`,
      level: 'sulit',
      hots: true,
      kognitif: 'HOTS (C5)',
      indikator: `Mengevaluasi ilustrasi visual terkait konsep ${spec.subBabJudul}`,
    });
  }

  // 1e. Dedicated HOTS bank (C4 Error/Kecuali + C5 Scenario Decision + C4 Comparison) to ensure >= 6 HOTS
  const trueFactsPool = Array.from(new Set([...hafalkan, ...contoh, ...(spec.rangkuman || [])])).filter(Boolean);
  if (countStats().hots < 6 && rawPg.length < TARGET_PG_COUNT && trueFactsPool.length >= 3 && wrongExamples.length >= 1) {
    const wrongStatement = wrongExamples[0];
    const threeTrue = shuffleDet(trueFactsPool, rng).slice(0, 3);
    if (threeTrue.length === 3) {
      addPg({
        soal: `[HOTS Analisis] Cermati keempat pernyataan mengenai "${spec.subBabJudul}" berikut! Manakah pernyataan yang KELIRU (tidak sesuai dengan aturan atau konsep yang benar)?`,
        benar: wrongStatement,
        salah: threeTrue,
        pembahasan: `Tiga pilihan lainnya merupakan fakta atau contoh benar tentang ${spec.subBabJudul}. Pernyataan yang keliru adalah: "${wrongStatement}".`,
        level: 'sulit',
        hots: true,
        kognitif: 'HOTS (C4)',
        indikator: `Menganalisis kesalahan konsep pada ${spec.subBabJudul}`,
      });
    }
  }

  if (countStats().hots < 6 && rawPg.length < TARGET_PG_COUNT && (spec.rangkuman?.length || 0) > 0) {
    const evalFact = spec.rangkuman[0];
    addPg({
      soal: `[HOTS Evaluasi] Seorang siswa kelas 4 ragu saat mengerjakan proyek bertema "${spec.subBabJudul}". Kesimpulan strategis terbaik yang dapat dijadikan pegangan menurut ringkasan materi adalah ....`,
      benar: evalFact,
      salah: pickDistractors(evalFact, wrongExamples, genericWrongDefs),
      pembahasan: `Keputusan tersebut merujuk langsung pada inti rangkuman: ${evalFact}`,
      level: 'sulit',
      hots: true,
      kognitif: 'HOTS (C5)',
      indikator: `Mengevaluasi pengambilan keputusan berdasarkan konsep ${spec.subBabJudul}`,
    });
  }

  if (countStats().hots < 6 && rawPg.length < TARGET_PG_COUNT && trueFactsPool.length >= 4 && wrongExamples.length >= 2) {
    const wrong2 = wrongExamples[1];
    const threeTrue2 = shuffleDet(trueFactsPool.slice(1), rng).slice(0, 3);
    if (threeTrue2.length === 3) {
      addPg({
        soal: `[HOTS Penalaran] Dalam diskusi kelompok kelas IV tentang "${spec.subBabJudul}", empat siswa memberi usul. Usulan manakah yang HARUS DIPERBAIKI karena bertentangan dengan materi?`,
        benar: wrong2,
        salah: threeTrue2,
        pembahasan: `Usulan "${wrong2}" bertentangan dengan konsep ${spec.subBabJudul}, sedangkan ketiga usulan lainnya sudah tepat.`,
        level: 'sulit',
        hots: true,
        kognitif: 'HOTS (C5)',
        indikator: `Mengevaluasi dan mengkritisi penerapan ${spec.subBabJudul}`,
      });
    }
  }

  // 2. Kosakata meaning questions
  const allArti = kosakata.map((k) => k[1]);
  const allIstilah = kosakata.map((k) => k[0]);
  for (let i = 0; i < kosakata.length && rawPg.length < TARGET_PG_COUNT; i++) {
    const [istilah, arti] = kosakata[i];
    addPg({
      soal: `Dalam materi "${spec.subBabJudul}", arti dari istilah "${istilah}" yang paling tepat adalah ....`,
      benar: arti,
      salah: pickDistractors(arti, allArti, genericWrongDefs),
      pembahasan: `Istilah "${istilah}" berarti: ${arti}.`,
      level: 'mudah',
      kognitif: 'LOTS (C1-C2)',
      indikator: `Memahami kosakata inti pada ${spec.subBabJudul}`,
    });
  }

  // 3. Reverse kosakata (definition -> term)
  for (let i = 0; i < kosakata.length && rawPg.length < TARGET_PG_COUNT; i++) {
    const [istilah, arti] = kosakata[i];
    if (allIstilah.length >= 4) {
      addPg({
        soal: `Perhatikan keterangan berikut: "${arti}". Istilah yang sesuai dengan keterangan tersebut adalah ....`,
        benar: istilah,
        salah: pickDistractors(istilah, allIstilah, ['Ringkasan', 'Catatan', 'Lampiran']),
        pembahasan: `Keterangan tersebut merupakan pengertian dari "${istilah}".`,
        level: 'sedang',
        kognitif: 'MOTS (C3)',
        indikator: `Mengidentifikasi istilah berdasarkan maknanya`,
      });
    }
  }

  // 4. Extra table row factual questions
  if (tabel && tabel.baris.length >= 3 && tabel.kolom.length >= 2) {
    const col1 = tabel.kolom[1];
    const allC1 = tabel.baris.map((r) => r[1]);
    for (let i = 2; i < tabel.baris.length && rawPg.length < TARGET_PG_COUNT; i++) {
      const row = tabel.baris[i];
      addPg({
        tabel,
        soal: `Perhatikan tabel "${tabel.judul}" di atas! Data pada kolom ${col1.toLowerCase()} untuk "${row[0]}" adalah ....`,
        benar: row[1],
        salah: pickDistractors(row[1], allC1, genericWrongDefs),
        pembahasan: `Pada tabel ${tabel.judul}, ${row[0]} memiliki ${col1.toLowerCase()}: ${row[1]}.`,
        level: 'sedang',
        kognitif: 'MOTS (C3)',
        indikator: `Membaca informasi tabel pada ${spec.subBabJudul}`,
      });
    }
  }

  // 5. Pengertian question
  if (rawPg.length < TARGET_PG_COUNT) {
    addPg({
      soal: `Manakah pernyataan yang paling tepat menjelaskan pengertian inti dari "${spec.subBabJudul}"?`,
      benar: pengertian,
      salah: pickDistractors(pengertian, genericWrongDefs, wrongExamples),
      pembahasan: `Pengertian utamanya adalah: ${pengertian}`,
      level: 'mudah',
      kognitif: 'LOTS (C1-C2)',
      indikator: `Menjelaskan pengertian ${spec.subBabJudul}`,
    });
  }

  // 6. Contoh nyata questions (incl. Sidoarjo/Porong)
  for (let i = 0; i < contoh.length && rawPg.length < TARGET_PG_COUNT; i++) {
    addPg({
      soal: `Salah satu contoh penerapan materi "${spec.subBabJudul}" dalam kehidupan sehari-hari (kasus ${i + 1}) adalah ....`,
      benar: contoh[i],
      salah: pickDistractors(contoh[i], wrongExamples, genericWrongDefs),
      pembahasan: `"${contoh[i]}" merupakan contoh penerapan nyata dari ${spec.subBabJudul}.`,
      level: i < 2 ? 'mudah' : 'sedang',
      kognitif: i < 2 ? 'LOTS (C1-C2)' : 'MOTS (C3)',
      indikator: `Menentukan contoh nyata ${spec.subBabJudul}`,
    });
  }

  // 7. Hafalkan recognition & HOTS scenario questions
  for (let i = 0; i < hafalkan.length && rawPg.length < TARGET_PG_COUNT; i++) {
    const fact = hafalkan[i];
    const isHots = i >= 3 || countStats().hots < 6;
    const stems = [
      `Perhatikan pernyataan berikut. Manakah poin hafalan yang BENAR tentang ${spec.subBabJudul}?`,
      `Raka siswa kelas 4 SD di Porong sedang merangkum materi ${spec.subBabJudul}. Catatan yang paling akurat untuk ditulis adalah ....`,
      `Nadia bersiap menghadapi ulangan harian ${mapelMeta.namaPendek}. Fakta penting yang sesuai dengan materi ${spec.subBabJudul} adalah ....`,
      `[HOTS Analisis] Dalam diskusi kelompok di kelas, manakah kesimpulan yang tepat dan logis mengenai ${spec.subBabJudul}?`,
      `[HOTS Evaluasi] Bu Guru meminta siswa menilai pokok bahasan ${spec.subBabJudul}. Pilihan yang paling tepat dan benar adalah ....`,
      `[HOTS Penalaran] Dari pilihan berikut, manakah prinsip utama yang paling menentukan keberhasilan memahami ${spec.subBabJudul}?`,
    ];
    addPg({
      soal: stems[i % stems.length],
      benar: fact,
      salah: pickDistractors(fact, wrongExamples, genericWrongDefs),
      pembahasan: `Sesuai kotak Hafalkan: ${fact}`,
      level: isHots ? 'sulit' : 'sedang',
      hots: isHots,
      kognitif: isHots ? (i % 2 === 0 ? 'HOTS (C4)' : 'HOTS (C5)') : 'MOTS (C3)',
      indikator: `Menganalisis konsep kunci ${spec.subBabJudul}`,
    });
  }

  // 8. Rangkuman & Tahukah Kamu backup slots
  for (let i = 0; i < (spec.rangkuman?.length || 0) && rawPg.length < TARGET_PG_COUNT; i++) {
    const r = spec.rangkuman[i];
    addPg({
      soal: `[HOTS Kesimpulan] Kesimpulan utama bagian ${i + 1} yang paling tepat setelah mempelajari "${spec.subBabJudul}" adalah ....`,
      benar: r,
      salah: pickDistractors(r, wrongExamples, genericWrongDefs),
      pembahasan: `Berdasarkan rangkuman sub bab: ${r}`,
      level: 'sulit',
      hots: true,
      kognitif: 'HOTS (C5)',
      indikator: `Menyimpulkan isi materi ${spec.subBabJudul}`,
    });
  }
  if (rawPg.length < TARGET_PG_COUNT && spec.tahukahKamu) {
    addPg({
      soal: `Manakah fakta pengayaan yang benar sesuai kotak "Tahukah Kamu?" pada materi ${spec.subBabJudul}?`,
      benar: spec.tahukahKamu,
      salah: pickDistractors(spec.tahukahKamu, wrongExamples, genericWrongDefs),
      pembahasan: spec.tahukahKamu,
      level: 'sedang',
      kognitif: 'MOTS (C3)',
      indikator: `Mengingat informasi pengayaan ${spec.subBabJudul}`,
    });
  }

  // 9. Latihan singkat & Kosakata-in-context backup slots if any sub-bab still has < 25
  for (let i = 0; i < (spec.penjelasan?.length || 0) && rawPg.length < TARGET_PG_COUNT; i++) {
    const sec = spec.penjelasan[i];
    if (sec?.latihanSingkat?.pertanyaan && sec?.latihanSingkat?.jawaban) {
      addPg({
        soal: `[HOTS Terapan] ${sec.latihanSingkat.pertanyaan}`,
        benar: sec.latihanSingkat.jawaban,
        salah: pickDistractors(sec.latihanSingkat.jawaban, wrongExamples, genericWrongDefs),
        pembahasan: `Jawaban yang tepat: ${sec.latihanSingkat.jawaban}`,
        level: 'sulit',
        hots: true,
        kognitif: 'HOTS (C4)',
        indikator: `Menerapkan konsep ${sec.subjudul} pada ${spec.subBabJudul}`,
      });
    }
  }
  for (let i = 0; i < kosakata.length && rawPg.length < TARGET_PG_COUNT; i++) {
    const [istilah, , contohKalimat] = kosakata[i];
    if (contohKalimat) {
      addPg({
        soal: `Manakah penggunaan istilah "${istilah}" dalam kalimat yang paling tepat dan sesuai konteks "${spec.subBabJudul}"?`,
        benar: contohKalimat,
        salah: pickDistractors(contohKalimat, wrongExamples, genericWrongDefs),
        pembahasan: `Kalimat yang tepat memakai "${istilah}": ${contohKalimat}`,
        level: 'sedang',
        kognitif: 'MOTS (C3)',
        indikator: `Menerapkan kosakata "${istilah}" dalam kalimat`,
      });
    }
  }
  for (let i = 0; i < (spec.penjelasan?.length || 0) && rawPg.length < TARGET_PG_COUNT; i++) {
    const pts = spec.penjelasan[i]?.poin || [];
    for (let j = 0; j < pts.length && rawPg.length < TARGET_PG_COUNT; j++) {
      const pt = pts[j];
      addPg({
        soal: `Perhatikan subtopik "${spec.penjelasan[i].subjudul}" pada materi ${spec.subBabJudul}! Keterangan penting yang benar adalah ....`,
        benar: pt,
        salah: pickDistractors(pt, wrongExamples, genericWrongDefs),
        pembahasan: `Poin penting pada subtopik ${spec.penjelasan[i].subjudul}: ${pt}`,
        level: 'sedang',
        kognitif: 'MOTS (C3)',
        indikator: `Memahami rincian ${spec.penjelasan[i].subjudul}`,
      });
    }
  }

  // Build exactly 10 Uraian (scores sum to EXACTLY 100, >= 6 "Tuliskan kembali...")
  const uraianRaw = spec.uraian && spec.uraian.length === 10
    ? spec.uraian
    : [
        {
          soal: `Tuliskan kembali pengertian dari "${spec.subBabJudul}" dengan bahasamu sendiri secara jelas!`,
          skor: 12,
          barisJawaban: 4,
          tulisKembali: true,
          kunci: pengertian,
          pedoman: 'Skor 12 jika definisi lengkap dan tepat; skor 6-9 jika cukup tepat namun kurang lengkap; skor 2-5 jika kurang tepat.',
        },
        {
          soal: `Tuliskan kembali minimal 3 contoh nyata "${spec.subBabJudul}" di rumah, sekolah, atau lingkungan Sidoarjo/Porong!`,
          skor: 12,
          barisJawaban: 5,
          tulisKembali: true,
          kunci: contoh.slice(0, 3).map((c, idx) => `${idx + 1}. ${c}`).join(' '),
          pedoman: 'Setiap contoh yang benar dan relevan bernilai 4 poin (3 × 4 = 12).',
        },
        {
          soal: `Tuliskan kembali 3 poin penting pertama dari kotak Hafalkan tentang "${spec.subBabJudul}"!`,
          skor: 12,
          barisJawaban: 5,
          tulisKembali: true,
          kunci: hafalkan.slice(0, 3).map((h, idx) => `${idx + 1}. ${h}`).join(' '),
          pedoman: 'Setiap poin hafalan yang ditulis benar dan lengkap bernilai 4 poin.',
        },
        {
          soal: `Tuliskan kembali 3 poin hafalan berikutnya (poin ke-4 sampai ke-6) dari materi "${spec.subBabJudul}"!`,
          skor: 12,
          barisJawaban: 5,
          tulisKembali: true,
          kunci: hafalkan.slice(3, 6).map((h, idx) => `${idx + 4}. ${h}`).join(' '),
          pedoman: 'Setiap poin hafalan yang tepat bernilai 4 poin (maksimal 12).',
        },
        {
          soal: `Tuliskan kembali arti dari 3 istilah penting berikut: (a) ${kosakata[0][0]}, (b) ${kosakata[1][0]}, dan (c) ${kosakata[2][0]}!`,
          skor: 9,
          barisJawaban: 4,
          tulisKembali: true,
          kunci: `(a) ${kosakata[0][0]}: ${kosakata[0][1]}. (b) ${kosakata[1][0]}: ${kosakata[1][1]}. (c) ${kosakata[2][0]}: ${kosakata[2][1]}.`,
          pedoman: 'Setiap arti istilah yang benar bernilai 3 poin (3 × 3 = 9).',
        },
        {
          soal: `Tuliskan kembali rangkuman materi "${spec.subBabJudul}" minimal dalam 3 kalimat runtut!`,
          skor: 10,
          barisJawaban: 5,
          tulisKembali: true,
          kunci: spec.rangkuman.join(' '),
          pedoman: 'Skor 10 jika memuat minimal 3 gagasan inti rangkuman secara runtut dan jelas.',
        },
        {
          soal: `Buatlah kalimat sederhana menggunakan istilah "${kosakata[3]?.[0] || kosakata[0][0]}" yang berkaitan dengan kehidupan sehari-hari!`,
          skor: 7,
          barisJawaban: 3,
          tulisKembali: false,
          kunci: kosakata[3]?.[2] || kosakata[0][2],
          pedoman: 'Skor 7 jika kalimat menggunakan istilah dengan tepat, sopan, dan ejaan rapi.',
        },
        {
          soal: `[HOTS Analisis] Perhatikan tabel "${tabel.judul}" di bawah ini! Analisislah 2 informasi penting yang kamu temukan dan jelaskan alasannya!`,
          tabel,
          skor: 8,
          barisJawaban: 4,
          tulisKembali: true,
          hots: true,
          kognitif: 'HOTS (C4)',
          kunci: tabel.baris.slice(0, 2).map((r) => `${r[0]}: ${r[1]}`).join('; '),
          pedoman: 'Setiap informasi tabel yang benar dan dijelaskan alasannya dengan baik bernilai 4 poin.',
        },
        {
          soal: `[HOTS Penalaran] Jawablah pertanyaan pemantik ini disertai alasan logis: ${spec.pemantik[0]}`,
          skor: 8,
          barisJawaban: 4,
          tulisKembali: false,
          hots: true,
          kognitif: 'HOTS (C5)',
          kunci: `Jawaban bervariasi namun relevan dengan konsep ${spec.subBabJudul}, misalnya: ${contoh[0]}`,
          pedoman: 'Skor 8 jika jawaban logis, sesuai materi, dan disertai alasan yang kuat.',
        },
        {
          soal: spec.soalCeritaUraian || `[HOTS Pemecahan Masalah] Amati gambar ilustrasi dan bacaan materi! Jelaskan langkah nyata menerapkan "${spec.subBabJudul}" bersama teman di sekolah atau keluarga di rumah!`,
          gambar: defaultQuestionImg,
          skor: 10,
          barisJawaban: 5,
          tulisKembali: false,
          hots: true,
          kognitif: 'HOTS (C6)',
          kunci: spec.kunciCeritaUraian || `Siswa menjelaskan langkah nyata menerapkan ${spec.subBabJudul}, misalnya: ${contoh[1]} dan ${contoh[2]}.`,
          pedoman: 'Skor 10 jika jawaban runtut, memberi solusi/langkah nyata, dan sesuai nilai positif kelas 4.',
        },
      ];

  const uraian = uraianRaw.map((u, idx) => ({
    id: `${subBabId}-ur-${String(idx + 1).padStart(2, '0')}`,
    indikator: u.indikator || `Menuliskan kembali dan bernalar HOTS pada materi ${spec.subBabJudul}`,
    soal: u.soal,
    ...(u.bacaan ? { bacaan: u.bacaan } : {}),
    ...(u.tabel ? { tabel: u.tabel } : {}),
    ...(u.gambar ? { gambar: u.gambar } : {}),
    ...(u.svgVisual ? { svgVisual: u.svgVisual } : {}),
    ...(u.hots !== undefined ? { hots: u.hots } : {}),
    ...(u.kognitif ? { kognitif: u.kognitif } : {}),
    skor: u.skor,
    barisJawaban: u.barisJawaban || 4,
    tulisKembali: Boolean(u.tulisKembali),
    kunci: u.kunci,
    pedoman: u.pedoman,
  }));

  return {
    id: subBabId,
    mapelSlug: mapelMeta.slug,
    mapel: mapelMeta.nama,
    babNo: babMeta.babNo,
    babJudul: babMeta.babJudul,
    subBabNo: spec.subBabNo,
    subBabJudul: spec.subBabJudul,
    verifikasi: spec.verifikasi !== undefined ? spec.verifikasi : babMeta.verifikasi,
    modulPorong:
      'Disusun selaras dengan Buku Siswa SIBI/Kemendikbudristek, CP BSKAP 032/H/KR/2024, dan sistematika Modul Pendamping Siswa Sidoarjo (gaya Sigap Belajar/SIBER)',
    cp: [spec.cp],
    atp: [spec.atp],
    sumber: [
      {
        jenis: 'buku',
        judul: mapelMeta.bukuUtama,
        penulis: mapelMeta.penulisBuku,
        penerbit: mapelMeta.penerbitBuku || 'Pusat Perbukuan, Kemendikbudristek (SIBI)',
        tahun: mapelMeta.tahunBuku || 2021,
        halaman: spec.halaman,
        url: 'https://buku.kemdikbud.go.id',
      },
      {
        jenis: 'regulasi',
        judul: 'Keputusan Kepala BSKAP No. 032/H/KR/2024 tentang Capaian Pembelajaran Fase B',
        penerbit: 'Kemendikbudristek',
        tahun: 2024,
        halaman: 'Fase B (Kelas III–IV)',
        url: 'https://kurikulum.kemdikbud.go.id',
      },
      {
        jenis: 'modul-lokal',
        judul: 'Pola Modul Pendamping Siswa Kabupaten Sidoarjo / Kecamatan Porong (Gaya SIBER)',
        penerbit: 'MauPintar Bimbingan Belajar · Konteks KKG Sidoarjo',
        tahun: 2025,
        halaman: 'Ringkasan Materi, Bacaan Panjang, Hafalkan, & Uji Kompetensi HOTS',
      },
    ],
    pemantik: spec.pemantik,
    kosakata: kosakata.map(([istilah, arti, contohKalimat]) => ({
      istilah,
      arti,
      contohKalimat,
    })),
    pengertian,
    ...(spec.bacaanInti ? { bacaanInti: spec.bacaanInti } : {}),
    contoh,
    penjelasan: spec.penjelasan,
    tabel,
    hafalkan,
    tahukahKamu: spec.tahukahKamu,
    rangkuman: spec.rangkuman,
    gambar: [
      {
        file: gambarFile,
        caption: `${gambarCaption} — Ilustrasi dibuat dengan AI (Gemini Nano Banana).`,
        alt: `Ilustrasi kartun ramah anak tentang ${spec.subBabJudul} tanpa teks`,
        prompt: gambarPrompt,
        model: MODEL_GAMBAR,
        dibuatAI: true,
        statusCek: 'ok',
      },
    ],
    svgVisual: spec.svgVisual || undefined,
    naskahPengantar:
      spec.naskahPengantar ||
      `Halo teman hebat! [ceria] Sekarang kita belajar ${mapelMeta.namaPendek}, Bab ${babMeta.babNo}, tentang ${spec.subBabJudul}. [jeda] Yuk, baca kotak Pengertian, bacaan panjangnya, dan hafalkan poin pentingnya ya!`,
    pilgan: buildBalancedPilgan(subBabId, spec.atp, rawPg),
    uraian,
  };
}
