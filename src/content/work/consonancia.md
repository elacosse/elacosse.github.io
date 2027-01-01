---
title: "ConsonâncIA"
description: "AI Alignment, Cognitive Maps, and the future of Digital Therapeutics—an immersive audiovisual installation presented at Metamersion: Healing Algorithms at the Champalimaud Foundation."
category: "dispatches"
publishedDate: "2025-06-25"
displayDate: "Jun 25, 2025"
yearLabel: "2024"
coverImage: "/img/consonancia/consonancia.png"
coverCaption: "ConsonâncIA — an immersive audiovisual work exploring AI-mediated human connection and self-reflection at Metamersion: Healing Algorithms (Champalimaud Foundation, Lisbon, May 2024)."
authors:
  - name: "Eric Lacosse"
    role: "Staff Research Scientist, Champalimaud Foundation"
    avatar: "/images/authors/eric.svg"
    bio: "Eric Lacosse is a Staff Research Scientist at the Champalimaud Foundation in Lisbon, working at the intersections of artificial intelligence, human and machine cognition, and neuroscience."
    links:
      - label: "GitHub"
        url: "https://github.com/elacosse"
      - label: "Substack"
        url: "https://elacosse.substack.com"
actions:
  - label: "Original on Substack"
    url: "https://elacosse.substack.com/p/consonancia"
---

## Introduction

What does the future of treating human health look like in a world where humans are not the only ones talking and deciding?

ConsonâncIA was an immersive audiovisual work that was hosted at Metamersion, an event that took place at the Champalimaud Foundation in Lisbon, Portugal, that sought to provide an answer to that question. The event combines perspectives from science, multimedia art, technology, and clinical healthcare to build immersive art-science exhibitions for the public and research community to experience. It has found its way to a third edition, growing from a small, improvised event to becoming an integral part of forming a wider initiative to establish the first Digital Therapeutics Center in Europe. For three days (May 17th – 19th, 2024), Metamersion ran to display prototype experiences and artworks inspired by ongoing research developed from the Neuroscience program of the Champalimaud Centre for the Unknown, exploring how work coming primarily from fundamental neurosciences could bridge to clinical applications as digital therapeutics, i.e., "software as medicine." These installations leaned heavily on methodology from generative AI, computational neuroscience, and other innovative technologies to generate new multimedia experiences. The public was also able to participate in immersive performance art, roundtable discussions, and multimedia concerts.

This year's Metamersion theme was "Healing Algorithms" and featured more installations than all previous years combined. What follows below are details about why and how the piece was conceptualized and what technical elements ultimately went into building it, from raw conceptualization to the elements that made up the experience displayed to the public.

## Conceptualization & the Alignment Triad

*Consonância* (Portuguese), or *consonance* (English), refers to a state of agreement or harmony between different elements in a system. ConsonâncIA, the complete installation from the software systems involved to the physical set design, was constructed to provide an immersive experience at the intersection of machine and human intelligence. All together, it encouraged visitors to imagine what form a healing experience of the future would take—that is, if machines could capture and mediate individual expressions of hurt or suffering, and ultimately work with them or a group to help alleviate and heal from it. The essence of the word *consonância* tries to capture how machine intelligence aligning with an individual's desire for their own well-being or self-care would facilitate a healing experience that could bring about better consonance between others and ultimately themselves, pointing to the careful, intentional ways we need to think about designing and deploying digital therapeutics.

Overall, the motivation for ConsonâncIA relates to themes of modern AI alignment research that have recently come into the spotlight. These themes bring to mind the need for AI systems that are in consonance with human values, their diverse ways of thinking, and perhaps most importantly, fostering connections with others mediated through real empathy and mutual understanding—a feature current AI systems will completely lack for the foreseeable future. Achieving these objectives could ultimately contribute to our individual and collective well-being, the underlying goal of serving digital therapeutics. Rather than seeing alignment objectives as a static relation between AI and human systems, we emphasize seeing AI—especially in the context of transformative technologies that administer digital therapeutics—serving an *interventionalist* role.

