import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import path from 'path';
import fs from 'fs';

function generateSurge200Plugin() {
  return {
    name: 'generate-surge-200',
    closeBundle() {
      const distDir = path.resolve(__dirname, 'dist');
      const indexHtml = path.join(distDir, 'index.html');
      const spaFallbackHtml = path.join(distDir, '200.html');
      if (fs.existsSync(indexHtml)) {
        fs.copyFileSync(indexHtml, spaFallbackHtml);
      }
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), generateSurge200Plugin()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  server: {
    port: 5173,
    host: true,
    proxy: {
      '/api': {
        target: 'http://localhost:8000',
        changeOrigin: true,
      },
      '/uploads': {
        target: 'http://localhost:8000',
        changeOrigin: true,
      }
    },
    watch: {
      ignored: ['**/backend/**', '**/database_store.json', '**/*.json', '**/scratch/**']
    }
  }
});
