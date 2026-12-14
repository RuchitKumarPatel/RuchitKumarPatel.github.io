---
title: "FinDepot: agentic AI for securities account opening and servicing"
summary: "A prototype in which a personal AI agent opens and services a securities account, with every binding step confirmed in the EUDI Wallet."
area: language
tags: ["LangGraph", "FastAPI", "MCP", "A2A", "SD-JWT", "EUDI Wallet"]
org: "Independent learning project"
start: "2026-10"
ongoing: true
featured: false
draft: false
---

FinDepot is a prototype for agentic commerce in financial distribution. A personal AI agent opens and services a securities account on the user's behalf, and every binding step is confirmed by the user in the EUDI Wallet.

Decisions come from a versioned rulebook, not from the LLM. Access follows a zero-trust model with signed mandates and SD-JWT, and the system guards against prompt injection and unsupported claims.

## Stack

- LangGraph: an orchestrator plus product-RAG, onboarding, servicing and case-review agents
- FastAPI, an MCP server and A2A
