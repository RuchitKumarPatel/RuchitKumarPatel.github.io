# Hide upcoming role — 2026-12-16 17:35
## Done
- The upcoming-role experience entry is set to `draft: true`, so it is left out of every page.
- The hero status line in `src/data/site.ts` is set to `''`, so the line is hidden.
- Verified:
  - build passes;
  - the built site has no mention of the role, "Upcoming" or 2027;
  - `/experience` still renders the other 6 entries;
  - home hero checked in a screenshot.

- Follow-up (owner's request, since the repo is public):
  - the entry file was moved out of the repo into a private folder on the owner's machine;
  - two old progress-log lines were reworded so they no longer name the company.

## Decisions (and why)
- The entry was first set to draft so it could come back with one flag. It was then moved out entirely, because the
  repo is public and a draft file can still be read on GitHub.
- Older commits still contain the name. Rewriting history would need a force-push, so it was not done.

## Open / next steps
- When the role starts:
  - copy the entry back into `src/content/experience/`, with `draft: false` and `upcoming: false`, and check the summary wording;
  - optionally add a new status line.

## Gotchas
- A screenshot of `dist/` over `file://` has no CSS (assets use absolute paths); screenshot through `astro preview` instead.
