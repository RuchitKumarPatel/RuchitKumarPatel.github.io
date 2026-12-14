# Redesign task 3: lists, project pages, timeline, class map — 2026-12-14 15:45
## Done
- New `<Tags>` chips; `.row` list rows (hairline + hover highlight), `.row-title` links; mono dates.
- Project page: meta panel on `surface`, Plex weights 600 everywhere, old `font-[760]`/`font-stretch` utilities gone.
- Filter pills, round accent timeline nodes, class map 8 rows / 3px gap / 2px radius.
- Area colours re-spread in lightness for colour-vision deficiency (all simulated pairs ΔE ≥ 21); favicon updated.
- New `--color-edge` token for control borders (≥ 3:1); outline buttons and Menu button use it.
- Mobile menu panel scrolls (`max-height` + `overflow-y`); header logo is plain ink via `.site-logo`.
- Contrast script gained accent/surface and edge/paper+surface pairs.
## Decisions (and why)
- No `scroll-margin-top` on timeline items: `html { scroll-padding-top }` already offsets anchors.
- Inline code and project h1 wrap (`overflow-wrap:anywhere`, hyphens) to stop 320px overflow.
## Open / next steps
- Task 4+ of the plan (final review, deploy via merge to main).
## Gotchas
- Headless Edge clamps window width to ~500px; use an iframe wrapper for 320px screenshots.
- Plex Mono has only 400/500: use `font-sans` for bold bits inside mono lines to avoid faux bold.
