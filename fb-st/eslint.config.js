import eslintDefineConfig from 'eslint-define-config';
const { FlatCompat } = eslintDefineConfig;

const compat = new FlatCompat({
  resolvePluginsRelativeTo: __dirname,
});

export default [
  {
    ignores: ['dist', 'node_modules'],
  },
  ...compat.extends(
    'eslint:recommended',
    'plugin:@typescript-eslint/recommended',
    'plugin:react-hooks/recommended',
    'plugin:react-refresh/recommended',
    'plugin:prettier/recommended'
  ),
  {
    files: ['**/*.{ts,tsx,js,jsx}'],
    rules: {
      'prettier/prettier': 'warn',
      'react-refresh/only-export-components': ['warn', { allowConstantExport: true }],
      '@typescript-eslint/no-unused-vars': ['warn', { argsIgnorePattern: '^_' }],
    },
  },
];
