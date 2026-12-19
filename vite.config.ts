import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { copyFileSync, mkdirSync } from 'fs';
import { resolve } from 'path';

const routes = ['adopt', 'contact', 'donate', 'foster', 'privacy-policy', 'who-we-are'];

export default defineConfig({
  plugins: [
    react(),
    {
      name: 'gh-pages-spa-routes',
      closeBundle() {
        for (const route of routes) {
          mkdirSync(resolve('dist', route), { recursive: true });
          copyFileSync(resolve('dist/index.html'), resolve('dist', route, 'index.html'));
        }
        copyFileSync(resolve('dist/index.html'), resolve('dist/404.html'));
      }
    }
  ],
  server: {
    proxy: {
      '/api': {
        // Wrangler's local dev server default port is 8787
        target: 'http://localhost:8787',
        changeOrigin: true,
      }
    }
  },
  resolve: {
    alias: {
      '@': '/src'
    }
  }
});