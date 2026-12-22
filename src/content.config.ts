import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const BASE_PATH = "./src/content";

const pages = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: `${BASE_PATH}/pages` }),
});

const events = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: `${BASE_PATH}/events` }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      teaser: z.string().optional(),
      image: z
        .object({
          path: image(),
          alt: z.string(),
        })
        .optional(),
      place: z.string(),
      tickets: z.array(z.url()),
      occurrences: z.array(
        z.object({
          start: z.iso.datetime({ local: true }),
          end: z.iso.datetime({ local: true }).optional(),
        }),
      ),
    }),
});

export const collections = { pages, events };
