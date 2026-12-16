// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://nandan-thakur.github.io',
  base: '/nandan-portfolio/',
  integrations: [react(), sitemap({ filter: (page) => !page.includes('/review') })],
  vite: {
    plugins: [tailwindcss()],
  },
});
