// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// Deployed to GitHub Pages as a project site: https://el-mehdi-git.github.io/e-portfolio/
// Every internal link must be prefixed with import.meta.env.BASE_URL (see src/lib/url.ts).
export default defineConfig({
  site: 'https://el-mehdi-git.github.io',
  base: '/e-portfolio',
  trailingSlash: 'ignore',
  vite: {
    plugins: [tailwindcss()],
  },
});
