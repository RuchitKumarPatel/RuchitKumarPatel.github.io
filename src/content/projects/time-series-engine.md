---
title: "General-purpose time-series analytics engine (prototype)"
summary: "A prototype engine for time-series data from any domain, aimed at forecasting, anomaly detection and predictive maintenance, built on state-of-the-art methods and a web app."
area: vision
tags: ["Python", "pandas", "statsmodels", "scikit-learn", "XGBoost", "Isolation Forest", "Conformal prediction", "FastAPI", "React", "TypeScript", "pytest", "Playwright"]
org: "Independent side project"
start: "2026-11"
ongoing: true
# repo: https://github.com/RuchitKumarPatel/electricity_forecasting_project  # private; uncomment if made public
featured: false
draft: false
---

The goal is one engine that takes time-series data from any domain, works out what kind of series it is, and routes it to the right task and method. It is aimed at tasks such as forecasting, anomaly detection and predictive maintenance, and uses state-of-the-art methods. It is a prototype and an independent self-learning project, started in November 2026.

For each series, the engine detects seasonal periods, classifies intermittent demand (Syntetos-Boylan) and logs every routing decision. Forecasting compares XGBoost candidates against seasonal-naive and ridge baselines on MASE (RMSSE for intermittent demand), with split-conformal 80 % and 95 % intervals. Anomaly detection uses a tuned Isolation Forest, or a supervised XGBoost detector when there are enough labelled events. A FastAPI server and a React web app show forecasts, anomaly events and the decision log, and an optional chat (Claude API or a local Ollama model) answers questions about a finished run, checking every number in an answer against the stored results.

The benchmark set covers several domains: UCI electricity load (one Portuguese client, 15-minute data), ETTh1 oil temperature from an electricity transformer, and five labelled TSB-AD-U anomaly series (facility, traffic, medical, web service and synthetic). The electricity load data was the first testbed: on anomalies injected into 2014, the first single-client version reached a PR-AUC of 0.840 (ROC-AUC 0.962, F1 0.763) with a tuned Isolation Forest. The engine's re-run of that setup gives a one-day-ahead forecast MAE of 4.694 kW and an Isolation Forest PR-AUC of 0.806.

## What's in progress

- Re-running the full benchmark on the finished engine, and choosing public daily-demand and intermittent-demand datasets to add
- Running the 30-question chat evaluation against a real model
- Docker packaging and saved models, which are not built yet
