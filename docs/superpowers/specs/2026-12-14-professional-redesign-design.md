# Professional redesign — design

## Intent
Make the portfolio read as a professional engineer's site for recruiters, hiring managers and research
collaborators: calm, credible, scannable, with an obvious way to get in touch. Today it reads as playful
(saturated four-colour mosaic, condensed display font, every title underlined) and has no contact route
besides GitHub.

## Goals
- Contact above the fold: Email, LinkedIn, GitHub buttons on the home page; contact links in footer and About.
- One restrained palette (neutral + one accent), light and dark, all text pairs WCAG AA (body text AAA).
- Sober engineering typography.
- Keep the class map (owner's choice), calmer: muted harmonised area colours, a little smaller.
- Better small-screen header (six tabs currently wrap to three lines at 320px).
- No bugs: build, `astro check`, links, contrast, screenshots at 320/390/768/1280 in light and dark.

## Non-goals / anti-goals
- No content rewrites (bios, project texts stay as the owner wrote them).
- No analytics, cookies, third-party requests, or JS frameworks. JS stays minimal and progressive.
- No Impressum (needs a postal address; owner decides later).
- Not a template look: no gradient blobs, glassmorphism overload, skill bars.

## Approaches considered
1. **Re-skin in place (chosen):** new tokens, fonts and component styles over the existing Astro structure.
   Keeps all content plumbing, schema and tested behaviour; lowest risk.
2. Adopt a theme (e.g. an Astro portfolio template): fast polish but loses the class map, the content
   schema and the timeline; generic look.
3. Full rebuild with cards/grid layout: more visual change, much more risk and churn for little gain.

## Decisions
- **Palette** (owner delegated): light paper `#ffffff`-ish neutral, ink slate `#0f172a`, muted `#475569`,
  rule `#e2e8f0`; accent deep blue near TUM blue (`#0b5cad` light / `#7cb4f5` dark). Dark: bg `#0b1120`,
  ink `#e2e8f0`, muted `#94a3b8`. Final values verified for contrast in the build step.
- **Area colours:** muted, harmonised, still distinguishable for colour-vision deficiency
  (slate blue, sage/teal green, muted mauve, sand). Used only in the map, swatches and filters.
- **Fonts:** IBM Plex Sans (variable) for everything; IBM Plex Mono for dates, stack tags and small meta.
  Self-hosted via Fontsource. Drop Bricolage Grotesque and Public Sans.
- **Header:** sticky, translucent background with hairline; on narrow screens the nav collapses into a
  `<details>` "Menu" disclosure (works without JS).
- **Links:** titles not underlined at rest, underline + accent on hover; body links keep underlines.
- **Tags:** stack shown as small mono chips.
- **Contact:** `site.email = patelruchit426@gmail.com`, LinkedIn
  `https://www.linkedin.com/in/ruchit-kumar-patel-257784227/` added to `site.links` and Person `sameAs`.
- **OG:** `twitter:card` stays `summary` unless a 1200×630 image is generated (builder's call).
- **Favicon:** redrawn in the new palette.

## Left to the builder
Exact spacing, hover details, chip styling, map cell rounding, dark-mode tints — within the above.
