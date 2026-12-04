// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

const base = '/e-portfolio';

/**
 * Dev only: http://localhost:4321/ redirects to the base path instead of showing Astro's 404.
 * Astro puts its own base-path middleware at the front of the stack in a post hook, so this one is
 * also added to the front, in a post hook that runs after Astro's.
 */
const redirectRootToBase = {
  name: 'redirect-root-to-base',
  /** @param {import('vite').ViteDevServer} server */
  configureServer(server) {
    return () => {
      server.middlewares.stack.unshift({
        route: '',
        handle: (/** @type {any} */ req, /** @type {any} */ res, /** @type {() => void} */ next) => {
          if (req.url === '/' || req.url === '/index.html') {
            res.writeHead(302, { Location: `${base}/` });
            res.end();
            return;
          }
          next();
        },
      });
    };
  },
};

// Deployed to GitHub Pages as a project site: https://el-mehdi-git.github.io/e-portfolio/
// Every internal link must be prefixed with import.meta.env.BASE_URL (see src/lib/url.ts).
export default defineConfig({
  site: 'https://el-mehdi-git.github.io',
  base,
  trailingSlash: 'ignore',
  vite: {
    plugins: [tailwindcss(), redirectRootToBase],
  },
});
