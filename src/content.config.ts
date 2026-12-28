import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

// One file for each ## section of README.md, named after the slug of its heading.
// {count} in a title or description becomes the number of resources in the section.
const categories = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/categories" }),
  schema: z.object({
    title: z.string().max(60),
    description: z.string().max(160),
    heading: z.string(),
    topic: z.string(),
  }),
});

export const collections = { categories };
