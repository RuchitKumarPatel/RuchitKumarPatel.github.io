---
title: "LLM request router (TUM.ai hackathon)"
summary: "A router that picks which language model should handle each agent request, evaluated offline from logs that only show the model that actually ran."
area: language
tags: ["Python", "NumPy", "Matplotlib", "pytest"]
repo: "https://github.com/RuchitKumarPatel/EHL_munich_challenge2_pilotly"
org: "TUM.ai hackathon, Viktor Challenge"
logos: [tum-ai]
start: "2026-08"
featured: false
draft: false
---

Built for the Viktor Challenge at the TUM.ai hackathon in Munich (August 2026). The task: from real logs of LLM agent requests, build a router that chooses the right model for every call, and show that it works even though each log entry records only the model that was used, with no outputs or token counts.

The main branch holds an offline routing pipeline. It reconstructs agent trajectories from the export, builds features only from information available before the first model response, models prompt-cache costs, fits a calibrated friction predictor (ridge logistic regression with isotonic calibration), and routes through a chain of admissibility gates and a cost-versus-risk knapsack. The policy is evaluated with off-policy methods (stratified Hajek estimates, clustered bootstrap) that report bounds rather than point estimates.

The dev-rkp branch contains five successive routing methods: a cache-aware difficulty-based router, a conservative nearest-neighbour router with conformal-style bounds, a calibrated cascade router that is restricted by type to opening-context features, a stochastic policy inspired by foraging behaviour that keeps every model observable for future evaluation, and an uncertainty-gated adaptive router that explores more where its estimates are least certain.

## What's in the repo

- `router/`: the pipeline (trajectory reconstruction, labels, features, cost model, predictor, policy, off-policy evaluation, report)
- `ehl_hackathon/project-method1` to `project-method5` (dev-rkp branch): the five routing methods, each with tests and a Pareto-frontier script
- `scripts/` and `site/`: the challenge starter kit's loader, baseline router and local data explorer
