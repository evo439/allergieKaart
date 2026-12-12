import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://myallergycard.app',
  output: 'static',
  trailingSlash: 'always',
  integrations: [
    react(),
    sitemap({
      filter: (page) =>
        !page.endsWith('/card/') &&
        !page.endsWith('/404/') &&
        !/\/(nl|de|fr|es|it)\/cards\//.test(page),
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
