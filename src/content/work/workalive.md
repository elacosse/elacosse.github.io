---
title: "WorkAlive: Voice Facilitator for Work as Meditation"
description: "An invitation-only voice facilitator web app for doing a stretch of work as a meditation—guiding you aloud through Open, Seed, Grow, Harvest, and Close to stay with resistance rather than escape it."
category: "product"
publishedDate: "2026-11-18"
displayDate: "Nov 18, 2026"
yearLabel: "ongoing"
coverImage: "/images/covers/workalive.svg"
coverCaption: "Five-stage voice-guided work sessions built around presence, deliberate boundaries, and Karma Yoga."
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

**WorkAlive** is an invitation-only voice facilitator web app for doing a stretch of work as a meditation. Grounded in Pavel Chvykov's [*Work as Meditation*](https://www.pchvykov.com/post/work-as-meditation) and the principles of Karma Yoga, it restores the full arc of a work session rather than dropping you straight into the middle.

Most of us sit down in whatever room and mood we happen to be carrying, push through a task, and jump immediately to the next thing. WorkAlive gives a single session a deliberate beginning, middle, and end—helping you stay with resistance rather than escape it.

## 1. Five Stages of a Session

Tap the orb, and the facilitator walks you aloud through five stages:

| Stage | What happens |
| --- | --- |
| **Open** | You agree on the session length (10 minutes or more) and make one deliberate change to your workspace. |
| **Seed** | You name the task and find one true thing in it you can want, setting the tone you start in. |
| **Grow** | You work while the facilitator stays quiet unless spoken to—checking in briefly early on, offering a one-minute pause halfway, and giving a three-minute warning near the end. |
| **Harvest** | You reflect out loud on what you finished, and then on what changed in *you*. |
| **Close** | You put your tools away, say goodbye, and end the session cleanly. |

## 2. Design Commitments

Difficulty is treated as the material of the session rather than a problem to soothe away:

* **One question, then silence**: The facilitator asks a single plain question and waits, letting your answer determine where the conversation goes—with gentle silence re-checks and a muted typing-to-voice box when you can't speak aloud.
* **Discomfort stays intact**: Turning to a warm voice can be as effective an escape as opening another tab. Rather than solving the task or reassuring you, WorkAlive names what you are moving away from and sends you back to the work with it still present.
* **Spoken boundaries**: Saying the opening commitment and the harvest out loud keeps the stage awake and gives every stretch of work a clean exit.

## 3. Architecture

A Python backend pairs a token and user-management server (handling Clerk sign-in, waitlist and invite codes, credit accounting, and PostgreSQL storage) with a LiveKit Agents worker driving OpenAI's Realtime voice model (`gpt-realtime-2`) through stage-gated intention prompts. A self-hosted LiveKit server streams audio to a React/Vite frontend featuring a reactive orb face, stage progress, and muted text input—deployable behind Caddy on a single machine.
