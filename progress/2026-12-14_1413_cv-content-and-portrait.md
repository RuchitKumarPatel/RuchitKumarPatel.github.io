# CV content, experience, publications, portrait — 2026-12-14 14:13

## Done
- Schema (`src/content.config.ts`): projects now use `start`/`end` ("YYYY-MM" or "YYYY"), `ongoing`, `org`, `award`, `links[]` (`year` removed). New `experience` collection (role, org, kind work/research/thesis/volunteering, start/end, upcoming, grade, summary, stack, related project ids).
- Areas are now 4: language, vision (CV & industrial ML), efficient (efficient & brain-inspired computing, plum #9B3F6B), robotics (ochre). The `data` area was removed.
- Content (subagent): 17 published projects + ClimateSense (draft); 9 experience entries; GEA IIoT challenge merged with the Databricks repo (`iiot-machine-data-challenge.md`).
- `src/data/publications.ts` (3 papers); `src/data/site.ts` has role, location, intro, status line (TRUSTEQ from Feb 2027).
- UI (subagent): portrait (`src/assets/portrait.jpg`, re-encoded copy without metadata) on home + About; /experience/ timeline page; About bio + publications; "Part of" links from projects to experience; og:image + JSON-LD Person; 4-colour class map with full-width legend.
- Deployed (commit 88c4042); live pages, og:image and JSON-LD checked.

## Decisions (and why)
- CV conflicts resolved by majority: thesis title "Multi-Agent AI System for Preventive Maintenance Plan Optimization", DINOv2 (TEC), "YOLO ensemble" (Falcon Vision).
- Supervisors' names left off the public site (third-party privacy).
- Featured: maintenance-chatbot, battery-inspection-cv-toolkit, hamming-aware-llm-inference, disaster-damage-estimation, firegpt.
- `repo` lines for two PRIVATE repos are commented out (they 404 for visitors): hamming-aware-llm-inference (LLM_seminar_group_12), disaster-damage-estimation (BasselSharaf/earthquake-damage-assessment).

## Open / next steps
- Owner to confirm: the CV-conflict choices above; role wording for club/NSS ("Member", "Volunteer"); satellite project end date 2025-09 (from the last commit).
- Make the two private repos public, then uncomment their `repo` lines.
- No `org` set for multi-model-llm-assistant (unknown).
- Add LinkedIn and other links in `src/data/site.ts`. No education section yet (no source data).
- Optional: install `@astrojs/check` + `typescript` for type-checking; project images.

## Gotchas
- Experience pages render only `summary`, not the Markdown body.
- A new area needs `--color-<id>` and `.area-<id>` in global.css.
- og:image is 600px wide (source portrait is 900px; no upscaling).
