---
title: "Talos: Personal Agent Service for Obsidian & Telegram"
description: "A self-hosted personal agent service connecting Telegram conversations to a local Obsidian vault, with per-channel instructions, skills, dreaming memory consolidation, and integrations for Granola, Zotero, and Apple Health."
category: "product"
publishedDate: "2026-11-20"
displayDate: "Nov 20, 2026"
yearLabel: "ongoing"
coverImage: "/images/covers/talos.svg"
coverCaption: "Channel-scoped agents bridging Telegram topics, local Obsidian notes, and external context streams."
authors:
  - name: "Eric Lacosse"
    role: "Staff Research Scientist, Champalimaud Foundation"
    avatar: "/images/authors/eric.svg"
    bio: "Eric Lacosse is a Staff Research Scientist at the Champalimaud Foundation in Lisbon, working at the intersection of artificial intelligence, human cognition, and interactive software."
    links:
      - label: "GitHub"
        url: "https://github.com/elacosse"
      - label: "Substack"
        url: "https://elacosse.substack.com"
---

**Talos** is a self-hosted personal AI agent service for individual power users that connects Telegram conversations directly to a local Obsidian vault. Rather than locking personal context inside a single cloud chat interface, Talos treats your Markdown vault as the source of truth—allowing specialized agents to read and edit notes, search prior conversations, and pull in structured context from daily tools.

## 1. Channel-Scoped Agents & Memory

Talos runs as an outbound-only Python daemon (`talos serve`) that routes Telegram messages—via forum topics or dedicated private bots—to independent channels. Each channel maintains its own persona, instructions (`SYSTEM.md`), enabled skills, folder exclusions, and Markdown memory.

* **Multimodal Input**: Voice messages are transcribed automatically (via OpenAI or local `faster-whisper`), and photos are saved to the vault attachment directory and passed to vision-capable models.
* **Offline "Dreaming" Consolidation**: Long-term Obsidian Markdown memory is periodically consolidated offline, distilling noisy day-to-day conversations into clean, inspectable notes.
* **Searchable Traces**: All chat history and per-turn execution traces live locally in SQLite. Starting a fresh context with `/new` keeps turns lightweight while leaving earlier conversations searchable.

## 2. Integrations & Context Streams

Beyond direct vault tools, Talos polls and ingests external personal data streams into plain Markdown:

* **Granola**: Imports meeting notes and transcripts, saving structured Markdown notes with collapsed transcripts.
* **Zotero**: Syncs research libraries into dedicated channels to assist with reviewing papers and PDFs.
* **Apple Health**: Syncs Apple Health exports from iOS over loopback-only HTTP companions (typically behind Tailscale) alongside private health and observability dashboards.

## 3. Architecture & Local-First Backends

Talos routes each channel through either OpenAI or a local OpenAI-compatible inference server (via the `pi` runtime) and runs continuously on local hardware such as a DGX Spark. Vault tools operate strictly on vault-relative paths, enforce ignore and exclusion rules, and protect channel, skill, and prompt configuration files from agent writes—backed by a synthetic model-evaluation suite for testing local model accuracy and latency.
