import { defineConfig } from 'vitest/config';
import path from 'path';

export default defineConfig({
  test: {
    environment: 'node',
    globals: true,
    alias: {
      '@': path.resolve(__dirname, './'),
    },
    coverage: {
      provider: 'v8',
      reporter: ['text', 'json', 'html'],
      include: [
        'app/api/invoices/**',
        'app/api/stripe-connect/**',
        'app/api/webhook/stripe-connect/**',
        'lib/stripe.ts',
        'models/Invoice.ts',
      ],
    },
  },
});
