import { defineConfig } from 'vite';

// Relative base so the built demo works from any sub-path (e.g. GitHub Pages).
export default defineConfig({
  base: './',
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    chunkSizeWarningLimit: 1600
  }
});
