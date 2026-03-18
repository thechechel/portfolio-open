// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';
import react from '@astrojs/react';
import markdoc from '@astrojs/markdoc';
import keystatic from '@keystatic/astro';
import { imageManagerPlugin } from './src/plugins/image-manager.ts';

import vercel from '@astrojs/vercel';

// https://astro.build/config
export default defineConfig({
  vite: {
    plugins: [tailwindcss(), imageManagerPlugin()]
  },

  integrations: [react(), markdoc(), keystatic()],
  output: 'static',
  adapter: vercel(),
  site: 'https://your-domain.com',
  security: {
    // Keep checkOrigin: false — Keystatic's local API routes require this to work
    // in Astro's static output mode. Removing it causes 403 errors on mutations.
    checkOrigin: false,
  },
});