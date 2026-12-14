# Education and Volunteering tabs — 2026-12-14 15:00

## Done
- Education and Volunteering moved off `/experience/` onto their own pages, `/education/` and `/volunteering/`,
  each with a nav tab: Projects, Experience, Education, Volunteering, About.
- `/experience/` is back to work, research and thesis entries only (intro and meta description as before dd1b287).
- `experienceUrl()` sends volunteering entries to `/volunteering/#<id>`, others to `/experience/#<id>`.
- Education entry ids are now the plain file name (e.g. `/education/#tum-msc`); About links to `/education/`.
- Nav list wraps (`flex-wrap gap-x-6 gap-y-1`) so five tabs fit at 320px.
- README: experience section updated for the new pages; new "Add education" section.
- Verified: build (25 pages), astro-check 0 errors/0 warnings, every internal href and #fragment in dist resolves,
  no glued words, empty states checked, screenshots at 320/390/700/1280px with no horizontal overflow.
  Independent code review: README drift and a missing space in the volunteering empty state found and fixed.
- Committed (455f358) and pushed to main; deploy succeeded, /education/, /volunteering/, /experience/ and /about/
  return 200 with the new tabs and entries.

## Decisions (and why)
- Reverses the previous log's "Education lives on the Experience page": the owner asked for separate tabs.
- Old anchors (`/experience/#education`, live for minutes; volunteering ids on /experience/) are not redirected:
  nothing linked them internally and they still land on a working page.

## Open / next steps
- About bio still says "a B.Tech" / "my master's"; the degree names are known and could be used there.

## Gotchas
- With five tabs the header nav wraps to two lines on phones; check it if more tabs are added.
