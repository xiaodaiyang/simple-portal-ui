import { defineConfig, searchForWorkspaceRoot } from 'vite';

// Relative base so the built gallery works from any sub-path (e.g. GitHub Pages).
export default defineConfig({
  base: './',
  server: {
    fs: {
      // The raw effect files and the token bridge live outside this package (repo root /effects).
      allow: [searchForWorkspaceRoot(process.cwd()), '../../effects', '../..']
    }
  },
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    chunkSizeWarningLimit: 1200
  }
});
