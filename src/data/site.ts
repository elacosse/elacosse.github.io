export type CategoryId = 'product' | 'research' | 'artcade';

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
};

export type FilterTabId = 'all' | CategoryId | 'dispatches';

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
}

export const EXTERNAL_WORK: ExternalFeedItem[] = [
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
      'Engineering AI not to replace core human cognitive functions, but to serve as cognitively-aware thought partners that track and amplify human performance during collaborative active memory search and creative exploration. (w/ Mariana Duarte, Peter Todd, and Daniel McNamee)',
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
];
