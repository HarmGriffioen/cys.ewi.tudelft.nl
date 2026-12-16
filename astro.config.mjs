// @ts-check
import { defineConfig } from 'astro/config';

// The deploy workflow sets SITE and BASE_PATH from GitHub Pages: while the site has no
// custom domain it lives at https://<user>.github.io/<repo>/, so every link needs that prefix.
// With the custom domain configured, BASE_PATH is empty and the site is served from the root.
export default defineConfig({
  site: process.env.SITE || 'https://cys.ewi.tudelft.nl',
  base: process.env.BASE_PATH || '/',
  trailingSlash: 'always',
});
