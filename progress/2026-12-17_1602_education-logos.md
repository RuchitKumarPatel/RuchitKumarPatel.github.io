# Education logos — 2026-12-17 16:02
## Done
- Education entries now show logos too: TUM, IITRAM and F+U Academy of Languages (new `logos/fuu.svg`,
  from the F+U group site; the academy belongs to the F+U group). Schema, `EducationItem.astro`,
  `src/data/logos.ts`, `logos/SOURCES.md` and README updated. Build passes; 3 logos on /education.
- Volunteering already had logos (IITRAM on both entries) through the shared experience component.
## Decisions (and why)
- F+U file cropped (viewBox only) to the round emblem; the full lockup has a long German tagline.
## Open / next steps
- None for logos.
## Gotchas
- Headless Edge `--window-size=375,...` still lays out at a wider minimum width, so mobile screenshots
  look clipped on the right; use DevTools device emulation for real 375px checks.
