// @ts-check
import eslintPluginAstro from 'eslint-plugin-astro'
import tseslint from 'typescript-eslint'

export default tseslint.config(
  {
    files: ['src/**/*.{astro,js,ts,jsx,tsx}'],
    ignores: ['node_modules', 'dist', 'build', 'src/env.d.ts', '**/*.d.ts'],
  },
  tseslint.configs.recommended,
  ...eslintPluginAstro.configs.recommended
)
