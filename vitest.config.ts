import { resolve } from 'node:path';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  resolve: {
    alias: {
      '@': resolve(import.meta.dirname, 'src'),
      '@/components': resolve(import.meta.dirname, 'src/components'),
      '@/lib': resolve(import.meta.dirname, 'src/lib'),
      '@/content': resolve(import.meta.dirname, 'src/content'),
      '@/styles': resolve(import.meta.dirname, 'src/styles'),
      '@/types': resolve(import.meta.dirname, 'src/types'),
    },
  },
  test: {
    environment: 'node',
    include: ['tests/**/*.test.ts'],
  },
});
