import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// `base` matches the GitHub Pages path: https://<user>.github.io/profile/
// If you move to a custom domain, change it to '/'.
export default defineConfig({
  base: '/profile/',
  plugins: [react(), tailwindcss()],
});
