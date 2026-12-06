import { copyFileSync, createReadStream, existsSync, mkdirSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { defineConfig } from 'vitest/config';
import type { Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// The in-browser Python runtime (Pyodide) is served from the installed npm
// package at /pyodide/, so coding exercises work offline and nothing is
// fetched from a CDN.
const PYODIDE_FILES: Record<string, string> = {
  'pyodide.mjs': 'text/javascript',
  'pyodide.asm.mjs': 'text/javascript',
  'pyodide.asm.wasm': 'application/wasm',
  'python_stdlib.zip': 'application/zip',
  'pyodide-lock.json': 'application/json',
};

function pyodideAssets(): Plugin {
  const source = resolve(import.meta.dirname, 'node_modules/pyodide');
  let outDir = 'dist';
  return {
    name: 'pyodide-assets',
    configResolved(config) {
      outDir = resolve(config.root, config.build.outDir);
    },
    configureServer(server) {
      server.middlewares.use('/pyodide', (req, res, next) => {
        const name = (req.url ?? '').split('?')[0].replace(/^\//, '');
        const type = PYODIDE_FILES[name];
        const file = join(source, name);
        if (!type || !existsSync(file)) return next();
        res.setHeader('Content-Type', type);
        res.setHeader('Cache-Control', 'public, max-age=86400');
        createReadStream(file).pipe(res);
      });
    },
    closeBundle() {
      if (!existsSync(outDir)) return;
      mkdirSync(join(outDir, 'pyodide'), { recursive: true });
      for (const name of Object.keys(PYODIDE_FILES)) copyFileSync(join(source, name), join(outDir, 'pyodide', name));
    },
  };
}

export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss(), pyodideAssets()],
  test: { environment: 'node', include: ['src/**/*.test.ts'], testTimeout: 60_000 },
});
