# Professional redesign — 2026-12-14 18:55
## Done
- Whole-site re-skin for a professional look (spec and plan in `docs/superpowers/`):
  - one neutral palette with a single deep-blue accent, light and dark;
  - IBM Plex Sans for text and IBM Plex Mono for dates and tags, both self-hosted;
  - calmer, muted class map;
  - new favicon.
- Contact: the hero has Email, LinkedIn and GitHub buttons; the footer and the About "Contact" section have the same links; the email is in the Person JSON-LD and LinkedIn in `sameAs`. Both live in `src/data/site.ts`.
- Sticky header. Below 48rem the nav folds into a no-JS `<details>` "Menu".
- `npm run check:contrast` (`scripts/check-contrast.mjs`) checks every token pair in light and dark mode.
- Final pass:
  - keyboard focus highlights a whole row;
  - tag chips stay visible on highlighted rows;
  - README updated (fonts, contrast script, contact fields).
- Verified:
  - build (26 pages), astro-check 0 errors / 0 warnings, contrast check passes;
  - 526 internal links resolve;
  - no duplicate ids, one h1 per page, valid JSON-LD;
  - no horizontal overflow at 320/390/768/1280 on all pages;
  - screenshots checked in light and dark.
- Each task was reviewed by a separate reviewer.

## Decisions (and why)
- Area colours are muted and spread in lightness so colour-blind visitors can tell them apart (simulated ΔE ≥ 21).
- Anchors are offset by `html { scroll-padding-top }` alone, with no per-item scroll-margin, so jumps aren't doubled.
- There is no Impressum. A German site might need one, but it would mean publishing a postal address, so that is the owner's call.

## Open / next steps
- Optional: a CV PDF download button, an Impressum page, and a 1200×630 link-preview image (`summary_large_image`).

## Gotchas
- Headless Edge ignores forced dark mode. To check dark, screenshot a copy of the CSS with the media query rewritten.
- Plex Sans Variable only goes up to weight 700, so don't use `font-[7xx]` utilities above that.
