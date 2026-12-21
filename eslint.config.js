import js from '@eslint/js';
import globals from 'globals';
import prettier from 'eslint-config-prettier';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';
import tseslint from 'typescript-eslint';
import oneFunctionPerModule from './eslint-rules/one-function-per-module.js';

export default tseslint.config(
  { ignores: ['dist', 'node_modules', 'coverage'] },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    files: ['src/**/*.{ts,tsx}'],
    languageOptions: { globals: globals.browser },
    plugins: {
      'react-hooks': reactHooks,
      'react-refresh': reactRefresh,
      local: { rules: { 'one-function-per-module': oneFunctionPerModule } },
    },
    rules: {
      ...reactHooks.configs.recommended.rules,
      '@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_' }],
      'react-refresh/only-export-components': 'error',
      // TypeScript standards, Rule 1: arrow functions only
      'func-style': ['error', 'expression'],
      'prefer-arrow-callback': 'error',
      // Rule 2: one function per module; no exported classes; no default exports
      'local/one-function-per-module': 'error',
      'no-restricted-syntax': [
        'error',
        { selector: 'ClassDeclaration', message: 'Use a function instead of a class (Rule 1).' },
        { selector: 'ExportDefaultDeclaration', message: 'Use a named export.' },
      ],
      // Rule 9: extension-free imports, no explicit /index segment
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            { regex: '\\.(ts|tsx|js|jsx)$', message: 'Import without a file extension (Rule 9).' },
            { regex: '/index$', message: 'Import the directory, not /index (Rule 9).' },
          ],
        },
      ],
    },
  },
  {
    files: ['src/**/*.test.{ts,tsx}'],
    rules: { 'local/one-function-per-module': 'off' },
  },
  {
    files: ['*.config.{js,ts}', 'eslint-rules/*.js'],
    languageOptions: { globals: globals.node },
  },
  prettier,
);
