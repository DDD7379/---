import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  base: './', // 👈 חובה כדי ש-Vite יבנה נתיבים יחסיים ל-Render
  server: {
    port: 5173,
    host: true,
    strictPort: false,
  },
  optimizeDeps: {
    include: ['react', 'react-dom', 'lucide-react'],
  },
  build: {
    target: 'esnext',
    minify: 'esbuild',
  },
});
