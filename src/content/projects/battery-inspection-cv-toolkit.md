---
title: "Computer vision toolkit for e-truck battery pack inspection"
summary: "A self-hosted toolkit for annotation, training and inference, built for quality inspection of e-truck battery packs: screws, sealant and HV pins."
area: vision
tags: ["RF-DETR", "DINOv2", "Grounding DINO", "SAM2", "Qwen2.5-VL", "AWS SageMaker", "Basler cameras", "Streamlit"]
org: "Digital Production Lab, MAN Truck & Bus SE"
logos: [man]
start: "2025-10"
end: "2026-03"
featured: true
draft: false
---

Built during my computer vision internship at the Digital Production Lab of MAN Truck & Bus SE in Munich. The toolkit is self-hosted and covers the whole loop of annotation, model training and inference for quality inspection of e-truck battery packs, checking screws, sealant and high-voltage (HV) pins.

A two-stage pipeline of RF-DETR and DINOv2 gave the best results and stayed robust to camera shifts. Zero-shot auto-annotation (Grounding DINO with SAM2) and vision-language model auto-annotation (Qwen2.5-VL) were benchmarked. The setup uses Basler cameras, AWS SageMaker and a Streamlit interface.

The proof of concept was completed and shown live on a UR robot arm at the CapCom Summit in January 2026.
