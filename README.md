# Personal website

Project portfolio served at https://ruchitkumarpatel.github.io.

## Stack

- [Astro](https://astro.build) 7, static output
- [Tailwind CSS](https://tailwindcss.com) 4 with the typography plugin, configured in `src/styles/global.css`
- TypeScript
- Self-hosted fonts from Fontsource: IBM Plex Sans (text and headings) and IBM Plex Mono (dates, tags)

The only client-side JavaScript is the small area filter on the projects page. Images go
through `astro:assets` (sharp).

## Run it locally

Requires Node.js (see `.nvmrc`).

```sh
npm install
npm run dev       # local dev server at http://localhost:4321
npm run build     # production build into dist/
npm run preview   # serve the built site
```

## Add a project

Create a Markdown file in `src/content/projects/`. The file name becomes the URL, so
`unet-segmentation.md` is published at `/projects/unet-segmentation/`.

```md
---
title: U-Net segmentation of satellite images
summary: One or two sentences, up to 200 characters, shown in project lists.
area: vision          # language | vision | efficient | robotics (see src/data/site.ts)
tags: [PyTorch, U-Net, Sentinel-2]   # shown as "Stack"
org: TUM AMI Lab      # optional, where it was done
logos: [tum]          # optional, logo keys shown before the org name (see Organization logos)
start: "2025-04"      # "YYYY-MM", or "YYYY" if the month is unknown; used for sorting (newest first)
end: "2025-07"        # optional; leave out for a single month or a project that is still running
ongoing: false        # optional, true shows "Apr 2025 – present"
award: 3rd place      # optional, shown as plain text
repo: https://github.com/RuchitKumarPatel/your-repo   # optional, "View code on GitHub"
demo: https://example.com                              # optional, "Open demo"
links:                # optional extra buttons, shown by their label
  - label: Preprint
    href: https://example.com/paper
featured: true        # optional, shows the project on the home page
draft: false          # optional, set to true to hide it from the site
---

Write the project description here in Markdown.
```

Quote dates (`"2025-04"`) so YAML keeps them as text. The fields are checked at build time by
the schema in `src/content.config.ts`, so a typo in `area`, a badly formatted date or a summary
that is too long stops the build with a clear error.

If no project is marked `featured`, the home page shows the newest four instead.

## Add experience

Create a Markdown file in `src/content/experience/`. Entries are listed newest first: work,
research and thesis entries on `/experience/`, volunteering entries on `/volunteering/`. The newest
three that are not volunteering also appear on the home page. Each entry gets an anchor from its
file name, e.g. `/experience/#man-masters-thesis` or `/volunteering/#nss-iitram`.

```md
---
role: Master's thesis
org: MAN Truck & Bus SE
logos: [man]          # optional, logo keys shown before the org name (see Organization logos)
location: Munich      # optional
kind: thesis          # work | research | thesis | volunteering (volunteering gets its own page)
start: "2026-04"
end: "2026-09"        # leave out while it is still running ("– present")
upcoming: false       # true for a role that has not started yet: shown as "From Feb 2027" and "Upcoming"
grade: "1.0"          # optional, shown as "Grade 1.0"
summary: Up to 400 characters.
stack: [LangGraph, AWS Bedrock]
projects: [maintenance-chatbot]   # optional, file names of related project entries
draft: false
---
```

A project page links back to every experience entry that lists it under `projects`. The body of
an experience file is not shown on the site; put everything in `summary`.

## Add education

Create a Markdown file in `src/content/education/`. Entries are listed newest first on
`/education/`, each with an anchor from its file name, e.g. `/education/#tum-msc`.

```md
---
degree: M.Sc. Electrical Engineering and Information Technology
institution: Technical University of Munich (TUM)
logos: [tum]          # optional, logo keys shown before the institution (see Organization logos)
location: Munich, Germany   # optional
start: "2024-10"
end: "2026-09"        # leave out while still studying ("– present")
grade: "1.6"          # optional, shown as "Final grade 1.6"
thesisGrade: "1.0"    # optional, shown as "Thesis grade 1.0"
thesis: Thesis title  # optional
summary: Up to 400 characters.   # optional
draft: false
---
```

The body of an education file is not shown on the site.

## Organization logos

Projects, experience and education entries can show their organization's logo as a small tile before the
org name. The logo files are in `logos/` at the root of the repo, and `logos/SOURCES.md` lists
where each one came from. To add a logo:

1. Drop the file in `logos/` as `<key>.svg` or `<key>.png`, and add its source URL to `logos/SOURCES.md`.
2. In `src/data/logos.ts`, add the key and display name to `logoNames`, and the key to `logoKeys`.
3. In the entry's frontmatter, list the key in a `logos:` array after `org:`, e.g. `logos: [tum, airbus]`.

Prefer an SVG. A PNG should be at least about 200px wide. A wide wordmark is fine: its tile
widens, up to 2.5 times the height of the tile. A misspelled key stops the build with a clear
error, and so does a key whose file is missing from `logos/`. A lab inside a university uses the
university's logo, and a unit without its own logo uses its parent organization's.

## Publications

Edit `src/data/publications.ts`. Each entry has a title, authors as printed, venue, kind
(`journal`, `review` or `preprint`), a display date, the DOI and a URL. They are listed on
`/publications/` in the order of the file, so keep the newest first; "R. Patel" and "R. K. Patel"
are set in bold in author lists. An optional `logos` array (e.g. `logos: ['ieee']`) shows the
journal's or publisher's logo before the venue (see Organization logos).

## Portrait

The headshot is `src/assets/portrait.jpg`. Replace the file (keep the name) to change it. At build
time Astro crops it square from the top and writes small AVIF, WebP and JPEG versions without
metadata; it is used on the home and About pages and, as a 600px JPEG, as the link-preview image
(`og:image`) on every page.

## Change your name, intro, or links

Edit `src/data/site.ts`. It holds the name, role and location, the intro, an optional status line
under the intro (set it to `''` to hide it), the meta description, the contact `email`, the links
(LinkedIn, GitHub) shown as buttons on the home page, in the footer and on the About page, and the list of project areas with their labels. The home page also
publishes the name, role and links as schema.org `Person` data.

Each area colour is set in `src/styles/global.css` as `--color-<id>`, with a light and a dark
value, plus an `.area-<id>` class. They are muted on purpose and spread in lightness so the four
areas stay apart for colour-blind visitors. If you add an area, add its colour and class there too.

All colours are tokens at the top of `src/styles/global.css` (one accent, used for links, focus and
the main button). After changing any of them, run `npm run check:contrast`: it checks every text and
control colour against its background in light and dark mode and fails if one is too faint.

## Deploy

Pushing to `main` runs the GitHub Actions workflow in `.github/workflows/`, which builds the site
and publishes `dist/` to GitHub Pages. In the repository settings, Pages must use
"GitHub Actions" as its source.
