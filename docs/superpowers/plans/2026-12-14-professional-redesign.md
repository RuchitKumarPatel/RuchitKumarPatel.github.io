# Professional redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Re-skin the portfolio so it reads as a professional engineer's site: one restrained palette, IBM Plex type, contact buttons above the fold, calmer class map, better mobile header.

**Architecture:** Re-skin in place. Design tokens live in `src/styles/global.css` (`@theme` + dark override); pages use Tailwind utilities. A small Node script guards colour contrast. No new runtime JS: the mobile menu is a `<details>` disclosure.

**Tech Stack:** Astro 7, Tailwind 4, TypeScript, Fontsource (self-hosted fonts), Node scripts (no test framework in repo).

**Spec:** `docs/superpowers/specs/2026-12-14-professional-redesign-design.md`

## Global Constraints

- Node: in Git Bash `export PATH="/c/Program Files/nodejs:$PATH"`.
- Build: `npm run build` must succeed. Types: `npx -y -p @astrojs/check -p typescript@6 astro-check --root .` → 0 errors, 0 warnings.
- No third-party runtime requests, no analytics, no cookies. Fonts self-hosted via Fontsource.
- Do not change content text (bios, project/experience Markdown, publications).
- Email `patelruchit426@gmail.com`; LinkedIn `https://www.linkedin.com/in/ruchit-kumar-patel-257784227/`.
- Commits: no `Co-Authored-By: Claude` trailer. Work on branch `professional-redesign`.
- Every text/background pair: ≥ 4.5:1 (body ink ≥ 7:1), in light and dark.
- Respect `prefers-reduced-motion`; keep visible `:focus-visible` rings; keep the skip link.

## Review Focus

1. 320px viewport: header, hero buttons and filter buttons must not overflow horizontally.
2. Dark mode (`prefers-color-scheme: dark`): every token swapped; area colours, chips, buttons and the sticky header readable.
3. Sticky header must not cover in-page anchor targets (`/experience/#id`): `scroll-margin-top` ≥ header height.
4. Mobile menu works with keyboard and without JS; current page still marked with `aria-current`.
5. Long unbroken strings (stack tags, DOIs, emails) wrap instead of overflowing.

---

### Task 1: Foundation — palette, fonts, contrast guard, favicon

**Files:**
- Create: `scripts/check-contrast.mjs`
- Modify: `package.json` (deps + `"check:contrast"` script), `src/styles/global.css` (tokens, fonts), `src/layouts/Base.astro` (`theme-color` metas), `public/favicon.svg`

**Interfaces:**
- Produces tokens (CSS custom properties, Tailwind colour utilities): `paper`, `surface` (subtle raised bg), `ink`, `muted`, `rule`, `accent`, `accent-ink` (text on accent), `language`, `vision`, `efficient`, `robotics`; fonts `--font-sans` (IBM Plex Sans Variable), `--font-mono` (IBM Plex Mono), `--font-display` = same as sans.
- `npm run check:contrast` exits 0 when all pairs pass, 1 with a table of failures otherwise.

