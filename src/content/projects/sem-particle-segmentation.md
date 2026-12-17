---
title: "Particle segmentation in SEM images of battery materials"
summary: "Automating the morphological analysis of LiNiO2 battery-material particles in microscopy images, comparing MIPAR recipes with deep-learning segmentation."
area: vision
tags: ["Python", "PyTorch", "DINOv2", "UNet", "DeepLabV3+", "SAM", "MIPAR", "OpenCV", "scikit-image", "Albumentations", "Cellpose"]
org: "Chair of Technical Electrochemistry, TUM"
logos: [tum]
start: "2025-03"
end: "2025-08"
repo: "https://github.com/RuchitKumarPatel/Semantic-segmentation-using-U-Net-"
featured: false
draft: false
---

Particle shape and size matter for battery cathode materials such as LiNiO₂ (LNO), and measuring them by hand from scanning electron microscope (SEM) images is slow. As a student research assistant at the Chair of Technical Electrochemistry (TEC) at TUM, I automated the morphological analysis of polycrystalline and single-crystal LNO particles from microscopy images, and benchmarked classical MIPAR recipes against deep-learning segmentation with DINOv2, UNet, DeepLabV3+ and SAM.

The repo holds part of this work. Classical pipelines use contrast enhancement (CLAHE), Otsu thresholding, morphological cleanup and distance-transform or gradient-based watershed to split touching particles, with Cellpose as an optional deep-learning alternative. Meta's Segment Anything Model generates automatic masks for comparison. A compact U-Net written in PyTorch is trained on SEM images and masks with Albumentations augmentation, and its predicted masks are analysed with scikit-image region properties to produce a histogram of equivalent particle diameters.

## What's in the repo

- `U_Net_segmentation_example.ipynb`: U-Net training, inference and particle size analysis, plus the trained weights
- `Watershed_*` notebooks and script: classical watershed and Cellpose pipelines
- `Automatic*_SAM.ipynb`: automatic mask generation with Segment Anything
- Zipped SEM images and masks used in the notebooks
