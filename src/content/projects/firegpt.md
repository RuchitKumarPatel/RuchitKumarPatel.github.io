---
title: "FireGPT: wildfire response assistant"
summary: "A chat assistant for firefighters and response coordinators that answers questions from firefighting documents using a locally run LLM and RAG."
area: language
tags: ["Python", "Flask", "LangChain", "FAISS", "llama.cpp", "Sentence Transformers", "Leaflet", "Docker"]
repo: "https://github.com/RuchitKumarPatel/FireGPT-Group3-AMI"
year: 2025
featured: true
draft: false
---

Firefighting doctrine and operational guides are long and hard to search during an incident. FireGPT lets firefighters and emergency coordinators describe a situation or ask a question in a chat interface and get a short, safety-first action plan grounded in that documentation.

The backend is a retrieval-augmented generation (RAG) pipeline in Flask and LangChain. Firefighting documents are split into chunks, embedded with the all-MiniLM-L6-v2 sentence-transformer and stored in a FAISS vector index. Retrieved passages are passed to a Llama 2 7B chat model running locally through llama.cpp, so no external API is needed, and the model can be switched between local GGUF files at runtime. The browser front end includes a chat view, file uploads and a Leaflet map, and the app can be run with Docker, Conda or a Python virtual environment.

## What's in the repo

- `FireGPT/app.py`: the Flask server and RAG chain
- `FireGPT/wildfire_docs/` and `FireGPT/faiss_index/`: the knowledge base and its prebuilt vector index
- `FireGPT/local_models/`: the bundled embedding model
- `FireGPT/static/`: the web front end
