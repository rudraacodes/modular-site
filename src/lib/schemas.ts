import { z } from 'zod';

export const pageConfigSchema = z.object({
  title: z.string(),
  slug: z.string().startsWith('/'),
  showInNav: z.boolean(),
  order: z.number().int().positive(),
});

export type PageConfig = z.infer<typeof pageConfigSchema>;