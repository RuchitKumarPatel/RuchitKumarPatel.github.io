---
title: "Satellite image change detection"
summary: "A MATLAB app that aligns satellite images of one location taken at different dates and detects, visualises and reports the changes between them."
area: vision
tags: ["MATLAB", "Computer Vision Toolbox", "Image Processing Toolbox", "Statistics and Machine Learning Toolbox"]
repo: "https://github.com/RuchitKumarPatel/Satellite_image_change_detection"
org: "TUM Computer Vision Challenge"
logos: [tum]
start: "2025-06"
end: "2025-09"
featured: false
draft: false
---

Developed for the Computer Vision Challenge (summer semester 2025) at TUM. The app takes a folder of satellite images of the same place, named by date (YYYY_MM), and lets the user step through image pairs, align them and see what changed over time.

Images are registered with SURF feature matching and a RANSAC-estimated geometric transform, with optional median filtering for noise reduction. Changes can be shown as a difference heatmap, a colour overlay or highlighted regions, filtered by type (geometric, intensity or texture changes) and tuned with a sensitivity slider. The app also builds an aligned timelapse and exports a PDF report with statistics and plots.

An updated, modular version splits the code into preprocessing, alignment (SURF, ORB, Harris), detection and visualisation modules. Its detection module offers pixel difference, SSIM, edge, texture, spectral and fused methods, with Otsu, percentile or k-means thresholding.

## What's in the repo

- `main.m`: the submitted single-file GUI application
- `Updated_version/`: the modular rewrite with a test script
- `Poster/`: poster drafts for the challenge presentation
