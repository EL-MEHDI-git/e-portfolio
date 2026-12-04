---
title: Architecture agentique pour la relation client
summary: Système multi-agents avec LangGraph qui classifie les demandes clients, les route vers l'agent spécialisé et applique un workflow adapté à chaque domaine métier.
context: Caisse de Dépôt et de Gestion
period: 2025 – Présent
tags: [LangGraph, LLMs, Qwen, MCP, XLM-RoBERTa, FastAPI, WebSocket, vLLM, Langfuse, Docker]
featured: true
order: 1
---

## Architecture

Développement d'un système multi-agents avec LangGraph, intégrant la classification des demandes, leur routage vers l'agent spécialisé et des workflows adaptés à chaque domaine métier.

## Classification et orchestration

Fine-tuning initial de XLM-RoBERTa pour la classification des demandes, puis évolution vers une approche basée sur les LLM. Conception de graphes composés de nœuds spécialisés selon les processus de traitement.

## Déploiement et observabilité

Intégration des agents dans une application Python avec FastAPI et WebSocket, déploiement des LLM via vLLM et suivi des exécutions avec Langfuse. Conteneurisation avec Docker.
