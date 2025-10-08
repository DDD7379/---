import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  // חשוב! השורה הזו מתקנת את הבעיה של דף ריק ב-Render
  base: '',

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
    outDir: 'dist', // תיקיית פלט
    emptyOutDir: true, // מוחק את ה-dist הקודם לפני בנייה חדשה
  },
});
