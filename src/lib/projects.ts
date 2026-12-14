import { getCollection, type CollectionEntry } from 'astro:content';
import { areas, type AreaId } from '../data/site';
import { dateKey, formatPeriod } from './dates';

export type Project = CollectionEntry<'projects'>;

/** All published projects (draft: true is left out), newest start first, then by title. */
export async function getProjects(): Promise<Project[]> {
  const entries = await getCollection('projects', ({ data }) => !data.draft);
  return entries.sort(
    (a, b) =>
      dateKey(b.data.start).localeCompare(dateKey(a.data.start)) || a.data.title.localeCompare(b.data.title),
  );
}

/** Number of projects in each area, in the order areas are declared in site.ts. */
export function countByArea(projects: Project[]): Record<AreaId, number> {
  const counts = Object.fromEntries(areas.map((a) => [a.id, 0])) as Record<AreaId, number>;
  for (const p of projects) counts[p.data.area] += 1;
  return counts;
}

export const projectCountLabel = (n: number) =>
  n === 0 ? 'No projects yet' : n === 1 ? '1 project' : `${n} projects`;

export const projectUrl = (p: Project) => `/projects/${p.id}/`;

export const projectPeriod = (p: Project) =>
  formatPeriod(p.data.start, p.data.end, { ongoing: p.data.ongoing });
