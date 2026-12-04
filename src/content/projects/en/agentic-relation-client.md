---
title: Agentic architecture for customer relations
summary: A LangGraph multi-agent system that classifies customer requests, routes them to the specialised agent and runs a workflow tailored to each business domain.
context: Caisse de Dépôt et de Gestion
period: 2025 – Present
tags: [LangGraph, LLMs, Qwen, MCP, XLM-RoBERTa, FastAPI, WebSocket, vLLM, Langfuse, Docker]
featured: true
order: 1
---

## Architecture

Built a multi-agent system with LangGraph that classifies requests, routes them to the specialised agent and runs workflows tailored to each business domain.

## Classification and orchestration

Initially fine-tuned XLM-RoBERTa for request classification, then moved to an LLM-based approach. Designed graphs of specialised nodes following each processing workflow.

## Deployment and observability

Integrated the agents into a Python application with FastAPI and WebSocket, served LLMs with vLLM and traced executions with Langfuse. Containerised with Docker.
