import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

// Each article is a Markdown file in src/content/articles/
const articles = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/articles" }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    category: z.enum(["Philosophy", "Technology", "Martial Arts", "Gaming"]),
    summary: z.string(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { articles };
