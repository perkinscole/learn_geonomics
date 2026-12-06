import type { Exercise } from './types';

// Coding exercises, easiest first. Each one defines a single Python function
// that is checked against `tests`. `npm test` runs every `solution` against
// its tests, so a new exercise cannot ship with a broken reference answer.

const CODON_TABLE = `CODON_TABLE = {
    'UUU': 'F', 'UUC': 'F', 'UUA': 'L', 'UUG': 'L', 'CUU': 'L', 'CUC': 'L', 'CUA': 'L', 'CUG': 'L',
    'AUU': 'I', 'AUC': 'I', 'AUA': 'I', 'AUG': 'M', 'GUU': 'V', 'GUC': 'V', 'GUA': 'V', 'GUG': 'V',
    'UCU': 'S', 'UCC': 'S', 'UCA': 'S', 'UCG': 'S', 'CCU': 'P', 'CCC': 'P', 'CCA': 'P', 'CCG': 'P',
    'ACU': 'T', 'ACC': 'T', 'ACA': 'T', 'ACG': 'T', 'GCU': 'A', 'GCC': 'A', 'GCA': 'A', 'GCG': 'A',
    'UAU': 'Y', 'UAC': 'Y', 'UAA': '*', 'UAG': '*', 'CAU': 'H', 'CAC': 'H', 'CAA': 'Q', 'CAG': 'Q',
    'AAU': 'N', 'AAC': 'N', 'AAA': 'K', 'AAG': 'K', 'GAU': 'D', 'GAC': 'D', 'GAA': 'E', 'GAG': 'E',
    'UGU': 'C', 'UGC': 'C', 'UGA': '*', 'UGG': 'W', 'CGU': 'R', 'CGC': 'R', 'CGA': 'R', 'CGG': 'R',
    'AGU': 'S', 'AGC': 'S', 'AGA': 'R', 'AGG': 'R', 'GGU': 'G', 'GGC': 'G', 'GGA': 'G', 'GGG': 'G',
}`;

