# Personal website — project rules

Portfolio site: Astro 7 + Tailwind 4 + TypeScript, static output, deployed to GitHub Pages
(`https://ruchitkumarpatel.github.io`, public repo `RuchitKumarPatel.github.io`) by `.github/workflows/deploy.yml` on push to `main`.

## Progress logs (mandatory)

- At the **start** of a session, read the newest files in `progress/` to pick up where we left off.
- At the **end** of a session (and after any significant milestone), add a new file
  `progress/YYYY-MM-DD_HHMM_<short-topic>.md` (local time, 24h). Never rewrite old logs; add a new one.
- Keep it short, using this template:

  ```markdown
  # <topic> — YYYY-MM-DD HH:MM
  ## Done
  ## Decisions (and why)
  ## Open / next steps
  ## Gotchas
  ```

- The repo is **public**: never put secrets, emails, tokens, or private project details in logs.

## Working rules

- Strategize first, then build. Delegate independent work to subagents and use the matching superpowers skills.
- No `Co-Authored-By: Claude` trailer in commits.
- Node is at `C:\Program Files\nodejs` (in Git Bash: `export PATH="/c/Program Files/nodejs:$PATH"`).
- Content: one Markdown file per project in `src/content/projects/` (schema in `src/content.config.ts`); site name/links in `src/data/site.ts`.
