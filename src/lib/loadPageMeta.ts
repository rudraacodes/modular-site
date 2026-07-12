import { pageConfigSchema, type PageConfig } from './schemas';

export function loadPageMeta(raw: unknown): PageConfig {
  return pageConfigSchema.parse(raw);
}