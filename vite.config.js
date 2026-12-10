import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// GitHub Pages serves this project from /namelesslabs/, while Vercel
// serves it from the domain root. Keep both deployment targets working.
const base = process.env.GITHUB_ACTIONS ? '/namelesslabs/' : '/';

export default defineConfig({
  base,
  plugins: [react()],
  server: { host: '0.0.0.0' },
  preview: { host: '0.0.0.0' }
});
