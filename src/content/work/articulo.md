---
title: "Articulo: Native iPad Canvas with AI Sketching Partners"
description: "An iPad drawing and painting app for Apple Pencil artists that pairs a native Metal canvas and event-sourced stroke history with optional AI sketching, rendering, relighting, and depth-map partners."
category: "product"
publishedDate: "2026-12-10"
displayDate: "Dec 10, 2026"
yearLabel: "ongoing"
coverImage: "/images/covers/articulo.svg"
coverCaption: "Native Metal painting canvas paired with event-sourced stroke history and optional AI sketching partners."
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

**Articulo** is an iPad-only drawing and painting app for Apple Pencil artists that pairs a responsive, native Metal painting canvas with optional AI sketching and image-generation partners. Rather than replacing the hand with a text box, Articulo keeps the canvas and the artist's strokes at the center—treating AI as a turn-taking collaborator that responds to what you actually draw.

## 1. Native Metal Canvas & Event-Sourced History

A SwiftUI shell hosts a GPU-accelerated Metal canvas (`CanvasView` and `BrushEngine`) engineered for low-latency Apple Pencil input and expressive stroke curves.

Under the hood, the entire workspace is backed by an append-only event log (`DocumentModel`). Every brushstroke, layer change, and AI contribution is recorded as a discrete event—making the full creative history cleanly undoable, replayable, and inspectable without destructive flattening.

## 2. Optional AI Partners

AI capabilities sit cleanly on top of the core painting engine as modular, opt-in packages:

* **Drawing Partner (`PartnerKit`)**: Live, hand-drawn sketch refinement over OpenAI-compatible endpoints—responding directly to partial sketches on the canvas so artist and model can trade turns.
* **Nano Banana Studio (`NanoBananaKit`)**: Gemini-powered visual transformations built directly into the layer workflow, including sketch refinement, full rendering, subject cutouts, relighting, and depth map generation.

## 3. Interaction Logging & Creative Dynamics

Articulo also supports opt-in, on-device interaction logging (`InteractionLog` and `ModelLog`). By capturing stroke trajectories alongside model turns locally, the app doubles as an instrument for studying how artists and generative models co-evolve a drawing—bridging studio craft with research into human-AI creative collaboration.
