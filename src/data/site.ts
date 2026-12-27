export type CategoryId = 'product' | 'research' | 'artcade' | 'dispatches';

export const CATEGORY_META: Record<
  CategoryId,
  {
    label: string;
    badge: string;
    badgeClass: string;
    tabActiveClass: string;
    tabIdleClass: string;
  }
> = {
  product: {
    label: 'product',
    badge: 'product',
    badgeClass: 'bg-[#003399] text-white border-[#003399]',
    tabActiveClass: 'bg-[#003399] text-white font-medium',
    tabIdleClass: 'text-ink-muted hover:bg-[#003399] hover:text-white',
  },
  research: {
    label: 'research',
    badge: 'research',
    badgeClass: 'bg-[#0055ff] text-white border-[#0055ff]',
    tabActiveClass: 'bg-[#0055ff] text-white font-medium',
    tabIdleClass: 'text-ink-muted hover:bg-[#0055ff] hover:text-white',
  },
  artcade: {
    label: 'ar(t)cade',
    badge: 'ar(t)cade',
    badgeClass: 'bg-[#dbeafe] text-[#0038a8] border-[#bfdbfe]',
    tabActiveClass: 'bg-[#dbeafe] text-[#0038a8] font-medium ring-1 ring-inset ring-[#93c5fd]',
    tabIdleClass: 'text-ink-muted hover:bg-[#dbeafe] hover:text-[#0038a8]',
  },
  dispatches: {
    label: 'dispatches',
    badge: 'dispatches',
    badgeClass: 'bg-paper-card text-ink border-line',
    tabActiveClass: 'bg-paper-card text-ink font-medium ring-1 ring-inset ring-line',
    tabIdleClass: 'text-ink-muted hover:bg-paper-card hover:text-ink',
  },
};

export type FilterTabId = 'all' | CategoryId;

export const FILTER_TABS: Array<{ id: FilterTabId; label: string }> = [
  { id: 'all', label: 'all' },
  { id: 'product', label: 'product' },
  { id: 'research', label: 'research' },
  { id: 'artcade', label: 'ar(t)cade' },
  { id: 'dispatches', label: 'dispatches' },
];

export const SITE = {
  name: 'Eric Lacosse',
  wordmark: 'eric lacosse',
  tagline: 'Cognitive Human-AI Engineering',
  description:
    'Eric Lacosse — Staff Research Scientist at the Champalimaud Foundation building AI products, cognitive research, prototypes, and interactive art.',
  url: 'https://ericlacosse.com',
  substack: 'https://elacosse.substack.com',
};

export const ERIC_AUTHOR = {
  name: 'Eric Lacosse',
  role: 'Staff Research Scientist, Champalimaud Foundation',
  avatar: '/images/authors/eric.svg',
  bio: 'Eric Lacosse is a Staff Research Scientist at the Champalimaud Foundation in Lisbon, working at the intersection of artificial intelligence, human cognition, and interactive software.',
  links: [
    { label: 'GitHub', url: 'https://github.com/elacosse' },
    { label: 'Substack', url: 'https://elacosse.substack.com' },
    { label: 'Google Scholar', url: 'https://scholar.google.com/citations?user=zDSW_voAAAAJ&hl=en' },
  ],
};

export interface ContactLink {
  name: string;
  handle: string;
  href: string;
  external?: boolean;
}

export const CONTACT_LINKS: ContactLink[] = [
  {
    name: 'Email',
    handle: 'eric.lacosse@research.fchampalimaud.org',
    href: 'mailto:eric.lacosse@research.fchampalimaud.org',
    external: false,
  },
  { name: 'GitHub', handle: 'github.com/elacosse', href: 'https://github.com/elacosse', external: true },
  { name: 'Substack', handle: 'elacosse.substack.com', href: 'https://elacosse.substack.com', external: true },
  { name: 'X', handle: '@sansplot', href: 'https://x.com/sansplot', external: true },
  { name: 'LinkedIn', handle: 'linkedin.com/in/elacosse', href: 'https://www.linkedin.com/in/elacosse/', external: true },
  {
    name: 'Google Scholar',
    handle: 'scholar.google.com',
    href: 'https://scholar.google.com/citations?user=zDSW_voAAAAJ&hl=en',
    external: true,
  },
  { name: 'Are.na', handle: 'are.na/eric-lacosse', href: 'https://www.are.na/eric-lacosse/channels', external: true },
];

export interface ExternalFeedItem {
  id: string;
  title: string;
  description: string;
  category: CategoryId;
  publishedDate: string;
  yearLabel: string;
  image?: string;
  imageAlt?: string;
  href?: string;
  linkLabel?: string;
  extraLinks?: Array<{ label: string; href: string }>;
}

