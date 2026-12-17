---
title: "Bimanual cardboard box folding with vision-language-action models"
summary: "Teaching a humanoid upper body with two Franka arms to fold a cardboard box, comparing four imitation-learning policies."
area: robotics
tags: ["OpenVLA-OFT", "SpatialVLA", "DINOv3", "Diffusion Policy", "Diffusion-VLA"]
org: "Siemens Challenge, KI Fabrik (Deutsches Museum)"
logos: [siemens]
start: "2025-09"
featured: false
draft: false
---

Built for the Siemens Challenge at the KI Fabrik in the Deutsches Museum, Munich. The task was to teach a humanoid upper body with two Franka arms to fold a cardboard box.

Folding a box is a long-horizon task, so it was split into sub-skills. Demonstrations were recorded for each sub-skill, and the learned policies were chained at inference. Four imitation-learning policies were compared: OpenVLA-OFT, SpatialVLA, DINOv3 with Diffusion Policy, and Diffusion-VLA. An ensemble gave the best task success.
