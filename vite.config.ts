import { sveltekit } from '@sveltejs/kit/vite';
import tailwindcss from 'tailwindcss';

export default {
  plugins: [sveltekit()],
  css: {
    postcss: {
      plugins: [tailwindcss()],
    },
  },
};