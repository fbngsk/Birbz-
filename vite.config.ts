
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    host: true, // Listen on 0.0.0.0 (required for Cloud/Docker)
    port: 8080, // Default port for many cloud providers
  },
  preview: {
    host: true,
    port: 8080,
    allowedHosts: true,
  },
  build: {
    outDir: 'dist',
    sourcemap: true,
  }
});
