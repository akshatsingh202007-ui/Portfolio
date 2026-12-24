import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

const rootDir = path.dirname(fileURLToPath(import.meta.url));
const profileImageExists = fs.existsSync(path.join(rootDir, 'public/images/profile.jpg'));
const resumePdfExists = fs.existsSync(path.join(rootDir, 'public/Akshat_Singh_Resume.pdf'));

export default defineConfig({
  plugins: [react(), tailwindcss()],
  define: {
    __HAS_PROFILE_IMAGE__: JSON.stringify(profileImageExists),
    __HAS_RESUME__: JSON.stringify(resumePdfExists),
  },
  build: {
    outDir: 'dist',
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom', 'react-router-dom'],
          motion: ['framer-motion'],
        },
      },
    },
  },
});
