import { defineConfig } from 'vite';

export default defineConfig({
  server: {
    port: 5173,
    // El navegador solo habla con Vite; /api se reenvía a Express.
    proxy: { '/api': 'http://127.0.0.1:5000' },
  },
});
