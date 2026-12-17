---
title: "FireGPT for rapid emergency response"
summary: "An offline RAG assistant for wildfire and emergency response, running a 4-bit-quantised Llama 2 7B with safety validation and source citations."
area: language
tags: ["Python", "LLaMA-2-7B (4-bit)", "llama.cpp", "LangChain", "FAISS", "Sentence Transformers", "Flask", "Leaflet", "Docker"]
org: "TUM Applied Machine Intelligence Lab & Airbus"
logos: [tum, airbus]
start: "2025-05"
end: "2025-07"
repo: "https://github.com/RuchitKumarPatel/FireGPT-Group3-AMI"
featured: true
draft: false
---

Firefighting doctrine and operational guides are long and hard to search during an incident. FireGPT, built in the TUM Applied Machine Intelligence Lab with Airbus, lets firefighters and emergency coordinators describe a situation or ask a question in a chat interface and get a short, safety-first action plan grounded in that documentation. It runs fully offline.

The backend is a five-stage retrieval-augmented generation (RAG) pipeline in Flask and LangChain, with safety validation and source citations. Firefighting documents are split into chunks, embedded with the all-MiniLM-L6-v2 sentence-transformer and stored in a FAISS vector index. Retrieved passages go to a 4-bit-quantised Llama 2 7B chat model running locally through llama.cpp, which needs 75% less memory than the unquantised model, and the model can be switched between local GGUF files at runtime. The web UI combines chat with a Leaflet map for mission planning, and the app runs with Docker, Conda or a Python virtual environment.

## What's in the repo

- `FireGPT/app.py`: the Flask server and RAG chain
- `FireGPT/wildfire_docs/` and `FireGPT/faiss_index/`: the knowledge base and its prebuilt vector index
- `FireGPT/local_models/`: the bundled embedding model
- `FireGPT/static/`: the web front end
