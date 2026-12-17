---
title: "Maintenance Chatbot: multi-agent AI for preventive maintenance"
summary: "An LLM multi-agent system for troubleshooting and preventive-maintenance plan optimisation, built on digital ticket data and technical PDF documents."
area: language
tags: ["LangGraph", "AWS Bedrock", "Aurora PostgreSQL", "VisionRAG (ColQwen2)", "Text-to-SQL", "Prompt caching"]
org: "Digital Production Lab, MAN Truck & Bus SE"
logos: [man]
start: "2026-04"
end: "2026-09"
featured: true
draft: false
---

My master's thesis, "Multi-Agent AI System for Preventive Maintenance Plan Optimization", written at the Digital Production Lab of MAN Truck & Bus SE in Munich and graded 1.0.

The Maintenance Chatbot is an LLM multi-agent system for troubleshooting and for optimising preventive-maintenance plans. It draws on two sources: digital ticket data and technical PDF documents. It is built with LangGraph on AWS Bedrock, with Aurora PostgreSQL, Text-to-SQL, VisionRAG retrieval using ColQwen2, and prompt caching.

Two parts go beyond question answering: a self-evolving ticket-matching workflow that improves from expert feedback, and an automated failure categoriser based on ISO 14224. The proof of concept was completed and presented at the MAN Analytics Alliance Meetup in July 2026.
