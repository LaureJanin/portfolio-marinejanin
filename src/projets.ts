import { getCollection } from 'astro:content';
import type { Lang } from './i18n';

// Projets français dans projects/, anglais dans projects/en/ (même nom de fichier)
export async function getProjets(lang: Lang) {
  const all = await getCollection('projets');
  return all
    .filter((p) => p.id.startsWith('en/') === (lang === 'en'))
    .map((entry) => ({ entry, slug: entry.id.replace(/^en\//, '') }))
    .sort((a, b) => a.entry.data.ordre - b.entry.data.ordre);
}
