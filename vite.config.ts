import { copyFileSync, existsSync, mkdirSync } from 'node:fs';
import { defineConfig } from 'vite-plus';

const PUBLIC_FILES = ['favicon.svg', 'og.png', 'hero-tls.webp', 'band-renewal.webp', 'CNAME'];

export default defineConfig({
  publicDir: false,
  build: {
    outDir: 'dist',
    emptyOutDir: true,
  },
  plugins: [
    {
      name: 'copy-public-files',
      closeBundle() {
        for (const file of PUBLIC_FILES) {
          const src = file === 'CNAME' ? 'CNAME' : `src/${file}`;
          if (!existsSync(src)) continue;
          mkdirSync('dist', { recursive: true });
          copyFileSync(src, `dist/${file}`);
        }
      },
    },
  ],
});
