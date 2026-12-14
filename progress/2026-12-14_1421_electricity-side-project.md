# Electricity forecasting side project — 2026-12-14 14:21

## Done
- Added `src/content/projects/electricity-forecasting-anomaly-detection.md` (area vision, org "Independent side project", start 2026-11, ongoing). Written by a subagent from the private repo RuchitKumarPatel/electricity_forecasting_project (branches `main` and `tsagent`).
- Checked the quoted metrics against the repo: main metrics.json (PR-AUC 0.840, ROC-AUC 0.962, F1 0.763); tsagent README (MAE 4.694 kW, PR-AUC 0.806).
- Built (23 pages, 0 warnings), deployed, live page returns 200.

## Decisions (and why)
- No `repo` link: the repo is private (commented-out line in the frontmatter, uncomment if it is made public).
- Entry treats `tsagent` as the current state and `main` as the first version.

## Open / next steps
- Owner: confirm whether `tsagent` replaces `main`; decide whether to make the repo public.
- Update the entry once the benchmark re-run and Docker packaging are done (listed under "What's in progress").
