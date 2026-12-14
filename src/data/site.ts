// Edit this file to change your name, intro, and links.
export const site = {
  name: 'Ruchit Kumar Patel',
  shortName: 'RKP',
  role: 'AI Engineer',
  location: 'Munich, Germany',
  intro:
    'I build LLM agents, computer-vision systems for industry, and energy-efficient AI, from research prototypes to demos on real hardware.',
  // Short status line shown under the intro. Set to '' to hide.
  status: 'Joining TRUSTEQ GmbH in Munich as an AI Engineer in February 2027.',
  description:
    'Ruchit Kumar Patel, AI engineer in Munich: LLM agents, computer vision for industry, and efficient AI. Projects, experience and publications.',
  github: 'https://github.com/RuchitKumarPatel',
  // Add more links here, e.g. { label: 'LinkedIn', href: 'https://www.linkedin.com/in/...' }
  links: [{ label: 'GitHub', href: 'https://github.com/RuchitKumarPatel' }],
};

// Project areas double as the "classes" of the map on the home page.
// Each colour is defined in src/styles/global.css as --color-<id>.
export const areas = [
  { id: 'language', label: 'LLM systems & agentic AI' },
  { id: 'vision', label: 'Computer vision & industrial ML' },
  { id: 'efficient', label: 'Efficient & brain-inspired computing' },
  { id: 'robotics', label: 'Robotics, control & embodied AI' },
] as const;

export type AreaId = (typeof areas)[number]['id'];
export const areaIds = areas.map((a) => a.id) as [AreaId, ...AreaId[]];
export const areaLabel = (id: AreaId) => areas.find((a) => a.id === id)!.label;