AI alignment, broadly speaking, refers to the challenge of ensuring how increasingly capable AI systems can be steered to become trusted, aligning with and respecting human values and goals. We, as architects of AI systems, need to solve the problem of how to create robust mechanisms for these systems to act beneficially, in accordance with our societal ethics and preferences at large—a collective good. ConsonâncIA takes a broader view of the objectives present in alignment research that typically focuses on an isolated set of goals of individual humans and machines; instead, we suggest that consideration of tractable goals defining alignment objectives between other humans (human–human) and ultimately the alignment defining one's values and goals internally (human–self) are equally important. Alignment objectives, particularly in the context of deploying digital therapeutics, would be better served if we adopt this more holistic view accommodating human–human and human–self aspects into the alignment problem at large.

The following figure provides the conceptual basis through which ConsonâncIA with its three distinct elements should be seen—agent, human, self—constituting what we refer to as an **alignment triad**. Each part of the immersive audiovisual work provided a distinct experience corresponding to one of these three elements, where the underlying interaction focus was between AI agent, human, or self.

<figure>
  <img src="/img/consonancia/triad.png" alt="Figure 1: Agent-Human-Self Alignment Triad" />
  <figcaption><strong>Figure 1 — Agent-Human-Self Alignment Triad.</strong> The conceptual framework for ConsonâncIA across three interconnected stages of experience: (1) Conversational Experience (Agent level), (2) Interactive Social Graph (Human level), and (3) Personalized Experience (Self level). This framework extends beyond the alignment problem that considers only the isolated relation of human to AI, emphasizing AI's potential to facilitate richer human experiences that reach into group interactions and how notions of self are understood.</figcaption>
</figure>

## Human–AI Agent

> "Memories lie slumbering within us for months and years, quietly proliferating, until they are woken by some trifle and in some strange way blind us to life."
>
> — W.G. Sebald (1944–2001), *The Rings of Saturn*

The initial task was to gather information from human participants at the installation with the intention of building a cognitive map of their unique experience with hurt if they chose to share it, respecting their autonomy and willingness to share information.<sup><a href="#fn-1">1</a></sup> How do we perform rich and accurate human cognitive mapping without relying on expensive and taxing neuroimaging or controlled behavioral experimentation? We use Conversational Language Agents (CLAs) to collect information from humans at scale. CLAs—also known as chatbots or dialogue systems—are AI systems designed to engage in human-like conversations, providing subjects with an experience modeled from natural interaction.

Conventional approaches, like surveys or forms, rely on highly constrained preconceptions of what information should be asked and remain limited for that reason. In understanding pain, for instance, most clinical studies have highly constrained notions of what qualities pain manifests. This is a major reason why pain is so difficult to examine and treat: the lack of clear, objective measures, its multifactorial nature holding both complex cognitive and physical components, and the subjective nature of describing pain all make it extremely difficult for clinicians to deal with patient symptoms appropriately.

This is where inspiration from research methodologies common within the humanities may enable new kinds of science to be conducted. Qualitative research methodology focuses on understanding human experience from the perspective of those who live it. The field of phenomenology, originally rooted in early 20th-century work following Edmund Husserl, focuses on exploring and describing people's lived experience as reported from their own perspective and words. Characteristic of these investigations is collecting data in naturalistic settings where participants engage in contexts of their everyday activities, rather than highly constrained laboratory environments.

Rule-based chatbots of the past could not generate the depth of conversation necessary to leverage phenomenological approaches; they quickly exhausted possible conversational flows. Newer machine learning methodology has dramatically changed our ability to design CLAs that rival human interviewing nuance: pre-trained Large Language Models (LLMs) based on large transformer architectures, refined via preference alignment techniques like Reinforcement Learning with Human Feedback (RLHF), enable open-ended conversations that adapt to human nuance.

