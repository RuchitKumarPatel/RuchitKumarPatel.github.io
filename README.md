# Personal website

Project portfolio served at https://ruchitkumarpatel.github.io.

## Stack

- [Astro](https://astro.build) 7, static output
- [Tailwind CSS](https://tailwindcss.com) 4 with the typography plugin, configured in `src/styles/global.css`
- TypeScript
- Self-hosted fonts from Fontsource: Bricolage Grotesque (headings) and Public Sans (body)

The only client-side JavaScript is the small area filter on the projects page.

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
summary: One sentence, up to 160 characters, shown in project lists.
area: vision          # language | vision | data
tags: [PyTorch, U-Net, Sentinel-2]
repo: https://github.com/RuchitKumarPatel/your-repo   # optional
demo: https://example.com                              # optional
year: 2025            # optional, used for sorting (newest first)
featured: true        # optional, shows the project on the home page
draft: false          # optional, set to true to hide it from the site
---

Write the project description here in Markdown.
```

The fields are checked at build time by the schema in `src/content.config.ts`, so a typo in
`area` or a summary that is too long stops the build with a clear error.

If no project is marked `featured`, the home page shows the newest four instead.

## Change your name, intro, or links

Edit `src/data/site.ts`. It holds the name, the intro line, the meta description, the links shown
in the footer and on the About page, and the list of project areas with their labels.
The area colours are set in `src/styles/global.css` as `--color-language`, `--color-vision`
and `--color-data`.

The About page has a placeholder paragraph marked `<!-- TODO: write your bio -->` in
`src/pages/about.astro`.

## Deploy

Pushing to `main` runs the GitHub Actions workflow in `.github/workflows/`, which builds the site
and publishes `dist/` to GitHub Pages. In the repository settings, Pages must use
"GitHub Actions" as its source.
