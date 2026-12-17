# Organization logos on experience and projects — design (short)

## Intent
Show the logo of the company/institution next to each experience entry and project, so the
timeline is scannable and recognizable names (MAN, Airbus, Siemens, TUM…) stand out.

## Goals / non-goals
- Goal: logos everywhere an entry's org is shown: Experience, Volunteering, Projects list,
  Home (recent experience + featured projects), project detail page.
- Non-goal: per-lab logos (labs inside a university use the university logo).
- Anti-goal: logos that vanish in dark mode, layout shift, or broken rows when a logo is missing.

## Constraints
- Logo files downloaded from official sources (organization site or Wikimedia) and stored in
  `logos/` at the project root (owner's request). SVG preferred, PNG otherwise.
- Static Astro build; dark mode via `prefers-color-scheme`.

## Approaches
1. **Optional `logos: [...]` keys in frontmatter + a central registry (chosen).** Explicit,
   per-entry, missing key = no logo. Content stays the source of truth.
2. Derive the logo from the `org` string with pattern matching. Rejected: fragile ("TUM.ai" vs
   "TUM"), and joint projects need two logos.
3. Put files in `public/` and use plain `<img>`. Rejected: no build-time optimization for PNGs.

## Design
- `logos/<key>.(svg|png)` at the root; `src/data/logos.ts` loads them with `import.meta.glob`
  and maps key → { name, src }. Unknown key fails the build.
- Schema: `logos: z.array(z.string()).default([])` on projects and experience.
- `OrgLogos.astro`: ~40px rounded square, light tile (white bg + rule border) so color logos
  read in dark mode; two logos overlap slightly. Decorative (`alt=""`, `aria-hidden`), since
  the org name is printed next to it.
- Mapping as agreed: MAN, TUM, Falcon Vision (TUM fallback), IITRAM, TUM+Airbus, Siemens,
  DLR+MDSI, GEA+TUM, TUM.ai, LangChain+Data Reply; FinDepot, Time-series engine,
  Multi-model assistant get none.

## Left to the builder
Exact tile size/spacing per context, image format/size choices.
