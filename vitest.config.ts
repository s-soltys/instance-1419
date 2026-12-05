import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    environment: 'jsdom',
    include: ['tests/**/*.test.ts'],
    globals: false,
    // vmThreads builds the jsdom environment once per worker instead of once per file
    // (it was ~half the run time) while still isolating each file in its own VM context.
    pool: 'vmThreads',
  },
});
