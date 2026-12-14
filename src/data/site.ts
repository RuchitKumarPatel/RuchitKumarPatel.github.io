// Edit this file to change your name, intro, and links.
export const site = {
  name: 'Ruchit Kumar Patel',
  shortName: 'RKP',
  intro:
    'I build machine-learning systems: language-model routing, image segmentation, and anomaly detection on real data.',
  description: 'Project portfolio of Ruchit Kumar Patel: machine learning, computer vision, and data engineering.',
  github: 'https://github.com/RuchitKumarPatel',
  // Add more links here, e.g. { label: 'LinkedIn', href: 'https://www.linkedin.com/in/...' }
  links: [{ label: 'GitHub', href: 'https://github.com/RuchitKumarPatel' }],
};

// Project areas double as the "classes" of the map on the home page.
// Each colour is defined in src/styles/global.css as --color-<id>.
export const areas = [
  { id: 'language', label: 'Language models & agents' },
  { id: 'vision', label: 'Computer vision & remote sensing' },
  { id: 'data', label: 'Data & analytics' },
] as const;

export type AreaId = (typeof areas)[number]['id'];
export const areaIds = areas.map((a) => a.id) as [AreaId, ...AreaId[]];
export const areaLabel = (id: AreaId) => areas.find((a) => a.id === id)!.label;