CLAs are not limited to text, either. For ConsonâncIA, we incorporated Vision Language Models (VLMs) so participants could send images from their environment to the agent, alongside Speech-To-Text (STT) models so they could speak to it verbally.

<figure>
  <img src="/img/consonancia/agent.png" alt="Figure 2: AI Agent Experience" />
  <figcaption><strong>Figure 2 — The AI Agent Experience.</strong> Visitors signed up to access a CLA on their mobile devices via a messaging platform with integrated STT transcription and VLM image understanding. Tailored system prompts guided the conversation toward personal reflections on hurt or suffering, while a defined "gifting schedule" periodically passed conversation state through a generative image pipeline to return bespoke imagery to the participant.</figcaption>
</figure>

Advancements in generative AI have not only enhanced text generation, but also enabled generative image models such as DALL-E and Stable Diffusion. In this exploration, we created a novel form of conversational narrative that seamlessly integrated generative imagery into the dialogue. Images evoke strong emotional responses, adding a layer of complexity words alone cannot capture. Memories often surface when we encounter an image, inviting us to navigate between spaces of recollection and imagination. By incorporating bespoke imagery into a conversational narrative, a depth and meaning emerged that transcended words and elevated the ordinary mobile chat experience.

## Human–Human

> "No man is an island, entire of itself; every man is a piece of the continent, a part of the main."
>
> — John Donne (1572–1631), *Meditation #17 from Devotions upon Emergent Occasions*

Current AI systems do not experience anything remotely like the feelings and inner states a human does. They provide, at best, an illusion of care, empathy, and understanding. While it remains an interesting research question whether promoting such a naïve illusion could ultimately provide any good, we adopt a cautious and responsible view: feelings of empathy and understanding are best found and promoted between real human interactions.

Our relationship to technology should actively promote this idea—namely, that technological use should aid in finding empathy and understanding from one another. Over the last decade we have seen profound consequences when this is not considered an objective: social media platforms driven by engagement-optimizing algorithms unintentionally encourage dysfunctional behavior and filter bubbles. These recommender systems are misaligned with users and the collective good because they are built without any measure of well-being, optimizing solely for *individual* engagement.

The main idea of this stage of the installation was to systematically map the physical space of ongoing conversations with CLAs into a relational social space with the goal of facilitating empathy between individuals. Each conversation is represented as a multi-dimensional vector within the embedding space defined by a language model. Using cosine similarity, distances between conversations are computed and used to construct a live, interactive social graph.

<figure>
  <img src="/img/consonancia/cosine.png" alt="Figure 3: Embedding and Cosine Similarity Social Graph" />
  <figcaption><strong>Figure 3 — Dynamic Social Graph Pipeline.</strong> (A) User conversations collected by the CLA are passed through a transformer-based encoder to produce dense vector representations updated as the dialogue progresses. (B) Cosine similarity — <code>d_cos(C_i, C_j) = (C_i · C_j) / (||C_i||₂ ||C_j||₂)</code> — determines the angular closeness between conversations to link participants in a shared visual graph projected onto the exterior of the installation room, interactive via Microsoft Kinect pose-tracking.</figcaption>
</figure>

This installation stage emphasizes a hypothesized means for humans to authentically connect with each other and achieve mutual understanding through shared experiences mediated by AI's generative capabilities. By capturing and mapping individual expressions of hurt without exposing private identities, the system bridges those experiences across people into ensembles where they feel understood and supported. AI system builders must acknowledge that interpersonal interactions profoundly shape our growth, emotional stability, and individuality: how we think and behave is shaped primarily by whom we interact with.

## Human–Self

> "So you think, do you, it is only houses that are built? I am continually building myself and building you, and you are doing the same, inversely."
>
> — Luigi Pirandello (1867–1936), *One, No One, and One Hundred Thousand*

