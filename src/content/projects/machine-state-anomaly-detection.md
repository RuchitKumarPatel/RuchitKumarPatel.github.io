---
title: "Machine state anomaly detection on Azure Databricks"
summary: "A Databricks pipeline that cleans machine-tool telemetry, derives each machine's operating state and flags anomalies with Isolation Forest."
area: data
tags: ["Python", "PySpark", "Azure Databricks", "Azure Blob Storage", "Delta Lake", "pandas", "scikit-learn"]
repo: "https://github.com/RuchitKumarPatel/Machine-state-anomaly-analysis-on-microsoft-azure-databricks"
year: 2025
featured: false
draft: false
---

Telemetry from connected machine tools arrives as nested JSON inside Parquet files, which makes it hard to analyse directly. This project turns that raw data into a clean table of machine states and flags unusual behaviour per machine.

The first notebook reads Parquet files from Azure Blob Storage, parses and flattens the nested message bodies with pandas, and writes normalised files back to storage. In Databricks, PySpark then selects the relevant signals (program running and waiting flags, operating mode, feed, rapid and spindle overrides, spindle speed, program net times), derives a machine state (automatic active, automatic inactive, setup or manual), assigns work shifts and adds cyclical time features. An Isolation Forest from scikit-learn is fitted separately for each machine on one-hot encoded and standardised features, and the distribution of anomaly scores is inspected with histograms and box plots. Machine states and anomalies are also visualised in two Databricks dashboards.

## What's in the repo

- `Normalize and flatten parquet files.ipynb`: ingestion and flattening from Blob Storage
- `Machine state analysis feature selection.ipynb`: feature selection, machine state and time features
- `Machine state anomaly analysis using Isolation forest.ipynb`: per-machine anomaly detection
- Two exported Databricks dashboard definitions (`.lvdash.json`)
