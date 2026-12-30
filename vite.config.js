import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Make Vite's emitted main CSS non-render-blocking so the inline frame-0
// Option D loader paints instantly before external stylesheets download.
// App.jsx waits for [data-astha-css] to flip to media="all" before parting doors.
function asyncMainStylesheet() {
  return {
    name: 'async-main-stylesheet',
    apply: 'build',
    transformIndexHtml(html) {
      return html.replace(
        /<link rel="stylesheet"([^>]*href="\/assets\/[^"]+\.css"[^>]*)>/g,
        (match, attrs) =>
          `<link rel="stylesheet" data-astha-css${attrs} media="print" onload="this.media='all'" />\n    <noscript>${match}</noscript>`
      );
    },
  };
}

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), asyncMainStylesheet()],
  server: {
    port: 5173,
    host: true,
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom', 'lucide-react'],
        },
      },
    },
  },
});