In psychotherapy, therapists guide clients to explore their own cognitive maps, confront internal conflicts or dissonances, and work toward integrating different aspects of themselves into a more coherent and aligned sense of identity and meaning. This process often starts with recognizing an internal conflict defined by two states in tension: (1) the current dysfunctional state, and (2) an idealized functional state free from those patterns. Therapy tries to reconcile these two states through acceptance, self-exploration, reflection, and gradual change—constituting an internal *self-alignment*. Aligning AI with humans is significantly more complex than often assumed precisely because humans themselves are not internally coherent or governed by a single value system.

<figure>
  <img src="/img/consonancia/self.png" alt="Figure 4: Overview of the personalized audio-visual experience generation process" />
  <figcaption><strong>Figure 4 — Personalized Audio-Visual Experience Pipeline.</strong> (A) User selection from the conversation graph, extracting conversation text to synthesize an introductory instruction narrative, contrasting spatial audio samples, and a closing audio-visual narrative. (B) Spatial audio positioning tracked in 3D space relative to the participant's movement in the room. (C) The ambiguous circular audio-visual projection derived from the participant's earlier conversation.</figcaption>
</figure>

Here, we explored what an experience would look like if an AI could aid toward this type of self-alignment. This stage began by selecting a participant from the social graph and sending them an invitation via text message to enter the enclosed inner room. From their earlier conversation with the CLA, a series of personalized narratives was synthesized to form the audio-visual components of the inner-room experience.

Upon entering, the participant was handed noise-canceling headphones and heard personalized spoken instructions explaining that a spatial audio experience—synchronized with moving room lights—would follow, after which they would sit in an armchair for a meditative audio-visual reflection.<sup><a href="#fn-2">2</a></sup> An overhead infrared camera performed real-time position tracking, feeding coordinates into the spatial audio engine. Two contrasting audio samples played simultaneously from different spatial locations in the room; walking toward the chosen sample triggered the next pair until the sequence concluded. Finally, seated in the armchair, the participant watched a personalized audio-visual sequence projected onto a large suspended circular screen, combining real-time Stable Diffusion visuals with an artistic narrative ambiguously drawn from their earlier dialogue.

The two simultaneous audio samples represented different narrative paths or perspectives derived from facets of the participant's conversation. Although intentionally ambiguous, the experience sought to surface unconscious preferences, challenge habitual framing of a memory, or reveal internal dissonance—acting as a catalyst for introspection and self-alignment.

ConsonâncIA expands on traditional AI alignment objectives by bringing human–human and human–self alignment into the frame. To our knowledge, it was the first demonstration of how private individual participation could collectively mediate a shared representation among people inhabiting the same physical space, offering a glimpse of next-generation digital therapeutics that reach beyond isolated mobile apps.

## Credits

ConsonâncIA would not have been possible without a team: **Filipe Mendes** — lead audio-visual design and construction; **Lydia Neto** — room design and construction; **Cláudia Ribeiro** — Unity design; **Nico Espinoza** — MSP/Max spatial audio sound design; **Rui Rodrigues** — audio-visual experience sound design.

## Notes

<ol class="text-sm text-ink-secondary space-y-4">
  <li id="fn-1">
    <strong>Cognitive Maps &amp; Representational Alignment:</strong> Neuroscientists and psychologists have shown that humans and animals create <em>cognitive maps</em>—internal representations of their environments that organize previous experiences to support flexible spatial navigation. First proposed in the 1940s by Edward Tolman and later grounded in the Nobel Prize–winning discovery of spatially modulated cells in the hippocampus and entorhinal cortex, cognitive maps are now understood to extend into non-spatial domains including sound, time, concept formation, and social information. In AI alignment, this connects directly to <em>representational alignment</em>: measuring and shaping shared internal representations between biological and artificial systems so machines can better understand human experience and support long-term adherence in digital therapeutics.
  </li>
  <li id="fn-2">
    <strong>Spatial Audio:</strong> Spatial audio in headphones creates a 3D sound field mimicking how we perceive sound in physical space, allowing listeners to localize audio sources dynamically as they move through the room.
  </li>
</ol>
