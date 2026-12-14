# Publications tab + About bio — 2026-12-14 15:10

## Done
- Publications moved off the About page onto their own page, `/publications/`, with a nav tab.
  Nav order: Projects, Experience, Education, Publications, Volunteering, About.
- `src/pages/publications.astro`: same list markup as before (titles are now h2, directly under the h1), plus an
  empty state. Data stays in `src/data/publications.ts`, listed in file order (newest first).
- About page: publications section removed; the closing sentence lists projects, experience, and education and
  publications when they have entries ("Projects, experience, education and publications have the details.").
- README: publications are listed on `/publications/`.
- About bio replaced with the owner's new four-paragraph text (M.Sc. EEIT at TUM, specialisation in Automation and
  Robotics; multi-agent LLM systems and shop-floor computer vision; AWS and Azure). Meta description now says
  "M.Sc. from TUM". The B.Tech, MAN thesis and TRUSTEQ start sentences are gone from About by the owner's choice;
  those facts remain on the Education and Experience pages.
- Verified (after both changes): build (26 pages), astro-check 0 errors/0 warnings, every internal href and #fragment in dist resolves,
  no glued words, rendered bio matches the owner's text word for word, screenshots at 320/390/700/1024/1280px
  with no horizontal overflow. Independent review: meta description wrongly called preprints peer-reviewed; fixed.
- Committed (0c8250a) and pushed to main; deploy succeeded, /publications/ (3 papers) and /about/ (new bio)
  return 200, and the nav has the Publications tab.

## Decisions (and why)
- Publications sit after Education in the nav: both are academic record; Volunteering stays near the end.
- No anchor ids per publication: nothing links to individual papers yet.

## Open / next steps
- Optional: per-publication anchor ids, if papers ever need deep links.

## Gotchas
- Six tabs wrap to three lines at 320px and two at 390px; check the header if more tabs are added.
