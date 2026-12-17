---
title: "Hamming-aware compute scheduling for energy-efficient LLM inference"
summary: "Cutting LLM inference energy by minimising bit flips between GEMM operands on Qwen2.5-0.5B: 85.6% fewer bit flips on structured data, 1.84% lower GPU power."
area: efficient
tags: ["PyTorch", "Triton", "Qwen2.5"]
org: "sebis Chair, TUM"
logos: [tum]
start: "2026-04"
end: "2026-06"
# repo: "https://github.com/RuchitKumarPatel/LLM_seminar_group_12/tree/hamming-distance-aware-training/method2"  # private repo (404 for visitors); uncomment once it is public
featured: true
draft: false
---

A research project at the sebis Chair at TUM. The idea is to reduce the energy of LLM inference by minimising the number of bit flips (the Hamming distance) between GEMM operands, tested on Qwen2.5-0.5B.

Three methods were built: a lossless reordering based on the travelling salesman problem (TSP), applied as an O(1) lookup; a bit-exact int8 Triton kernel; and a differentiable Hamming-distance regulariser for training.

The result was 85.6% fewer bit flips on structured data, 10% fewer on real activations, and 1.84% lower GPU power.
