import type { ImageMetadata } from 'astro';

// Organization logos. Files live in `logos/<key>.svg|png` at the project root (sources in logos/SOURCES.md).
// To add one: drop the file in logos/, add its key and display name here, then list the key in a
// `logos:` frontmatter array of a project or experience entry.
const logoNames = {
  man: 'MAN Truck & Bus',
  tum: 'Technical University of Munich',
  'falcon-vision': 'Falcon Vision',
  iitram: 'IITRAM',
  airbus: 'Airbus',
  siemens: 'Siemens',
  dlr: 'German Aerospace Center (DLR)',
  gea: 'GEA Group',
  'tum-ai': 'TUM.ai',
  langchain: 'LangChain',
  'data-reply': 'Data Reply',
} as const;

// Plain tuple so it can feed `z.enum(logoKeys)` in content.config.ts.
export const logoKeys = [
  'man',
  'tum',
  'falcon-vision',
  'iitram',
  'airbus',
  'siemens',
  'dlr',
  'gea',
  'tum-ai',
  'langchain',
  'data-reply',
] as const satisfies readonly (keyof typeof logoNames)[];

export type LogoKey = (typeof logoKeys)[number];

export interface OrgLogo {
  key: LogoKey;
  name: string;
  src: ImageMetadata;
}

// The glob lives inside the function so importing `logoKeys` (from the content config) never loads images.
export function getLogos(keys: readonly LogoKey[]): OrgLogo[] {
  const files = import.meta.glob<{ default: ImageMetadata }>('../../logos/*.{svg,png}', { eager: true });
  const byKey = new Map<string, ImageMetadata>();
  for (const [path, mod] of Object.entries(files)) {
    byKey.set(path.split('/').pop()!.replace(/\.(svg|png)$/, ''), mod.default);
  }
  return keys.map((key) => {
    const src = byKey.get(key);
    if (!src) throw new Error(`Logo file missing for key '${key}' in logos/`);
    return { key, name: logoNames[key], src };
  });
}
