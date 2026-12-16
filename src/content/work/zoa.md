---
title: "Zoa: A Reflective Thinking Companion"
description: "A cross-platform reflective thinking companion for working through creative blocks, competing pulls, or half-formed ideas using structured questioning practices rather than advice or predictions."
category: "product"
publishedDate: "2026-11-19"
displayDate: "Nov 19, 2026"
yearLabel: "ongoing"
coverImage: "/images/covers/zoa.svg"
coverCaption: "Four structured facilitation practices for working through creative blocks, competing pulls, and half-formed ideas."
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

**Zoa** is a cross-platform reflective thinking companion built to help you work through something you cannot yet see clearly—a creative block, a tension between competing pulls, or a half-formed idea.

Zoa is not an oracle or an advisor. It does not predict outcomes, diagnose, or decide for you. Instead, it guides a conversation using an established questioning practice—keeping interpretation sitter-led and preserving your own language and card names so that what things mean and what you do next remain entirely yours.

## 1. Practices

Each practice is packaged as a data-only system bundle (`assets/systems/`) with its own persona, facilitation guidance, and cited sources:

| Practice | Use it when | Draws on |
| --- | --- | --- |
| **Blake Tarot** | You're caught between two pulls and want a mirror for them | Ed Buryn's *William Blake Tarot*; Blake's contraries and Four Zoas. Cards serve as prompts for reflection, not fortune-telling. |
| **Oblique Strategies** | Your creative work is stuck | Eno and Schmidt's deck: draw one constraint, then design a 10–15 minute experiment around it. |
| **General Brainstorm** | You want to explore without a fixed goal | Stanley and Lehman's stepping stones, Johnson's slow hunches and adjacent possible, Koestler's bisociation. |
| **Thinking at the Edge** | You sense something you can't yet put into words | Gendlin's Thinking at the Edge and Focusing, and Petitmengin's micro-phenomenological interview. |

## 2. Multimodal Reflection & Architecture

You can work with Zoa in text, speak aloud, or share photos of physical cards directly in a session, with per-sitter settings and sitter-led interpretation rules woven into the facilitation loop.

Under the hood, a Python FastAPI backend owns prompt composition, session flow, and OpenAI text and voice requests driven by the modular practice bundles. A manifest-driven Expo client delivers a unified experience across iOS, Android, and web, with Supabase handling authentication and PostgreSQL storage.
