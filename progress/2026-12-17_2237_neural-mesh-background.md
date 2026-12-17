# Neural-mesh background — 2026-12-17 22:37
## Done
- New `src/components/NeuralBackground.astro`: a faint, blurred SVG of a layered feed-forward
  network (8 layers, sparse links, two accent-coloured "active" paths), fixed behind every page.
  Mounted at the top of `<body>` in `src/layouts/Base.astro`.
- Build and contrast check pass. Code reviewed by a subagent; fixes applied (100lvh height,
  single-node-layer guard, `-webkit-mask-image`).
## Decisions (and why)
- A layer diagram rather than a random particle web: it reads as ML architecture, matching the work.
- Generated at build time from a fixed seed: no client JS, same drawing on every page.
- Static, no motion: readability, performance, reduced-motion users.
- Colours from `muted`/`accent` tokens, so light/dark mode adapt; opacity .16 light / .22 dark,
  blur 1.5px; a horizontal mask fades it under the central text column.
- Links merged into one `<path>`: inline SVG ~8 KB per page (~1.5 KB gzipped) instead of ~17 KB.
## Open / next steps
- Visual check in a browser (light, dark, mobile) and tune opacity if needed.
- Portrait phones show only the middle 2–3 layers (`slice`); a portrait variant is optional.
## Gotchas
- `position: fixed` with `height: 100%` rescales on mobile when toolbars hide; use `100lvh`.
