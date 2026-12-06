import type { GlossaryEntry } from '../types';

export const compbioGlossary: GlossaryEntry[] = [
  {
    id: 'nucleotide',
    name: 'Nucleotide',
    aliases: ['nucleotides', 'base'],
    definition:
      'The repeating unit of DNA and RNA: a sugar, a phosphate and one of four bases (A, C, G, T in DNA; U replaces T in RNA). In sequence data, one letter is one nucleotide.',
  },
  {
    id: 'amino-acid',
    name: 'Amino acid',
    aliases: ['amino acids', 'residue'],
    definition:
      'The building block of proteins. There are 20 standard amino acids, each written with a one-letter code, and a protein is a chain of them.',
  },
  {
    id: 'five-prime-three-prime',
    name: '5′ to 3′',
    aliases: ['5′→3′', '5′ end', '3′ end', 'five prime', 'three prime'],
    definition:
      'The direction in which DNA and RNA sequences are written and built. The two ends of a strand are chemically different and are named 5′ and 3′ after carbon atoms in the sugar.',
  },
  {
    id: 'strand',
    name: 'Strand',
    aliases: ['strands', 'forward strand', 'reverse strand'],
    definition:
      'One of the two paired chains of a DNA double helix. The strand stored in reference files is called forward or +, and its partner is reverse or −.',
  },
  {
    id: 'reverse-complement',
    name: 'Reverse complement',
    aliases: ['revcomp'],
    definition:
      'The sequence of the partner DNA strand read 5′ to 3′: swap A with T and C with G, then reverse the string.',
  },
  {
    id: 'k-mer',
    name: 'k-mer',
    aliases: ['k-mers', 'kmer', 'kmers'],
    definition:
      'A substring of length k. Sequence software uses k-mers as keys for indexing, counting and fast comparison.',
  },
  {
    id: 'codon',
    name: 'Codon',
    aliases: ['codons'],
    definition:
      'Three consecutive bases in a messenger RNA that specify one amino acid, or a stop signal, when the cell builds a protein.',
  },
  {
    id: 'fasta',
    name: 'FASTA',
    definition:
      'A text format for sequences: a header line starting with ">" followed by lines of sequence letters.',
  },
  {
    id: 'fastq',
    name: 'FASTQ',
    definition:
      'A text format for sequencing reads. Each record has four lines: name, bases, a separator, and one quality character per base.',
  },
  {
    id: 'read',
    name: 'Read',
    aliases: ['reads', 'sequencing read'],
    definition:
      'One sequence produced by a sequencing machine from a DNA fragment. Short-read machines give reads of roughly 100 to 300 bases.',
  },
  {
    id: 'phred-score',
    name: 'Phred quality score',
    aliases: ['Phred score', 'Phred quality', 'base quality'],
    definition:
      'A logarithmic measure of confidence in a base call: Q = −10 × log₁₀(p), where p is the estimated probability the base is wrong. Q30 means one error in 1,000.',
  },
  {
    id: 'reference-genome',
    name: 'Reference genome',
    aliases: ['reference', 'genome build'],
    definition:
      'An agreed representative genome sequence for a species, used as a coordinate system. Human versions include GRCh37 and GRCh38, and coordinates differ between them.',
  },
  {
    id: 'variant',
    name: 'Variant',
    aliases: ['variants'],
    definition:
      'A position where a genome differs from the reference sequence, such as a single changed base or a small insertion or deletion.',
  },
  {
    id: 'vcf',
    name: 'VCF',
    aliases: ['Variant Call Format'],
    definition:
      'Variant Call Format: a tab-separated text format listing variants, with position, reference and alternative alleles, quality, and per-sample genotypes. Positions are 1-based.',
  },
  {
    id: 'bed',
    name: 'BED',
    definition:
      'A tab-separated format for genomic intervals: chromosome, start, end. Coordinates are 0-based and the end is excluded, like a Python slice.',
  },
  {
    id: 'gff',
    name: 'GFF',
    aliases: ['GTF', 'GFF3', 'GFF/GTF'],
    definition:
      'GFF and the closely related GTF are tab-separated formats for gene annotations, one feature (gene, transcript, exon) per line. Coordinates are 1-based and include both ends.',
  },
  {
    id: 'alignment',
    name: 'Alignment',
    aliases: ['pairwise alignment', 'sequence alignment'],
    definition:
      'An arrangement of two or more sequences, with gaps inserted, so that positions believed to correspond sit in the same column.',
  },
  {
    id: 'homolog',
    name: 'Homologous',
    aliases: ['homolog', 'homologs', 'homology'],
    definition:
      'Descended from a common ancestral sequence. Homology is a yes-or-no claim about ancestry, inferred from similarity; it is not the same thing as percent identity.',
  },
  {
    id: 'needleman-wunsch',
    name: 'Needleman–Wunsch',
    aliases: ['Needleman-Wunsch', 'global alignment'],
    definition:
      'The dynamic programming algorithm for global alignment, which aligns two sequences from end to end with the highest possible score.',
  },
  {
    id: 'smith-waterman',
    name: 'Smith–Waterman',
    aliases: ['Smith-Waterman', 'local alignment'],
    definition:
      'The dynamic programming algorithm for local alignment, which finds the highest-scoring pair of substrings from two sequences.',
  },
  {
    id: 'substitution-matrix',
    name: 'Substitution matrix',
    aliases: ['scoring matrix'],
    definition:
      'A table giving the alignment score for every pair of letters. For proteins it rewards swaps between similar amino acids and penalizes unlikely ones.',
  },
  {
    id: 'blosum62',
    name: 'BLOSUM62',
    aliases: ['BLOSUM'],
    definition:
      'A widely used protein substitution matrix, built from how often each amino acid pair is observed in conserved regions of related proteins compared with chance.',
  },
  {
    id: 'gap-penalty',
    name: 'Gap penalty',
    aliases: ['gap penalties', 'affine gap penalty'],
    definition:
      'The score subtracted for gaps in an alignment. Affine penalties charge more to open a gap than to extend it, so one long gap is cheaper than many short ones.',
  },
  {
    id: 'edit-distance',
    name: 'Edit distance',
    aliases: ['Levenshtein distance'],
    definition:
      'The minimum number of single-character insertions, deletions and substitutions needed to turn one string into another.',
  },
  {
    id: 'blast',
    name: 'BLAST',
    definition:
      'Basic Local Alignment Search Tool: a fast heuristic that finds local alignments between a query and a sequence database by matching short words and extending them.',
  },
  {
    id: 'e-value',
    name: 'E-value',
    aliases: ['E value', 'expect value'],
    definition:
      'For a database search hit, the number of hits with a score at least that good expected by chance in a database of that size. Smaller is more significant.',
  },
  {
    id: 'accession',
    name: 'Accession',
    aliases: ['accession number', 'accessions'],
    definition:
      'A stable identifier for a database record, often with a version suffix (for example NM_000207.3) that changes when the sequence changes.',
  },
  {
    id: 'genbank',
    name: 'GenBank',
    definition:
      'The public archive of nucleotide sequences at NCBI, the US National Center for Biotechnology Information. It keeps records as submitted, so it is redundant.',
  },
  {
    id: 'refseq',
    name: 'RefSeq',
    definition:
      'A curated, non-redundant set of reference sequences at NCBI. Accession prefixes give the molecule type: NC_ chromosome, NM_ mRNA, NP_ protein.',
  },
  {
    id: 'ensembl',
    name: 'Ensembl',
    definition:
      'A genome annotation database and browser. Its stable identifiers start with ENSG for genes, ENST for transcripts and ENSP for proteins.',
  },
  {
    id: 'uniprot',
    name: 'UniProt',
    definition:
      'The main database of protein sequences and their function. Its manually reviewed section is called Swiss-Prot.',
  },
  {
    id: 'read-mapping',
    name: 'Read mapping',
    aliases: ['mapping', 'read alignment'],
    definition:
      'Finding the position on a reference genome that each sequencing read most likely came from.',
  },
  {
    id: 'fm-index',
    name: 'FM-index',
    aliases: ['Burrows–Wheeler transform', 'BWT'],
    definition:
      'A compressed full-text index built on the Burrows–Wheeler transform. It finds exact substring matches in time proportional to the pattern length and is used by bwa and bowtie2.',
  },
  {
    id: 'sam-bam',
    name: 'SAM',
    aliases: ['BAM', 'SAM/BAM'],
    definition:
      'SAM is a tab-separated text format for reads aligned to a reference, one read per line with position, mapping quality and alignment details. BAM is its compressed binary form.',
  },
  {
    id: 'mapping-quality',
    name: 'Mapping quality',
    aliases: ['MAPQ'],
    definition:
      'A Phred-scaled estimate of the probability that a read is placed at the wrong position. Reads that fit several places equally well get a value of 0.',
  },
  {
    id: 'pileup',
    name: 'Pileup',
    aliases: ['pileups'],
    definition:
      'The column of bases, from all overlapping reads, observed at one reference position.',
  },
  {
    id: 'coverage',
    name: 'Coverage',
    aliases: ['depth', 'read depth', 'sequencing depth'],
    definition:
      'The number of reads overlapping a position, or the average of that number over a genome. 30× means each base is covered by about 30 reads.',
  },
  {
    id: 'variant-calling',
    name: 'Variant calling',
    aliases: ['variant caller'],
    definition:
      'Inferring where a sample differs from the reference, and its genotype at each such site, from aligned reads while modeling sequencing and mapping error.',
  },
  {
    id: 'heterozygous',
    name: 'Heterozygous',
    aliases: ['heterozygote', 'het'],
    definition:
      'Carrying two different versions (alleles) of a sequence at a site, one on each of the two chromosome copies. Homozygous means both copies are the same.',
  },
  {
    id: 'allele-fraction',
    name: 'Allele fraction',
    aliases: ['variant allele fraction', 'VAF', 'allele balance'],
    definition:
      'The fraction of reads at a site that show a particular allele. An inherited heterozygous variant is expected near 0.5.',
  },
  {
    id: 'rna-seq',
    name: 'RNA-seq',
    aliases: ['RNA sequencing'],
    definition:
      'Measuring gene expression by converting RNA to DNA, sequencing it, and counting the reads that come from each gene.',
  },
  {
    id: 'cdna',
    name: 'cDNA',
    aliases: ['complementary DNA'],
    definition:
      'DNA copied from an RNA template by the enzyme reverse transcriptase. Sequencers read DNA, so RNA is converted to cDNA first.',
  },
  {
    id: 'pseudo-alignment',
    name: 'Pseudo-alignment',
    aliases: ['pseudoalignment', 'pseudo-align'],
    definition:
      'A fast method that finds which transcripts a read is compatible with using k-mer matches, without computing a base-by-base alignment. Used by tools such as kallisto and salmon.',
  },
  {
    id: 'count-matrix',
    name: 'Count matrix',
    definition:
      'A table of read counts with one row per gene and one column per sample. It is the starting point for expression analysis.',
  },
  {
    id: 'cpm',
    name: 'CPM',
    aliases: ['counts per million'],
    definition:
      'Counts per million: a gene\'s read count divided by the total reads in the sample, times one million. Corrects for sequencing depth but not gene length.',
  },
  {
    id: 'tpm',
    name: 'TPM',
    aliases: ['transcripts per million'],
    definition:
      'Transcripts per million: read counts divided by transcript length, then scaled so each sample sums to one million. Corrects for both length and depth.',
  },
  {
    id: 'differential-expression',
    name: 'Differential expression',
    aliases: ['DE', 'differentially expressed'],
    definition:
      'A statistically supported difference in a gene\'s expression level between conditions, judged against the variation among replicates.',
  },
  {
    id: 'replicate',
    name: 'Replicate',
    aliases: ['replicates', 'biological replicate'],
    definition:
      'An independent repeat of a measurement. Biological replicates are separate individuals or cultures in the same condition, and they show how much expression varies naturally.',
  },
  {
    id: 'log2-fold-change',
    name: 'Log2 fold change',
    aliases: ['log fold change', 'LFC', 'log2FC'],
    definition:
      'The base-2 logarithm of the ratio of expression between two conditions. +1 means doubled, −1 means halved, 0 means unchanged.',
  },
  {
    id: 'false-discovery-rate',
    name: 'False discovery rate',
    aliases: ['FDR', 'adjusted p-value'],
    definition:
      'The expected fraction of reported findings that are false positives. Adjusted p-values control it when thousands of genes are tested at once.',
  },
];
