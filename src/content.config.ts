import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const articles = defineCollection({
  loader: glob({
    pattern: "**/*.md",
    base: "./content/articles",
  }),

  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),

    country: z.string(),
    subcategory: z.string(),

    language: z.string().optional(),

    tags: z.array(z.string()).default([]),

    draft: z.boolean().default(false),
    featured: z.boolean().default(false),

    readingTime: z.string().optional(),
  }),
});

export const collections = {
  articles,
};