- [ ] **Step 1: Write `scripts/check-contrast.mjs`.** Parse `src/styles/global.css`: light values from the `@theme { … }` block, dark values from the `@media (prefers-color-scheme: dark)` `:root` block (hex colours `--color-<name>: #xxxxxx;`). Compute WCAG 2 relative-luminance contrast. Required pairs, per mode: ink/paper ≥ 7, ink/surface ≥ 7, muted/paper ≥ 4.5, muted/surface ≥ 4.5, accent/paper ≥ 4.5, accent-ink/accent ≥ 4.5, each area colour vs paper ≥ 3 (non-text graphics). Missing token = failure.
- [ ] **Step 2: Run it against the current CSS.** Run `node scripts/check-contrast.mjs`. Expected: FAIL (tokens `surface`, `accent`, `accent-ink` missing).
- [ ] **Step 3: Swap fonts.** `npm uninstall @fontsource-variable/bricolage-grotesque @fontsource-variable/public-sans`; `npm install @fontsource-variable/ibm-plex-sans @fontsource/ibm-plex-mono`. Import the variable sans (normal + italic if provided) and mono weights 400 and 500. Set `--font-sans`, `--font-display` (same family), `--font-mono`.
- [ ] **Step 4: New tokens.** Light: paper `#fbfcfd`, surface `#f1f4f8`, ink `#0f172a`, muted `#475569`, rule `#e2e8f0`, accent `#0b5cad`, accent-ink `#ffffff`. Dark: paper `#0b1120`, surface `#111a2e`, ink `#e2e8f0`, muted `#94a3b8`, rule `#1e293b`, accent `#7cb4f5`, accent-ink `#0b1120`. Area colours muted and harmonised (light ≈ slate blue `#4a6fa5`, sage `#5f8f75`, mauve `#8d5b7c`, sand `#b8954a`; dark lighter equivalents). Adjust hexes until the script passes. Focus ring and `::selection` use `accent`. Base links: hover colour `accent`. Update `theme-color` metas in `Base.astro` to the new paper values.
- [ ] **Step 5: Run contrast + build.** `npm run check:contrast` → PASS; `npm run build` → success.
- [ ] **Step 6: Favicon.** Redraw `public/favicon.svg`: 3×3 rounded-square grid in the new area colours (light values), same 32×32 viewBox.
- [ ] **Step 7: Commit.** `git add -A scripts package.json package-lock.json src/styles/global.css src/layouts/Base.astro public/favicon.svg && git commit -m "Restyle tokens: IBM Plex, one accent, muted area colours, contrast check"`

### Task 2: Contact, header and home hero

**Files:**
- Create: `src/components/ContactLinks.astro`
- Modify: `src/data/site.ts`, `src/layouts/Base.astro`, `src/pages/index.astro`, `src/pages/about.astro`, `src/styles/global.css`

**Interfaces:**
- Consumes: Task 1 tokens (`accent`, `accent-ink`, `surface`, `font-mono`).
- Produces: `site.email: string`; `site.links` gains `{ label: 'LinkedIn', href: '<url>' }` (order: LinkedIn, GitHub). `<ContactLinks variant="buttons" | "inline" />` renders Email (`mailto:`), LinkedIn, GitHub; `buttons` = primary accent "Email me" button + outline buttons; `inline` = plain text links for footer. CSS classes `.btn`, `.btn-primary`, `.btn-outline` in `global.css` (replace `.action`/`.action-primary`, keep those names working as aliases or update their one user in `projects/[id].astro`).

