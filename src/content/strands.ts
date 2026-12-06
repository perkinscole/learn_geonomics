import type { Level, Strand, StrandId } from './types';

export const strands: Strand[] = [
  {
    id: 'cell',
    name: 'Cell and molecular biology',
    short: 'Cell & molecular',
    description: 'DNA, RNA, proteins and the central dogma.',
  },
  {
    id: 'genetics',
    name: 'Genetics and genomics',
    short: 'Genetics',
    description: 'Variants, inheritance, GWAS and sequencing.',
  },
  {
    id: 'biochem',
    name: 'Biochemistry and physiology',
    short: 'Biochemistry',
    description: 'Insulin signaling, protein folding and misfolding.',
  },
  {
    id: 'stats',
    name: 'Statistics and study design',
    short: 'Statistics',
    description: 'P-values, power, confounding and multiple testing.',
  },
  {
    id: 'methods',
    name: 'Research methods',
    short: 'Methods',
    description: 'Hypotheses, controls, reading papers and reproducibility.',
  },
  {
    id: 'compbio',
    name: 'Computational biology',
    short: 'Comp bio',
    description: 'Sequence alignment, file formats and pipelines.',
  },
];

export const strandIds: StrandId[] = strands.map((s) => s.id);

export const levelInfo: Record<Level, { label: string; meaning: string }> = {
  novice: {
    label: 'Novice',
    meaning:
      'The core vocabulary of this strand is still new to you. Your path starts at the first lesson and builds up from the basics.',
  },
  developing: {
    label: 'Developing',
    meaning:
      'You know the basic terms and ideas but not yet how they are applied. Your path skips the introductory lessons and starts in the middle of the strand.',
  },
  proficient: {
    label: 'Proficient',
    meaning:
      'You answered the hard questions reliably. Your path starts at the advanced lessons; earlier ones stay open if you want a refresher.',
  },
};
