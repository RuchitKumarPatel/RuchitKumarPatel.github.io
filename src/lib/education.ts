import { getCollection, type CollectionEntry } from 'astro:content';
import { compareByStartDesc, formatPeriod } from './dates';

export type Education = CollectionEntry<'education'>;

/** All published education entries (draft: true is left out), newest first. */
export async function getEducation(): Promise<Education[]> {
  const entries = await getCollection('education', ({ data }) => !data.draft);
  return entries.sort(
    (a, b) => compareByStartDesc(a.data, b.data) || a.data.institution.localeCompare(b.data.institution),
  );
}

// No end date means the studies are still running.
export const educationPeriod = (e: Education) =>
  formatPeriod(e.data.start, e.data.end, { ongoing: !e.data.end });
