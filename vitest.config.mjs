import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    fileParallelism: false,
    // Las pruebas de inicio de sesión calculan hashes y pueden tardar más de 5 s en computadores lentos.
    testTimeout: 15000
  }
});
