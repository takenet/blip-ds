import js from '@eslint/js';
import typescript from '@typescript-eslint/eslint-plugin';
import typescriptParser from '@typescript-eslint/parser';
import prettier from 'eslint-plugin-prettier';
import storybook from 'eslint-plugin-storybook';

export default [
  // Base configuration for all files
  js.configs.recommended,

  {
    files: ['scripts/**/*.cjs'],
    languageOptions: {
      sourceType: 'commonjs',
      globals: {
        __dirname: 'readonly',
        AbortSignal: 'readonly',
        Buffer: 'readonly',
        console: 'readonly',
        fetch: 'readonly',
        process: 'readonly',
        Response: 'readonly',
        URL: 'readonly',
      },
    },
  },

  {
    files: ['storybook-server/**/*.mjs', 'scripts/**/*.mjs', 'tests/contracts/**/*.mjs'],
    languageOptions: {
      globals: {
        Buffer: 'readonly',
        process: 'readonly',
        console: 'readonly',
        URL: 'readonly',
        Request: 'readonly',
      },
    },
  },
  
  // TypeScript and React configuration
  {
    files: ['**/*.ts', '**/*.tsx', '**/*.jsx'],
    languageOptions: {
      parser: typescriptParser,
      parserOptions: {
        ecmaVersion: 'latest',
        sourceType: 'module',
        ecmaFeatures: {
          jsx: true,
        },
      },
    },
    plugins: {
      '@typescript-eslint': typescript,
      prettier,
      storybook,
    },
    rules: {
      ...typescript.configs.recommended.rules,
      ...prettier.configs.recommended.rules,
      ...storybook.configs.recommended.rules,
      
      // Custom rules
      '@typescript-eslint/explicit-function-return-type': 'off',
      '@typescript-eslint/camelcase': 'off',
      'no-console': ['error'],
    },
  },
  
  // UAI components and shared utils. Type checking already reports undefined names in TypeScript, so no-undef only
  // adds noise there. Formatting is not enforced here yet: Prettier is applied to src in its own change.
  {
    files: ['src/components/uai-*/**/*.{ts,tsx}', 'src/utils/**/*.{ts,tsx}'],
    rules: {
      'no-undef': 'off',
      'prettier/prettier': 'off',
      // `h` is the JSX factory of Stencil: used by the compiled JSX, not by name.
      '@typescript-eslint/no-unused-vars': ['error', { varsIgnorePattern: '^h$' }],
    },
  },

  // Tests read internals and mock browser APIs, where `any` is the honest type.
  {
    files: ['src/**/test/**/*.{ts,tsx}', 'src/**/*.spec.{ts,tsx}', 'src/**/*.e2e.ts'],
    rules: {
      '@typescript-eslint/no-explicit-any': 'off',
    },
  },

  // Storybook specific configuration
  {
    files: ['**/*.stories.@(js|jsx|ts|tsx|mdx)'],
    plugins: {
      storybook,
    },
    rules: {
      ...storybook.configs.recommended.rules,
    },
  },
  
  // Ignore patterns (replaces .eslintignore)
  {
    ignores: [
      '.worktrees/**',
      'node_modules/**',
      'dist/**',
      'www/**',
      'loader/**',
      'coverage/**',
      '**/*.js',
      '**/*.jsx',
      'blip-ds-react/**',
      'storybook-server/stencil-docs.d.ts',
      // Legacy bds-* sources stay out of the lint; UAI components and shared utils are linted.
      'src/*',
      '!src/components/',
      'src/components/*',
      '!src/components/uai-*/',
      '!src/utils/',
      "storybook-static",
      "jest.setup.ts",
      "jest.svg-transform.js",
      "tests/playwright/**",
      "playwright.config.ts"
    ],
  },
];
