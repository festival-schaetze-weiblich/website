import astro from "eslint-plugin-astro";
import { defineConfig } from "eslint/config";
import tseslint from "typescript-eslint";

export default defineConfig(
  {
    ignores: [".astro/**"],
  },

  ...tseslint.configs.recommended,
  ...astro.configs.recommended,

  {
    rules: {
      // Exdenting imported astro props
      "@typescript-eslint/no-empty-object-type": "off",
    },
  },
);
