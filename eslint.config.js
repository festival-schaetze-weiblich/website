import { defineConfig } from "astro/config";
import astro from "eslint-plugin-astro";
import tseslint from "typescript-eslint";

export default defineConfig(
  ...tseslint.configs.recommended,
  ...astro.configs.recommended,
);
