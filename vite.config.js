import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base './' lets the built site work on GitHub Pages and Netlify without extra setup
export default defineConfig({
  base: './',
  plugins: [react()],
});
