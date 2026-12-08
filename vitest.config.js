// Configuração só dos testes (o vite.config.js usa outra pasta raiz).
import { defineConfig } from 'vitest/config';
export default defineConfig({ test: { include: ['tests/**/*.test.js'] } });
