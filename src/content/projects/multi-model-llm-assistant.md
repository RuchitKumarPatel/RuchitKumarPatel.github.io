---
title: "Multi-model LLM assistant in Flask"
summary: "A Flask web app that sends a customer inquiry to Llama, Granite or Mistral models on IBM watsonx and returns a structured JSON analysis."
area: language
tags: ["Python", "Flask", "LangChain", "IBM watsonx.ai", "Pydantic"]
repo: "https://github.com/RuchitKumarPatel/Agentic_AI_Flask_Web_implementation"
start: "2025-08"
featured: false
draft: false
---

A small web app for comparing large language models on the same customer-support task. The user types a message and picks a model; the Flask backend sends it to that model on IBM watsonx.ai and returns the answer along with the response time.

Each model (Llama 3.2 11B Vision Instruct, IBM Granite 3 8B Instruct and Mistral Large) gets its own prompt template in its native chat format, built with LangChain. A Pydantic schema and JSON output parser make every model return the same structure: a summary of the message, a sentiment score, an inquiry category and a recommended action for the support agent.
