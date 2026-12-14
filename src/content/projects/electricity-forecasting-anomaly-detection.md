---
title: "Electricity demand forecasting and anomaly detection"
summary: "A self-learning project on the UCI electricity load dataset: forecasting 15-minute demand and detecting anomalies, now growing into a general time-series engine with a web app."
area: vision
tags: ["Python", "pandas", "scikit-learn", "XGBoost", "Isolation Forest", "Conformal prediction", "FastAPI", "React", "TypeScript", "pytest", "Playwright"]
org: "Independent side project"
start: "2026-11"
ongoing: true
# repo: https://github.com/RuchitKumarPatel/electricity_forecasting_project  # private; uncomment if made public
featured: false
draft: false
---

A self-learning side project, started in November 2026, to work through time-series forecasting and anomaly detection end to end. It uses the public UCI ElectricityLoadDiagrams20112014 dataset: 15-minute electricity consumption in kW for 370 Portuguese clients from 2011 to 2014.

The first version works on one client (MT_285), trained on 2011 to 2013 and tested on 2014. Labelled synthetic anomalies (spikes, outages, flatlines, level shifts and contextual anomalies) are injected into the test year, and an Isolation Forest scores calendar and per-client features, including an MSTL residual. The alert threshold comes from training scores only, and hyperparameters are tuned on a separate validation year. On the injected 2014 anomalies the tuned model reached a PR-AUC of 0.840 and a ROC-AUC of 0.962 (F1 0.763), against a PR-AUC of 0.627 with default settings.

The project then grew into a general engine for any uploaded series. It diagnoses seasonality and intermittency, logs every routing decision, and compares XGBoost forecasters against seasonal-naive and ridge baselines on MASE (RMSSE for intermittent demand), with split-conformal 80 % and 95 % intervals. Anomaly detection uses a tuned Isolation Forest, or a supervised XGBoost detector when there are enough labelled events. A FastAPI server and a React web app show forecasts, anomaly events and the decision log, and an optional chat (Claude API or a local Ollama model) answers questions about a finished run, checking every number in an answer against the stored results. Re-running the MT_285 setup (a one-day horizon of 96 steps, test year 2014) gave a test MAE of 4.694 kW and an Isolation Forest PR-AUC of 0.806.

## What's in progress

- Re-running the benchmark (MT_285, ETTh1 and TSB-AD-U series) on the finished engine, and choosing public daily-demand and intermittent-demand datasets to add
- Running the 30-question chat evaluation against a real model
- Docker packaging and saved models, which are not built yet
