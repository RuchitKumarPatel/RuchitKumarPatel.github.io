# Publication logos — 2026-12-17 16:10
## Done
- Publications show a venue logo: TechRxiv (preprint), IEEE (IEEE Latin America Transactions),
  IOP Publishing (Physiological Measurement). New files `logos/techrxiv.png`, `logos/ieee.svg`,
  `logos/iop.png`; optional `logos` field in `src/data/publications.ts`; page uses `OrgLogos`.
- Build passes; 3 logos on /publications; desktop screenshot checked.
## Decisions (and why)
- IEEE Latin America Transactions and Physiological Measurement have no logos of their own, so the
  IEEE brand logo and the IOP Publishing (publisher) logo are used.
- IEEE SVG cropped (viewBox) to emblem + "IEEE"; tagline unreadable at tile size.
- IOP: the official square PNG from Wikimedia, unmodified, instead of the site's white-text SVG
  (which would have needed recoloring and is 6.4:1 wide).
- TechRxiv: only a PNG exists; transparent margins trimmed with sharp, artwork unchanged.
## Open / next steps
- None.
## Gotchas
- techrxiv.org blocks automated fetches (bot check); the logo came from its branding CDN.
