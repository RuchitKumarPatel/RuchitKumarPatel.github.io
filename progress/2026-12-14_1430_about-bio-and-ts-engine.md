# About bio rewrite + time-series engine reframe — 2026-12-14 14:30

## Done
- About page (`src/pages/about.astro`): new four-paragraph bio covering specialisation (agentic LLM systems, computer vision for industry), education (B.Tech at IITRAM, Ahmedabad; master's at TUM; thesis at MAN), cloud (AWS Bedrock/SageMaker/Aurora; Azure Data Factory/Databricks), and the aim of efficient, accurate and reliable AI systems. New fixed meta description. Removed the "cheaper to run" wording.
- Project `electricity-forecasting-anomaly-detection` renamed to `time-series-engine` and reframed as a prototype general-purpose time-series engine (forecasting, anomaly detection, predictive maintenance as a target use case). The benchmark domains named were checked against bench/datasets.yaml.
- Deployed; /about/ and /projects/time-series-engine/ return 200.

## Decisions (and why)
- Predictive maintenance is described as "aimed at", because the repo has no code for it by name yet.
- Degree names and whether the master's is completed are left out (not known); the bio says "a B.Tech" and "my master's".

## Open / next steps
- Owner: give the degree names (e.g. "M.Sc. in ..."), and say whether the master's is completed, to sharpen the bio.
- Home-page intro (`site.intro` in src/data/site.ts) could be aligned with the new bio wording.
