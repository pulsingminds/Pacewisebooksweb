import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
export default defineConfig({ output: 'static', site: 'https://pacewisebooks.pulsingminds.com', vite: { plugins: [tailwindcss()] } });
