import type { GlossaryEntry } from '../types';

export const researchGlossary: GlossaryEntry[] = [
  // Reading papers
  {
    id: 'abstract',
    name: 'Abstract',
    definition:
      'The short summary at the top of a paper that states the question, the approach and the main claim. It is written to persuade and leaves out most caveats.',
  },
  {
    id: 'figure-legend',
    name: 'Figure legend',
    aliases: ['legend', 'figure caption'],
    definition:
      'The text under a figure that says what was measured, what each symbol and color means, the sample size and the statistical test used.',
  },
  {
    id: 'supplementary-material',
    name: 'Supplementary material',
    aliases: ['supplement', 'supplemental material', 'supplementary information'],
    definition:
      'Extra figures, tables and methods published alongside a paper but outside the main text. Important controls and sample details are often found here.',
  },
  {
    id: 'review-article',
    name: 'Review article',
    aliases: ['review'],
    definition:
      'A paper that summarizes and organizes the published research on a topic instead of reporting new experiments. A good starting point in an unfamiliar field.',
  },
  {
    id: 'preprint',
    name: 'Preprint',
    definition:
      'A manuscript posted publicly, for example on bioRxiv or medRxiv, before it has been through peer review.',
  },
  {
    id: 'peer-review',
    name: 'Peer review',
    definition:
      'Evaluation of a manuscript by other researchers in the field before a journal publishes it. It filters out some errors but does not guarantee that the conclusions are correct.',
  },
  {
    id: 'ftd',
    name: 'Frontotemporal dementia',
    aliases: ['FTD'],
    definition:
      'A group of dementias caused by loss of nerve cells in the frontal and temporal lobes of the brain. It mainly affects behavior, personality and language, often before age 65.',
  },
  {
    id: 'als',
    name: 'Amyotrophic lateral sclerosis',
    aliases: ['ALS', 'motor neuron disease'],
    definition:
      'A disease in which the nerve cells that control voluntary muscles (motor neurons) die, causing progressive weakness. It shares some genetic causes with frontotemporal dementia.',
  },
  {
    id: 'repeat-expansion',
    name: 'Repeat expansion',
    aliases: ['repeat expansions', 'hexanucleotide repeat expansion'],
    definition:
      'A mutation in which a short DNA sequence that is normally repeated a few times in a row is repeated many more times. The GGGGCC expansion in C9orf72 is an example.',
  },
  {
    id: 'linkage',
    name: 'Linkage analysis',
    aliases: ['linkage', 'genetic linkage'],
    definition:
      'A family-based method that locates a disease gene by finding the chromosome region that is inherited together with the disease across generations.',
  },
  {
    id: 'repeat-primed-pcr',
    name: 'Repeat-primed PCR',
    definition:
      'A variant of PCR, a method for copying a chosen stretch of DNA, in which one primer binds inside a repeat. An expanded repeat gives a characteristic sawtooth pattern of products, showing that an expansion is present without measuring its full length.',
  },
  {
    id: 'southern-blot',
    name: 'Southern blot',
    definition:
      'A lab method that cuts DNA into fragments, separates them by size and detects one chosen sequence with a labeled probe. It can show that a fragment is much larger than normal, as with a large repeat expansion.',
  },
  {
    id: 'rna-foci',
    name: 'RNA foci',
    aliases: ['RNA focus'],
    definition:
      'Small clumps of RNA, usually in the cell nucleus, seen under a microscope with a fluorescent probe. Repeat-containing RNA forms foci in several repeat expansion diseases.',
  },

  // Hypotheses and design
  {
    id: 'hypothesis',
    name: 'Hypothesis',
    definition: 'A proposed explanation that leads to specific predictions which can be tested against data.',
  },
  {
    id: 'falsifiable',
    name: 'Falsifiable',
    aliases: ['falsifiability', 'falsifiable prediction'],
    definition:
      'Describes a prediction for which some possible result would count against it. A statement that fits every outcome cannot be tested.',
  },
  {
    id: 'independent-variable',
    name: 'Independent variable',
    definition:
      'The factor that the experimenter changes or that defines the groups being compared, such as genotype or treatment.',
  },
  {
    id: 'dependent-variable',
    name: 'Dependent variable',
    definition: 'The outcome that is measured to see whether it changes with the independent variable.',
  },
  {
    id: 'confounder',
    name: 'Confounder',
    aliases: ['confounding', 'confounded', 'confounding variable'],
    definition:
      'A factor other than the one under study that differs between groups and could explain the result, such as age, sex or processing batch.',
  },
  {
    id: 'negative-control',
    name: 'Negative control',
    definition:
      'A condition or analysis in which no effect is expected. It shows what the measurement looks like when nothing is happening, and exposes false positives.',
  },
  {
    id: 'positive-control',
    name: 'Positive control',
    definition:
      'A condition in which a known effect should appear. It shows that the method is able to detect an effect when there is one.',
  },
  {
    id: 'biological-replicate',
    name: 'Biological replicate',
    aliases: ['biological replicates'],
    definition:
      'An independent biological unit, such as a separate animal, patient or separately grown culture. The number of biological replicates is the sample size, n.',
  },
  {
    id: 'technical-replicate',
    name: 'Technical replicate',
    aliases: ['technical replicates'],
    definition:
      'A repeated measurement of the same biological sample. It estimates measurement noise and does not increase the sample size.',
  },
  {
    id: 'statistical-power',
    name: 'Statistical power',
    aliases: ['power'],
    definition:
      'The probability that a study detects an effect of a given size if that effect is real. It rises with sample size and effect size and falls with variability.',
  },
  {
    id: 'preregistration',
    name: 'Preregistration',
    aliases: ['preregistered'],
    definition:
      'Writing down and publicly timestamping the hypothesis, design and analysis plan before collecting or looking at the data.',
  },
  {
    id: 'progranulin',
    name: 'Progranulin',
    aliases: ['PGRN'],
    definition:
      'A protein made from the GRN gene, found in lysosomes and also secreted by cells. Mutations that inactivate one copy of GRN halve its level and cause a form of frontotemporal dementia.',
  },
  {
    id: 'lysosome',
    name: 'Lysosome',
    aliases: ['lysosomes'],
    definition:
      'A membrane-enclosed compartment inside the cell, filled with enzymes that break down worn-out proteins, fats and other material for recycling.',
  },
  {
    id: 'rna-seq',
    name: 'RNA-seq',
    aliases: ['RNA sequencing'],
    definition:
      'A method that sequences the RNA in a sample and counts the reads from each gene, giving an estimate of how active each gene is.',
  },
  {
    id: 'false-discovery-rate',
    name: 'False discovery rate',
    aliases: ['FDR'],
    definition:
      'The expected fraction of false positives among the results declared significant. Controlling it at 5% is a common way to handle many tests at once.',
  },

  // Figures
  {
    id: 'volcano-plot',
    name: 'Volcano plot',
    definition:
      'A scatter plot with one point per gene (or protein), showing log2 fold change on the x axis and −log10 p-value on the y axis.',
  },
  {
    id: 'log2-fold-change',
    name: 'Log2 fold change',
    aliases: ['log fold change', 'log2FC'],
    definition:
      'The base-2 logarithm of the ratio of a quantity between two groups. +1 means doubled, −1 means halved, 0 means unchanged.',
  },
  {
    id: 'adjusted-p-value',
    name: 'Adjusted p-value',
    aliases: ['adjusted p', 'padj', 'q-value'],
    definition:
      'A p-value that has been corrected to account for the number of tests performed, so that a threshold keeps its meaning across thousands of tests.',
  },
  {
    id: 'manhattan-plot',
    name: 'Manhattan plot',
    definition:
      'A plot of −log10 p-value for every tested genetic variant, arranged by position along the chromosomes. Associated regions stand up as towers.',
  },
  {
    id: 'gwas',
    name: 'Genome-wide association study',
    aliases: ['GWAS', 'genome-wide association studies'],
    definition:
      'A study that tests millions of common genetic variants across the genome, one at a time, for association with a disease or trait in a large group of people.',
  },
  {
    id: 'genome-wide-significance',
    name: 'Genome-wide significance',
    aliases: ['genome-wide significant'],
    definition:
      'The conventional threshold of p < 5×10⁻⁸ used in genome-wide association studies. It corrects for roughly one million independent tests.',
  },
  {
    id: 'linkage-disequilibrium',
    name: 'Linkage disequilibrium',
    aliases: ['LD'],
    definition:
      'The correlation between nearby genetic variants that arises because stretches of chromosome are inherited together. It is why an association signal covers a region.',
  },
  {
    id: 'kaplan-meier-curve',
    name: 'Kaplan–Meier curve',
    aliases: ['Kaplan-Meier curve', 'Kaplan–Meier', 'Kaplan-Meier', 'survival curve'],
    definition:
      'A stepped curve estimating the fraction of a group that has not yet had an event, such as death or diagnosis, at each time. It handles participants with incomplete follow-up.',
  },
  {
    id: 'censoring',
    name: 'Censoring',
    aliases: ['censored'],
    definition:
      'In survival analysis, the situation where a participant\'s follow-up ends before the event is seen. Their event time is known only to be later than their last observation.',
  },
  {
    id: 'median-survival',
    name: 'Median survival',
    definition:
      'The time at which half of a group is estimated to have had the event, read where the survival curve crosses 50%.',
  },
  {
    id: 'hazard-ratio',
    name: 'Hazard ratio',
    aliases: ['HR'],
    definition:
      'The ratio of event rates between two groups among those still at risk at a given time. A value of 2 means events occur at twice the rate, not that survival time is halved.',
  },

  // Statistical mistakes
  {
    id: 'pseudoreplication',
    name: 'Pseudoreplication',
    definition:
      'Treating measurements that are not independent, such as many cells from one animal, as if each were a separate replicate. It makes p-values misleadingly small.',
  },
  {
    id: 'multiple-comparisons',
    name: 'Multiple comparisons',
    aliases: ['multiple testing', 'multiple comparisons problem'],
    definition:
      'The problem that running many statistical tests makes some false positives almost certain unless the threshold is corrected for the number of tests.',
  },
  {
    id: 'p-hacking',
    name: 'p-hacking',
    aliases: ['p hacking', 'selective reporting'],
    definition:
      'Trying different outcomes, subgroups, exclusions or tests until one gives a significant p-value, then reporting that one as if it had been the plan.',
  },
  {
    id: 'circular-analysis',
    name: 'Circular analysis',
    aliases: ['double dipping'],
    definition:
      'Using the same data both to select what to test and to test it, which guarantees an apparent effect.',
  },
  {
    id: 'effect-size',
    name: 'Effect size',
    definition:
      'How large a difference or association is, for example a fold change, a difference in means or an odds ratio. It is separate from how statistically significant the result is.',
  },
  {
    id: 'confidence-interval',
    name: 'Confidence interval',
    aliases: ['CI', '95% confidence interval'],
    definition:
      'A range of values for an effect that is compatible with the data. A wide interval means the study has pinned the effect down poorly.',
  },

  // Running a project
  {
    id: 'geo',
    name: 'Gene Expression Omnibus',
    aliases: ['GEO'],
    definition:
      'A public repository run by the US National Center for Biotechnology Information that holds gene expression and related datasets submitted by researchers.',
  },
  {
    id: 'gwas-catalog',
    name: 'GWAS Catalog',
    definition:
      'A public, curated database of published genome-wide association results, which also hosts downloadable summary statistics for many studies.',
  },
  {
    id: 'controlled-access',
    name: 'Controlled access',
    aliases: ['controlled-access data'],
    definition:
      'A system in which sensitive data, typically individual-level human genetic or health data, is released only to researchers whose application has been approved.',
  },
  {
    id: 'dbgap',
    name: 'dbGaP',
    aliases: ['database of Genotypes and Phenotypes'],
    definition:
      'A US National Institutes of Health archive of human genetic and trait data. Individual-level data requires an approved access request.',
  },
  {
    id: 'uk-biobank',
    name: 'UK Biobank',
    definition:
      'A research resource with genetic, health and lifestyle data on about half a million volunteers in the United Kingdom, available to approved researchers.',
  },
  {
    id: 'metadata',
    name: 'Metadata',
    aliases: ['sample metadata'],
    definition:
      'The information that describes each sample in a dataset, such as diagnosis, age, sex, tissue and processing batch.',
  },
  {
    id: 'quality-control',
    name: 'Quality control',
    aliases: ['QC'],
    definition:
      'Checks that identify failed, contaminated or mislabeled samples and unreliable measurements before analysis.',
  },
  {
    id: 'workflow-manager',
    name: 'Workflow manager',
    aliases: ['workflow managers', 'pipeline manager'],
    definition:
      'Software such as Snakemake or Nextflow that runs a multi-step analysis from declared inputs and outputs, tracks dependencies between steps and reruns only what has changed.',
  },
  {
    id: 'provenance',
    name: 'Provenance',
    aliases: ['data provenance'],
    definition:
      'The record of where a piece of data or a result came from: its source, version, and every processing step applied to it.',
  },
];
