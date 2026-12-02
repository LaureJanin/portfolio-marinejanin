import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projets = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/projects' }),
  schema: z.object({
    titre: z.string(),
    resume: z.string(),
    annee: z.number(),
    outils: z.array(z.string()),
    ordre: z.number().default(99),
    image: z.string().optional(),
    imageAlt: z.string().optional(),
  }),
});

export const collections = { projets };
