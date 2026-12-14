# Education section — 2026-12-14 14:50

## Done
- New `education` content collection (`src/content.config.ts`), one Markdown file per entry in `src/content/education/`:
  TUM M.Sc. Electrical Engineering and Information Technology (Oct 2024 – Sep 2026, final grade 1.6, thesis 1.0),
  F+U Academy intensive German course (Jan 2023 – May 2024), IITRAM B.Tech. Electrical and Computer Engineering
  (Aug 2019 – May 2023, 8.95/10 CPI, thesis 10/10 SPI). Data taken from the owner's CV.
- `src/lib/education.ts` (newest first, drafts excluded) and `src/components/EducationItem.astro` (reuses the `.tl-item` timeline CSS).
- Experience page: "Education" section (`#education`) between the work timeline and Volunteering; the intro links to it.
- About page: closing sentence links to `/experience/#education` (only when education entries exist).
- Fixed a missing space on the 404 page ("back to the<a>home page").
- Verified: build (23 pages), astro-check 0 errors/0 warnings, built HTML scanned for glued words and duplicate ids,
  screenshots at desktop light/dark and 390px mobile. Independent code review: two missing-space bugs found and fixed.
- CV PDF in the repo root is git-ignored (`/Ruchit_Kumar_Patel_CV*.pdf`): the repo is public and the CV holds contact details.
- Committed (dd1b287) and pushed to main; deploy succeeded, /experience/, /about/ and /404.html return 200 with the new content.

## Decisions (and why)
- Education lives on the Experience page, not a new page: CV order (experience, education, volunteering) and the existing timeline style fit.
- Element ids are `education-<file id>` so they can't clash with experience entry ids on the same page.
- Grades are shown exactly as on the CV; no explanation of the German grading scale was added.

## Open / next steps
- About bio still says "a B.Tech" / "my master's"; the degree names are now known and could be used there.

## Gotchas
- Astro's HTML compression drops a line break between text and a following tag or `{expression}`: write `{' '}` at the
  end of the line (or keep text and link on one line), then grep `dist/` to check.
- `npx tsc` is not TypeScript here (no local typescript). Type-check with
  `npx -y -p @astrojs/check -p typescript@6 astro-check --root .` (TypeScript 7 is not yet a supported peer).
