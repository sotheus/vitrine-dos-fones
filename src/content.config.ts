import { glob } from "astro/loaders";
import { defineCollection, reference, z } from "astro:content";

const blogCollection = defineCollection({
  loader: glob({ pattern: "**/[^_]*{md,mdx}", base: "./src/data/blog" }),
  schema: () => z.object({
    title: z.string(),
    description: z.string(),
    authors: z.array(reference("authors")),
    pubDate: z.string().or(z.date()).transform((val) => new Date(val)),
    updatedDate: z.string().optional().transform((str) => (str ? new Date(str) : undefined)),
    heroImage: z.string(),
    categories: z.array(z.string()),
    draft: z.boolean().optional(),
  }),
});

const authorsCollection = defineCollection({
  loader: glob({ pattern: "**/[^_]*{md,mdx}", base: "./src/data/authors" }),
  schema: ({ image }) => z.object({
    name: z.string(),
    avatar: image(),
    about: z.string(),
    email: z.string(),
    authorLink: z.string(),
  }),
});

const otherPagesCollection = defineCollection({
  loader: glob({ pattern: "**/[^_]*{md,mdx}", base: "./src/data/otherPages" }),
  schema: () => z.object({ title: z.string(), description: z.string(), draft: z.boolean().optional() }),
});

export const collections = { blog: blogCollection, authors: authorsCollection, otherPages: otherPagesCollection };
