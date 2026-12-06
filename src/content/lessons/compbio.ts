import type { Lesson } from '../types';

export const compbioLessons: Lesson[] = [
  // ---------------------------------------------------------------- 1
  {
    id: 'compbio-1',
    strand: 'compbio',
    order: 1,
    tier: 'novice',
    title: 'Sequences as strings',
    minutes: 7,
    conceptIds: ['cb.sequences-strings', 'cb.kmers'],
    summary:
      'DNA, RNA and protein are strings over small alphabets, with a reading direction and a second strand that you must always keep in mind.',
    body: [
      { type: 'h', text: 'Three alphabets' },
      {
        type: 'p',
        text: 'A DNA molecule is a chain of small units called [[nucleotide|nucleotide]]s. Each one carries one of four bases, written A, C, G and T, so a program can treat DNA as a string over a 4-letter alphabet. RNA, the working copy that cells make from DNA, uses U in place of T. Proteins are chains of [[amino acid|amino-acid]]s, of which there are 20, each with a one-letter code.',
      },
      {
        type: 'table',
        head: ['Molecule', 'Alphabet', 'Typical length'],
        rows: [
          ['DNA', 'A C G T', 'A human chromosome: tens to hundreds of millions of letters'],
          ['RNA', 'A C G U', 'A messenger RNA: usually a few thousand'],
          ['Protein', '20 amino acid letters', 'Usually a few hundred'],
        ],
      },
      { type: 'h', text: 'Direction and the second strand' },
      {
        type: 'p',
        text: 'The two ends of a DNA or RNA chain are chemically different. They are called the 5′ end and the 3′ end, after numbered carbon atoms in the sugar of each nucleotide. Sequences are always written [[5′ to 3′|five-prime-three-prime]], which is also the direction in which cells build them.',
      },
      {
        type: 'p',
        text: 'DNA is double-stranded. A pairs with T and G pairs with C, and the two [[strand]]s run in opposite directions. Reading the partner strand in its own 5′→3′ direction therefore gives the [[reverse complement]] of the first: complement every base, then reverse the string.',
      },
      {
        type: 'code',
        text: `COMP = str.maketrans('ACGT', 'TGCA')

def revcomp(seq: str) -> str:
    return seq.translate(COMP)[::-1]

revcomp('ATGGCC')   # 'GGCCAT'`,
        caption: 'Reverse complement in Python',
      },
      {
        type: 'p',
        text: 'This matters constantly. Files store only one strand, called the forward or + strand, because the other is implied. But genes lie on either strand, and a sequencing machine reads fragments from both at random. Any search for a pattern in DNA has to check the pattern and its reverse complement.',
      },
      {
        type: 'note',
        kind: 'caution',
        text: 'The other strand is not the reverse of the string, and it is not the plain complement. It is both operations together. Using only one of them is a classic bug.',
      },
      { type: 'h', text: 'k-mers' },
      {
        type: 'p',
        text: 'A [[k-mer]] is a substring of length k. A sequence of length L contains L − k + 1 of them, overlapping, and there are 4ᵏ possible DNA k-mers. They are the workhorse of sequence software: hash them to build an index, count them to summarize a data set, or compare two sequences by the k-mers they share.',
      },
      {
        type: 'code',
        text: `def kmers(seq: str, k: int) -> list[str]:
    return [seq[i:i + k] for i in range(len(seq) - k + 1)]

kmers('ATGGCC', 3)  # ['ATG', 'TGG', 'GGC', 'GCC']`,
      },
      {
        type: 'p',
        text: 'The choice of k is a trade-off. Short k-mers occur everywhere by chance. Longer ones are more specific, but a single sequencing error or real difference destroys every k-mer that overlaps it. Because either strand may be read, tools often store the *canonical* k-mer: whichever of the k-mer and its reverse complement sorts first.',
      },
      {
        type: 'note',
        kind: 'key',
        text: 'A DNA sequence is a string with a direction (5′→3′) and an implied partner, its reverse complement. Code that ignores the second strand sees only half the data.',
      },
    ],
    analogy: {
      text: 'A genome is like a very large read-only text file over a 4-character alphabet, and the second strand is like a mirrored copy stored under a fixed transform. As with a mirrored disk, the cell uses one strand to repair damage to the other.',
      breaksDown:
        'A file has one reading direction and one meaning. In DNA both strands carry genes, read in opposite directions. The string also hides chemistry that matters: bases can carry chemical marks, and DNA is folded and packed in ways that control which parts the cell reads. None of that is in the letters.',
    },
    workedExample: {
      title: 'The first twelve bases of the insulin coding sequence',
      blocks: [
        {
          type: 'p',
          text: 'The protein-coding part of the human insulin gene, INS, begins with these twelve bases, written 5′→3′:',
        },
        { type: 'code', text: `5′-ATGGCCCTGTGG-3′` },
        {
          type: 'list',
          ordered: true,
          items: [
            'Complement each base (A↔T, C↔G): `TACCGGGACACC`. This is the partner strand, but read 3′→5′.',
            'Reverse it to read the partner 5′→3′: `CCACAGGGCCAT`. That is the reverse complement.',
            'Sanity check: the original starts with `ATG`, so the reverse complement must end with `CAT`. It does.',
            'Count 3-mers: L − k + 1 = 12 − 3 + 1 = 10. The first four are `ATG`, `TGG`, `GGC`, `GCC`.',
            'Read non-overlapping triplets instead and you get `ATG GCC CTG TGG`. Cells read messenger RNA three bases at a time, each triplet (a [[codon]]) naming one amino acid: here M, A, L, W, the start of the insulin precursor.',
          ],
        },
        {
          type: 'p',
          text: 'Notice the difference between steps 4 and 5. k-mers are an overlapping sliding window used by software. Codons are a non-overlapping reading used by the cell.',
        },
      ],
    },
    checks: [
      {
        id: 'compbio-1-c1',
        conceptId: 'cb.sequences-strings',
        difficulty: 1,
        prompt: 'What is the reverse complement of the DNA sequence 5′-AACG-3′?',
        answer: 2,
        choices: [
          { text: 'TTGC', explanation: 'This is the complement without the reversal. It is the partner strand read 3′→5′, which is not how sequences are written.' },
          { text: 'GCAA', explanation: 'This is the reverse without the complement. The partner strand has paired bases, not the same ones.' },
          { text: 'CGTT', explanation: 'Correct. Complementing gives TTGC, and reversing that gives CGTT, the partner strand read 5′→3′.' },
          { text: 'UUGC', explanation: 'U appears in RNA, not DNA, and this string is also not reversed.' },
        ],
      },
      {
        id: 'compbio-1-c2',
        conceptId: 'cb.sequences-strings',
        difficulty: 1,
        prompt: 'Why do sequence files store only one strand of a double-stranded DNA molecule?',
        answer: 0,
        choices: [
          { text: 'The other strand is fully determined by base pairing, so it can be computed as the reverse complement', explanation: 'Correct. A pairs with T and G with C, so one strand implies the other.' },
          { text: 'Only one strand contains genes', explanation: 'Genes are found on both strands. The stored strand is a convention, not the only meaningful one.' },
          { text: 'Sequencing machines can only read the forward strand', explanation: 'Sequencers read fragments from both strands at random, which is exactly why software must handle reverse complements.' },
          { text: 'The second strand is made of RNA and is stored separately', explanation: 'Both strands of the double helix are DNA. RNA is a separate single-stranded copy made from DNA.' },
        ],
      },
      {
        id: 'compbio-1-c3',
        conceptId: 'cb.kmers',
        difficulty: 1,
        prompt: 'How many 5-mers does a 100-base sequence contain, counting every overlapping position?',
        answer: 3,
        choices: [
          { text: '20', explanation: 'That counts non-overlapping chunks. k-mers slide one base at a time and overlap.' },
          { text: '100', explanation: 'The last four start positions do not have five bases left, so not every position starts a 5-mer.' },
          { text: '95', explanation: 'This is L − k. The formula is L − k + 1, a standard off-by-one.' },
          { text: '96', explanation: 'Correct. L − k + 1 = 100 − 5 + 1 = 96 start positions.' },
        ],
      },
      {
        id: 'compbio-1-c4',
        conceptId: 'cb.kmers',
        difficulty: 2,
        prompt: 'A tool stores "canonical" k-mers. What problem does that solve?',
        answer: 1,
        choices: [
          { text: 'It removes k-mers that contain sequencing errors', explanation: 'Canonical form says nothing about errors. Error filtering is usually done by discarding very rare k-mers.' },
          { text: 'A k-mer and its reverse complement come from the same place in the double-stranded molecule, so they are counted as one', explanation: 'Correct. Reads come from either strand, so the same locus yields both forms. Picking one representative merges them.' },
          { text: 'It makes k-mers non-overlapping, like codons', explanation: 'k-mers remain an overlapping sliding window. Canonical form only chooses between two strand orientations.' },
          { text: 'It converts RNA k-mers to DNA k-mers', explanation: 'That is a simple U to T substitution and is unrelated to canonical k-mers.' },
        ],
      },
    ],
    challenge: [
      {
        id: 'compbio-1-x1',
        conceptId: 'cb.sequences-strings',
        difficulty: 3,
        prompt:
          'You search the forward strand of a chromosome for the motif `GAATTC` and also, to be safe, for its reverse complement. Your colleague says the second search is redundant for this motif. Are they right?',
        answer: 1,
        choices: [
          { text: 'No. Every motif needs both searches, because the two strands always differ', explanation: 'The strands differ as whole molecules, but a specific short string can equal its own reverse complement.' },
          { text: 'Yes. The reverse complement of `GAATTC` is `GAATTC`, so both searches find the same sites', explanation: 'Correct. Complement gives CTTAAG, reversed gives GAATTC. Such sequences are called palindromic in biology, and they read the same on both strands.' },
          { text: 'Yes, because motifs only ever occur on the forward strand', explanation: 'Motifs occur on both strands. The search is redundant here only because this motif is its own reverse complement.' },
          { text: 'No. The reverse complement is `CTTAAG`, a different string', explanation: 'CTTAAG is the complement only. Reversing it gives GAATTC again.' },
        ],
      },
      {
        id: 'compbio-1-x2',
        conceptId: 'cb.kmers',
        difficulty: 3,
        prompt:
          'A 150-base read contains exactly one sequencing error, at position 75. With k = 31, how many of the read\'s k-mers are affected, and what does that imply?',
        answer: 0,
        choices: [
          { text: '31 of the 120 k-mers contain the error, so one wrong base removes about a quarter of the read\'s exact matches', explanation: 'Correct. There are 150 − 31 + 1 = 120 k-mers, and every k-mer starting at positions 45 to 75 covers base 75. Larger k means each error costs more k-mers.' },
          { text: '1 of the 150 k-mers contains the error, so errors barely matter', explanation: 'A single base is covered by up to k overlapping windows, not one, and the read has 120 k-mers, not 150.' },
          { text: 'All 120 k-mers are affected, because the read no longer matches the genome', explanation: 'Only windows that overlap position 75 change. k-mers entirely to the left or right of it are still exact.' },
          { text: '75 k-mers are affected, the ones that start before the error', explanation: 'A k-mer starting at position 1 ends at position 31 and never reaches base 75. Only starts 45 to 75 overlap it.' },
        ],
      },
    ],
  },

  // ---------------------------------------------------------------- 2
  {
    id: 'compbio-2',
    strand: 'compbio',
    order: 2,
    tier: 'novice',
    title: 'File formats: FASTA, FASTQ, VCF, BED and GFF',
    minutes: 8,
    conceptIds: ['cb.fasta-fastq', 'cb.vcf-annotations'],
    summary:
      'Five plain-text formats carry most genomic data, and they disagree about whether coordinates start at 0 or 1.',
    body: [
      { type: 'h', text: 'Sequences: FASTA and FASTQ' },
      {
        type: 'p',
        text: '[[FASTA]] stores named sequences. A record is a header line starting with `>` followed by sequence lines, usually wrapped at 60 to 80 characters. A [[reference genome]], the agreed representative sequence for a species, is distributed as FASTA with one record per chromosome.',
      },
      {
        type: 'code',
        text: `>seq1 an example record
ATGGCCCTGTGGATGCGCCTCCTG
CCCCTGCTGGCG`,
        caption: 'FASTA',
      },
      {
        type: 'p',
        text: '[[FASTQ]] stores [[read]]s, the short sequences a sequencing machine outputs. Each record is exactly four lines: `@` name, bases, a `+` separator, and one quality character per base.',
      },
      {
        type: 'code',
        text: `@read_001
GATTTGGGGTTCAAAGCAGT
+
IIIIIIIIIIIIIIII5?#I`,
        caption: 'FASTQ: one record',
      },
      {
        type: 'p',
        text: 'Each quality character encodes a [[Phred quality score|phred-score]] Q as the ASCII character with code Q + 33. Q is defined from the estimated error probability p of that base: Q = −10 × log₁₀(p). So `I` (code 73) is Q40, one error in 10,000. `5` is Q20, one in 100. `#` is Q2, close to a guess.',
      },
      { type: 'h', text: 'Variants: VCF' },
      {
        type: 'p',
        text: '[[VCF]] lists positions where samples differ from the reference. Header lines start with `##`, then one tab-separated line per [[variant]].',
      },
      {
        type: 'code',
        text: `##fileformat=VCFv4.2
#CHROM  POS        ID         REF  ALT  QUAL  FILTER  INFO   FORMAT  sample1
chr10   112998590  rs7903146  C    T    812   PASS    DP=31  GT:AD   0/1:16,15`,
        caption: 'VCF (tabs shown as spaces). This is a well-studied diabetes-associated variant in TCF7L2.',
      },
      {
        type: 'list',
        items: [
          '`CHROM`, `POS`: where. POS is 1-based.',
          '`REF`, `ALT`: the reference base(s) and the alternative seen, both on the forward strand.',
          '`QUAL`, `FILTER`: confidence in the call and whether it passed filters.',
          '`INFO`: per-site annotations, here total read depth.',
          '`FORMAT` and sample columns: per-sample data. `GT` 0/1 means one reference copy and one alternative copy. `AD` gives reads supporting each.',
        ],
      },
      { type: 'h', text: 'Intervals: BED and GFF/GTF' },
      {
        type: 'p',
        text: '[[BED]] describes plain intervals: chromosome, start, end, then optional columns. [[GFF]] and its relative GTF describe gene models: one line per feature (gene, transcript, exon), with a strand column and attributes that link exons to their parent gene.',
      },
      {
        type: 'code',
        text: `# BED: the 100 bases numbered 1001..1100
chr17  1000  1100  example_exon  0  +

# GTF: the same 100 bases
chr17  example  exon  1001  1100  .  +  .  gene_id "ENSG00000186868"; gene_name "MAPT";`,
        caption: 'Same interval, two conventions (toy coordinates)',
      },
      {
        type: 'p',
        text: 'Coordinates in all these formats count along the forward strand, and start is never greater than end. A gene on the reverse strand is marked `-` in the strand column, and its biological beginning is then at the larger coordinate.',
      },
      {
        type: 'table',
        head: ['Format', 'Coordinates', 'Length of an interval'],
        rows: [
          ['BED', '0-based, half-open [start, end)', 'end − start'],
          ['GFF/GTF, VCF', '1-based, closed [start, end]', 'end − start + 1'],
        ],
      },
      {
        type: 'note',
        kind: 'caution',
        text: 'Mixing the two conventions produces results that are wrong by one base and look entirely plausible. Check the convention every time you convert between formats or call a library.',
      },
      {
        type: 'note',
        kind: 'key',
        text: 'FASTA is sequence, FASTQ is sequence plus per-base confidence, VCF is differences from a reference, BED and GFF are intervals on it. BED counts from 0 and excludes the end. Nearly everything else counts from 1 and includes it.',
      },
    ],
    analogy: {
      text: 'BED intervals behave like Python slices: `seq[1000:1100]` is exactly the BED interval 1000 to 1100, and its length is end minus start. GFF and VCF positions behave like line numbers in a text editor: the first one is 1 and a range includes both ends.',
      breaksDown:
        'A slice refers to one fixed string. Genomic coordinates only mean something relative to a named version of the reference genome (for humans, GRCh37 or GRCh38), and the same gene has different coordinates in each. A position without its genome build is not a complete address.',
    },
    workedExample: {
      title: 'Decoding one FASTQ record and one coordinate conversion',
      blocks: [
        { type: 'p', text: 'Take the FASTQ record from the lesson. Its quality line is `IIIIIIIIIIIIIIII5?#I`.' },
        {
          type: 'list',
          ordered: true,
          items: [
            'Check the record is valid: 20 bases, 20 quality characters. The lengths must match.',
            'Decode base 17, character `5`. Its ASCII code is 53, so Q = 53 − 33 = 20. Then p = 10^(−20/10) = 0.01.',
            'Decode base 18, `?`: code 63, Q30, p = 0.001.',
            'Decode base 19, `#`: code 35, Q2, p = 10^(−0.2) ≈ 0.63. This base is more likely wrong than right.',
            'The other 17 bases are `I`: Q40, p = 0.0001 each.',
            'Expected number of errors in the read is the sum of the p values: 17 × 0.0001 + 0.01 + 0.001 + 0.63 ≈ 0.64, almost all from one base.',
          ],
        },
        {
          type: 'p',
          text: 'Now a conversion. The VCF line in the lesson has POS 112998590, a single base. As a BED interval that base is start 112998589, end 112998590: subtract 1 from the start, leave the end alone. Length is end − start = 1, as it should be.',
        },
      ],
    },
    checks: [
      {
        id: 'compbio-2-c1',
        conceptId: 'cb.fasta-fastq',
        difficulty: 1,
        prompt: 'What does a FASTQ record contain that a FASTA record does not?',
        answer: 1,
        choices: [
          { text: 'The position of the sequence on the reference genome', explanation: 'Neither format stores positions. Reads get positions only after mapping, which is recorded in SAM/BAM files.' },
          { text: 'A quality score for every base', explanation: 'Correct. The fourth line of each FASTQ record holds one quality character per base, encoding the estimated error probability.' },
          { text: 'The sequence of the opposite strand', explanation: 'Neither format stores the partner strand. It is implied by base pairing.' },
          { text: 'A list of variants found in the sequence', explanation: 'Variants are stored in VCF, and only after reads have been compared to a reference.' },
        ],
      },
      {
        id: 'compbio-2-c2',
        conceptId: 'cb.fasta-fastq',
        difficulty: 2,
        prompt: 'A base has Phred quality 30. What is the estimated probability that the base call is wrong?',
        answer: 3,
        choices: [
          { text: '30%', explanation: 'Phred scores are logarithmic, not percentages. Higher Q means a lower error probability.' },
          { text: '1 in 30', explanation: 'The relation is Q = −10 × log₁₀(p), not p = 1/Q.' },
          { text: '1 in 100', explanation: 'That is Q20. Every 10 points of Q is another factor of 10.' },
          { text: '1 in 1,000', explanation: 'Correct. p = 10^(−30/10) = 0.001.' },
        ],
      },
      {
        id: 'compbio-2-c3',
        conceptId: 'cb.vcf-annotations',
        difficulty: 2,
        prompt: 'A BED line reads `chr2  500  520`. Which bases does it cover, in 1-based numbering, and how many?',
        answer: 0,
        choices: [
          { text: 'Bases 501 to 520, which is 20 bases', explanation: 'Correct. BED start is 0-based, so add 1 to get the first base. The end is exclusive in 0-based terms, which equals the last base in 1-based terms. Length is 520 − 500 = 20.' },
          { text: 'Bases 500 to 520, which is 21 bases', explanation: 'This reads the BED line as 1-based and closed, which is the GFF convention.' },
          { text: 'Bases 500 to 519, which is 20 bases', explanation: 'Those are the correct 0-based indices, but the question asks for 1-based numbering, where every index is one higher.' },
          { text: 'Bases 501 to 521, which is 21 bases', explanation: 'Only the start shifts by one. The 0-based exclusive end already equals the 1-based inclusive end.' },
        ],
      },
      {
        id: 'compbio-2-c4',
        conceptId: 'cb.vcf-annotations',
        difficulty: 2,
        prompt: 'In a VCF sample column, the genotype field `GT` is `0/1`. What does that say about this person at this site?',
        answer: 2,
        choices: [
          { text: 'The variant was seen in 1 read out of the total', explanation: 'Read counts are in other fields such as AD or DP. GT describes the inferred genotype, not counts.' },
          { text: 'The site failed quality filters', explanation: 'Filter status is in the FILTER column. GT is about which alleles the person carries.' },
          { text: 'They carry one copy of the reference allele and one copy of the alternative allele', explanation: 'Correct. Humans have two copies of most chromosomes. 0 means REF and 1 means the first ALT, so 0/1 is one of each.' },
          { text: 'They carry two copies of the alternative allele', explanation: 'That would be written 1/1.' },
        ],
      },
    ],
    challenge: [
      {
        id: 'compbio-2-x1',
        conceptId: 'cb.vcf-annotations',
        difficulty: 3,
        prompt:
          'A GTF file lists an exon on chr5 from 2001 to 2300. You load it into a tool that expects BED and it reports the exon as 299 bases long. What happened, and what is the true length?',
        answer: 3,
        choices: [
          { text: 'Nothing is wrong: 2300 − 2001 = 299 is the true length', explanation: 'GTF intervals are closed, so both end bases count. The length is end − start + 1.' },
          { text: 'The tool dropped the last base. The true length is 301', explanation: 'The lost base is the first one, not the last, and the true length is 300.' },
          { text: 'GTF is 0-based, so the tool should have added 1 to the end. The true length is 299', explanation: 'GTF is 1-based and closed. It is BED that is 0-based.' },
          { text: 'The 1-based start was used as a 0-based start, dropping the first base. The true length is 300', explanation: 'Correct. The exon has 2300 − 2001 + 1 = 300 bases. The right BED line is 2000 to 2300. Using 2001 as a BED start shifts the start right by one base.' },
        ],
      },
      {
        id: 'compbio-2-x2',
        conceptId: 'cb.fasta-fastq',
        difficulty: 3,
        prompt:
          'A pipeline discards any read whose *average* Phred score is below 30. A 4-base toy read has qualities 40, 40, 40, 2. It passes (average 30.5). What is wrong with using this average to mean "about 1 error per 1,000 bases"?',
        answer: 1,
        choices: [
          { text: 'Nothing. An average of Q30 means the average error probability is 0.001', explanation: 'Q is a logarithm of probability. Averaging logs is not the same as averaging the probabilities.' },
          { text: 'Phred is a log scale, so the mean Q hides the bad base: the mean error probability here is about 0.16, not 0.001', explanation: 'Correct. The error probabilities are 0.0001, 0.0001, 0.0001 and 0.63. Their mean is roughly 0.16. One should average p, or sum p to get expected errors.' },
          { text: 'The Q2 base should count as Q35 after subtracting the ASCII offset of 33', explanation: 'The offset applies when decoding characters to scores. The numbers given are already scores.' },
          { text: 'Average quality cannot be computed for reads shorter than the k-mer size', explanation: 'Quality averaging has nothing to do with k-mers. The issue is averaging on a log scale.' },
        ],
      },
    ],
  },

  // ---------------------------------------------------------------- 3
  {
    id: 'compbio-3',
    strand: 'compbio',
    order: 3,
    tier: 'developing',
    title: 'Pairwise alignment and scoring',
    minutes: 10,
    conceptIds: ['cb.alignment', 'cb.scoring'],
    summary:
      'Alignment lines up two sequences to show what was kept, substituted, inserted or deleted, and dynamic programming finds the best arrangement under a biological scoring scheme.',
    body: [
      { type: 'h', text: 'What an alignment claims' },
      {
        type: 'p',
        text: 'Sequences change over generations: a base is substituted, or a few are inserted or deleted. A [[pairwise alignment|alignment]] writes two sequences one above the other, adding gap characters (`-`) so that positions believed to share an origin sit in the same column. Each column is a match, a mismatch or a gap. Sequences that are similar because they descend from a common ancestor are called [[homologous|homolog]].',
      },
      { type: 'h', text: 'Global and local' },
      {
        type: 'list',
        items: [
          '**Global** alignment ([[Needleman–Wunsch|needleman-wunsch]]) aligns both sequences end to end. Use it for two sequences of similar length that you expect to be related throughout, such as the same gene in human and chimpanzee.',
          '**Local** alignment ([[Smith–Waterman|smith-waterman]]) finds the best-scoring pair of substrings and ignores the rest. Use it when only a region is shared, such as one conserved domain in two otherwise different proteins.',
        ],
      },
      { type: 'h', text: 'Dynamic programming' },
      {
        type: 'p',
        text: 'Both use the same table. Cell F(i, j) holds the best score for aligning the first i letters of one sequence with the first j of the other. Each cell depends on three neighbours:',
      },
      {
        type: 'code',
        text: `F(i, j) = max( F(i-1, j-1) + s(a_i, b_j),   # align a_i with b_j
               F(i-1, j)   - gap,            # a_i against a gap
               F(i, j-1)   - gap )           # b_j against a gap

Global: F(i, 0) = -i * gap, F(0, j) = -j * gap. Answer is the last cell.
Local:  add 0 as a fourth option, start edges at 0. Answer is the largest cell.`,
      },
      {
        type: 'p',
        text: 'Time and memory are O(mn). You recover the alignment by tracing back from the answer cell through the choices that produced each score.',
      },
      { type: 'h', text: 'Scoring is where the biology lives' },
      {
        type: 'p',
        text: 'For DNA, simple match and mismatch scores are common. For proteins, not all substitutions are equal. Swapping one amino acid for a chemically similar one often leaves the protein working, so evolution tolerates it. A [[substitution matrix]] such as [[BLOSUM62]] gives a score for every pair of amino acids, derived from how often each swap is seen in alignments of related proteins compared with chance. In BLOSUM62, tryptophan matching tryptophan scores +11, leucine swapped for the similar isoleucine scores +2, and aspartate swapped for leucine scores −4.',
      },
      {
        type: 'p',
        text: 'Gaps get a [[gap penalty]]. A single mutation event often inserts or deletes several letters at once, so most tools use *affine* penalties: a large cost to open a gap and a small cost for each further position. One long gap then costs less than several scattered ones.',
      },
      {
        type: 'note',
        kind: 'caution',
        text: 'The optimal alignment is optimal only for the scores you chose. Change the matrix or gap penalty and a different alignment can win. The algorithm guarantees the best score, not the true evolutionary history.',
      },
      {
        type: 'note',
        kind: 'key',
        text: 'Alignment is an optimization: dynamic programming finds the arrangement with the highest total score, and the scoring scheme encodes which changes biology makes likely.',
      },
    ],
    analogy: {
      text: 'Global alignment is [[edit distance]] with the sign flipped. Set match to 0 and mismatch and gap to −1, and the Needleman–Wunsch score is exactly minus the Levenshtein distance, computed with the same table you would write for a diff or a spell checker.',
      breaksDown:
        'Edit distance treats every edit as equal. Biological scoring does not: a leucine to isoleucine swap is nearly free, aspartate to leucine is costly, and a three-letter gap is cheaper than three separate gaps. Matches also earn positive scores, which is what makes local alignment possible: a region is worth reporting only if it scores above zero.',
    },
    workedExample: {
      title: 'Needleman–Wunsch on GCAT and GAT',
      blocks: [
        {
          type: 'p',
          text: 'Align `GCAT` (columns) with `GAT` (rows). Scores: match +1, mismatch −1, gap −1 per position.',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            'Fill the first row and column with 0, −1, −2, ... : aligning a prefix against nothing costs one gap per letter.',
            'Fill each remaining cell with the best of diagonal + s, up − 1, left − 1.',
          ],
        },
        {
          type: 'table',
          head: ['', '(empty)', 'G', 'C', 'A', 'T'],
          rows: [
            ['**(empty)**', '0', '−1', '−2', '−3', '−4'],
            ['**G**', '−1', '1', '0', '−1', '−2'],
            ['**A**', '−2', '0', '0', '1', '0'],
            ['**T**', '−3', '−1', '−1', '0', '2'],
          ],
        },
        {
          type: 'p',
          text: 'Check one cell: row A, column A. Diagonal is 0 and A matches A, giving 1. Up is −1 − 1 = −2. Left is 0 − 1 = −1. The maximum is 1.',
        },
        {
          type: 'p',
          text: 'The last cell is 2. Trace back from it: diagonal (T/T), diagonal (A/A), left (C against a gap), diagonal (G/G).',
        },
        { type: 'code', text: `GCAT
G-AT` },
        {
          type: 'p',
          text: 'Three matches and one gap: 3 − 1 = 2, which agrees with the table. The alignment proposes that one sequence gained or lost a C.',
        },
      ],
    },
    checks: [
      {
        id: 'compbio-3-c1',
        conceptId: 'cb.alignment',
        difficulty: 1,
        prompt: 'In a pairwise alignment, what does a gap character (`-`) in one sequence represent?',
        answer: 0,
        choices: [
          { text: 'A proposed insertion or deletion: letters present in one sequence with no counterpart in the other', explanation: 'Correct. A gap says that one lineage gained these letters or the other lost them. The alignment alone cannot tell which.' },
          { text: 'A base that the sequencing machine could not read', explanation: 'An unreadable base is written N in the sequence itself. Gaps are added by the alignment, not by the sequencer.' },
          { text: 'A position where the two sequences have different letters', explanation: 'That is a mismatch, where two letters are placed in the same column. A gap pairs a letter with nothing.' },
          { text: 'The boundary between two genes', explanation: 'Gaps carry no information about gene structure. They only pad one sequence so that related positions line up.' },
        ],
      },
      {
        id: 'compbio-3-c2',
        conceptId: 'cb.alignment',
        difficulty: 2,
        prompt:
          'You have a 2,000-residue protein and a 150-residue protein and suspect they share one short functional region. Which kind of alignment fits?',
        answer: 2,
        choices: [
          { text: 'Global, because it guarantees an optimal result', explanation: 'Both methods are optimal for their own objective. A global alignment would be forced to pair the short protein against the whole long one, mostly with gaps.' },
          { text: 'Global, because local alignment cannot handle gaps', explanation: 'Local alignment handles gaps in the same way. The difference is whether the ends of the sequences must be included.' },
          { text: 'Local, because it finds the best-matching pair of substrings and ignores unrelated flanks', explanation: 'Correct. Smith–Waterman lets the alignment start and stop anywhere, which is what a shared region inside otherwise unrelated sequences needs.' },
          { text: 'Neither. Alignment requires sequences of equal length', explanation: 'Alignment exists precisely to compare sequences of different lengths, using gaps.' },
        ],
      },
      {
        id: 'compbio-3-c3',
        conceptId: 'cb.scoring',
        difficulty: 2,
        prompt: 'Why does BLOSUM62 give leucine → isoleucine a positive score but aspartate → leucine a negative one?',
        answer: 3,
        choices: [
          { text: 'Leucine and isoleucine are next to each other in the alphabet of one-letter codes', explanation: 'Letter codes are arbitrary labels. The scores come from observed substitution frequencies.' },
          { text: 'Positive scores are given to the most common amino acids, whatever they are swapped with', explanation: 'Scores depend on the pair, not on how common each amino acid is alone. Frequency is corrected for when the matrix is built.' },
          { text: 'The matrix is the edit distance between the amino acid names', explanation: 'Nothing about the matrix is derived from names. It is derived from alignments of related proteins.' },
          { text: 'In related proteins the first swap is seen more often than chance predicts and the second less often, because similar amino acids usually preserve function', explanation: 'Correct. Entries are log-odds scores from real alignments. Chemically similar pairs substitute for each other often, and dissimilar pairs rarely survive.' },
        ],
      },
      {
        id: 'compbio-3-c4',
        conceptId: 'cb.scoring',
        difficulty: 2,
        prompt:
          'In the Needleman–Wunsch table with match +1, mismatch −1 and gap −1, a cell has diagonal neighbour 3, upper neighbour 5 and left neighbour 2. The two letters for this cell differ. What goes in the cell?',
        answer: 1,
        choices: [
          { text: '2', explanation: 'This takes diagonal + mismatch (3 − 1 = 2) without checking the other options. The cell takes the maximum of all three.' },
          { text: '4', explanation: 'Correct. Diagonal gives 3 − 1 = 2, up gives 5 − 1 = 4, left gives 2 − 1 = 1. The maximum is 4.' },
          { text: '5', explanation: 'Coming from the upper neighbour means adding a gap, which costs 1. The value is 5 − 1.' },
          { text: '6', explanation: 'No move adds to the upper neighbour. Only a diagonal match adds +1, and here the letters differ.' },
        ],
      },
    ],
    challenge: [
      {
        id: 'compbio-3-x1',
        conceptId: 'cb.scoring',
        difficulty: 3,
        prompt:
          'Two alignments of the same pair of sequences each have 10 matches and 3 gap positions. In alignment P the gaps form one run of 3. In alignment Q they are three separate single gaps. Match is +2, gap opening −5, each gap position (including the first) −1. Which scores higher, and by how much?',
        answer: 2,
        choices: [
          { text: 'They score the same, because both have 3 gap positions', explanation: 'That would be true for a linear gap penalty. With affine penalties, the number of separate gaps matters.' },
          { text: 'Q is higher by 10', explanation: 'The sign is reversed. Opening more gaps costs more, so Q is lower.' },
          { text: 'P is higher by 10', explanation: 'Correct. P: 20 − (5 + 3) = 12. Q: 20 − 3 × (5 + 1) = 2. Affine penalties favour one long gap, matching the biology of single insertion or deletion events.' },
          { text: 'P is higher by 5', explanation: 'Q opens two more gaps than P, and each extra opening costs 5, so the difference is 10.' },
        ],
      },
      {
        id: 'compbio-3-x2',
        conceptId: 'cb.alignment',
        difficulty: 3,
        prompt:
          'A student aligns two unrelated random DNA sequences of 1,000 bases with Needleman–Wunsch (match +1, mismatch −1, gap −1) and reports "over 70% identity in the aligned columns, so they are probably homologous". What is the flaw?',
        answer: 0,
        choices: [
          { text: 'An optimal aligner maximizes matches by placing gaps, so even random sequences look far better than the 25% expected without gaps. Significance must be judged against what chance produces', explanation: 'Correct. The algorithm always returns its best arrangement, whether or not the sequences are related. A score means something only compared with scores from unrelated sequences.' },
          { text: 'Needleman–Wunsch cannot align DNA, only protein', explanation: 'It works for any alphabet. The scoring scheme changes, not the algorithm.' },
          { text: 'Random DNA sequences should give 0% identity, so the program must have a bug', explanation: 'With four letters, two random sequences agree at about 25% of positions even with no gaps at all.' },
          { text: 'Homology can only be shown with local alignment', explanation: 'Either method can support homology. The issue is the missing comparison with chance, not global versus local.' },
        ],
      },
    ],
  },

  // ---------------------------------------------------------------- 4
  {
    id: 'compbio-4',
    strand: 'compbio',
    order: 4,
    tier: 'developing',
    title: 'BLAST and biological databases',
    minutes: 8,
    conceptIds: ['cb.blast', 'cb.databases'],
    summary:
      'BLAST trades guaranteed optimality for speed to search huge sequence databases, and the databases it searches each have their own identifier scheme.',
    body: [
      { type: 'h', text: 'Why a heuristic' },
      {
        type: 'p',
        text: 'Smith–Waterman costs O(mn) per pair. Public databases hold hundreds of millions of sequences, so running it against every entry is too slow for routine use. [[BLAST]] gives up the guarantee of finding the best local alignment and gets answers in seconds.',
      },
      { type: 'h', text: 'Seed and extend' },
      {
        type: 'list',
        ordered: true,
        items: [
          '**Seed.** Break the query into short words, which are k-mers: by default 3 amino acids for proteins and 11 or more bases for DNA. Look them up in a precomputed index of the database. For proteins, words that score highly against a query word under the substitution matrix also count.',
          '**Extend.** From each seed hit, extend the alignment in both directions while the score keeps rising, and stop when it falls too far below the best seen.',
          '**Evaluate.** Refine promising hits with gapped alignment and report them with statistics.',
        ],
      },
      {
        type: 'p',
        text: 'The cost: two sequences that are truly related but share no seed word are never examined. Very distant relatives can be missed.',
      },
      { type: 'h', text: 'The E-value' },
      {
        type: 'p',
        text: 'Each hit has a score and an [[E-value]]: the number of hits with a score at least that good that you would expect by chance alone in a database of this size. An E-value of 10⁻⁵⁰ means chance is not a serious explanation. An E-value of 5 means about five such hits are expected from unrelated sequences.',
      },
      {
        type: 'note',
        kind: 'caution',
        text: 'An E-value is an expected count, not a probability, and it can exceed 1. It also grows with database size: the same alignment gets a worse E-value when searched against a larger database.',
      },
      { type: 'h', text: 'Databases and identifiers' },
      {
        type: 'p',
        text: 'A database record is addressed by an [[accession]], a stable identifier. Learn to recognize the main schemes:',
      },
      {
        type: 'table',
        head: ['Source', 'What it holds', 'Example for human insulin'],
        rows: [
          ['[[GenBank]] (NCBI)', 'Archive of sequences as submitted by researchers. Redundant, variable quality', 'many records'],
          ['[[RefSeq]] (NCBI)', 'Curated, one reference record per molecule. Prefix gives the type', '`NC_000011` chromosome 11, `NM_000207` mRNA, `NP_000198` protein'],
          ['[[Ensembl]]', 'Genome annotation: genes and transcripts placed on the genome', '`ENSG00000254647` gene, `ENST...` transcripts'],
          ['[[UniProt]]', 'Protein sequences with curated function', '`P01308`'],
        ],
      },
      {
        type: 'p',
        text: 'RefSeq prefixes: `NC_` is a chromosome, `NM_` a messenger RNA, `NP_` a protein. In Ensembl, `ENSG` is a gene and `ENST` a transcript. A version suffix such as `.3` changes whenever the sequence itself changes. Gene symbols like INS are convenient for people, but symbols get renamed and reused, so pipelines should key on accessions.',
      },
      {
        type: 'note',
        kind: 'key',
        text: 'BLAST finds candidates with exact short seeds and only then aligns. Judge hits by E-value, and record database accessions with versions, not gene names alone.',
      },
    ],
    analogy: {
      text: 'BLAST works like a search engine with an inverted index. The index maps short words to the places they occur, the query is broken into words, and only documents that share a word are scored in detail.',
      breaksDown:
        'A search engine ranks by relevance to a person. BLAST ranks by a statistical model of chance similarity, and the claim behind a good hit is evolutionary: the two sequences probably share an ancestor. Shared ancestry suggests similar function but does not prove it, and database annotations copied from one similar sequence to the next can spread mistakes.',
    },
    workedExample: {
      title: 'Reading a BLAST result table',
      blocks: [
        {
          type: 'p',
          text: 'You have a 110-residue protein sequence from a mouse experiment and no label for it. You run a protein BLAST search against human proteins and get this illustrative table:',
        },
        {
          type: 'table',
          head: ['Hit', 'Identity', 'Query covered', 'E-value'],
          rows: [
            ['NP_000198 insulin preproprotein', '82%', '100%', '2 × 10⁻⁵⁵'],
            ['Insulin-like growth factor 2', '40%', '65%', '3 × 10⁻⁸'],
            ['An unrelated membrane protein', '31%', '18%', '4.1'],
          ],
        },
        {
          type: 'list',
          ordered: true,
          items: [
            'Hit 1: tiny E-value, full coverage. The query is almost certainly mouse insulin, and human insulin is its counterpart.',
            'Hit 2: still far below 1, so not chance. Insulin-like growth factors are known relatives of insulin: homologous, but a different protein with a different job.',
            'Hit 3: E-value 4.1 means about four hits this good are expected by chance in this database. Ignore it, even though 31% identity sounds meaningful.',
            'Follow the accession: `NP_` marks a RefSeq protein. Its mRNA is `NM_000207`, and the UniProt entry `P01308` describes how the precursor is cut into mature insulin.',
          ],
        },
      ],
    },
    checks: [
      {
        id: 'compbio-4-c1',
        conceptId: 'cb.blast',
        difficulty: 1,
        prompt: 'What is the first step BLAST takes to avoid aligning the query against every database sequence in full?',
        answer: 1,
        choices: [
          { text: 'It aligns only the first 100 letters of each database sequence', explanation: 'BLAST does not truncate sequences. It uses an index to decide where to look at all.' },
          { text: 'It looks up short words from the query in an index to find seed matches', explanation: 'Correct. Only places that share a short word with the query are extended into alignments.' },
          { text: 'It sorts the database alphabetically and uses binary search for the query', explanation: 'Binary search finds exact whole-string matches. BLAST needs approximate matches of substrings.' },
          { text: 'It runs global alignment, which is faster than local alignment', explanation: 'Global and local alignment have the same O(mn) cost, and BLAST reports local alignments.' },
        ],
      },
      {
        id: 'compbio-4-c2',
        conceptId: 'cb.blast',
        difficulty: 2,
        prompt: 'A BLAST hit has an E-value of 3. What does this mean?',
        answer: 3,
        choices: [
          { text: 'There is a 3% probability that the hit is a false positive', explanation: 'An E-value is an expected count of chance hits, not a percentage or a probability.' },
          { text: 'The alignment contains 3 mismatches', explanation: 'Mismatch counts are reported separately. The E-value is a statistic about chance.' },
          { text: 'The query matches 3 database sequences', explanation: 'It is not a count of actual hits. It is how many hits this good chance alone would be expected to produce.' },
          { text: 'About 3 hits scoring this well would be expected by chance in a database of this size', explanation: 'Correct. With E near or above 1, the hit is no better than what unrelated sequences produce.' },
        ],
      },
      {
        id: 'compbio-4-c3',
        conceptId: 'cb.databases',
        difficulty: 1,
        prompt: 'What kind of record does the accession `NM_000207` identify?',
        answer: 0,
        choices: [
          { text: 'A RefSeq messenger RNA', explanation: 'Correct. `NM_` is the RefSeq prefix for a curated mRNA record.' },
          { text: 'A RefSeq protein', explanation: 'Proteins use the prefix `NP_`.' },
          { text: 'An Ensembl gene', explanation: 'Ensembl gene identifiers start with `ENSG`.' },
          { text: 'A whole chromosome', explanation: 'RefSeq chromosome records use `NC_`.' },
        ],
      },
      {
        id: 'compbio-4-c4',
        conceptId: 'cb.databases',
        difficulty: 2,
        prompt: 'Why is RefSeq usually a better choice than all of GenBank when you want one representative sequence for a human gene?',
        answer: 2,
        choices: [
          { text: 'GenBank contains only bacterial sequences', explanation: 'GenBank contains sequences from all kinds of organisms, including humans.' },
          { text: 'RefSeq is larger, so it is more likely to contain the gene', explanation: 'RefSeq is the smaller, derived set. Its value is curation, not size.' },
          { text: 'GenBank is an archive of submissions with many overlapping records, while RefSeq is curated to a non-redundant reference set', explanation: 'Correct. GenBank keeps what researchers submitted. RefSeq selects and maintains reference records for each gene, transcript and protein.' },
          { text: 'RefSeq records never change, so no version numbers are needed', explanation: 'RefSeq records are versioned precisely because sequences do get updated.' },
        ],
      },
    ],
    challenge: [
      {
        id: 'compbio-4-x1',
        conceptId: 'cb.blast',
        difficulty: 3,
        prompt:
          'You BLAST a short peptide against a database of 1 million proteins and one hit has E = 0.02. A colleague runs the identical query and gets the identical alignment and score against a database of 500 million proteins. Roughly what E-value do they see, and what should you conclude?',
        answer: 1,
        choices: [
          { text: 'Still 0.02, because the alignment and score are unchanged', explanation: 'The score is unchanged, but the E-value is a property of the score and the search space together.' },
          { text: 'About 10, because the expected number of chance hits scales with database size. The same alignment is no longer convincing on statistics alone', explanation: 'Correct. A 500-fold larger search space gives roughly 500 × 0.02 = 10 expected chance hits at that score. Searching more candidates creates more opportunities for chance matches.' },
          { text: 'About 0.00004, because a larger database gives more evidence', explanation: 'The direction is reversed. More unrelated sequences means more chance matches, not fewer.' },
          { text: 'It cannot be estimated, because E-values are not comparable between runs', explanation: 'They scale approximately linearly with the size of the search space, so a rough conversion is straightforward.' },
        ],
      },
      {
        id: 'compbio-4-x2',
        conceptId: 'cb.databases',
        difficulty: 3,
        prompt:
          'A collaborator sends a results table keyed by gene symbol. Your annotation file is keyed by Ensembl gene ID. After joining on a symbol lookup table, 4% of rows fail to match and a few match two Ensembl IDs. What is the most likely cause, and the right fix?',
        answer: 3,
        choices: [
          { text: 'The collaborator used the reverse strand. Reverse complement the symbols', explanation: 'Symbols are names, not sequences. Strand has no bearing on a name lookup.' },
          { text: 'Ensembl IDs are 0-based and symbols are 1-based. Shift by one', explanation: 'Coordinate conventions apply to positions, not identifiers.' },
          { text: 'BLAST missed the genes because they lack seed words. Lower the word size', explanation: 'No sequence search is involved in joining two tables by name.' },
          { text: 'Gene symbols are not stable or unique: some were renamed or are ambiguous between annotation releases. Ask for stable accessions and the annotation version used', explanation: 'Correct. Symbols change and can map to several records. Stable identifiers plus the release they came from make the join reproducible.' },
        ],
      },
    ],
  },

  // ---------------------------------------------------------------- 5
  {
    id: 'compbio-5',
    strand: 'compbio',
    order: 5,
    tier: 'proficient',
    title: 'Read mapping and variant calling',
    minutes: 10,
    conceptIds: ['cb.read-mapping', 'cb.variant-calling'],
    summary:
      'Short reads are placed on a reference genome using an index, and variants are then inferred from the stack of reads at each position while allowing for error.',
    body: [
      { type: 'h', text: 'The mapping problem' },
      {
        type: 'p',
        text: 'Sequencing one human genome on a short-read machine yields hundreds of millions of reads of about 150 bases, in random order and from either strand. [[Read mapping]] finds where each read came from on the 3-billion-base reference. Dynamic programming against the whole genome would need about 150 × 3 × 10⁹ cells per read. That is not feasible, so mappers index the reference once and reuse the index for every read.',
      },
      { type: 'h', text: 'Indexes' },
      {
        type: 'list',
        items: [
          '**[[FM-index]]** (bwa, bowtie2). Built on the Burrows–Wheeler transform, the same reversible permutation used in bzip2. It acts as a compressed suffix array: you can find every occurrence of an exact substring in time proportional to the substring length, not the genome length, and the human index fits in a few gigabytes of memory.',
          '**Hashed seeds** (minimap2 and others). Store the positions of selected k-mers, often *minimizers*, a sampled subset chosen so that overlapping sequences pick the same ones.',
        ],
      },
      {
        type: 'p',
        text: 'Either way the pattern is seed and extend, as in BLAST: exact seed matches nominate candidate locations, then dynamic programming aligns the read to each candidate, tolerating mismatches and small gaps. The read and its reverse complement are both tried.',
      },
      { type: 'h', text: 'SAM, BAM and mapping quality' },
      {
        type: 'p',
        text: 'Mappers write [[SAM]], a tab-separated text format, or BAM, its compressed binary form. Key fields of one line:',
      },
      {
        type: 'code',
        text: `read_001  16  chr1  10468  60  20M  *  0  0  ACTGCTTTGAACCCCAAATC  I#?5IIIIIIIIIIIIIIII
#name     flag chrom pos   MAPQ CIGAR          sequence              qualities`,
        caption: 'One SAM record (tabs shown as spaces, toy coordinates)',
      },
      {
        type: 'list',
        items: [
          '`pos` is the 1-based leftmost reference position.',
          '`flag` is a bit field. Bit 16 means the read mapped to the reverse strand, and the sequence is then stored reverse-complemented so that it reads like the reference.',
          '`CIGAR` summarizes the alignment: `20M` is 20 aligned bases. `I` and `D` mark insertions and deletions.',
          '[[Mapping quality|mapping-quality]] (MAPQ) is Phred-scaled confidence that the *position* is right. A read from a repeated region fits several places equally well and gets MAPQ 0.',
        ],
      },
      { type: 'h', text: 'Variant calling is inference' },
      {
        type: 'p',
        text: 'Stack the mapped reads over one reference position and you get a [[pileup]]: a column of observed bases with qualities. The number of reads in it is the [[coverage]]. [[Variant calling]] asks which genotype best explains that column. A person has two copies of each chromosome (outside the sex chromosomes), so the candidates are two reference copies (0/0), one of each (0/1, [[heterozygous]]) or two alternative copies (1/1).',
      },
      {
        type: 'p',
        text: 'Each read samples one of the two copies at random. A heterozygous site should therefore show the alternative base in about 50% of reads, with binomial scatter. This fraction is the [[allele fraction]]. A sequencing error shows up in a small fraction of reads. Callers compute the likelihood of the pileup under each genotype using base and mapping qualities, and report the best with a confidence.',
      },
      {
        type: 'note',
        kind: 'caution',
        text: 'Not all errors are independent base errors. Mis-mapped reads from a similar sequence elsewhere in the genome, and duplicate copies of one original fragment, produce consistent false signals that look like real variants.',
      },
      {
        type: 'note',
        kind: 'key',
        text: 'A variant call is a statistical conclusion from noisy samples of two chromosome copies, not a direct reading. Its strength depends on coverage, base quality and mapping quality.',
      },
    ],
    analogy: {
      text: 'Mapping is substring search against a preprocessed text: build a suffix-array style index once, then answer each query in time that depends on the pattern, not the text. Variant calling is then like inferring the true value of a field from many noisy replicas of a message.',
      breaksDown:
        'A text index assumes the query occurs in the text. A read never exactly matches by design: the person differs from the reference, and those differences are the signal you want. The reference is also not ground truth. It is one assembled representative, and about half the human genome is repeats where no unique correct location exists for a short read.',
    },
    workedExample: {
      title: 'Two pileups at 30× coverage',
      blocks: [
        {
          type: 'p',
          text: 'Two sites each have 30 reads, all bases at Q30 (error probability 0.001) and MAPQ 60. The reference base is C at both.',
        },
        {
          type: 'table',
          head: ['Site', 'Reads showing C', 'Reads showing T', 'Allele fraction of T'],
          rows: [
            ['A', '16', '14', '0.47'],
            ['B', '28', '2', '0.07'],
          ],
        },
        {
          type: 'list',
          ordered: true,
          items: [
            '**Site A, heterozygous model.** Expect 30 × 0.5 = 15 T reads, standard deviation √(30 × 0.25) ≈ 2.7. Seeing 14 is typical.',
            '**Site A, error model.** If the person were C/C, T reads arise only from errors: expected 30 × 0.001 = 0.03. Seeing 14 is effectively impossible. Call 0/1.',
            '**Site B, heterozygous model.** The probability of exactly 2 T reads is C(30,2) × 0.5³⁰ ≈ 4 × 10⁻⁷.',
            '**Site B, error model.** The probability of exactly 2 errors is C(30,2) × 0.001² × 0.999²⁸ ≈ 4 × 10⁻⁴.',
            'The error model is about 1,000 times more likely at site B. Call 0/0.',
          ],
        },
        {
          type: 'p',
          text: 'Neither model fits site B well, though: two independent Q30 errors to the same base are rare. A careful analyst would check whether those two reads are duplicates or map poorly.',
        },
      ],
    },
    checks: [
      {
        id: 'compbio-5-c1',
        conceptId: 'cb.read-mapping',
        difficulty: 1,
        prompt: 'Why do read mappers build an index of the reference genome before mapping any reads?',
        answer: 2,
        choices: [
          { text: 'The index removes sequencing errors from the reads', explanation: 'The index is built from the reference alone and knows nothing about the reads or their errors.' },
          { text: 'The index is required to convert FASTQ files to FASTA', explanation: 'Format conversion needs no index. The index exists to make searching fast.' },
          { text: 'Finding candidate locations by lookup is vastly faster than aligning each read against the whole genome', explanation: 'Correct. The index is built once and lets each read find candidate positions in time independent of genome size.' },
          { text: 'The index stores the variants that the mapper should expect', explanation: 'A standard index holds the reference sequence in searchable form, not variants.' },
        ],
      },
      {
        id: 'compbio-5-c2',
        conceptId: 'cb.read-mapping',
        difficulty: 2,
        prompt: 'A read in a BAM file has base qualities of Q40 throughout but mapping quality 0. What is the most likely situation?',
        answer: 0,
        choices: [
          { text: 'The bases were read accurately, but the read matches several places in the genome equally well', explanation: 'Correct. Base quality is about the letters. Mapping quality is about the placement. A perfect read from a repeated sequence has no unique home.' },
          { text: 'The read contains many sequencing errors', explanation: 'Q40 bases are very reliable. Low base quality, not low MAPQ, signals read errors.' },
          { text: 'The read did not align anywhere', explanation: 'Unmapped reads are marked by a flag bit. MAPQ 0 on a mapped read means an ambiguous position.' },
          { text: 'The read maps to the reverse strand', explanation: 'Strand is recorded in the flag field and has no effect on mapping quality.' },
        ],
      },
      {
        id: 'compbio-5-c3',
        conceptId: 'cb.variant-calling',
        difficulty: 2,
        prompt: 'At a site with 40 high-quality reads, about what pattern do you expect if the person is heterozygous for an A→G variant?',
        answer: 3,
        choices: [
          { text: 'All 40 reads show G', explanation: 'That pattern suggests two copies of the alternative allele (1/1), not one.' },
          { text: 'One or two reads show G', explanation: 'That is the pattern of sequencing error or a mapping artifact, far below what one variant copy out of two would give.' },
          { text: 'Each read shows both A and G at that position', explanation: 'A read comes from one DNA molecule and reports one base per position.' },
          { text: 'Roughly 20 reads show G and 20 show A, give or take a few', explanation: 'Correct. Each read samples one of the two chromosome copies at random, so the allele fraction is near 50% with binomial scatter.' },
        ],
      },
      {
        id: 'compbio-5-c4',
        conceptId: 'cb.variant-calling',
        difficulty: 2,
        prompt: 'Why is variant calling described as inference and not simply reading off the bases?',
        answer: 1,
        choices: [
          { text: 'Because the reference genome is kept secret from the caller', explanation: 'The reference is public and is exactly what the reads are compared against.' },
          { text: 'Because reads are noisy random samples of two chromosome copies, so the genotype must be estimated by weighing models against the evidence', explanation: 'Correct. Base errors, mapping errors and sampling noise mean the caller compares the likelihood of each genotype given the pileup.' },
          { text: 'Because sequencers output probabilities, not letters', explanation: 'Sequencers output letters with quality scores. The inference comes when combining many reads into a genotype.' },
          { text: 'Because the true genotype changes between reads', explanation: 'The genotype is a fixed property of the person. What varies is which copy each read sampled and where errors fell.' },
        ],
      },
    ],
    challenge: [
      {
        id: 'compbio-5-x1',
        conceptId: 'cb.variant-calling',
        difficulty: 3,
        prompt:
          'A blood sample is sequenced to 60× coverage. One site shows the alternative base in 31 of 60 reads, but all 31 are on reverse-strand reads and none of the 29 reference reads are. Base qualities are high. What is the best interpretation?',
        answer: 2,
        choices: [
          { text: 'A confident heterozygous call: 31/60 is almost exactly 50%', explanation: 'The fraction fits, but a real variant is present on the molecule and should appear in reads from both strands.' },
          { text: 'A homozygous alternative call, since the reverse strand is the one that carries the gene', explanation: 'Which strand a gene is on has nothing to do with which strand a read was sequenced from, and 50% does not suggest two alternative copies.' },
          { text: 'Probably an artifact. A true variant should be seen on forward and reverse reads alike, so complete strand bias points to a systematic error', explanation: 'Correct. Sequencing strand is random with respect to the variant. An alternative base seen on only one strand is a classic sign of a context-specific sequencing or mapping artifact.' },
          { text: 'The sample is contaminated with RNA', explanation: 'RNA contamination would not create a strand-specific base change at a DNA site in this way.' },
        ],
      },
      {
        id: 'compbio-5-x2',
        conceptId: 'cb.read-mapping',
        difficulty: 3,
        prompt:
          'A gene has a nearly identical inactive copy elsewhere in the genome that differs from it at a handful of positions. In a patient, the mapper places some reads from the copy onto the gene. What will the pileup over the gene tend to show, and which field helps you catch it?',
        answer: 0,
        choices: [
          { text: 'Apparent variants at the positions where the two copies differ, often at allele fractions well below 50%. Low mapping quality on the supporting reads is the warning sign', explanation: 'Correct. Mis-placed reads carry the other copy\'s bases, creating false variants. Because the two locations are nearly identical, the mapper is unsure of placement and assigns low MAPQ.' },
          { text: 'No effect, because the base qualities of the reads are high', explanation: 'Base quality says the letters are right. It cannot tell you the read was placed in the wrong location.' },
          { text: 'Lower coverage over the gene, flagged by the CIGAR string', explanation: 'Extra reads raise coverage, and CIGAR describes how one read aligns, not whether the location is correct.' },
          { text: 'Reads stored reverse-complemented, flagged by bit 16', explanation: 'Bit 16 reports the strand of a read. It is normal for half of all reads and says nothing about mis-mapping.' },
        ],
      },
    ],
  },

  // ---------------------------------------------------------------- 6
  {
    id: 'compbio-6',
    strand: 'compbio',
    order: 6,
    tier: 'proficient',
    title: 'RNA-seq and differential expression',
    minutes: 10,
    conceptIds: ['cb.rnaseq', 'cb.differential-expression'],
    summary:
      'RNA-seq estimates how active each gene is by counting sequenced RNA fragments, and differential expression analysis asks which counts differ between conditions by more than noise.',
    body: [
      { type: 'h', text: 'From tissue to count matrix' },
      {
        type: 'p',
        text: 'Every cell in a person carries nearly the same DNA. What differs between a neuron and a pancreatic beta cell is which genes are copied into RNA, and how much. [[RNA-seq]] measures that.',
      },
      {
        type: 'list',
        ordered: true,
        items: [
          '**Library.** Extract RNA and enrich for messenger RNA, because most RNA in a cell is ribosomal. Fragment it, copy it into DNA ([[cDNA]]) with an enzyme called reverse transcriptase, and attach adapters. The result is a sequencing library.',
          '**Reads.** Sequence tens of millions of fragments per sample.',
          '**Assign.** Align reads to the genome with a splice-aware aligner, since mature mRNA has had its introns (non-coding stretches inside genes) removed and reads span the joins. Or [[pseudo-align|pseudo-alignment]] against known transcripts, which finds the transcripts each read is compatible with using k-mers and skips base-level alignment.',
          '**Count.** Tally reads per gene per sample into a [[count matrix]]: genes as rows, samples as columns.',
        ],
      },
      { type: 'h', text: 'Why raw counts are not comparable' },
      {
        type: 'list',
        items: [
          '**Library size.** A sample sequenced twice as deeply has about twice the count for every gene. Counts per million ([[CPM]]) divides by total reads in the sample.',
          '**Gene length.** A long transcript yields more fragments than a short one at equal abundance. [[TPM]] (transcripts per million) divides each count by transcript length first, then scales so the sample sums to one million.',
        ],
      },
      {
        type: 'note',
        kind: 'caution',
        text: 'CPM and TPM are relative: shares of a fixed total. If a few genes rise enormously, every other gene\'s share falls even if its true amount is unchanged. Tools such as DESeq2 and edgeR therefore take raw counts as input and estimate their own per-sample scaling factors that resist this effect.',
      },
      { type: 'h', text: 'Differential expression' },
      {
        type: 'p',
        text: '[[Differential expression]] analysis tests, gene by gene, whether expression differs between groups. Three ideas carry it.',
      },
      {
        type: 'list',
        items: [
          '**Replicates.** A difference means something only relative to variation within a group. Biological [[replicate]]s, separate individuals or cultures per condition, supply that estimate. With one sample per group there is no way to separate effect from noise.',
          '**Effect size.** Reported as [[log2 fold change]]: log₂(treated / control). +1 is doubling, −1 is halving, 0 is no change. The log makes up and down symmetric.',
          '**Multiple testing.** Testing 20,000 genes at p < 0.05 yields about 1,000 false positives even if nothing is truly different. Results are filtered on an adjusted p-value that controls the [[false discovery rate]], the expected fraction of reported genes that are false.',
        ],
      },
      {
        type: 'note',
        kind: 'key',
        text: 'RNA-seq gives relative counts. Normalize before comparing, judge differences against replicate variation, and correct for testing thousands of genes at once.',
      },
    ],
    analogy: {
      text: 'RNA-seq is like sampling profiling. You do not observe every function call. You take a fixed number of random samples and count how many land in each function, and the counts estimate relative activity.',
      breaksDown:
        'A profiler samples one deterministic program. RNA-seq of tissue samples a mixture of many cell types, so a change in counts can mean a change in the cell mixture, not in any cell\'s behaviour. RNA level is also not protein level or activity: translation and protein turnover intervene. And like any sampling profile it is relative, so it cannot see a uniform global increase.',
    },
    workedExample: {
      title: 'GRN expression in carriers of a GRN mutation',
      blocks: [
        {
          type: 'p',
          text: 'Most disease-causing mutations in GRN, a cause of inherited FTD, inactivate one of the two gene copies, and the faulty mRNA is largely degraded. Suppose you sequence cells from three controls and three carriers. The numbers below are illustrative.',
        },
        {
          type: 'table',
          head: ['Sample', 'Library size (reads)', 'GRN raw count', 'GRN CPM'],
          rows: [
            ['Control 1', '8 million', '464', '58'],
            ['Control 2', '10 million', '600', '60'],
            ['Control 3', '12 million', '744', '62'],
            ['Carrier 1', '12 million', '372', '31'],
            ['Carrier 2', '8 million', '232', '29'],
            ['Carrier 3', '10 million', '300', '30'],
          ],
        },
        {
          type: 'list',
          ordered: true,
          items: [
            'Raw counts mislead. Control 1 (464) and Carrier 1 (372) look only 20% apart, because Carrier 1 was sequenced more deeply.',
            'Normalize: CPM = count ÷ library size in millions. 464 ÷ 8 = 58, and 372 ÷ 12 = 31.',
            'Group means: controls 60, carriers 30.',
            'Log2 fold change: log₂(30 ÷ 60) = −1, a halving, as expected when one of two copies is silent.',
            'Replicates agree closely within each group (58 to 62, 29 to 31), so the difference is large against the noise.',
          ],
        },
        {
          type: 'p',
          text: 'A real analysis would run this test for every gene and report adjusted p-values.',
        },
      ],
    },
    checks: [
      {
        id: 'compbio-6-c1',
        conceptId: 'cb.rnaseq',
        difficulty: 1,
        prompt: 'What does an RNA-seq count matrix contain?',
        answer: 3,
        choices: [
          { text: 'The DNA variants found in each sample', explanation: 'Variants are the output of variant calling and are stored in VCF. The count matrix is about expression.' },
          { text: 'The base qualities of every read', explanation: 'Qualities live in FASTQ and BAM files. The matrix summarizes reads after they have been assigned to genes.' },
          { text: 'The amount of each protein in each sample', explanation: 'RNA-seq measures RNA. Protein levels need other methods and do not always track RNA.' },
          { text: 'The number of reads assigned to each gene in each sample', explanation: 'Correct. Rows are genes, columns are samples, and entries are read counts.' },
        ],
      },
      {
        id: 'compbio-6-c2',
        conceptId: 'cb.rnaseq',
        difficulty: 2,
        prompt: 'Why does aligning RNA-seq reads to the genome require a splice-aware aligner?',
        answer: 1,
        choices: [
          { text: 'RNA contains U where the genome has T, and only splice-aware aligners can convert it', explanation: 'Reads come from cDNA and are already in DNA letters. The U and T difference is not the issue.' },
          { text: 'Mature mRNA lacks introns, so a read can span two exons that lie far apart on the genome', explanation: 'Correct. Such a read aligns as two pieces separated by a long gap, which an ordinary DNA aligner would reject.' },
          { text: 'RNA reads come only from the reverse strand', explanation: 'Genes lie on both strands, and reads can derive from either.' },
          { text: 'RNA-seq reads are too long for ordinary aligners', explanation: 'Typical RNA-seq reads are the same length as DNA reads. The difficulty is the missing introns.' },
        ],
      },
      {
        id: 'compbio-6-c3',
        conceptId: 'cb.differential-expression',
        difficulty: 2,
        prompt:
          'Gene X has 200 reads in sample A (10 million total reads) and 400 reads in sample B (20 million total reads). What is the fair comparison?',
        answer: 0,
        choices: [
          { text: 'Both are 20 CPM, so there is no evidence of a difference', explanation: 'Correct. 200 ÷ 10 = 20 and 400 ÷ 20 = 20. The doubling in raw count is explained by sequencing depth.' },
          { text: 'B has twice the expression of A', explanation: 'This compares raw counts and ignores that B was sequenced twice as deeply.' },
          { text: 'A has twice the expression of B', explanation: 'Dividing by library size gives equal values, not a twofold difference in either direction.' },
          { text: 'The samples cannot be compared unless they have the same number of reads', explanation: 'Normalization exists to make samples of different depth comparable.' },
        ],
      },
      {
        id: 'compbio-6-c4',
        conceptId: 'cb.differential-expression',
        difficulty: 2,
        prompt: 'A gene has a log2 fold change of −2 in treated versus control samples. What does that mean?',
        answer: 2,
        choices: [
          { text: 'Expression fell by 2 reads', explanation: 'Fold change is a ratio, not a difference in counts.' },
          { text: 'Expression in treated samples is half that in controls', explanation: 'Halving is a log2 fold change of −1. Each unit is another factor of two.' },
          { text: 'Expression in treated samples is one quarter of that in controls', explanation: 'Correct. 2⁻² = 1/4.' },
          { text: 'Expression is 2% of the control level', explanation: 'Log2 fold change is a power of two, not a percentage.' },
        ],
      },
    ],
    challenge: [
      {
        id: 'compbio-6-x1',
        conceptId: 'cb.differential-expression',
        difficulty: 3,
        prompt:
          'A study compares brain tissue from 1 FTD patient and 1 control, tests 20,000 genes, and reports 950 genes "significant at p < 0.05" as the disease signature. Which criticism is strongest?',
        answer: 1,
        choices: [
          { text: 'The p-value threshold should have been 0.5 to capture more genes', explanation: 'A looser threshold would add more false positives. The problem is too little control of error, not too much.' },
          { text: 'With no replicates, within-group variation cannot be estimated, and about 1,000 genes would pass p < 0.05 by chance among 20,000 tests anyway', explanation: 'Correct. 20,000 × 0.05 = 1,000 expected false positives, so 950 hits is what pure noise predicts. One sample per group also gives no measure of person-to-person variation.' },
          { text: 'RNA-seq cannot be performed on brain tissue', explanation: 'RNA-seq of post-mortem brain tissue is routine, although RNA quality needs care.' },
          { text: 'The counts should have been converted to TPM before testing', explanation: 'Normalization matters, but it cannot rescue a design with one sample per group and no multiple-testing correction.' },
        ],
      },
      {
        id: 'compbio-6-x2',
        conceptId: 'cb.rnaseq',
        difficulty: 3,
        prompt:
          'A sample has three transcripts only. A is 2,000 bases long with 200 reads, B is 1,000 bases with 200 reads, C is 1,000 bases with 100 reads. What is the TPM of B, and what does comparing A and B show?',
        answer: 3,
        choices: [
          { text: '400,000. A and B are equally abundant because they have equal read counts', explanation: 'This scales raw counts to a million without dividing by length. A is twice as long, so equal counts mean A is half as abundant.' },
          { text: '200. TPM equals reads per kilobase', explanation: 'Reads per kilobase is the intermediate step. TPM then rescales so that the sample sums to one million.' },
          { text: '333,333. Each of the three transcripts gets an equal share', explanation: 'Shares are proportional to length-normalized counts, which are not equal here.' },
          { text: '500,000. B is twice as abundant as A despite equal read counts, because A is twice as long', explanation: 'Correct. Reads per kilobase are 100, 200 and 100, summing to 400. B is 200 ÷ 400 × 10⁶ = 500,000 and A is 250,000.' },
        ],
      },
    ],
  },
];
