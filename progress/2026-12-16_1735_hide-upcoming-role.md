# Hide upcoming role — 2026-12-16 17:35
## Done
- The upcoming-role experience entry is set to `draft: true`, so it is left out of every page.
- The hero status line in `src/data/site.ts` is set to `''`, so the line is hidden.
- Verified:
  - build passes;
  - the built site has no mention of the role, "Upcoming" or 2027;
  - `/experience` still renders the other 6 entries;
  - home hero checked in a screenshot.

## Decisions (and why)
- Draft instead of delete: the entry comes back by flipping one flag once the role starts.

## Open / next steps
- When the role starts:
  - set `draft: false` and `upcoming: false` in the entry, and check the summary wording;
  - optionally add a new status line.

## Gotchas
- A screenshot of `dist/` over `file://` has no CSS (assets use absolute paths); screenshot through `astro preview` instead.
