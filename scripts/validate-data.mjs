import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const DATA_DIR = path.join(ROOT, 'src', 'data');

const kurikulum = JSON.parse(fs.readFileSync(path.join(DATA_DIR, 'kurikulum.json'), 'utf8'));
const suara = JSON.parse(fs.readFileSync(path.join(DATA_DIR, 'suara.json'), 'utf8'));

const BANNED_RE = /\b(lorem ipsum|TODO|FIXME|CONTOH_DUMMY|placeholder)\b/i;

const errors = [];
const summary = [];

for (const mapel of kurikulum.mapel) {
  let mBab = 0;
  let mSub = 0;
  let mPg = 0;
  let mUr = 0;
  let mImg = 0;
  let mErr = 0;

  for (const bab of mapel.bab) {
    mBab++;
    for (const sub of bab.subBab) {
      mSub++;
      const fullPath = path.join(DATA_DIR, sub.dataPath);
      if (!fs.existsSync(fullPath)) {
        errors.push(`[MISSING] ${sub.dataPath}`);
        mErr++;
        continue;
      }

      const raw = fs.readFileSync(fullPath, 'utf8');
      if (BANNED_RE.test(raw)) {
        errors.push(`[BANNED_TEXT] ${sub.id} mengandung kata terlarang (TODO/lorem/placeholder)`);
        mErr++;
      }

      const d = JSON.parse(raw);

      // 1. Check PG count = 25, valid choices, balanced keys (5..8 each)
      if (!Array.isArray(d.pilgan) || d.pilgan.length !== 25) {
        errors.push(`[PG_COUNT] ${sub.id}: expected 25, got ${d.pilgan?.length}`);
        mErr++;
      } else {
        mPg += d.pilgan.length;
        const keyDist = { A: 0, B: 0, C: 0, D: 0 };
        const seenSoal = new Set();
        for (const q of d.pilgan) {
          if (!['A', 'B', 'C', 'D'].includes(q.kunci)) {
            errors.push(`[PG_KEY] ${q.id}: invalid kunci ${q.kunci}`);
            mErr++;
          } else {
            keyDist[q.kunci]++;
          }
          for (const k of ['A', 'B', 'C', 'D']) {
            if (!q.pilihan?.[k] || !q.pilihan[k].trim()) {
              errors.push(`[PG_OPT] ${q.id}: empty option ${k}`);
              mErr++;
            }
          }
          const norm = q.soal.toLowerCase().replace(/[^a-z0-9]/g, '');
          if (seenSoal.has(norm)) {
            errors.push(`[PG_DUP] ${q.id}: duplicate question text`);
            mErr++;
          }
          seenSoal.add(norm);
          if (q.gambar?.file) {
            const qImgPath = path.join(ROOT, q.gambar.file.replace(/^\//, ''));
            if (!fs.existsSync(qImgPath)) {
              errors.push(`[Q_GAMBAR_FILE] ${q.id}: missing file ${q.gambar.file}`);
              mErr++;
            }
          }
        }
        for (const k of ['A', 'B', 'C', 'D']) {
          if (keyDist[k] < 5 || keyDist[k] > 8) {
            errors.push(`[PG_DIST] ${sub.id}: key ${k} count = ${keyDist[k]} (expected 5..8)`);
            mErr++;
          }
        }
        const bacaanCount = d.pilgan.filter((q) => Boolean(q.bacaan)).length;
        const longBacaanCount = d.pilgan.filter(
          (q) => Boolean(q.bacaan?.teks && q.bacaan.teks.length >= 450 && q.bacaan.panjang)
        ).length;
        const tabelCount = d.pilgan.filter((q) => Boolean(q.tabel)).length;
        const visualCount = d.pilgan.filter((q) => Boolean(q.gambar || q.svgVisual)).length;
        const hotsCount = d.pilgan.filter((q) => Boolean(q.hots || q.level === 'sulit')).length;
        if (bacaanCount < 3) {
          errors.push(`[PG_BACAAN] ${sub.id}: minimal 3 soal berbasis teks bacaan (ditemukan ${bacaanCount})`);
          mErr++;
        }
        if (longBacaanCount < 2) {
          errors.push(`[PG_BACAAN_PANJANG] ${sub.id}: minimal 2 soal berbasis bacaan panjang >= 450 karakter (ditemukan ${longBacaanCount})`);
          mErr++;
        }
        if (tabelCount < 2) {
          errors.push(`[PG_TABEL] ${sub.id}: minimal 2 soal berbasis tabel (ditemukan ${tabelCount})`);
          mErr++;
        }
        if (visualCount < 1) {
          errors.push(`[PG_VISUAL] ${sub.id}: minimal 1 soal berbasis gambar/SVG (ditemukan ${visualCount})`);
          mErr++;
        }
        if (hotsCount < 5) {
          errors.push(`[PG_HOTS] ${sub.id}: minimal 5 soal HOTS per sub-bab (ditemukan ${hotsCount})`);
          mErr++;
        }
      }

      // 2. Check Uraian count = 10, sum skor = 100, >= 6 tulis kembali
      if (!Array.isArray(d.uraian) || d.uraian.length !== 10) {
        errors.push(`[UR_COUNT] ${sub.id}: expected 10, got ${d.uraian?.length}`);
        mErr++;
      } else {
        mUr += d.uraian.length;
        const sum = d.uraian.reduce((acc, u) => acc + (Number(u.skor) || 0), 0);
        if (sum !== 100) {
          errors.push(`[UR_SCORE] ${sub.id}: sum skor = ${sum} (expected 100)`);
          mErr++;
        }
        const tk = d.uraian.filter((u) => u.tulisKembali).length;
        if (tk < 6) {
          errors.push(`[UR_TK] ${sub.id}: tulisKembali = ${tk} (expected >= 6)`);
          mErr++;
        }
        for (const u of d.uraian) {
          if (u.gambar?.file) {
            const uImgPath = path.join(ROOT, u.gambar.file.replace(/^\//, ''));
            if (!fs.existsSync(uImgPath)) {
              errors.push(`[U_GAMBAR_FILE] ${u.id}: missing file ${u.gambar.file}`);
              mErr++;
            }
          }
        }
      }

      // 3. Check Pengertian, Bacaan Inti (Literasi), >= 3 Contoh, Hafalkan, Rangkuman, Sumber, CP, ATP, Modul Porong
      if (!d.pengertian || d.pengertian.length < 20) {
        errors.push(`[PENGERTIAN] ${sub.id}: pengertian kosong/terlalu pendek`);
        mErr++;
      }
      if (!d.bacaanInti || !d.bacaanInti.teks || d.bacaanInti.teks.length < 50) {
        errors.push(`[BACAAN_INTI] ${sub.id}: teks bacaan inti literasi wajib ada dan bermakna`);
        mErr++;
      }
      const urBacaan = d.uraian.filter((u) => Boolean(u.bacaan)).length;
      const urTabel = d.uraian.filter((u) => Boolean(u.tabel)).length;
      const urVisual = d.uraian.filter((u) => Boolean(u.gambar || u.svgVisual)).length;
      if (urBacaan < 1) {
        errors.push(`[UR_BACAAN] ${sub.id}: minimal 1 soal uraian berbasis teks cerita/bacaan literasi`);
        mErr++;
      }
      if (urTabel < 1) {
        errors.push(`[UR_TABEL] ${sub.id}: minimal 1 soal uraian berbasis tabel numerasi`);
        mErr++;
      }
      if (urVisual < 1) {
        errors.push(`[UR_VISUAL] ${sub.id}: minimal 1 soal uraian berbasis gambar ilustrasi/SVG`);
        mErr++;
      }
      if (!Array.isArray(d.penjelasan) || d.penjelasan.length < 2) {
        errors.push(`[PENJELASAN] ${sub.id}: minimal 2 bagian penjelasan yang lengkap dan ringkas`);
        mErr++;
      } else if (!d.penjelasan.some((p) => Boolean(p.latihanSingkat?.pertanyaan && p.latihanSingkat?.jawaban))) {
        errors.push(`[LATIHAN_SINGKAT] ${sub.id}: minimal 1 latihanSingkat di dalam penjelasan`);
        mErr++;
      }
      if (!Array.isArray(d.latihanMateri) || d.latihanMateri.length < 3) {
        errors.push(`[LATIHAN_MATERI] ${sub.id}: minimal 3 soal literasi & numerasi di dalam materi`);
        mErr++;
      } else {
        const lmTypes = new Set(d.latihanMateri.map((x) => x.tipe));
        for (const reqType of ['gambar', 'tabel', 'bacaan']) {
          if (!lmTypes.has(reqType)) {
            errors.push(`[LATIHAN_MATERI_TYPE] ${sub.id}: missing tipe ${reqType} di latihanMateri`);
            mErr++;
          }
        }
        for (const lm of d.latihanMateri) {
          if (!lm.pertanyaan || !lm.jawaban) {
            errors.push(`[LATIHAN_MATERI_QA] ${sub.id}: empty pertanyaan/jawaban in ${lm.id}`);
            mErr++;
          }
          if (lm.gambar?.file) {
            const lmImgPath = path.join(ROOT, lm.gambar.file.replace(/^\//, ''));
            if (!fs.existsSync(lmImgPath)) {
              errors.push(`[LM_GAMBAR_FILE] ${lm.id}: missing file ${lm.gambar.file}`);
              mErr++;
            }
          }
        }
      }
      if (!Array.isArray(d.contoh) || d.contoh.length < 3) {
        errors.push(`[CONTOH] ${sub.id}: minimal 3 contoh`);
        mErr++;
      }
      if (!Array.isArray(d.hafalkan) || d.hafalkan.length < 5) {
        errors.push(`[HAFALKAN] ${sub.id}: minimal 5 butir hafalkan`);
        mErr++;
      }
      if (!Array.isArray(d.rangkuman) || d.rangkuman.length < 2) {
        errors.push(`[RANGKUMAN] ${sub.id}: rangkuman minimal 2 poin`);
        mErr++;
      }
      if (!Array.isArray(d.sumber) || d.sumber.length < 2) {
        errors.push(`[SUMBER] ${sub.id}: sumber minimal mencakup buku dan artikel/modul`);
        mErr++;
      } else {
        if (d.sumber.some((s) => s.jenis === 'regulasi')) {
          errors.push(`[SUMBER_REGULASI] ${sub.id}: sumber regulasi/CP tidak boleh tampil di materi`);
          mErr++;
        }
        if (!d.sumber.some((s) => s.jenis === 'artikel')) {
          errors.push(`[SUMBER_ARTIKEL] ${sub.id}: wajib mencantumkan sumber artikel pendukung materi`);
          mErr++;
        }
      }
      if (!d.modulPorong || /\b(CP|BSKAP)\b/i.test(d.modulPorong)) {
        errors.push(`[MODUL_LOKAL] ${sub.id}: catatan modul Porong wajib ada tanpa menampilkan CP/BSKAP`);
        mErr++;
      }

      // 4. Check Gambar metadata & file existence
      if (!Array.isArray(d.gambar) || d.gambar.length < 1) {
        errors.push(`[GAMBAR] ${sub.id}: minimal 1 metadata gambar`);
        mErr++;
      } else {
        mImg += d.gambar.length;
        for (const g of d.gambar) {
          const imgPath = path.join(ROOT, g.file.replace(/^\//, ''));
          if (!fs.existsSync(imgPath)) {
            errors.push(`[GAMBAR_FILE] ${sub.id}: missing file ${g.file}`);
            mErr++;
          }
          if (!g.prompt || !g.caption || !g.alt || !g.model) {
            errors.push(`[GAMBAR_META] ${sub.id}: incomplete metadata`);
            mErr++;
          }
        }
      }

      // 5. Check suara.json entry
      if (!suara.subBab?.[sub.id]) {
        errors.push(`[SUARA] ${sub.id}: missing voice script in suara.json`);
        mErr++;
      }
    }
  }

  summary.push({
    Mapel: mapel.namaPendek,
    Bab: mBab,
    SubBab: mSub,
    PG: mPg,
    Uraian: mUr,
    Gambar: mImg,
    Status: mErr === 0 ? 'LULUS' : `GAGAL (${mErr})`,
  });
}

console.table(summary);

if (errors.length > 0) {
  console.error(`\nTotal galat validasi: ${errors.length}`);
  console.error(errors.slice(0, 30).join('\n'));
  process.exit(1);
} else {
  const tot = summary.reduce(
    (a, b) => ({
      bab: a.bab + b.Bab,
      sub: a.sub + b.SubBab,
      pg: a.pg + b.PG,
      ur: a.ur + b.Uraian,
    }),
    { bab: 0, sub: 0, pg: 0, ur: 0 }
  );
  console.log(
    `\nSEMUA PEMERIKSAAN BAGIAN 12 LULUS 100%! (${summary.length} mapel, ${tot.bab} bab, ${tot.sub} sub bab, ${tot.pg} soal PG, ${tot.ur} soal uraian)`
  );
}
