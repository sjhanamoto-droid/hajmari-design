import path from 'path';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => {
    const env = loadEnv(mode, '.', '');
    return {
      server: {
        port: 3000,
        host: '0.0.0.0',
      },
      plugins: [react()],
      build: {
        rollupOptions: {
          // リニューアル版（/ と /contact/）と、旧サイト（/legacy/）を別々のページとして出力する
          // リニューアル版のソースは renewal/src/、旧サイトのソースはルート直下（App.tsx など）
          input: {
            main: path.resolve(__dirname, 'index.html'),
            contact: path.resolve(__dirname, 'contact/index.html'),
            legacy: path.resolve(__dirname, 'legacy/index.html'),
          },
        },
      },
      define: {
        'process.env.API_KEY': JSON.stringify(env.GEMINI_API_KEY),
        'process.env.GEMINI_API_KEY': JSON.stringify(env.GEMINI_API_KEY)
      },
      resolve: {
        alias: {
          '@': path.resolve(__dirname, '.'),
        }
      }
    };
});
