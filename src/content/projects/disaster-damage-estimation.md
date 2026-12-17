---
title: "Natural disaster damage estimation from Earth observation data"
summary: "Segmenting building damage after natural disasters from optical and SAR imagery. The Prithvi foundation model scored best, at 60.15% mIoU."
area: vision
tags: ["PyTorch", "Prithvi", "LoRA", "U-Net", "U-Net++", "SwinV2", "DDP", "Optuna", "Jülich HPC"]
org: "DLR & MDSI"
logos: [dlr, tum]
start: "2025-04"
end: "2025-07"
# repo: "https://github.com/BasselSharaf/earthquake-damage-assessment"  # private repo (404 for visitors); uncomment once it is public
featured: true
draft: false
---

A team project with DLR and the Munich Data Science Institute (MDSI) at Garching. The goal was to segment building damage after natural disasters from optical and synthetic aperture radar (SAR) imagery.

We compared U-Net, U-Net++ and SwinV2 with the Prithvi foundation model, which scored best at 60.15% mIoU. Linking InSAR time series to building footprints grew the dataset 17×, to 30,600 buildings. Training used PyTorch with LoRA, distributed data parallel (DDP) on 4× A100 GPUs and Optuna on the Jülich HPC systems.
