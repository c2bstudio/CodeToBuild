import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'
import { fileURLToPath } from 'url'
import { seoPages } from './build/seoPages.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

// Lightweight plugin to eliminate render-blocking CSS warning in Lighthouse & inject GSC token if set
function nonBlockingCss() {
  return {
    name: 'non-blocking-css',
    transformIndexHtml(html) {
      let out = html.replace(
        /<link rel="stylesheet" crossorigin href="([^"]+)">/g,
        '<link rel="preload" href="$1" as="style"><link rel="stylesheet" href="$1" media="print" onload="this.media=\'all\'"><noscript><link rel="stylesheet" href="$1"></noscript>'
      );
      const gscToken = process.env.VITE_GSC_VERIFICATION;
      if (gscToken) {
        out = out.replace(
          '</head>',
          `  <meta name="google-site-verification" content="${gscToken}" />\n  </head>`
        );
      }
      return out;
    },
  };
}

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), nonBlockingCss(), seoPages()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  server: {
    host: '0.0.0.0',
    port: 3002,
    strictPort: true,
    open: false
  },
  build: {
    target: 'es2020',
    cssCodeSplit: true,
    sourcemap: true,
    chunkSizeWarningLimit: 600,
    rollupOptions: {
      output: {
        manualChunks: {
          'three-vendor': ['three'],
          'react-vendor': ['react', 'react-dom', 'react-router-dom'],
          'motion-vendor': ['framer-motion'],
          'lucide-icons': ['lucide-react'],
        },
      },
    },
  },
})

