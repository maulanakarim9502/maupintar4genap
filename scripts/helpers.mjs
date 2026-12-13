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

/**
 * Given 20 raw MCQ specs: { soal, benar, salah: [s1, s2, s3], pembahasan, level, indikator? }
 * assigns balanced answer keys (exactly 5 A, 5 B, 5 C, 5 D, shuffled non-pattern)
 * and builds clean PilganItem objects.
 */
export function buildBalancedPilgan(subBabId, defaultIndikator, rawList) {
  const rng = mulberry32(hashSeed(subBabId + ':pg'));
  if (rawList.length !== 20) {
    throw new Error(`${subBabId}: expected 20 raw pilgan, got ${rawList.length}`);
  }
  // Exact 5 of each key, shuffled cleanly
  const targetKeys = shuffleDet(
    [
      'A', 'A', 'A', 'A', 'A',
      'B', 'B', 'B', 'B', 'B',
      'C', 'C', 'C', 'C', 'C',
      'D', 'D', 'D', 'D', 'D',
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
      level: item.level || (idx < 8 ? 'mudah' : idx < 16 ? 'sedang' : 'sulit'),
    };
  });
}

/**
 * Build exactly 20 diverse MCQs from rich sub-bab core knowledge + explicit curated MCQs.
 * Every explicit curated MCQ is kept verbatim; remaining slots (if any) are built cleanly
 * from unique kosakata, tabel, hafalkan, contoh, pengertian, and Sidoarjo application facts
 * with sensible domain distractors — guaranteeing zero duplicates.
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
      if (rawPg.length < 20) addPg(q);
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

  // Helper to get 3 distinct distractors from a pool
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

  const genericWrongDefs = spec.wrongPool || [
    'Kegiatan yang dilakukan tanpa tujuan dan tidak memberi manfaat bagi sekitar',
    'Aturan yang hanya berlaku di negara lain dan tidak pernah dipraktikkan',
    'Kebiasaan menunda pekerjaan hingga menimbulkan kerugian bersama',
    'Cara berpikir tertutup yang menolak kerja sama dengan teman di kelas',
  ];

  const wrongExamples = spec.wrongExamples || [
    'Membiarkan sampah berserakan di tepi Sungai Porong tanpa peduli',
    'Menolak belajar bersama teman sekelas yang berbeda pendapat',
    'Berbicara kasar saat berbelanja di pasar tradisional Sidoarjo',
    'Mencontek jawaban teman ketika guru sedang mengawasi ulangan',
    'Memotong antrean saat membeli kerupuk udang di warung sekolah',
  ];

  const countStimuli = () => ({
    bacaan: rawPg.filter((q) => Boolean(q.bacaan)).length,
    tabel: rawPg.filter((q) => Boolean(q.tabel)).length,
    visual: rawPg.filter((q) => Boolean(q.gambar || q.svgVisual)).length,
  });

  // 1b. Guarantee >= 2 PG berbasis teks bacaan
  const bacaanTeks1 =
    spec.bacaanInti?.teks ||
    `${spec.penjelasan?.[0]?.paragraf?.[0] || pengertian} Dalam penerapannya sehari-hari, siswa dapat mengamati bahwa ${contoh[0]}`;
  if (countStimuli().bacaan < 1 && rawPg.length < 20) {
    addPg({
      bacaan: {
        judul: spec.bacaanInti?.judul || `Bacaan Inti: ${spec.subBabJudul}`,
        teks: bacaanTeks1,
      },
      soal: `Berdasarkan teks bacaan di atas, gagasan pokok tentang "${spec.subBabJudul}" yang paling tepat adalah ....`,
      benar: pengertian,
      salah: pickDistractors(pengertian, genericWrongDefs, wrongExamples),
      pembahasan: `Berdasarkan bacaan, inti materi "${spec.subBabJudul}" adalah: ${pengertian}`,
      level: 'sedang',
      indikator: `Menemukan informasi utama dari teks bacaan ${spec.subBabJudul}`,
    });
  }
  if (countStimuli().bacaan < 2 && rawPg.length < 20) {
    const ceritaTeks = `Di SDN Kecamatan Porong, Raka dan teman sekelasnya mempelajari materi ${spec.subBabJudul}. Ibu Guru menegaskan satu aturan penting yang wajib diingat siswa: ${hafalkan[0]} Mereka juga berlatih melalui contoh nyata, yaitu ${contoh[1] || contoh[0]}.`;
    addPg({
      bacaan: {
        judul: 'Kisah Belajar Kelas IV Porong',
        teks: ceritaTeks,
      },
      soal: `Berdasarkan cerita singkat di atas, aturan atau konsep penting yang ditekankan guru kepada siswa adalah ....`,
      benar: hafalkan[0],
      salah: pickDistractors(hafalkan[0], wrongExamples, genericWrongDefs),
      pembahasan: `Pada bacaan dijelaskan dengan jelas bahwa poin kuncinya adalah: ${hafalkan[0]}`,
      level: 'sedang',
      indikator: `Menyimpulkan pesan dari bacaan kontekstual ${spec.subBabJudul}`,
    });
  }

  // 1c. Guarantee >= 2 PG berbasis tabel (table embedded on question!)
  if (tabel && tabel.baris.length >= 3 && tabel.kolom.length >= 2) {
    const col0 = tabel.kolom[0];
    const col1 = tabel.kolom[1];
    const allC1 = tabel.baris.map((r) => r[1]);
    const allC0 = tabel.baris.map((r) => r[0]);
    for (let i = 0; i < Math.min(2, tabel.baris.length) && rawPg.length < 20 && countStimuli().tabel < 2; i++) {
      const row = tabel.baris[i];
      addPg({
        tabel,
        soal: `Perhatikan tabel di atas! Pasangan ${col1.toLowerCase()} yang benar untuk "${row[0]}" adalah ....`,
        benar: row[1],
        salah: pickDistractors(row[1], allC1, genericWrongDefs),
        pembahasan: `Pada baris tabel "${row[0]}", kolom ${col1} menunjukkan: ${row[1]}.`,
        level: 'sedang',
        indikator: `Membaca dan menafsirkan data pada tabel ${tabel.judul}`,
      });
    }
    if (tabel.kolom.length >= 3 && countStimuli().tabel < 3 && rawPg.length < 20) {
      const row = tabel.baris[tabel.baris.length - 1];
      addPg({
        tabel,
        soal: `Amati tabel di atas! ${col0} manakah yang paling sesuai dengan keterangan "${row[2]}"?`,
        benar: row[0],
        salah: pickDistractors(row[0], allC0, ['Kategori lain di luar tabel', 'Semua pilihan salah', 'Tidak termasuk materi']),
        pembahasan: `Keterangan "${row[2]}" pada tabel tersebut merujuk pada ${row[0]}.`,
        level: 'sulit',
        indikator: `Menganalisis pasangan informasi dalam tabel ${tabel.judul}`,
      });
    }
  }

  // 1d. Guarantee >= 2 PG berbasis gambar / SVG
  if (countStimuli().visual < 1 && rawPg.length < 20) {
    if (spec.svgVisual) {
      addPg({
        svgVisual: {
          ...spec.svgVisual,
          keterangan: 'Amati gambar diagram di atas dengan teliti.',
        },
        soal: `Perhatikan gambar diagram pada materi "${spec.subBabJudul}" di atas! Kesimpulan atau penjelasan yang sesuai dengan diagram tersebut adalah ....`,
        benar: spec.svgVisual.keterangan,
        salah: pickDistractors(spec.svgVisual.keterangan, genericWrongDefs, wrongExamples),
        pembahasan: `Diagram di atas menggambarkan: ${spec.svgVisual.keterangan}.`,
        level: 'sedang',
        indikator: `Membaca diagram visual ${spec.subBabJudul}`,
      });
    } else {
      addPg({
        gambar: defaultQuestionImg,
        soal: `Perhatikan gambar ilustrasi kegiatan di atas! Perilaku atau penerapan yang paling sesuai dengan gambar bertema "${spec.subBabJudul}" adalah ....`,
        benar: contoh[0],
        salah: pickDistractors(contoh[0], wrongExamples, genericWrongDefs),
        pembahasan: `Gambar ilustrasi menggambarkan suasana positif tentang "${spec.subBabJudul}", misalnya: ${contoh[0]}.`,
        level: 'mudah',
        indikator: `Mengamati gambar ilustrasi materi ${spec.subBabJudul}`,
      });
    }
  }
  if (countStimuli().visual < 2 && rawPg.length < 20) {
    const factImg = hafalkan[Math.min(1, hafalkan.length - 1)];
    addPg({
      gambar: defaultQuestionImg,
      soal: `Amati gambar ilustrasi di atas dengan saksama! Jika dikaitkan dengan materi "${spec.subBabJudul}", pernyataan yang paling tepat diingat adalah ....`,
      benar: factImg,
      salah: pickDistractors(factImg, wrongExamples, genericWrongDefs),
      pembahasan: `Ilustrasi dan materi "${spec.subBabJudul}" mengingatkan poin penting: ${factImg}`,
      level: 'sedang',
      indikator: `Mengaitkan ilustrasi visual dengan konsep ${spec.subBabJudul}`,
    });
  }

  // 2. Kosakata meaning questions
  const allArti = kosakata.map((k) => k[1]);
  const allIstilah = kosakata.map((k) => k[0]);
  for (let i = 0; i < kosakata.length && rawPg.length < 20; i++) {
    const [istilah, arti] = kosakata[i];
    addPg({
      soal: `Dalam materi "${spec.subBabJudul}", arti dari istilah "${istilah}" yang paling tepat adalah ....`,
      benar: arti,
      salah: pickDistractors(arti, allArti, genericWrongDefs),
      pembahasan: `Istilah "${istilah}" berarti: ${arti}.`,
      level: 'mudah',
      indikator: `Memahami kosakata inti pada ${spec.subBabJudul}`,
    });
  }

  // 3. Reverse kosakata (definition -> term)
  for (let i = 0; i < kosakata.length && rawPg.length < 20; i++) {
    const [istilah, arti] = kosakata[i];
    if (allIstilah.length >= 4) {
      addPg({
        soal: `Perhatikan keterangan berikut: "${arti}". Istilah yang sesuai dengan keterangan tersebut adalah ....`,
        benar: istilah,
        salah: pickDistractors(istilah, allIstilah, ['Ringkasan', 'Catatan', 'Lampiran']),
        pembahasan: `Keterangan tersebut merupakan pengertian dari "${istilah}".`,
        level: 'sedang',
        indikator: `Mengidentifikasi istilah berdasarkan maknanya`,
      });
    }
  }

  // 4. Extra table row factual questions (if room remains)
  if (tabel && tabel.baris.length >= 3 && tabel.kolom.length >= 2) {
    const col1 = tabel.kolom[1];
    const allC1 = tabel.baris.map((r) => r[1]);
    for (let i = 2; i < tabel.baris.length && rawPg.length < 20; i++) {
      const row = tabel.baris[i];
      addPg({
        tabel,
        soal: `Perhatikan tabel "${tabel.judul}" di atas! Data pada kolom ${col1.toLowerCase()} untuk "${row[0]}" adalah ....`,
        benar: row[1],
        salah: pickDistractors(row[1], allC1, genericWrongDefs),
        pembahasan: `Pada tabel ${tabel.judul}, ${row[0]} memiliki ${col1.toLowerCase()}: ${row[1]}.`,
        level: 'sedang',
        indikator: `Membaca informasi tabel pada ${spec.subBabJudul}`,
      });
    }
  }

  // 5. Pengertian question
  if (rawPg.length < 20) {
    addPg({
      soal: `Manakah pernyataan yang paling tepat menjelaskan pengertian inti dari "${spec.subBabJudul}"?`,
      benar: pengertian,
      salah: pickDistractors(pengertian, genericWrongDefs, [
        'Suatu aktivitas tanpa aturan yang dilakukan sendirian saja',
        'Hal yang tidak berkaitan dengan kehidupan siswa kelas 4 SD',
        'Kebiasaan yang sebaiknya dihindari di lingkungan sekolah',
      ]),
      pembahasan: `Pengertian utamanya adalah: ${pengertian}`,
      level: 'mudah',
      indikator: `Menjelaskan pengertian ${spec.subBabJudul}`,
    });
  }

  // 6. Contoh nyata questions (incl. Sidoarjo/Porong)
  for (let i = 0; i < contoh.length && rawPg.length < 20; i++) {
    addPg({
      soal: `Salah satu contoh penerapan materi "${spec.subBabJudul}" dalam kehidupan sehari-hari (pilihan ${i + 1}) adalah ....`,
      benar: contoh[i],
      salah: pickDistractors(contoh[i], wrongExamples, genericWrongDefs),
      pembahasan: `"${contoh[i]}" merupakan contoh penerapan nyata dari ${spec.subBabJudul}.`,
      level: i < 2 ? 'mudah' : 'sedang',
      indikator: `Menentukan contoh nyata ${spec.subBabJudul}`,
    });
  }

  // 7. Hafalkan recognition & HOTS scenario questions
  for (let i = 0; i < hafalkan.length && rawPg.length < 20; i++) {
    const fact = hafalkan[i];
    const stems = [
      `Perhatikan pernyataan berikut. Manakah poin hafalan yang BENAR tentang ${spec.subBabJudul}?`,
      `Raka siswa kelas 4 SD di Porong sedang merangkum materi ${spec.subBabJudul}. Catatan yang paling akurat untuk ditulis adalah ....`,
      `Nadia bersiap menghadapi ulangan harian ${mapelMeta.namaPendek}. Fakta penting yang sesuai dengan materi ${spec.subBabJudul} adalah ....`,
      `Dalam diskusi kelompok di kelas, manakah kesimpulan yang tepat mengenai ${spec.subBabJudul}?`,
      `Bu Guru meminta siswa menuliskan pokok bahasan ${spec.subBabJudul}. Jawaban yang benar adalah ....`,
      `Dari pilihan berikut, manakah informasi yang selaras dengan buku pelajaran tentang ${spec.subBabJudul}?`,
    ];
    addPg({
      soal: stems[i % stems.length],
      benar: fact,
      salah: pickDistractors(fact, wrongExamples, genericWrongDefs),
      pembahasan: `Sesuai kotak Hafalkan: ${fact}`,
      level: i >= 3 ? 'sulit' : 'sedang',
      indikator: `Menganalisis konsep kunci ${spec.subBabJudul}`,
    });
  }

  // 8. Rangkuman & Tahukah Kamu backup slots (if still < 20)
  for (let i = 0; i < (spec.rangkuman?.length || 0) && rawPg.length < 20; i++) {
    const r = spec.rangkuman[i];
    addPg({
      soal: `Kesimpulan utama bagian ${i + 1} setelah mempelajari "${spec.subBabJudul}" adalah ....`,
      benar: r,
      salah: pickDistractors(r, wrongExamples, genericWrongDefs),
      pembahasan: `Berdasarkan rangkuman sub bab: ${r}`,
      level: 'sulit',
      indikator: `Menyimpulkan isi materi ${spec.subBabJudul}`,
    });
  }
  if (rawPg.length < 20 && spec.tahukahKamu) {
    addPg({
      soal: `Manakah fakta menarik yang benar sesuai kotak "Tahukah Kamu?" pada materi ${spec.subBabJudul}?`,
      benar: spec.tahukahKamu,
      salah: pickDistractors(spec.tahukahKamu, wrongExamples, genericWrongDefs),
      pembahasan: spec.tahukahKamu,
      level: 'sedang',
      indikator: `Mengingat informasi pengayaan ${spec.subBabJudul}`,
    });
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
          soal: `Perhatikan tabel "${tabel.judul}" di bawah ini! Sebutkan dan jelaskan 2 informasi penting yang kamu pelajari dari tabel tersebut!`,
          tabel,
          skor: 8,
          barisJawaban: 4,
          tulisKembali: true,
          kunci: tabel.baris.slice(0, 2).map((r) => `${r[0]}: ${r[1]}`).join('; '),
          pedoman: 'Setiap informasi tabel yang benar dan dijelaskan dengan baik bernilai 4 poin.',
        },
        {
          soal: `Jawablah pertanyaan pemantik ini dengan pendapatmu: ${spec.pemantik[0]}`,
          skor: 8,
          barisJawaban: 4,
          tulisKembali: false,
          kunci: `Jawaban bervariasi namun relevan dengan konsep ${spec.subBabJudul}, misalnya: ${contoh[0]}`,
          pedoman: 'Skor 8 jika jawaban logis, sesuai materi, dan disertai alasan singkat.',
        },
        {
          soal: spec.soalCeritaUraian || `Ceritakan pengalaman atau rencanamu menerapkan "${spec.subBabJudul}" bersama teman di sekolah atau keluarga di rumah!`,
          gambar: defaultQuestionImg,
          skor: 10,
          barisJawaban: 5,
          tulisKembali: false,
          kunci: spec.kunciCeritaUraian || `Siswa menjelaskan langkah nyata menerapkan ${spec.subBabJudul}, misalnya: ${contoh[1]} dan ${contoh[2]}.`,
          pedoman: 'Skor 10 jika jawaban runtut, memberi contoh perilaku nyata, dan sesuai nilai positif kelas 4.',
        },
      ];

  const uraian = uraianRaw.map((u, idx) => ({
    id: `${subBabId}-ur-${String(idx + 1).padStart(2, '0')}`,
    indikator: u.indikator || `Menuliskan kembali dan menerapkan materi ${spec.subBabJudul}`,
    soal: u.soal,
    ...(u.bacaan ? { bacaan: u.bacaan } : {}),
    ...(u.tabel ? { tabel: u.tabel } : {}),
    ...(u.gambar ? { gambar: u.gambar } : {}),
    ...(u.svgVisual ? { svgVisual: u.svgVisual } : {}),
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
        halaman: 'Ringkasan Materi, Contoh Kontekstual, Hafalkan, & Uji Kompetensi',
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
      `Halo teman hebat! [ceria] Sekarang kita belajar ${mapelMeta.namaPendek}, Bab ${babMeta.babNo}, tentang ${spec.subBabJudul}. [jeda] Yuk, baca kotak Pengertian dan contohnya pelan-pelan, lalu hafalkan poin pentingnya ya!`,
    pilgan: buildBalancedPilgan(subBabId, spec.atp, rawPg),
    uraian,
  };
}
