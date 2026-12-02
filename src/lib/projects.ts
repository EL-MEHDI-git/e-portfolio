import { getCollection, type CollectionEntry } from 'astro:content';
import type { Lang } from '../i18n';

/** Project entries are stored as "<lang>/<slug>"; this strips the language prefix. */
export const projectSlug = (entry: CollectionEntry<'projects'>) => entry.id.split('/').slice(1).join('/');

/** Projects of one language, sorted by `order`. */
export async function getProjects(lang: Lang) {
  return (await getCollection('projects', (p) => p.id.startsWith(`${lang}/`))).sort((a, b) => a.data.order - b.data.order);
}
