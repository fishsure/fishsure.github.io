import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  root: 'src',
  base: './',
  publicDir: false,
  plugins: [react(), tailwindcss()],
  build: {
    outDir: '../.site-build',
    emptyOutDir: true,
    assetsDir: 'site-assets',
    license: { fileName: 'site-assets/licenses.txt' },
  },
});
