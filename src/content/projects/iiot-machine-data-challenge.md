---
title: "IIoT Machine Data Challenge: anomaly detection on CNC machines"
summary: "Anomaly detection on unlabelled data from about 70 CNC machines, with an Azure ETL pipeline and per-machine Isolation Forest models."
area: vision
tags: ["Azure Data Factory", "Azure Databricks", "PySpark", "Azure Blob Storage", "pandas", "scikit-learn", "Isolation Forest"]
org: "GEA Group & TUM KI Lab"
logos: [gea, tum]
start: "2024-10"
end: "2025-02"
repo: "https://github.com/Wei01sh/Gea-ML-project/tree/main"
links:
  - label: "Databricks notebooks (own repo)"
    href: "https://github.com/RuchitKumarPatel/Machine-state-anomaly-analysis-on-microsoft-azure-databricks"
featured: false
draft: false
---

A challenge set by GEA Group with the TUM KI Lab in Munich. I led the team, which looked for anomalies in unlabelled operating data from about 70 CNC machines.

I designed the data pipeline. JSON messages are decoded in Azure Data Factory, then flattened and normalised in Azure Databricks; in total the pipeline normalised 2.5M raw JSON files. In Databricks, PySpark selects the relevant signals (program running and waiting flags, operating mode, feed, rapid and spindle overrides, spindle speed, program net times), derives each machine's state (automatic active, automatic inactive, setup or manual), assigns work shifts and adds cyclical time features. An Isolation Forest is then fitted separately for each machine on one-hot encoded and standardised features.

The analysis found that 81% of anomalies happen in manual or setup modes. The results were delivered to GEA as Databricks dashboards.

## What's in the repo

- Team repo: the Azure Data Factory pipeline definitions, each team member's use case (machine state and operation time, overrides, temperature, motor health) and the final report
- Own repo: the three Databricks notebooks for flattening, machine-state feature selection and per-machine Isolation Forest, plus two exported dashboard definitions