export const exercises: Exercise[] = [
  {
    id: 'count-nucleotides',
    order: 1,
    title: 'Count nucleotides',
    difficulty: 1,
    lessonId: 'compbio-1',
    conceptId: 'cb.sequences-strings',
    functionName: 'count_nucleotides',
    prompt: [
      { type: 'p', text: 'The first thing you do with any new sequence is look at its composition. Write `count_nucleotides(seq)` that returns a dictionary with the number of times each of `A`, `C`, `G` and `T` appears in a DNA string.' },
      { type: 'list', items: ['All four keys must be present, even when a count is 0.', 'The input is uppercase and contains only A, C, G and T.'] },
      { type: 'code', text: `count_nucleotides("AGCTTTTCA")  ->  {"A": 2, "C": 2, "G": 1, "T": 4}` },
    ],
    starterCode: `def count_nucleotides(seq):
    # Return a dict with keys "A", "C", "G", "T".
    pass


print(count_nucleotides("AGCTTTTCA"))
`,
    tests: [
      { call: 'count_nucleotides("AGCTTTTCA")', expected: '{"A": 2, "C": 2, "G": 1, "T": 4}' },
      { call: 'count_nucleotides("")', expected: '{"A": 0, "C": 0, "G": 0, "T": 0}' },
      { call: 'count_nucleotides("GGGG")', expected: '{"A": 0, "C": 0, "G": 4, "T": 0}' },
      { call: 'count_nucleotides("ATGGCCCTGTGGATGCGCCTCCTGCCC")', expected: '{"A": 2, "C": 11, "G": 8, "T": 6}', hidden: true },
    ],
    hints: [
      'Start from a dictionary with all four keys set to 0, then loop over the string.',
      'Strings have a `.count()` method: `seq.count("A")`.',
    ],
    solution: `def count_nucleotides(seq):
    return {base: seq.count(base) for base in "ACGT"}
`,
  },
  {
    id: 'gc-content',
    order: 2,
    title: 'GC content',
    difficulty: 1,
    lessonId: 'compbio-1',
    conceptId: 'cb.sequences-strings',
    functionName: 'gc_content',
    prompt: [
      { type: 'p', text: 'G–C base pairs are held by three hydrogen bonds and A–T pairs by two, so the fraction of G and C in a sequence affects how stable the double helix is. GC content also varies along the genome and biases sequencing coverage, which is why it shows up in quality-control reports.' },
      { type: 'p', text: 'Write `gc_content(seq)` that returns the fraction of bases that are G or C, as a float between 0 and 1.' },
      { type: 'list', items: ['Return `0.0` for an empty string.', 'Accept lowercase as well as uppercase letters.'] },
      { type: 'code', text: `gc_content("GGCA")  ->  0.75` },
    ],
    starterCode: `def gc_content(seq):
    # Fraction of G and C, from 0.0 to 1.0.
    pass


print(gc_content("GGCA"))
`,
    tests: [
      { call: 'gc_content("GGCA")', expected: '0.75' },
      { call: 'gc_content("ATAT")', expected: '0.0' },
      { call: 'gc_content("")', expected: '0.0' },
      { call: 'gc_content("gcGC")', expected: '1.0' },
      { call: 'gc_content("ATGGCCCTGTGGATGCGCCTCCTGCCC")', expected: '19 / 27', hidden: true },
    ],
    hints: [
      'Count the G and C characters and divide by the length of the string.',
      'Handle the empty string before dividing, and call `.upper()` first so case does not matter.',
    ],
    solution: `def gc_content(seq):
    if not seq:
        return 0.0
    seq = seq.upper()
    return (seq.count("G") + seq.count("C")) / len(seq)
`,
  },
  {
    id: 'reverse-complement',
    order: 3,
    title: 'Reverse complement',
    difficulty: 1,
    lessonId: 'compbio-1',
    conceptId: 'cb.sequences-strings',
    functionName: 'reverse_complement',
    prompt: [
      { type: 'p', text: 'DNA is double-stranded, and the two strands run in opposite directions. A sequence written 5′→3′ on one strand corresponds, on the other strand, to its **reverse complement**: swap each base for its partner (A↔T, C↔G) and reverse the order. A gene can lie on either strand, so tools constantly convert between the two.' },
      { type: 'p', text: 'Write `reverse_complement(seq)` for an uppercase DNA string.' },
      { type: 'code', text: `reverse_complement("ATGC")  ->  "GCAT"` },
    ],
    starterCode: `def reverse_complement(seq):
    pass


print(reverse_complement("ATGC"))
`,
    tests: [
      { call: 'reverse_complement("ATGC")', expected: '"GCAT"' },
      { call: 'reverse_complement("AAAACCCGGT")', expected: '"ACCGGGTTTT"' },
      { call: 'reverse_complement("")', expected: '""' },
      { call: 'reverse_complement("GAATTC")', expected: '"GAATTC"' },
      { call: 'reverse_complement(reverse_complement("ATGGCCCTGTGG"))', expected: '"ATGGCCCTGTGG"', hidden: true },
      { call: 'reverse_complement("GGGGCC")', expected: '"GGCCCC"', hidden: true },
    ],
    hints: [
      'Build a dictionary that maps each base to its partner.',
      '`reversed(seq)` or the slice `seq[::-1]` walks the string backwards.',
      '`GAATTC` is its own reverse complement. Such sequences are called palindromic, and many restriction enzymes cut at them.',
    ],
    solution: `def reverse_complement(seq):
    pair = {"A": "T", "T": "A", "C": "G", "G": "C"}
    return "".join(pair[base] for base in reversed(seq))
`,
  },
  {
    id: 'transcribe',
    order: 4,
    title: 'Transcription',
    difficulty: 2,
    lessonId: 'cell-3',
    conceptId: 'cell.transcription',
    functionName: 'transcribe',
    prompt: [
      { type: 'p', text: 'RNA polymerase reads the **template strand** of a gene and builds an RNA that is complementary to it. The RNA therefore has the same sequence as the other strand, the coding strand, with U in place of T.' },
      { type: 'p', text: 'Write `transcribe(template)`. The input is the template strand written 5′→3′. Return the mRNA, also written 5′→3′.' },
      { type: 'code', text: `template (5'→3')   CTTAGGCTCCAT
coding   (5'→3')   ATGGAGCCTAAG      (reverse complement of the template)
mRNA     (5'→3')   AUGGAGCCUAAG

transcribe("CTTAGGCTCCAT")  ->  "AUGGAGCCUAAG"` },
      { type: 'note', kind: 'caution', text: 'Many tutorials "transcribe" by replacing T with U in the coding strand. That gives the right letters only because the coding strand is defined as the one that matches the RNA. The polymerase never reads it.' },
    ],
    starterCode: `def transcribe(template):
    # template: DNA template strand, written 5'->3'.
    # Return the mRNA, written 5'->3'.
    pass


print(transcribe("CTTAGGCTCCAT"))
`,
    tests: [
      { call: 'transcribe("CTTAGGCTCCAT")', expected: '"AUGGAGCCUAAG"' },
      { call: 'transcribe("A")', expected: '"U"' },
      { call: 'transcribe("")', expected: '""' },
      { call: 'transcribe("TTTT")', expected: '"AAAA"' },
      { call: 'transcribe("CCACAGGGCCAT")', expected: '"AUGGCCCUGUGG"', hidden: true },
    ],
    hints: [
      'The mRNA is the reverse complement of the template, written with U instead of T.',
      'You can complement straight into RNA letters: A→U, T→A, C→G, G→C, then reverse.',
    ],
    solution: `def transcribe(template):
    pair = {"A": "U", "T": "A", "C": "G", "G": "C"}
    return "".join(pair[base] for base in reversed(template))
`,
  },
  {
    id: 'translate',
    order: 5,
    title: 'Translation',
    difficulty: 2,
    lessonId: 'cell-4',
    conceptId: 'cell.translation',
    functionName: 'translate',
    prompt: [
      { type: 'p', text: 'A ribosome scans an mRNA for the first start codon, `AUG`, then reads three bases at a time, adding one amino acid per codon, until it reaches a stop codon (`UAA`, `UAG` or `UGA`).' },
      { type: 'p', text: 'Write `translate(mrna)` that returns the protein as a string of one-letter amino acid codes. The codon table is provided in the starter code, with `*` marking stop codons.' },
      { type: 'list', items: [
        'Start at the first `AUG` in the string. The protein begins with `M`.',
        'Stop at the first stop codon in that reading frame. Do not include `*` in the result.',
        'If the sequence ends before a stop codon, return what was translated and ignore any leftover one or two bases.',
        'If there is no `AUG`, return an empty string.',
      ] },
      { type: 'code', text: `translate("GGAUGGCCCUGUGGUAAGC")  ->  "MALW"
#            AUG GCC CUG UGG UAA
#             M   A   L   W  stop` },
    ],
    starterCode: `${CODON_TABLE}


def translate(mrna):
    pass


print(translate("GGAUGGCCCUGUGGUAAGC"))
`,
    tests: [
      { call: 'translate("GGAUGGCCCUGUGGUAAGC")', expected: '"MALW"' },
      { call: 'translate("AUGUAA")', expected: '"M"' },
      { call: 'translate("CCCCCC")', expected: '""' },
      { call: 'translate("AUGGCCC")', expected: '"MA"' },
      { call: 'translate("AAUGAUGUGA")', expected: '"MM"' },
      { call: 'translate("UAAAUGGAGCCUAAGUAGAUGAAA")', expected: '"MEPK"', hidden: true },
      { call: 'translate("")', expected: '""', hidden: true },
    ],
    hints: [
      '`mrna.find("AUG")` gives the index of the first start codon, or -1 if there is none.',
      'Loop with `range(start, len(mrna) - 2, 3)` and slice `mrna[i:i + 3]` to get each codon.',
      'Look each codon up in `CODON_TABLE` and break out of the loop when the result is `"*"`.',
    ],
    solution: `${CODON_TABLE}


def translate(mrna):
    start = mrna.find("AUG")
    if start == -1:
        return ""
    protein = []
    for i in range(start, len(mrna) - 2, 3):
        amino_acid = CODON_TABLE[mrna[i:i + 3]]
        if amino_acid == "*":
            break
        protein.append(amino_acid)
    return "".join(protein)
`,
  },
  {
    id: 'parse-fasta',
    order: 6,
    title: 'Parse a FASTA file',
    difficulty: 2,
    lessonId: 'compbio-2',
    conceptId: 'cb.fasta-fastq',
    functionName: 'parse_fasta',
    prompt: [
      { type: 'p', text: 'FASTA is the standard text format for sequences. Each record starts with a header line beginning with `>`, followed by one or more lines of sequence. Long sequences are wrapped over many lines.' },
      { type: 'p', text: 'Write `parse_fasta(text)` that takes the contents of a FASTA file as one string and returns a dictionary mapping each record\'s identifier to its full sequence.' },
      { type: 'list', items: [
        'The identifier is the first word after `>`. Anything after the first space is a description and is dropped.',
        'Join a record\'s sequence lines into one string with no line breaks.',
        'Skip blank lines and strip whitespace from the ends of lines.',
      ] },
      { type: 'code', text: `>seq1 human insulin, start
ATGGCC
CTGTGG
>seq2
GGGGCC

->  {"seq1": "ATGGCCCTGTGG", "seq2": "GGGGCC"}` },
    ],
    starterCode: `def parse_fasta(text):
    # Return a dict: identifier -> sequence.
    pass


example = """>seq1 human insulin, start
ATGGCC
CTGTGG
>seq2
GGGGCC
"""
print(parse_fasta(example))
`,
    tests: [
      { call: 'parse_fasta(">seq1 human insulin, start\\nATGGCC\\nCTGTGG\\n>seq2\\nGGGGCC\\n")', expected: '{"seq1": "ATGGCCCTGTGG", "seq2": "GGGGCC"}' },
      { call: 'parse_fasta("")', expected: '{}' },
      { call: 'parse_fasta(">only\\nACGT")', expected: '{"only": "ACGT"}' },
      { call: 'parse_fasta("\\n>a desc here\\n\\nAC\\n  GT  \\n\\n>b\\nTT\\n")', expected: '{"a": "ACGT", "b": "TT"}' },
      { call: 'parse_fasta(">sp|P01308|INS_HUMAN Insulin\\nMALWMRLLPL\\nLALLALWGPD\\n>empty\\n>x\\nA\\n")', expected: '{"sp|P01308|INS_HUMAN": "MALWMRLLPLLALLALWGPD", "empty": "", "x": "A"}', hidden: true },
    ],
    hints: [
      'Loop over `text.splitlines()`, stripping each line and skipping empty ones.',
      'Keep a variable for the current identifier. A line starting with `>` changes it; any other line is appended to that identifier\'s sequence.',
      '`line[1:].split()[0]` takes the first word after the `>`.',
    ],
    solution: `def parse_fasta(text):
    records = {}
    current = None
    for line in text.splitlines():
        line = line.strip()
        if not line:
            continue
        if line.startswith(">"):
            current = line[1:].split()[0]
            records[current] = ""
        elif current is not None:
            records[current] += line
    return records
`,
  },
  {
    id: 'find-motif',
    order: 7,
    title: 'Find a motif',
    difficulty: 2,
    lessonId: 'compbio-1',
    conceptId: 'cb.kmers',
    functionName: 'find_motif',
    prompt: [
      { type: 'p', text: 'A motif is a short sequence pattern with a biological role, such as the site where a transcription factor binds DNA. Finding every place a motif occurs is a basic step in annotating a sequence.' },
      { type: 'p', text: 'Write `find_motif(seq, motif)` that returns a list of the positions where `motif` starts in `seq`.' },
      { type: 'list', items: [
        'Use **1-based** positions, the convention in most biological databases and in formats like VCF and GFF.',
        'Include overlapping occurrences.',
        'Return an empty list if there are none.',
      ] },
      { type: 'code', text: `find_motif("GATATATGCATATACTT", "ATAT")  ->  [2, 4, 10]` },
      { type: 'note', kind: 'caution', text: 'Python\'s `str.count()` and `str.replace()` skip overlapping matches, so `"ATATAT".count("ATAT")` is 1, not 2.' },
    ],
    starterCode: `def find_motif(seq, motif):
    # Return a list of 1-based start positions.
    pass


print(find_motif("GATATATGCATATACTT", "ATAT"))
`,
    tests: [
      { call: 'find_motif("GATATATGCATATACTT", "ATAT")', expected: '[2, 4, 10]' },
      { call: 'find_motif("AAAA", "AA")', expected: '[1, 2, 3]' },
      { call: 'find_motif("ACGT", "TT")', expected: '[]' },
      { call: 'find_motif("ACGT", "ACGT")', expected: '[1]' },
      { call: 'find_motif("AC", "ACGT")', expected: '[]' },
      { call: 'find_motif("GGGGCCGGGGCCGGGGCC", "GGGGCC")', expected: '[1, 7, 13]', hidden: true },
    ],
    hints: [
      'Slide a window of `len(motif)` along the sequence and compare each slice with the motif.',
      'The last possible start index is `len(seq) - len(motif)`.',
      'Your loop index is 0-based. Add 1 when you record a position.',
    ],
    solution: `def find_motif(seq, motif):
    k = len(motif)
    return [i + 1 for i in range(len(seq) - k + 1) if seq[i:i + k] == motif]
`,
  },
  {
    id: 'find-snvs',
    order: 8,
    title: 'Compare a sample to the reference',
    difficulty: 2,
    lessonId: 'genetics-3',
    conceptId: 'gen.variant-types',
    functionName: 'find_snvs',
    prompt: [
      { type: 'p', text: 'A single-nucleotide variant (SNV) is a position where a sample has a different base from the reference sequence. Variant files record each one as a position, the reference base and the alternate base.' },
      { type: 'p', text: 'Write `find_snvs(reference, sample)` for two DNA strings of the same length that are already aligned. Return a list of `(position, ref_base, alt_base)` tuples, one per mismatch, in order.' },
      { type: 'list', items: ['Positions are 1-based.', 'Return an empty list when the sequences are identical.'] },
      { type: 'code', text: `reference  ATGGCCCTGTGG
sample     ATGGCTCTGTGA
                ^     ^
find_snvs("ATGGCCCTGTGG", "ATGGCTCTGTGA")  ->  [(6, "C", "T"), (12, "G", "A")]` },
      { type: 'note', kind: 'key', text: 'This only works because the two strings are the same length and line up position by position. An insertion or deletion would shift everything after it, which is why real variant calling starts with alignment.' },
    ],
    starterCode: `def find_snvs(reference, sample):
    # Return a list of (position, ref_base, alt_base), positions 1-based.
    pass


print(find_snvs("ATGGCCCTGTGG", "ATGGCTCTGTGA"))
`,
    tests: [
      { call: 'find_snvs("ATGGCCCTGTGG", "ATGGCTCTGTGA")', expected: '[(6, "C", "T"), (12, "G", "A")]' },
      { call: 'find_snvs("ACGT", "ACGT")', expected: '[]' },
      { call: 'find_snvs("A", "G")', expected: '[(1, "A", "G")]' },
      { call: 'find_snvs("", "")', expected: '[]' },
      { call: 'find_snvs("AAAA", "TTTT")', expected: '[(1, "A", "T"), (2, "A", "T"), (3, "A", "T"), (4, "A", "T")]', hidden: true },
    ],
    hints: [
      '`zip(reference, sample)` walks both strings together.',
      '`enumerate(..., start=1)` gives you 1-based positions directly.',
    ],
    solution: `def find_snvs(reference, sample):
    return [
        (pos, ref, alt)
        for pos, (ref, alt) in enumerate(zip(reference, sample), start=1)
        if ref != alt
    ]
`,
  },
  {
    id: 'classify-variant',
    order: 9,
    title: 'Classify a coding variant',
    difficulty: 3,
    lessonId: 'genetics-3',
    conceptId: 'gen.variant-effects',
    functionName: 'classify_variant',
    prompt: [
      { type: 'p', text: 'Whether a single-base change in a coding sequence matters depends on what it does to the codon it falls in. This is the first question a variant annotation tool answers.' },
      { type: 'p', text: 'Write `classify_variant(cds, position, alt)`. `cds` is a coding DNA sequence that starts at the start codon and is in frame. `position` is the 1-based position of the changed base and `alt` is the new base. Return one of:' },
      { type: 'table', head: ['Return value', 'Meaning'], rows: [
        ['`"synonymous"`', 'The codon still encodes the same amino acid.'],
        ['`"missense"`', 'The codon encodes a different amino acid.'],
        ['`"nonsense"`', 'The codon becomes a stop codon.'],
      ] },
      { type: 'p', text: 'The starter code has the RNA codon table, with `*` for stop. Convert DNA codons to RNA (T→U) before looking them up. You can assume the original codon is not a stop codon and that `alt` differs from the reference base.' },
      { type: 'code', text: `cds = "ATGGCCCTGTGG"        # M  A  L  W
classify_variant(cds, 6, "T")   ->  "synonymous"   # GCC (A) -> GCT (A)
classify_variant(cds, 5, "T")   ->  "missense"     # GCC (A) -> GTC (V)
classify_variant(cds, 12, "A")  ->  "nonsense"     # TGG (W) -> TGA (stop)` },
    ],
    starterCode: `${CODON_TABLE}


def classify_variant(cds, position, alt):
    # Return "synonymous", "missense" or "nonsense".
    pass


cds = "ATGGCCCTGTGG"
print(classify_variant(cds, 6, "T"))
print(classify_variant(cds, 5, "T"))
print(classify_variant(cds, 12, "A"))
`,
    tests: [
      { call: 'classify_variant("ATGGCCCTGTGG", 6, "T")', expected: '"synonymous"' },
      { call: 'classify_variant("ATGGCCCTGTGG", 5, "T")', expected: '"missense"' },
      { call: 'classify_variant("ATGGCCCTGTGG", 12, "A")', expected: '"nonsense"' },
      { call: 'classify_variant("ATGGCCCTGTGG", 1, "C")', expected: '"missense"' },
      { call: 'classify_variant("ATGGCCCTGTGG", 7, "T")', expected: '"synonymous"' },
      { call: 'classify_variant("ATGCAGAAA", 4, "T")', expected: '"nonsense"', hidden: true },
      { call: 'classify_variant("ATGCAGAAA", 9, "G")', expected: '"synonymous"', hidden: true },
      { call: 'classify_variant("ATGCAGAAA", 8, "G")', expected: '"missense"', hidden: true },
    ],
    hints: [
      'The codon containing a 1-based position starts at 0-based index `(position - 1) // 3 * 3`.',
      'Build the changed codon by replacing the one base at offset `(position - 1) % 3` within the codon.',
      'Translate both codons (after `.replace("T", "U")`). Check for `"*"` first, then compare the amino acids.',
    ],
    solution: `${CODON_TABLE}


def classify_variant(cds, position, alt):
    index = position - 1
    start = index // 3 * 3
    codon = cds[start:start + 3]
    offset = index % 3
    changed = codon[:offset] + alt + codon[offset + 1:]
    before = CODON_TABLE[codon.replace("T", "U")]
    after = CODON_TABLE[changed.replace("T", "U")]
    if after == "*":
        return "nonsense"
    return "synonymous" if after == before else "missense"
`,
  },
];
