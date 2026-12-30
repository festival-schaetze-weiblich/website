// @ts-check
import mdx from "@astrojs/mdx";
import tailwindcss from "@tailwindcss/vite";
import icon from "astro-icon";
import { defineConfig, fontProviders } from "astro/config";
import { rehypeHeadingIds, unified } from "@astrojs/markdown-remark";
import { remarkImagePlaceholder } from "./src/plugins/remark-image-placeholder";
import { rehypePrefixBase } from "./src/plugins/rehype-prefix-base";

import sitemap from "@astrojs/sitemap";
import { rehypeHeadingSlugs } from "./src/plugins/rehype-heading-slugs";

const base = "/";

// https://astro.build/config
export default defineConfig({
  site: "https://festival-schaetzeweiblich.de",
  base,

  vite: {
    plugins: [tailwindcss()],
  },

  integrations: [
    icon({
      iconDir: "src/assets/icons",
    }),
    mdx(),
    sitemap(),
  ],

  markdown: {
    processor: unified({
      remarkPlugins: [remarkImagePlaceholder],
      rehypePlugins: [
        rehypeHeadingIds,
        rehypeHeadingSlugs,
        [rehypePrefixBase, { base }],
      ],
    }),
  },

  fonts: [
    {
      provider: fontProviders.local(),
      name: "AfronautPro",
      cssVariable: "--font-afronaut",
      options: {
        variants: [
          {
            src: ["./src/assets/fonts/afronaut-400.otf"],
            weight: 400,
            style: "normal",
          },
        ],
      },
      fallbacks: ["Arial Black", "Impact", "sans-serif"],
    },
    {
      provider: fontProviders.google(),
      name: "Figtree",
      cssVariable: "--font-figtree",
      weights: ["300 900"],
      styles: ["normal", "italic"],
      fallbacks: ["system-ui", "Arial", "sans-serif"],
    },
  ],
});
