// @ts-check
import { defineConfig } from 'astro/config';

import react from '@astrojs/react';

import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: 'https://andrereus.github.io',
  base: '/andrereus-5',
  trailingSlash: "never",
  integrations: [react()],

  vite: {
    plugins: [tailwindcss()]
  }
})