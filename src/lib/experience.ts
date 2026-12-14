import { getCollection, type CollectionEntry } from 'astro:content';
import { compareByStartDesc, formatPeriod } from './dates';
import type { Project } from './projects';

export type Experience = CollectionEntry<'experience'>;

/** All published experience entries (draft: true is left out), newest first. Upcoming entries come first. */
export async function getExperience(): Promise<Experience[]> {
  const entries = await getCollection('experience', ({ data }) => !data.draft);
  return entries.sort(
    (a, b) =>
      Number(b.data.upcoming) - Number(a.data.upcoming) ||
      compareByStartDesc(a.data, b.data) ||
      a.data.role.localeCompare(b.data.role),
  );
}

/** Splits entries into volunteering and everything else (work, research, thesis), keeping the order. */
export function splitExperience(entries: Experience[]) {
  return {
    main: entries.filter((e) => e.data.kind !== 'volunteering'),
    volunteering: entries.filter((e) => e.data.kind === 'volunteering'),
  };
}

// The schema leaves `end` out for entries that are still running, so no end (and not upcoming) reads as ongoing.
export const experiencePeriod = (e: Experience) =>
  formatPeriod(e.data.start, e.data.end, { upcoming: e.data.upcoming, ongoing: !e.data.end && !e.data.upcoming });

/** "1.0" -> "Grade 1.0"; a value that already says "Grade" is left alone. */
export const gradeLabel = (grade: string) => (/^grade\b/i.test(grade.trim()) ? grade.trim() : `Grade ${grade.trim()}`);

/** The published projects an entry links to, in the order the entry lists them. Unknown ids are skipped. */
export function relatedProjects(entry: Experience, projects: Project[]): Project[] {
  const byId = new Map(projects.map((p) => [p.id, p]));
  return entry.data.projects.map((id) => byId.get(id)).filter((p): p is Project => p !== undefined);
}

/** Experience entries that list the given project id. */
export const experienceForProject = (entries: Experience[], projectId: string) =>
  entries.filter((e) => e.data.projects.includes(projectId));

export const experienceUrl = (e: Experience) =>
  `${e.data.kind === 'volunteering' ? '/volunteering/' : '/experience/'}#${e.id}`;
