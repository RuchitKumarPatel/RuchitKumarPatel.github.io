---
title: "Deep e-prop: online credit assignment in deep recurrent networks"
summary: "Testing e-prop and its deep extension as a biologically plausible alternative to BPTT for training multi-layer leaky-tanh recurrent networks."
area: efficient
tags: ["PyTorch", "RNNs"]
org: "TUM NeuroAI & ML for Neuroscience"
logos: [tum]
start: "2026-04"
end: "2026-06"
repo: "https://github.com/simonpeter02/e-prop-in-deep-networks"
featured: false
draft: false
---

Backpropagation through time (BPTT) is the standard way to train recurrent networks, but it is not biologically plausible. E-prop replaces it with eligibility traces that can be computed online. In this group project we implemented e-prop and its deep extension for multi-layer leaky-tanh RNNs and asked how much credit flows through the temporal and the cross-layer paths.

Single-layer e-prop was first checked against BPTT on a cue-accumulation task. Deep e-prop was then compared with targeted trace ablations, a random-reservoir control and a BPTT ground truth on a hierarchical "classify-then-count" task that needs credit assignment through both depth and time. Ablations over 8 seeds showed that the temporal trace carries about 93% of the cross-layer credit.

## What's in the repo

- `learning_rules/`: BPTT, single-layer e-prop, deep e-prop with its ablations, and an RTRL reference
- `tasks/` and `models/`: the benchmark tasks and the leaky-tanh RNNs
- `experiments/` and `notebooks/main_results.ipynb`: the experiment scripts and the notebook that reproduces the figures
