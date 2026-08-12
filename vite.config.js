import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { compression } from 'vite-plugin-compression2';

// Performance-focused build config:
// - esbuild minification (fast + small) for JS
// - CSS code-splitting so route-level styles load on demand
// - manualChunks separates vendor code (react/react-dom/router) from app code,
//   so vendor libs stay cached across deploys even when app code changes
// - gzip + brotli pre-compression so the host can serve compressed assets directly
export default defineConfig({
  plugins: [
    react(),
    compression({ algorithm: 'gzip', exclude: [/\.(br)$/, /\.(gz)$/] }),
    compression({ algorithm: 'brotliCompress', exclude: [/\.(br)$/, /\.(gz)$/] }),
  ],
  build: {
    target: 'es2018',
    minify: 'esbuild',
    cssCodeSplit: true,
    sourcemap: false,
    assetsInlineLimit: 4096, // inline tiny assets (icons) as base64 to cut requests
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom', 'react-router-dom'],
        },
      },
    },
  },
  server: {
    port: 5173,
  },
});
