import { fileURLToPath } from "node:url";

/** @type {import('prettier').Config} */
export default {
  plugins: [
    "prettier-plugin-astro",
    "@ianvs/prettier-plugin-sort-imports",
    // Temporary workaround until a new version of the plugin containing PR #473 is available.
    // https://github.com/tailwindlabs/prettier-plugin-tailwindcss/pull/473
    fileURLToPath(
      new URL(
        "../../prettier-plugin-tailwindcss/dist/index.mjs",
        import.meta.url,
      ),
    ),
  ],
  overrides: [
    {
      files: "*.astro",
      options: {
        parser: "astro",
      },
    },
  ],
  semi: true,
  singleQuote: false,
  trailingComma: "all",
  printWidth: 80,
  importOrder: [
    "<BUILTIN_MODULES>",
    "",
    "<THIRD_PARTY_MODULES>",
    "",
    "^@/(.*)$",
    "",
    "^[.]",
  ],
};
