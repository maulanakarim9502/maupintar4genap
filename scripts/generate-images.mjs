/**
 * Build-time resumable Gemini Nano Banana image generator (Bagian 6).
 * Generates unique per-sub-bab flat-vector textbook illustrations saved as static files.
 * Run: GEMINI_API_KEY=... node scripts/generate-images.mjs
 */
import 'dotenv/config';
import fs from 'node:fs';
import path from 'node:path';
import { GoogleGenAI } from '@google/genai';

const MODEL = 'gemini-3.1-flash-lite-image';
const ROOT = process.cwd();
const DATA_DIR = path.join(ROOT, 'src', 'data');
const OUT_BASE = path.join(ROOT, 'public', 'images');

if (!process.env.GEMINI_API_KEY) {
  console.error('Error: GEMINI_API_KEY environment variable is required.');
  process.exit(1);
}

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
});

const kurikulum = JSON.parse(fs.readFileSync(path.join(DATA_DIR, 'kurikulum.json'), 'utf8'));
const failed = [];

async function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

async function run() {
  for (const mapel of kurikulum.mapel) {
    for (const bab of mapel.bab) {
      for (const sub of bab.subBab) {
        const subPath = path.join(DATA_DIR, sub.dataPath);
        const data = JSON.parse(fs.readFileSync(subPath, 'utf8'));
        const outDir = path.join(OUT_BASE, mapel.slug, `bab-${bab.babNo}`);
        fs.mkdirSync(outDir, { recursive: true });

        for (let i = 0; i < data.gambar.length; i++) {
          const g = data.gambar[i];
          const fileName = `sub-${sub.subBabNo}-${i + 1}.png`;
          const outFile = path.join(outDir, fileName);
          const publicUrl = `/images/${mapel.slug}/bab-${bab.babNo}/${fileName}`;

          if (fs.existsSync(outFile)) {
            if (g.file !== publicUrl) {
              g.file = publicUrl;
              fs.writeFileSync(subPath, JSON.stringify(data, null, 2), 'utf8');
            }
            console.log(`[SKIP] ${publicUrl}`);
            continue;
          }

          let success = false;
          for (let attempt = 1; attempt <= 3 && !success; attempt++) {
            try {
              const res = await ai.models.generateContent({
                model: MODEL,
                contents: g.prompt,
                config: {
                  responseModalities: ['IMAGE'],
                  imageConfig: { aspectRatio: '4:3' },
                },
              });
              const part = res.candidates?.[0]?.content?.parts?.find((p) => p.inlineData?.data);
              if (!part) throw new Error('No image bytes returned');
              fs.writeFileSync(outFile, Buffer.from(part.inlineData.data, 'base64'));
              g.file = publicUrl;
              g.model = MODEL;
              fs.writeFileSync(subPath, JSON.stringify(data, null, 2), 'utf8');
              console.log(`[OK] ${publicUrl}`);
              success = true;
              await sleep(1200);
            } catch (err) {
              console.warn(`[RETRY ${attempt}/3] ${sub.id}: ${err.message}`);
              await sleep(2500 * attempt);
            }
          }
          if (!success) {
            failed.push(`${sub.id} (${g.prompt.slice(0, 60)}...)`);
          }
        }
      }
    }
  }

  if (failed.length > 0) {
    console.warn(`Failed (${failed.length}):\n` + failed.join('\n'));
  } else {
    console.log('All images generated successfully.');
  }
}

run();
