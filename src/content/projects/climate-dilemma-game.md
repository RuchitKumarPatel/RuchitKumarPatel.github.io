---
title: "Climate prisoner's dilemma: Munich edition"
summary: "A multiplayer browser game in which 2 to 7 players take on Munich residents' roles and face climate decisions that shape a shared city state."
area: language
tags: ["JavaScript", "React", "Firebase", "Vite", "Tailwind CSS", "Vitest"]
repo: "https://github.com/RuchitKumarPatel/ClimateSense/tree/dev1"
start: "2026-05"
featured: false
draft: true
---

A civic discussion game built around real Munich climate decisions such as speed limits, parking versus trees, building renovation, solar PV adoption and heating replacement. Each player picks a character (politician, business owner, older resident, student or renter) and, over 10 rounds, chooses between options framed for that role. Every choice moves a shared city state along five axes: air quality, urban heat, public trust, city budget and CO2 trajectory.

The game runs on two screens: a host view for a projector and a phone view for each player, who joins with a room code or QR code. Live multiplayer state is synced through Firebase Realtime Database, with transactions guarding writes such as character claims and round resolution. Game logic lives in a pure, dependency-free core (engine, state machine, impact calculator) that is tested with Vitest, separate from the scenario content and the React UI.
