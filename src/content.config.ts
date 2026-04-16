import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const books = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/books' }),
  schema: z.object({
    // Required fields
    title: z.string(),
    subtitle: z.string(),
    author: z.string().default('Herbie\'s Puzzles by CarverPrints Publishing'),
    series: z.string(),
    volume: z.number().optional(),
    category: z.enum(['word-search', 'sudoku', 'cryptograms', 'variety', 'activity']),

    // Amazon / commerce
    asin: z.string().optional(),
    amazonUrl: z.string().url().optional(),
    price: z.number(),

    // Assets
    coverImage: z.string(), // path relative to public/covers/

    // Content
    description: z.string(), // short description for cards (1-2 sentences)
    puzzleCount: z.number(),
    pageCount: z.number(),

    // Links
    solutionUrl: z.string().url().optional(),

    // Status
    status: z.enum(['published', 'coming-soon', 'draft']).default('published'),
    publishDate: z.string().optional(), // ISO date string

    // SEO
    metaDescription: z.string().optional(),
    keywords: z.array(z.string()).optional(),
  }),
});

export const collections = { books };
