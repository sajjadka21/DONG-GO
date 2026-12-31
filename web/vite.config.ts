import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';
import { resolve } from 'path';

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.svg', 'icon-192.png', 'icon-512.png', 'robots.txt', 'sitemap.xml'],
      manifest: {
        name: 'دونگ‌گو | حساب‌کتاب و دونگ هوشمند صوتی',
        short_name: 'دونگ‌گو',
        description: 'مدیریت دونگ گروهی، مالی شخصی و ثبت صوتی فارسی — محصولی از تانجی',
        start_url: '/app.html',
        scope: '/',
        theme_color: '#F97316',
        background_color: '#F8FAFC',
        display: 'standalone',
        dir: 'rtl',
        lang: 'fa',
        icons: [
          { src: '/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any maskable' },
          { src: '/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any maskable' },
        ],
      },
    }),
  ],
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        app: resolve(__dirname, 'app.html'),
      },
    },
  },
});
