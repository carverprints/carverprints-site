// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: 'https://carverprints.github.io',
  base: '/carverprints-site',
  vite: {
    plugins: [tailwindcss()]
  }
});