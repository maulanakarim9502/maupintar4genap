import 'dotenv/config';
import fs from 'node:fs';
import path from 'node:path';
import express from 'express';
import { createApiApp } from './api/index.ts';

const ROOT = process.cwd();
const DIST_DIR = path.resolve(ROOT, 'dist');
const PORT = Number(process.env.PORT || 3000);

async function startServer() {
  const app = createApiApp({ mountRootRouter: false });

  // ── Vite Dev Middleware / Static Production Serve ─────────────────────────
  const isProd = process.env.NODE_ENV === 'production' && fs.existsSync(DIST_DIR);
  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(DIST_DIR));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(DIST_DIR, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Dunia Belajar Kotak server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
