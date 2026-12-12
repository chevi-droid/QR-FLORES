import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// Relative base ensures assets and PWA manifest work on any GitHub Pages subpath
export default defineConfig({
  base: './',
  plugins: [react()],
});
