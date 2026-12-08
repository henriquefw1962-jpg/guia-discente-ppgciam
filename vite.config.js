import { defineConfig } from 'vite';
import { resolve } from 'node:path';
import { readdirSync } from 'node:fs';
import conteudo from './src/build/conteudo-plugin.js';

// Cada arquivo .html em src/pages vira uma página do site, com o mesmo nome de endereço de antes.
const paginas = readdirSync('src/pages').filter((f) => f.endsWith('.html'));

export default defineConfig({
  plugins: [conteudo()],
  root: 'src/pages',
  publicDir: '../../public',
  // base './' faz os links serem relativos: o site funciona em qualquer pasta ou domínio (ex.: GitHub Pages).
  base: './',
  build: {
    outDir: '../../dist',
    emptyOutDir: true,
    rollupOptions: {
      input: Object.fromEntries(paginas.map((f) => [f.replace('.html', ''), resolve('src/pages', f)])),
    },
  },
});
