import js from '@eslint/js';
import globals from 'globals';
import tseslint from 'typescript-eslint';
import { defineConfig } from 'eslint/config';

export default defineConfig([
  {
    files: ['**/*.{js,mjs,cjs,ts,mts,cts}'],
    plugins: { js },
    extends: ['js/recommended'],
    languageOptions: { globals: globals.browser },
    ignores: [
      'dist/**',
      'build/**',
      'node_modules/**',
      '.bun/**',
      'bun.lock',
      '*.log',
    ],
  },
  tseslint.configs.recommended,
  {
    rules: {
      'no-unused-vars': 'warn', // 쓰지 않는 변수는 경고
      'no-console': 'off', // 관리자 페이지 특성상 console.log는 허용
      eqeqeq: 'error', // == 대신 === 쓰도록 강제 (버그 예방)
      'no-undef': 'error', // 정의되지 않은 변수 사용 시 에러
      '@typescript-eslint/no-unused-vars': ['warn'], // 쓰지 않는 변수 경고
      '@typescript-eslint/no-explicit-any': 'warn', // 되도록 any 쓰지 말라고 경고
    },
  },
]);
