export default [
  {
    ignores: [
      'node_modules',
      'dist',
      'dist-ssr',
      '*.local',
      '**/*.vue',
      '**/*.d.ts',
    ],
  },
  {
    files: ['**/*.{js,jsx,ts,tsx}'],
    languageOptions: {
      ecmaVersion: 2020,
      sourceType: 'module',
    },
    rules: {
      'no-console': 'warn',
      'no-debugger': 'warn',
    },
  },
];
