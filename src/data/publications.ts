import type { LogoKey } from './logos';

// Peer-reviewed papers, reviews and preprints, newest first.
export type Publication = {
  title: string;
  authors: string; // as printed; the site highlights the owner's name
  venue: string;
  kind: 'journal' | 'review' | 'preprint';
  date: string; // display, e.g. "May 2024"
  doi: string;
  url: string;
  logos?: LogoKey[]; // venue or publisher logo, keys from src/data/logos.ts
};

export const publications: Publication[] = [
  {
    title:
      'Distributed time and space cooperative super twisting sliding mode guidance laws for a multi-missile system',
    authors: 'R. Patel, Y. Pipaliya, N. Joshi, A. Mehta',
    venue: 'TechRxiv',
    kind: 'preprint',
    date: 'May 2024',
    doi: '10.36227/techrxiv.171504730.00990468/v1',
    url: 'https://www.techrxiv.org/doi/full/10.36227/techrxiv.171504730.00990468/v1',
    logos: ['techrxiv'],
  },
  {
    title:
      'Time–frequency distribution and deep neural network for automated identification of insomnia using single channel EEG signals',
    authors: 'K. Kumar, P. Kumar, R. K. Patel, M. Sharma, V. Bajaj, U. R. Acharya',
    venue: 'IEEE Latin America Transactions',
    kind: 'journal',
    date: 'Feb 2024',
    doi: '10.1109/TLA.2024.10431420',
    url: 'https://ieeexplore.ieee.org/abstract/document/10431420',
    logos: ['ieee'],
  },
  {
    title: 'Automated detection of schizophrenia using deep learning: a review for the last decade',
    authors: 'M. Sharma, R. K. Patel, A. Garg, R. S. Tan, U. R. Acharya',
    venue: 'Physiological Measurement (IOP)',
    kind: 'review',
    date: 'Mar 2023',
    doi: '10.1088/1361-6579/acb24d',
    url: 'https://iopscience.iop.org/article/10.1088/1361-6579/acb24d/meta',
    logos: ['iop'],
  },
];
