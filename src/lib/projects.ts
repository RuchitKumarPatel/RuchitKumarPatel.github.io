import { getCollection, type CollectionEntry } from 'astro:content';
import { areas, type AreaId } from '../data/site';

export type Project = CollectionEntry<'projects'>;

/** All published projects (draft: true is left out), newest first, then by title. */
export async function getProjects(): Promise<Project[]> {
  const entries = await getCollection('projects', ({ data }) => !data.draft);
  return entries.sort(
    (a, b) => (b.data.year ?? 0) - (a.data.year ?? 0) || a.data.title.localeCompare(b.data.title),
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
