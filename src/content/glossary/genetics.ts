import type { GlossaryEntry } from '../types';

export const geneticsGlossary: GlossaryEntry[] = [
  {
    id: 'gene',
    name: 'Gene',
    aliases: ['genes'],
    definition:
      'A stretch of DNA that holds the instructions for a product, usually a protein. Everyone has the same set of genes but may carry different versions of them.',
  },
  {
    id: 'locus',
    name: 'Locus',
    aliases: ['loci'],
    definition: 'A position in the genome. It can be a single base or a larger region such as a gene.',
  },
  {
    id: 'allele',
    name: 'Allele',
    aliases: ['alleles'],
    definition: 'One version of the DNA sequence at a locus. A site where some people have C and others have T has two alleles.',
  },
  {
    id: 'genotype',
    name: 'Genotype',
    aliases: ['genotypes'],
    definition: 'The pair of alleles a person carries at a locus, one from each parent, for example C/T.',
  },
  {
    id: 'phenotype',
    name: 'Phenotype',
    aliases: ['phenotypes'],
    definition: 'Any observable or measurable trait of an organism, such as height, blood glucose or the presence of a disease.',
  },
  {
    id: 'diploid',
    name: 'Diploid',
    definition: 'Having two copies of each chromosome, one inherited from each parent. Most human cells are diploid.',
  },
  {
    id: 'homozygous',
    name: 'Homozygous',
    definition: 'Carrying two identical alleles at a locus.',
  },
  {
    id: 'heterozygous',
    name: 'Heterozygous',
    definition: 'Carrying two different alleles at a locus.',
  },
  {
    id: 'allele-frequency',
    name: 'Allele frequency',
    definition:
      'The fraction of all chromosome copies in a group that carry a given allele. It counts alleles, not people.',
  },
  {
    id: 'punnett-square',
    name: 'Punnett square',
    definition:
      'A table that lists the alleles each parent can pass on and shows every combination a child could inherit, each with its probability.',
  },
  {
    id: 'dominant',
    name: 'Dominant',
    definition: 'Describes an allele that produces its trait when only one copy is present.',
  },
  {
    id: 'recessive',
    name: 'Recessive',
    definition: 'Describes an allele that produces its trait only when both copies at the locus are that allele.',
  },
  {
    id: 'autosome',
    name: 'Autosome',
    aliases: ['autosomes', 'autosomal'],
    definition: 'Any of chromosomes 1 to 22, which everyone carries in pairs. The remaining pair is the sex chromosomes, X and Y.',
  },
  {
    id: 'x-linked',
    name: 'X-linked',
    definition:
      'Describes a gene located on the X chromosome. Males have one X, so a single recessive allele there is enough to affect them.',
  },
  {
    id: 'carrier',
    name: 'Carrier',
    aliases: ['carriers'],
    definition:
      'A person who has one copy of a recessive disease allele and is unaffected, but can pass the allele to children. More loosely, anyone who carries a given variant.',
  },
  {
    id: 'pedigree',
    name: 'Pedigree',
    aliases: ['pedigrees'],
    definition:
      'A family tree drawn with standard symbols (squares for males, circles for females, filled for affected) and used to infer how a trait is inherited.',
  },
  {
    id: 'snv',
    name: 'SNV',
    aliases: ['SNVs', 'single-nucleotide variant', 'SNP', 'SNPs', 'single-nucleotide polymorphism'],
    definition:
      'Single-nucleotide variant: one base replaced by another. An SNV that is common in a population is often called a SNP.',
  },
  {
    id: 'indel',
    name: 'Indel',
    aliases: ['indels'],
    definition: 'A short insertion or deletion of bases, usually up to about 50 base pairs.',
  },
  {
    id: 'copy-number-variant',
    name: 'Copy-number variant',
    aliases: ['CNV', 'CNVs', 'copy-number variants'],
    definition: 'A deletion or duplication of a large DNA segment, changing the number of copies of that segment a person has.',
  },
  {
    id: 'structural-variant',
    name: 'Structural variant',
    aliases: ['structural variants', 'SV'],
    definition:
      'A large rearrangement of DNA, conventionally over about 50 base pairs. Includes large deletions, duplications, inversions and translocations.',
  },
  {
    id: 'repeat-expansion',
    name: 'Repeat expansion',
    aliases: ['repeat expansions'],
    definition:
      'A short DNA motif repeated back to back many more times than usual. The GGGGCC expansion in C9orf72 is a cause of FTD and ALS.',
  },
  {
    id: 'codon',
    name: 'Codon',
    aliases: ['codons'],
    definition: 'Three consecutive bases in a coding sequence that specify one amino acid or a stop signal.',
  },
  {
    id: 'exon',
    name: 'Exon',
    aliases: ['exons'],
    definition:
      'A segment of a gene that is kept in the mature RNA. Exons are separated by introns, which are removed by splicing.',
  },
  {
    id: 'synonymous-variant',
    name: 'Synonymous variant',
    aliases: ['synonymous'],
    definition: 'A change in a coding sequence that alters a codon without changing the amino acid it encodes.',
  },
  {
    id: 'missense-variant',
    name: 'Missense variant',
    aliases: ['missense'],
    definition: 'A change in a coding sequence that replaces one amino acid in the protein with another.',
  },
  {
    id: 'nonsense-variant',
    name: 'Nonsense variant',
    aliases: ['nonsense'],
    definition: 'A change that turns an amino acid codon into a stop codon, cutting the protein short.',
  },
  {
    id: 'frameshift-variant',
    name: 'Frameshift variant',
    aliases: ['frameshift'],
    definition:
      'An insertion or deletion whose length is not a multiple of three, so every codon after it is read in the wrong grouping.',
  },
  {
    id: 'splice-site-variant',
    name: 'Splice-site variant',
    aliases: ['splice-site'],
    definition:
      'A change at an exon and intron boundary that disrupts splicing, so an exon may be skipped or intron sequence retained.',
  },
  {
    id: 'regulatory-variant',
    name: 'Regulatory variant',
    aliases: ['regulatory'],
    definition:
      'A variant outside the coding sequence that changes how much of a gene product is made, or in which cells or conditions.',
  },
  {
    id: 'loss-of-function',
    name: 'Loss-of-function',
    aliases: ['loss of function', 'LoF'],
    definition:
      'Describes a variant that leaves a gene copy unable to make working product. Nonsense, frameshift and splice-site variants are typical examples.',
  },
  {
    id: 'read',
    name: 'Read',
    aliases: ['reads'],
    definition: 'The sequence of bases a sequencing machine reports for one DNA fragment.',
  },
  {
    id: 'coverage',
    name: 'Coverage',
    aliases: ['depth', 'read depth'],
    definition:
      'The number of reads overlapping a position, usually given as an average across the genome, such as 30×.',
  },
  {
    id: 'alignment',
    name: 'Alignment',
    aliases: ['read alignment', 'mapping'],
    definition: 'Finding the position in a reference genome that each read best matches.',
  },
  {
    id: 'reference-genome',
    name: 'Reference genome',
    aliases: ['reference sequence'],
    definition:
      'A published representative sequence for a species, used as a shared coordinate system for placing reads and describing variants. It is not a healthy or average genome.',
  },
  {
    id: 'genome-build',
    name: 'Genome build',
    aliases: ['build', 'GRCh37', 'GRCh38', 'hg19', 'hg38', 'assembly'],
    definition:
      'A specific released version of a reference genome. GRCh37 (hg19) and GRCh38 (hg38) are the two human builds in common use, and positions differ between them.',
  },
  {
    id: 'liftover',
    name: 'Liftover',
    definition:
      'Converting genomic coordinates from one build of a reference genome to another. Some positions fail to convert or convert ambiguously.',
  },
  {
    id: 'gwas',
    name: 'GWAS',
    aliases: ['genome-wide association study', 'genome-wide association studies'],
    definition:
      'Genome-wide association study: a study that tests millions of common variants, one at a time, for a statistical association with a trait or disease.',
  },
  {
    id: 'genome-wide-significance',
    name: 'Genome-wide significance',
    definition:
      'The conventional p-value threshold of 5 × 10⁻⁸ used in GWAS, which corrects for testing roughly a million independent variants.',
  },
  {
    id: 'odds-ratio',
    name: 'Odds ratio',
    aliases: ['OR', 'odds ratios'],
    definition:
      'The odds of an outcome in one group divided by the odds in another. In GWAS, it compares the odds of disease per copy of an allele; 1 means no association.',
  },
  {
    id: 'recombination',
    name: 'Recombination',
    definition:
      'The exchange of segments between a pair of chromosomes when eggs and sperm are made. It shuffles alleles, but rarely separates sites that are close together.',
  },
  {
    id: 'linkage-disequilibrium',
    name: 'Linkage disequilibrium',
    aliases: ['LD'],
    definition:
      'Correlation between alleles at different sites in a population, usually nearby ones, because they tend to be inherited together. Often measured as r².',
  },
  {
    id: 'lead-snp',
    name: 'Lead SNP',
    aliases: ['lead variant'],
    definition:
      'The variant with the smallest p-value in a GWAS peak. It marks the region but is not necessarily the causal variant.',
  },
  {
    id: 'fine-mapping',
    name: 'Fine-mapping',
    aliases: ['fine mapping'],
    definition: 'Statistical and experimental work to narrow an associated region down to the variant or variants most likely to be causal.',
  },
  {
    id: 'penetrance',
    name: 'Penetrance',
    definition:
      'The fraction of people carrying a variant who develop the associated condition, often stated by a given age. It is incomplete when some carriers never develop the condition.',
  },
  {
    id: 'polygenic-score',
    name: 'Polygenic score',
    aliases: ['polygenic risk score', 'PRS', 'PGS'],
    definition:
      'A weighted sum of the risk alleles a person carries across many variants, with weights taken from a GWAS. It estimates relative genetic risk for a trait.',
  },
];
