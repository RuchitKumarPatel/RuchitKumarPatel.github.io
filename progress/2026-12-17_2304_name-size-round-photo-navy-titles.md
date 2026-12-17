# Name size, round About photo, navy page titles — 2026-12-17 23:04
## Done
- Home-page name larger: `--text-display` now `clamp(2.75rem, 1.7rem + 4.2vw, 4.875rem)`
  (was 2.5rem…4.25rem); header name `text-lg` → `text-xl`.
- About photo circular (`rounded-full`, `ring-1 ring-rule`, `self-start`); home photo unchanged.
- New `--color-heading` token for page titles (Projects, Experience, Education, Publications,
  Volunteering, About, 404): navy `#1b2d5b` light, `#b4c8ef` dark. Added to the contrast check
  (13.0 light / 11.2 dark on paper).
- Build and contrast check pass; screenshots checked (desktop light/dark, 390px mobile).
## Decisions (and why)
- Display max kept at 4.875rem so the name still fits on one line beside the home photo at 1440px.
- Dark mode can't use navy text on the navy background, so it gets a light navy-tinted equivalent.
- Project detail titles and in-page h2s (e.g. "Contact") stay ink: only page titles were asked for.
## Open / next steps
- None.
## Gotchas
- The About photo sits in a grid cell as tall as the text; without `self-start` the round
  frame stretches into a tall pill on desktop.
