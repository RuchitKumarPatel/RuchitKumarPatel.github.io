---
title: "Particle segmentation in SEM images"
summary: "Segmenting particles in scanning electron microscope images with watershed, Segment Anything and a U-Net, then measuring their size distribution."
area: vision
tags: ["Python", "PyTorch", "OpenCV", "scikit-image", "Albumentations", "Segment Anything", "Cellpose", "Jupyter"]
repo: "https://github.com/RuchitKumarPatel/Semantic-segmentation-using-U-Net-"
year: 2025
featured: false
draft: false
---

Particle size matters for battery cathode materials such as LiNiO2, and measuring it by hand from scanning electron microscope (SEM) images is slow. This repo compares several ways of segmenting particles automatically and turning the masks into size statistics.

Classical pipelines use contrast enhancement (CLAHE), Otsu thresholding, morphological cleanup and distance-transform or gradient-based watershed to split touching particles, with Cellpose as an optional deep-learning alternative. Meta's Segment Anything Model generates automatic masks for comparison. A compact U-Net written in PyTorch is trained on SEM images and masks with Albumentations augmentation, and its predicted masks are analysed with scikit-image region properties to produce a histogram of equivalent particle diameters.

## What's in the repo

- `U_Net_segmentation_example.ipynb`: U-Net training, inference and particle size analysis, plus the trained weights
- `Watershed_*` notebooks and script: classical watershed and Cellpose pipelines
- `Automatic*_SAM.ipynb`: automatic mask generation with Segment Anything
- Zipped SEM images and masks used in the notebooks
