import type { LessonMeta, Level, TrackId } from './types';

// Lesson outline: [title, tier, minutes, conceptIds]. Order within a strand is
// the order listed here. Lesson ids are "<strand>-<n>".
type Row = [string, Level, number, string[]];

const build = (strand: TrackId, rows: Row[]): LessonMeta[] =>
  rows.map(([title, tier, minutes, conceptIds], i) => ({
    id: `${strand}-${i + 1}`,
    strand,
    order: i + 1,
    tier,
    title,
    minutes,
    conceptIds,
  }));

export const lessons: LessonMeta[] = [
  ...build('cell', [
    ['Cells and the molecules of life', 'novice', 7, ['cell.cell-structure', 'cell.macromolecules']],
    ['DNA structure: the stored data', 'novice', 8, ['cell.dna-structure', 'cell.base-pairing']],
    ['The central dogma and transcription', 'developing', 8, ['cell.central-dogma', 'cell.transcription']],
    ['Translation and the genetic code', 'developing', 9, ['cell.genetic-code', 'cell.translation']],
    ['Gene regulation and splicing', 'proficient', 9, ['cell.gene-regulation', 'cell.splicing']],
    ['Replication, mutation and repair', 'proficient', 8, ['cell.replication', 'cell.mutation-repair']],
  ]),
  ...build('genetics', [
    ['Genes, alleles and genotype to phenotype', 'novice', 7, ['gen.alleles-genotype', 'gen.genotype-phenotype']],
    ['Mendelian inheritance and pedigrees', 'novice', 8, ['gen.mendelian', 'gen.pedigrees']],
    ['Types of variants and their effects', 'developing', 9, ['gen.variant-types', 'gen.variant-effects']],
    ['Sequencing and reference genomes', 'developing', 8, ['gen.sequencing', 'gen.reference-genome']],
    ['GWAS and linkage disequilibrium', 'proficient', 10, ['gen.gwas', 'gen.linkage-disequilibrium']],
    ['Rare and common variants, penetrance and polygenic risk', 'proficient', 9, ['gen.penetrance', 'gen.polygenic-risk']],
  ]),
  ...build('biochem', [
    ['Amino acids and protein structure', 'novice', 8, ['bio.amino-acids', 'bio.protein-structure']],
    ['Enzymes and cell signaling', 'novice', 8, ['bio.enzymes', 'bio.signaling']],
    ['Glucose homeostasis and insulin signaling', 'developing', 9, ['bio.glucose-homeostasis', 'bio.insulin-signaling']],
    ['Protein folding, chaperones and degradation', 'developing', 8, ['bio.protein-folding', 'bio.protein-degradation']],
    ['Type 1 and type 2 diabetes', 'proficient', 9, ['bio.diabetes-types', 'bio.insulin-resistance']],
    ['Misfolding and aggregation in neurodegeneration', 'proficient', 10, ['bio.aggregation', 'bio.ftd-proteinopathy']],
  ]),
  ...build('stats', [
    ['Distributions, variability and sampling', 'novice', 8, ['stats.distributions', 'stats.sampling']],
    ['What a p-value is and is not', 'novice', 8, ['stats.hypothesis-testing', 'stats.p-value']],
    ['Confidence intervals, effect size and power', 'developing', 9, ['stats.confidence-intervals', 'stats.power']],
    ['Confounding and study designs', 'developing', 9, ['stats.confounding', 'stats.study-designs']],
    ['Multiple testing and false discovery rate', 'proficient', 9, ['stats.multiple-testing', 'stats.fdr']],
    ['Regression and odds ratios', 'proficient', 10, ['stats.regression', 'stats.odds-ratios']],
  ]),
  ...build('methods', [
    ['The scientific method in practice', 'novice', 7, ['met.scientific-method', 'met.hypothesis']],
    ['Controls, randomization and blinding', 'novice', 8, ['met.controls', 'met.bias-reduction']],
    ['Anatomy of a paper and peer review', 'developing', 8, ['met.paper-anatomy', 'met.peer-review']],
    ['Model systems and human cohorts', 'developing', 9, ['met.model-systems', 'met.cohorts']],
    ['Reproducibility and analytic flexibility', 'proficient', 8, ['met.reproducibility', 'met.p-hacking']],
    ['Strength of evidence and causal claims', 'proficient', 9, ['met.evidence-hierarchy', 'met.causal-inference']],
  ]),
  ...build('compbio', [
    ['Sequences as strings', 'novice', 7, ['cb.sequences-strings', 'cb.kmers']],
    ['File formats: FASTA, FASTQ, VCF, BED and GFF', 'novice', 8, ['cb.fasta-fastq', 'cb.vcf-annotations']],
    ['Pairwise alignment and scoring', 'developing', 10, ['cb.alignment', 'cb.scoring']],
    ['BLAST and biological databases', 'developing', 8, ['cb.blast', 'cb.databases']],
    ['Read mapping and variant calling', 'proficient', 10, ['cb.read-mapping', 'cb.variant-calling']],
    ['RNA-seq and differential expression', 'proficient', 10, ['cb.rnaseq', 'cb.differential-expression']],
  ]),
  ...build('research', [
    ['How to read a scientific paper', 'novice', 10, ['res.reading-strategy', 'res.paper-walkthrough']],
    ['From question to hypothesis to experiment', 'novice', 9, ['res.hypothesis-design', 'res.experiment-design']],
    ['Reading figures: volcano, Manhattan and survival plots', 'novice', 10, ['res.volcano-manhattan', 'res.survival-curves']],
    ['Common statistical mistakes and how to spot them', 'novice', 9, ['res.stat-red-flags', 'res.overinterpretation']],
    ['How a computational research project runs', 'novice', 10, ['res.project-lifecycle', 'res.data-management']],
  ]),
];
