/**
 * Build-time resumable Gemini TTS audio generator for "MauPintar" voice guide (Bagian 16).
 * Generates static WAV audio files in /public/audio/ using gemini-3.8-flash-lite-tts.
 * Run: GEMINI_API_KEY=... node scripts/generate-audio.mjs
 */
import 'dotenv/config';
import fs from 'node:fs';
import path from 'node:path';
import { GoogleGenAI } from '@google/genai';

const MODEL = 'gemini-3.8-flash-lite-tts';
const VOICE_NAME = 'Puck'; // Expressive bright voice suitable for young lively narrator
const ROOT = process.cwd();
const SUARA_PATH = path.join(ROOT, 'src', 'data', 'suara.json');
const OUT_DIR = path.join(ROOT, 'public', 'audio');

if (!process.env.GEMINI_API_KEY) {
  console.error('Error: GEMINI_API_KEY environment variable is required.');
  process.exit(1);
}

const ttsAi = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  apiVersion: 'v1beta',
  httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
});

const suara = JSON.parse(fs.readFileSync(SUARA_PATH, 'utf8'));
fs.mkdirSync(OUT_DIR, { recursive: true });

function cleanTags(text) {
  return text.replace(/\[(ceria|jeda|semangat|antusias|tenang|lembut)\]/gi, '').replace(/\s+/g, ' ').trim();
}

function pcmToWav(pcmBuffer, sampleRate = 24000, channels = 1, bitDepth = 16) {
  const byteRate = (sampleRate * channels * bitDepth) / 8;
  const blockAlign = (channels * bitDepth) / 8;
  const header = Buffer.alloc(44);
  header.write('RIFF', 0);
  header.writeUInt32LE(36 + pcmBuffer.length, 4);
  header.write('WAVE', 8);
  header.write('fmt ', 12);
  header.writeUInt32LE(16, 16);
  header.writeUInt16LE(1, 20);
  header.writeUInt16LE(channels, 22);
  header.writeUInt32LE(sampleRate, 24);
  header.writeUInt32LE(byteRate, 28);
  header.writeUInt16LE(blockAlign, 32);
  header.writeUInt16LE(bitDepth, 34);
  header.write('data', 36);
  header.writeUInt32LE(pcmBuffer.length, 40);
  return Buffer.concat([header, pcmBuffer]);
}

async function generateClip(id, text) {
  const outFile = path.join(OUT_DIR, `${id}.wav`);
  if (fs.existsSync(outFile)) {
    console.log(`[SKIP] ${id}.wav`);
    return;
  }
  const prompt = `${suara.stylePrompt}\n\nNaskah:\n${cleanTags(text)}`;
  const res = await ttsAi.models.generateContent({
    model: MODEL,
    contents: prompt,
    config: {
      responseModalities: ['AUDIO'],
      speechConfig: {
        voiceConfig: { prebuiltVoiceConfig: { voiceName: VOICE_NAME } },
      },
    },
  });
  const part = res.candidates?.[0]?.content?.parts?.find((p) => p.inlineData?.data);
  if (!part) throw new Error(`No audio returned for ${id}`);
  const raw = Buffer.from(part.inlineData.data, 'base64');
  const mime = part.inlineData.mimeType || '';
  const wav = mime.includes('wav') ? raw : pcmToWav(raw);
  fs.writeFileSync(outFile, wav);
  console.log(`[OK] ${id}.wav`);
}

async function run() {
  const queue = [];
  suara.sambutan.forEach((t, i) => queue.push([`sambutan-${i + 1}`, t]));
  suara.caraBelajar.forEach((t, i) => queue.push([`cara-${i + 1}`, t]));
  for (const [k, t] of Object.entries(suara.layar)) queue.push([`layar-${k}`, t]);
  for (const [k, t] of Object.entries(suara.ujian)) queue.push([`ujian-${k}`, t]);
  for (const [k, t] of Object.entries(suara.subBab)) queue.push([`sub-${k}`, t]);

  for (const [id, text] of queue) {
    try {
      await generateClip(id, text);
    } catch (err) {
      console.error(`[FAIL] ${id}: ${err.message}`);
    }
  }
}

run();
