import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const chapters = defineCollection({
  loader: glob({ base: "./src/chapters", pattern: "**/*.md" }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      category: z.string(),
      cover: image(),
      coverAlt: z.string(),
      coverAttr: z.string(),
      previous: z.string().optional(),
      next: z.string().optional(),
    }),
});

export const collections = { chapters };
