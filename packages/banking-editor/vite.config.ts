import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'path';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': resolve(__dirname, 'src'),
    },
  },
  build: {
    lib: {
      entry: resolve(__dirname, 'src/index.ts'),
      name: 'BankingEditor',
      fileName: 'index',
    },
    rollupOptions: {
      external: [
        'react', 
        'react-dom', 
        'quill',
        'quill-delta',
        /^quill\/.*/,
      ],
      output: {
        exports: 'named',
        globals: {
          react: 'React',
          'react-dom': 'ReactDOM',
          quill: 'Quill',
          'quill-delta': 'Delta',
        },
      },
    },
    cssCodeSplit: false,
  },
});