- [ ] **Step 1: Data.** Add `email` and the LinkedIn link to `site.ts`. JSON-LD on `index.astro` already maps `site.links` to `sameAs`; add `email: 'mailto:…'`.
- [ ] **Step 2: `ContactLinks.astro`** as above. External links get `rel="me noopener"`; no `target=_blank`.
- [ ] **Step 3: Header.** Sticky (`position: sticky; top: 0`), `paper` at ~85% with `backdrop-filter: blur`, bottom hairline `rule`, z above content. Name at left (keep RKP short form under 26rem). Desktop (≥ 48rem): inline nav, current page marked by accent underline/colour. Below 48rem: `<details class="nav-menu">` with `<summary>` "Menu" (≥ 44px target) revealing a vertical list; summary has `aria-label`-free visible text. Add `html { scroll-padding-top: <header height + 1rem> }` so anchors are not hidden.
- [ ] **Step 4: Hero.** Order: small mono eyebrow "AI Engineer · Munich, Germany"; h1 name (Plex Sans 600–700, tighter tracking, smaller than today's 6.5rem max: clamp ≈ 2.5rem→4.25rem); intro; status line with a small accent dot; `<ContactLinks variant="buttons" />`. Portrait to the right on ≥ 40rem (rounded 0.75rem, 1px rule ring), above on mobile. Keep `#intro-name` id and section labelling.
- [ ] **Step 5: Footer + About.** Footer uses `<ContactLinks variant="inline" />`. About: rename "Elsewhere" to "Contact", list Email (shows the address), LinkedIn, GitHub.
- [ ] **Step 6: Verify.** `npm run build`; `grep -c "mailto:patelruchit426@gmail.com" dist/index.html` ≥ 1; `grep -c "linkedin.com/in/ruchit-kumar-patel-257784227" dist/about/index.html` ≥ 1; headless Edge screenshot of `/` at 1280 and an iframe probe at 320 px shows no horizontal overflow (`document.documentElement.scrollWidth <= innerWidth`).
- [ ] **Step 7: Commit** `"Add contact buttons, sticky header with mobile menu, new hero"`.

### Task 3: Lists, project pages, timeline and class map

**Files:**
- Modify: `src/components/ProjectRow.astro`, `ExperienceItem.astro`, `EducationItem.astro`, `ClassMap.astro`, `src/pages/projects/[id].astro`, `projects/index.astro`, `experience.astro`, `education.astro`, `publications.astro`, `volunteering.astro`, `404.astro`, `src/styles/global.css`
- Create: `src/components/Tags.astro`

**Interfaces:**
- Consumes: Task 1 tokens; Task 2 `.btn*` classes.
- Produces: `<Tags items={string[]} />` → `<ul class="tags">` of mono chips (surface bg, rule border, 0.75rem text, wraps, `break-words`).

- [ ] **Step 1: Headings.** Replace the old display styling everywhere (`font-[760]`, `font-[780]`, `[font-stretch:…]`) with Plex-appropriate weights (600–700) and tracking ≈ -0.02em. Page h1 ≈ text-3xl. Title links (`h2/h3 > a` in lists) have no underline at rest; on hover: accent colour + underline. Body/prose links keep underlines.
- [ ] **Step 2: Rows.** ProjectRow, home "Recent experience" rows and publications: dates in `font-mono` muted; stack via `<Tags>`; subtle hover background (`surface`) with rounded corners where it does not break the hairline rhythm. Swatches become 0.625rem rounded squares.
- [ ] **Step 3: Project page.** Meta `dl` in a `surface` panel with rounded corners; stack via `<Tags>`; action buttons use `.btn-primary`/`.btn-outline`.
- [ ] **Step 4: Filters.** `.filter-button` rounded-full pills; pressed = accent bg + accent-ink text.
- [ ] **Step 5: Timeline.** Node = 9px circle in `accent` (hollow for upcoming); line `rule`. Add `scroll-margin-top` matching the sticky header (Review Focus 3).
- [ ] **Step 6: Class map.** Cells rounded 2px, gap 3px, rows reduced to 8 (`ROWS = 8`) so the map is shorter; keep reveal animation and legend; legend links not underlined at rest.
- [ ] **Step 7: Verify.** Build, astro-check 0/0, contrast script passes, screenshots of `/`, `/projects/`, `/projects/firegpt/`, `/experience/`, `/publications/` at 1280 light + dark, and 320/390/768 overflow probe on all 26 pages.
- [ ] **Step 8: Commit** `"Restyle lists, project pages, timeline and class map"`.

### Task 4: Final verification, review, docs, deploy

- [ ] **Step 1:** Internal-link check over `dist/` (every `href="/…"` and `#fragment` resolves).
- [ ] **Step 2:** Independent code review of the whole branch diff vs `main`; fix findings.
- [ ] **Step 3:** Update README (fonts, `npm run check:contrast`, contact fields in `site.ts`).
- [ ] **Step 4:** Merge to `main`, push, confirm the Pages deploy succeeds and pages return 200.
- [ ] **Step 5:** Add progress log `progress/2026-12-14_HHMM_professional-redesign.md`.