export const EXTERNAL_WORK: ExternalFeedItem[] = [
  {
    id: 'articulo',
    title: 'Articulo — An AI Drawing Partner for iPad',
    description:
      'A Metal-powered iPad drawing studio for Apple Pencil where an AI partner sketches alongside you.',
    category: 'product',
    publishedDate: '2027-01-02',
    yearLabel: 'ongoing',
    image: '/img/articulo/wave.png',
    imageAlt: 'Blue-ink sketch of a teacup sailboat riding a breaking wave, drawn in Articulo',
    href: 'https://articulo.space',
    linkLabel: 'articulo.space',
  },
  {
    id: 'workalive',
    title: 'WorkAlive - An AI facilitator for work as meditation.',
    description:
      'A voice-led AI facilitator that turns everyday tasks into a meditative practice—guiding you aloud through structured sessions to begin with intention, stay present with your work, and cultivate the skill of bringing greater joy to what you do.',
    category: 'product',
    publishedDate: '2027-01-01',
    yearLabel: 'ongoing',
    image: '/img/workalive/ios-session.png',
    imageAlt: 'WorkAlive iOS live session showing the Constellation Bloom orb, stage progress arc, timer, and voice controls',
    href: 'https://workalive.space',
    linkLabel: 'workalive.space',
  },
  {
    id: 'talos',
    title: 'Talos — My Custom Sovereign Personal AI Agent',
    description:
      'A single-user, self-hosted personal agent daemon connecting Telegram to an Obsidian vault and local SQLite database—with fenced channels, plain-text Markdown memory, full execution traces, and support for local models alongside cloud APIs.',
    category: 'product',
    publishedDate: '2026-12-30',
    yearLabel: 'ongoing',
    href: 'https://github.com/elacosse/talos-pub',
    linkLabel: 'github.com/elacosse/talos-pub',
  },
  {
    id: 'workalive',
    title: 'WorkAlive — AI Voice Guide for Focused, Mindful Work',
    description:
      'An AI voice guide for focused, mindful work—guiding you aloud through a structured work session to get started, stay with resistance, and find more enjoyment in what you do.',
    category: 'product',
    publishedDate: '2026-11-20',
    yearLabel: 'ongoing',
    href: 'https://workalive.space',
    linkLabel: 'workalive.space',
  },
  {
    id: 'cognitive-communication-interface',
    title: 'Cognitive Communication Interface',
    description:
      'Adapting pretrained language models as communication aids for patients with ALS, aphasia, or dysarthria. Using eye-tracking, egocentric video, and representation engineering, we investigate "cognitive steering"—guiding personalized AI personas to align with human intent and communicate on behalf of the user.',
    category: 'research',
    publishedDate: '2026-10-13',
    yearLabel: '2026',
    image: '/img/CCI/aac.png',
    href: 'https://arxiv.org/abs/2610.19177',
    linkLabel: 'Lacosse et al., Multi-System Cognitive Steering for Generative Communication (CHI 2026 Workshop)',
    extraLinks: [{ label: 'Video Demo', href: 'https://youtu.be/hLwuvXr1QGw' }],
  },
  {
    id: 'cognitive-mechanistic-interpretability',
    title: 'Cognitive Mechanistic Interpretability',
    description:
      'Using mechanistic interpretability to study how distinct cognitive behaviors are identifiable and separable inside language models. Opens the door to "cognitive alignment," where models can be steered to think more like humans for collaboration or productively disaligned to foster creativity.',
    category: 'research',
    publishedDate: '2026-03-01',
    yearLabel: 'ongoing',
    image: '/img/cmi/traj_latent_space.png',
    href: 'https://arxiv.org/pdf/2603.01822',
    linkLabel: 'Lacosse et al., Emerging Human-like Strategies for Semantic Memory Foraging in LLMs (NeurIPS 2025 MechInterp)',
  },
  {
    id: 'cognitive-synergies',
    title: 'Cognitive Synergies',
    description:
      'Engineering AI not to replace core human cognitive functions, but to serve as cognitively-aware thought partners that track and amplify human performance during collaborative active memory search and creative exploration. (w/ Mariana Duarte, Peter Todd, Graham Todd, and Daniel McNamee)',
    category: 'research',
    publishedDate: '2026-12-21',
    yearLabel: '2026',
    image: '/img/cogsyn/figure1.png',
    href: 'https://www.pnas.org/doi/10.1073/pnas.2521811123',
    linkLabel: 'Lacosse et al., AI models can predict and collaboratively modulate human memory search (PNAS 2026)',
  },
  {
    id: 'palimpsest',
    title: 'Palimpsest',
    description:
      'An interactive installation presenting a dialogue between participants and a synthetic intelligence mediated through image exchange—exploring how generative models can understand user desires and augment human creativity.',
    category: 'artcade',
    publishedDate: '2024-10-01',
    yearLabel: '2024',
    image: '/img/palimpsest/1.png',
    href: 'https://youtu.be/aGPPA5kwjrI',
    linkLabel: 'Watch Example Video',
  },
  {
    id: 'cf-data-workshop',
    title: 'Addressing Data Challenges for Next-Gen Digital Therapeutics',
    description:
      'A two-day workshop co-organized at the Champalimaud Foundation shaping data collection and processing paradigms for digital therapeutics—spanning Large Health Models, generative AI patient-caregiver interfaces, surgical digital twins, and privacy-enhancing technologies. (w/ Alexander Loktyushin and João Santinha)',
    category: 'research',
    publishedDate: '2024-09-01',
    yearLabel: '2024',
    image: '/img/cf-data-workshop/schedule.png',
    imageAlt: 'Addressing Data Challenges for Next-Gen Digital Therapeutics workshop schedule',
    href: 'https://sites.google.com/research.fchampalimaud.org/cf-data-workshop-schedule/home',
    linkLabel: 'View Workshop Site',
  },
  {
    id: 'latent-space-1',
    title: 'Latent Space I',
    description:
      'An art installation using an AI simulating Alan Watts to converse with visitors about their dreams and aspirations, transforming those conversations into a personalized virtual reality experience with dream-like visuals, poetic narration, and generative music. (w/ Mainen Lab and Mots)',
    category: 'artcade',
    publishedDate: '2023-10-01',
    yearLabel: '2023',
    image: '/img/ls1/1.jpg',
    href: 'https://youtu.be/Fa3UvuxguCY',
    linkLabel: 'Watch Example Video',
  },
  {
    id: 'predicting-intelligence-fmri',
    title: 'Predicting Intelligence from fMRI in a Few Minutes of Scan Time',
    description:
      'Predicts fluid, crystallized, and general intelligence from resting-state and task fMRI using ensemble PLS regression and Ricci-Forman curvature, outperforming prior benchmarks at a fraction of the scan time.',
    category: 'research',
    publishedDate: '2021-03-19',
    yearLabel: '2021',
    href: 'https://www.biorxiv.org/content/10.1101/2021.03.18.435935v1.full',
    linkLabel:
      'Lohmann, Lacosse et al., Predicting intelligence from fMRI data of the human brain in a few minutes of scan time (bioRxiv 2021)',
  },
  {
    id: 'resting-state-fmri-activation-maps',
    title: 'Predicting Task Activation Maps from Resting-State fMRI',
    description:
      'Shows that most prior connectome-fingerprinting models underperform trivial group-average baselines on whole-cortex task prediction, and introduces a method that reliably beats them.',
    category: 'research',
    publishedDate: '2021-02-10',
    yearLabel: '2021',
    href: 'https://www.nature.com/articles/s41598-021-82681-8',
    linkLabel:
      'Lacosse et al., Jumping over baselines with new methods to predict activation maps from resting-state fMRI (Scientific Reports 2021)',
  },
  {
    id: 'cortical-laminar-fmri-9-4t',
    title: 'Spatial Accuracy of Cortical Laminar fMRI at 9.4 Tesla',
    description:
      'Quantifies how prospective motion correction, distortion correction, and large pial vein bias affect sub-millimeter (650 μm) laminar fMRI accuracy across cortical depths at 9.4T.',
    category: 'research',
    publishedDate: '2020-03-01',
    yearLabel: '2020',
    href: 'https://www.sciencedirect.com/science/article/pii/S1053811919310250',
    linkLabel:
      'Bause et al., Impact of prospective motion correction, distortion correction methods and large vein bias on the spatial accuracy of cortical laminar fMRI at 9.4 Tesla (NeuroImage 2020)',
  },
  {
    id: 'lisa-fmri-statistical-analysis',
    title: 'LISA: Statistical Analysis for High-Resolution fMRI',
    description:
      'Non-parametric, threshold-free fMRI activation detection using non-linear spatial filtering and FDR control to boost statistical power in high-resolution (≥7T) brain imaging.',
    category: 'research',
    publishedDate: '2018-10-01',
    yearLabel: '2018',
    href: 'https://www.nature.com/articles/s41467-018-06304-z',
    linkLabel: 'Lohmann, Stelzer, Lacosse et al., LISA improves statistical analysis for fMRI (Nature Communications 2018)',
  },
];
