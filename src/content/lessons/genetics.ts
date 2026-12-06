import type { Lesson } from '../types';

export const geneticsLessons: Lesson[] = [
  // ------------------------------------------------------------------ 1
  {
    id: 'genetics-1',
    strand: 'genetics',
    order: 1,
    tier: 'novice',
    title: 'Genes, alleles and genotype to phenotype',
    minutes: 7,
    conceptIds: ['gen.alleles-genotype', 'gen.genotype-phenotype'],
    summary:
      'People carry two copies of most DNA positions, the versions they carry form a genotype, and traits come from genotype together with environment and chance.',
    body: [
      { type: 'h', text: 'A locus and its alleles' },
      {
        type: 'p',
        text: 'The human genome is about 3 billion DNA letters (the bases A, C, G and T), split across 23 pairs of chromosomes. A [[locus]] is a position in that sequence. It can be a single base or a whole [[gene]], which is a stretch of DNA holding the instructions for a product, usually a protein.',
      },
      {
        type: 'p',
        text: 'People do not all carry the same letters at every locus. Each version that exists in a population is an [[allele]]. At a site where some people have C and others have T, the two alleles are C and T. The allele printed in the published reference sequence is called the reference allele, and any other is an alternate allele.',
      },
      { type: 'h', text: 'Genotype: the pair you carry' },
      {
        type: 'p',
        text: 'Human cells are [[diploid]]: they hold one copy of each chromosome from the mother and one from the father. So at most loci you carry two alleles, and that pair is your [[genotype]]. Two identical alleles make you [[homozygous]] at that locus. Two different alleles make you [[heterozygous]].',
      },
      {
        type: 'table',
        head: ['Genotype', 'Name', 'Count of T alleles'],
        rows: [
          ['C/C', 'Homozygous reference', '0'],
          ['C/T', 'Heterozygous', '1'],
          ['T/T', 'Homozygous alternate', '2'],
        ],
      },
      {
        type: 'p',
        text: 'The 0, 1, 2 count in the last column is how genotypes usually enter a statistical model. Counting alleles across a group gives the [[allele frequency]]: the fraction of all chromosome copies in the group that carry a given allele.',
      },
      { type: 'h', text: 'From genotype to phenotype' },
      {
        type: 'p',
        text: 'A [[phenotype]] is anything you can observe or measure about an organism: height, fasting blood glucose, or whether a disease has developed. Genotype influences phenotype because an allele can change what a gene product does, or how much of it is made.',
      },
      {
        type: 'p',
        text: 'The mapping is not a lookup table. Environment (diet, activity, infections, ageing) and chance events inside cells also shape the outcome.',
      },
      {
        type: 'list',
        items: [
          'A few traits are driven almost entirely by one locus.',
          'Most traits, including type 2 diabetes risk, depend on many loci plus environment.',
          'Identical twins share essentially all of their DNA, yet it is common for only one of a pair to develop type 2 diabetes.',
        ],
      },
      {
        type: 'note',
        kind: 'caution',
        text: 'Phrases like "she has the gene for diabetes" are misleading. Everyone has the same set of genes. People differ in which alleles of those genes they carry. Also, "reference allele" does not mean healthy or normal. It only means the version that happens to be in the reference sequence.',
      },
      {
        type: 'note',
        kind: 'key',
        text: 'An allele is one version of the sequence at a locus. A genotype is the pair of alleles one person carries there. A phenotype is the observable result, and it depends on genotype, environment and chance together.',
      },
    ],
    analogy: {
      text: 'Treat the reference sequence as the main branch of a repository. An allele is a diff against that branch at one location. A genotype is the pair of diffs you hold, because you run two copies of the codebase at once, one from each parent.',
      breaksDown:
        'In a repository the main branch is the intended, correct version. The reference genome is not: it is an arbitrary baseline assembled from a handful of people, and the reference allele is sometimes the rarer or the riskier one. Also, a cell does not check out one copy. It usually reads both copies at once and the outputs mix.',
    },
    workedExample: {
      title: 'Counting alleles at one site in TCF7L2',
      blocks: [
        {
          type: 'p',
          text: 'One well-studied site in the gene TCF7L2 has two alleles, C and T. The T allele is associated with a higher risk of type 2 diabetes. Suppose you genotype 100 people and get:',
        },
        {
          type: 'table',
          head: ['Genotype', 'People', 'T alleles contributed'],
          rows: [
            ['C/C', '50', '50 × 0 = 0'],
            ['C/T', '40', '40 × 1 = 40'],
            ['T/T', '10', '10 × 2 = 20'],
          ],
        },
        {
          type: 'list',
          ordered: true,
          items: [
            'Count chromosome copies. 100 diploid people carry 200 copies of this locus.',
            'Count T alleles: 0 + 40 + 20 = 60.',
            'Divide: the T [[allele frequency]] is 60 / 200 = 0.30.',
            'Compare with the number of people carrying at least one T: 40 + 10 = 50, which is 50% of people. Allele frequency (30%) and carrier fraction (50%) are different quantities.',
          ],
        },
        {
          type: 'p',
          text: 'Now the genotype to phenotype step. Most of the 50 people with a T allele will never develop diabetes, and some of the 50 C/C people will. The allele shifts the odds. It does not decide the outcome.',
        },
      ],
    },
    checks: [
      {
        id: 'genetics-1-c1',
        conceptId: 'gen.alleles-genotype',
        difficulty: 1,
        prompt: 'What is an allele?',
        answer: 1,
        choices: [
          { text: 'A position on a chromosome', explanation: 'That is a [[locus]]. An allele is one of the versions of the sequence found at a locus.' },
          { text: 'One version of the DNA sequence at a given locus', explanation: 'Correct. Different people can carry different versions at the same position, and each version is an [[allele]].' },
          { text: 'The pair of versions a person carries at a locus', explanation: 'That pair is the [[genotype]]. An allele is a single version, not the pair.' },
          { text: 'An observable trait such as height', explanation: 'That is a [[phenotype]]. Alleles are sequence versions, not traits.' },
        ],
      },
      {
        id: 'genetics-1-c2',
        conceptId: 'gen.alleles-genotype',
        difficulty: 1,
        prompt: 'At a site with alleles C and T, a person inherited C from their mother and T from their father. How is their genotype described?',
        answer: 2,
        choices: [
          { text: 'Homozygous reference', explanation: 'Homozygous means two identical alleles. This person carries two different ones.' },
          { text: 'Homozygous alternate', explanation: 'That would be T/T. This person has one C and one T.' },
          { text: 'Heterozygous', explanation: 'Correct. Two different alleles at one locus is the definition of [[heterozygous]].' },
          { text: 'Haploid', explanation: 'Haploid describes a cell with one copy of each chromosome, such as an egg or sperm. It is not a genotype label.' },
        ],
      },
      {
        id: 'genetics-1-c3',
        conceptId: 'gen.genotype-phenotype',
        difficulty: 1,
        prompt: 'Which of these is a phenotype?',
        answer: 0,
        choices: [
          { text: 'A fasting blood glucose of 6.1 mmol/L', explanation: 'Correct. A measured trait of a person is a [[phenotype]].' },
          { text: 'Carrying C/T at a site in TCF7L2', explanation: 'That is a genotype: the pair of alleles at a locus.' },
          { text: 'The T allele having a frequency of 0.30 in a population', explanation: 'That is an allele frequency, a property of a group and of the DNA, not an observable trait of a person.' },
          { text: 'The position of TCF7L2 on chromosome 10', explanation: 'That is a locus, a location in the genome.' },
        ],
      },
      {
        id: 'genetics-1-c4',
        conceptId: 'gen.genotype-phenotype',
        difficulty: 2,
        prompt: 'Identical twins share essentially all of their DNA sequence, yet often only one of a pair develops type 2 diabetes. What does this show?',
        answer: 3,
        choices: [
          { text: 'Type 2 diabetes has no genetic component', explanation: 'Twins and relatives are more alike for diabetes than unrelated people, so genetics does contribute. It is just not the whole story.' },
          { text: 'The twins must have different genotypes at the key risk loci', explanation: 'Identical twins come from one fertilised egg and share their inherited genotypes. The difference has to come from elsewhere.' },
          { text: 'One twin must have been misdiagnosed', explanation: 'Discordant twin pairs are a routine, well-documented finding, not a measurement error.' },
          { text: 'Genotype alone does not fully determine this phenotype', explanation: 'Correct. With the same genotype, different environments and chance events can still lead to different outcomes.' },
        ],
      },
    ],
    challenge: [
      {
        id: 'genetics-1-x1',
        conceptId: 'gen.alleles-genotype',
        difficulty: 3,
        prompt: 'In a sample of 500 people, 320 are G/G, 160 are G/A and 20 are A/A at one site. What is the frequency of the A allele?',
        answer: 1,
        choices: [
          { text: '0.04', explanation: 'That is the fraction of people who are A/A (20 of 500). Heterozygotes also carry A alleles and must be counted.' },
          { text: '0.20', explanation: 'Correct. A alleles = 160 × 1 + 20 × 2 = 200. Chromosome copies = 500 × 2 = 1000. 200 / 1000 = 0.20.' },
          { text: '0.36', explanation: 'That is the fraction of people carrying at least one A (180 of 500). Allele frequency counts alleles, not people.' },
          { text: '0.40', explanation: 'This divides 200 A alleles by 500 people. The denominator must be the 1000 chromosome copies.' },
        ],
      },
      {
        id: 'genetics-1-x2',
        conceptId: 'gen.genotype-phenotype',
        difficulty: 3,
        prompt: 'A news article says: "Scientists find the diabetes gene. People who have it are 40% more likely to develop type 2 diabetes." Which criticism is most accurate?',
        answer: 2,
        choices: [
          { text: 'A single DNA site cannot have any effect on a disease as complex as diabetes', explanation: 'Single sites can and do shift risk modestly. The problem with the article is the framing, not the existence of an effect.' },
          { text: 'A 40% increase means that carriers have a 40% chance of developing diabetes', explanation: 'A relative increase of 40% is not an absolute risk of 40%. This misreads the number rather than criticising the article.' },
          { text: 'Everyone has the gene. What differs is the allele, and a risk allele shifts probability rather than determining the outcome', explanation: 'Correct. The article confuses gene with allele and implies determinism, when phenotype also depends on other loci, environment and chance.' },
          { text: 'If the trait were genetic, identical twins would never both develop it', explanation: 'This is backwards. A genetic contribution makes identical twins more alike, not less.' },
        ],
      },
    ],
  },

  // ------------------------------------------------------------------ 2
  {
    id: 'genetics-2',
    strand: 'genetics',
    order: 2,
    tier: 'novice',
    title: 'Mendelian inheritance and pedigrees',
    minutes: 8,
    conceptIds: ['gen.mendelian', 'gen.pedigrees'],
    summary:
      'Single-gene traits pass through families in a few predictable patterns that you can compute with a Punnett square and recognise in a pedigree.',
    body: [
      { type: 'h', text: 'One allele from each parent' },
      {
        type: 'p',
        text: 'Each egg or sperm cell carries only one of the two alleles a parent has at a locus, picked at random with probability 1/2. A child gets one allele from each parent. A [[Punnett square]] is the table of all combinations: one parent across the top, the other down the side.',
      },
      {
        type: 'code',
        caption: 'Both parents are heterozygous (A/a). Each cell has probability 1/4.',
        text: `              father
              A       a
mother  A    A/A     A/a
        a    A/a     a/a

Result: 1/4 A/A, 1/2 A/a, 1/4 a/a`,
      },
      { type: 'h', text: 'Three classic patterns' },
      {
        type: 'p',
        text: 'A trait is called Mendelian when one gene largely decides it. An allele is [[dominant]] if one copy is enough to produce the trait, and [[recessive]] if the trait appears only when both copies are that allele. Chromosomes 1 to 22 are [[autosomes|autosome]], carried in pairs by everyone. The 23rd pair is the sex chromosomes: typically XX in females and XY in males.',
      },
      {
        type: 'table',
        head: ['Pattern', 'Who is affected', 'Typical risk to a child', 'Example'],
        rows: [
          ['Autosomal dominant', 'Anyone with one copy. Usually seen in every generation.', '1/2 if one parent is affected', 'FTD caused by GRN variants'],
          ['Autosomal recessive', 'Only people with two copies. Parents are often unaffected [[carriers|carrier]].', '1/4 if both parents are carriers', 'Cystic fibrosis'],
          ['[[X-linked]] recessive', 'Mostly males, who have a single X and so no second copy to compensate.', '1/2 of sons if the mother is a carrier', 'Duchenne muscular dystrophy'],
        ],
      },
      { type: 'h', text: 'Reading a pedigree' },
      {
        type: 'p',
        text: 'A [[pedigree]] is a family tree drawn with standard symbols: squares for males, circles for females, filled symbols for affected people, a horizontal line joining parents, and one row per generation. You read it by looking for clues.',
      },
      {
        type: 'list',
        items: [
          'Affected people in every generation, both sexes: suggests dominant.',
          'Affected children of two unaffected parents: suggests recessive.',
          'A father passing the trait to a son: rules out X-linked, because a father gives his sons a Y chromosome, not his X.',
          'Mostly affected males, related through unaffected mothers: suggests X-linked recessive.',
        ],
      },
      {
        type: 'note',
        kind: 'caution',
        text: 'The ratios are probabilities for each child, independently. Carrier parents with a 1/4 risk can have four unaffected children, or two affected in a row. Small families often do not show the textbook ratio.',
      },
      {
        type: 'note',
        kind: 'key',
        text: 'Each parent passes on one of their two alleles at random. Dominant, recessive and X-linked patterns all follow from that rule plus which chromosome the gene is on. Most common diseases are not Mendelian.',
      },
    ],
    analogy: {
      text: 'A Punnett square is the cross product of two small sets: the alleles one parent can pass on and the alleles the other can. Each parent makes a uniform random choice from their set, so each cell of the product has equal probability.',
      breaksDown:
        'The cross product gives genotype probabilities only. Turning a genotype into a trait is a separate step that dominance labels oversimplify: many alleles are neither fully dominant nor fully recessive, and some carriers of a "dominant" disease allele never develop the disease.',
    },
    workedExample: {
      title: 'A family with frontotemporal dementia',
      blocks: [
        {
          type: 'p',
          text: 'Frontotemporal dementia (FTD) is a brain disease that runs strongly in some families. Here is a three-generation [[pedigree]]. Generations are I to III and people are numbered left to right.',
        },
        {
          type: 'code',
          caption: '[ ] male, ( ) female, # = affected',
          text: `I        [#]-----( )
          1   |    2
       +------+------+
II    (#)    [ ]    [#]-----( )
       1      2      3   |    4
                     +---+---+
III                 ( )     [#]
                     1       2`,
        },
        {
          type: 'list',
          ordered: true,
          items: [
            'Every generation has an affected person, and both sexes are affected. That points to a [[dominant]] allele.',
            'I-1 (father) passed it to II-3 (son), and II-3 passed it to III-2 (son). Father to son transmission rules out [[X-linked]] inheritance.',
            'A recessive explanation would need both partners who married in (I-2 and II-4) to carry the same rare allele. That is possible but unlikely.',
            'Conclusion: autosomal dominant. Write the disease allele as G and the usual allele as g. II-3 is G/g and II-4 is g/g.',
            'Punnett square for G/g × g/g: half the cells are G/g and half are g/g. Each child of II-3 had a 1/2 chance of inheriting G.',
          ],
        },
        {
          type: 'p',
          text: 'One caveat: III-1 is unaffected now, but FTD usually begins in middle age or later. An unfilled symbol on a young person does not prove they did not inherit the allele.',
        },
      ],
    },
    checks: [
      {
        id: 'genetics-2-c1',
        conceptId: 'gen.mendelian',
        difficulty: 1,
        prompt: 'Two parents are both unaffected carriers (A/a) of an autosomal recessive condition. What is the probability that a given child is affected?',
        answer: 0,
        choices: [
          { text: '1/4', explanation: 'Correct. Only the a/a cell of the [[Punnett square]] is affected, and it is one of four equally likely cells.' },
          { text: '1/2', explanation: '1/2 is the chance the child is a carrier (A/a), not affected. It is also the risk for a dominant condition with one affected parent.' },
          { text: '3/4', explanation: '3/4 is the chance the child is unaffected (A/A or A/a).' },
          { text: '0, because neither parent is affected', explanation: 'Unaffected carriers can each pass on the recessive allele. That is how recessive conditions appear with no family history.' },
        ],
      },
      {
        id: 'genetics-2-c2',
        conceptId: 'gen.mendelian',
        difficulty: 2,
        prompt: 'Why do X-linked recessive conditions affect males far more often than females?',
        answer: 2,
        choices: [
          { text: 'The Y chromosome carries the disease allele', explanation: 'The gene is on the X chromosome. The Y is not where the allele sits.' },
          { text: 'Males inherit their X chromosome from their father', explanation: 'Males get their X from their mother and a Y from their father.' },
          { text: 'Males have one X, so a single recessive allele has no second copy to mask it', explanation: 'Correct. Females have two X chromosomes and usually need the allele on both to be affected. Males need only one.' },
          { text: 'Recessive alleles become dominant in males', explanation: 'The allele does not change behaviour. Males simply lack a second X copy.' },
        ],
      },
      {
        id: 'genetics-2-c3',
        conceptId: 'gen.pedigrees',
        difficulty: 1,
        prompt: 'In a standard pedigree, what does a filled square represent?',
        answer: 3,
        choices: [
          { text: 'An unaffected female', explanation: 'Females are circles, and unaffected people are drawn unfilled.' },
          { text: 'A male carrier who is unaffected', explanation: 'Carriers are usually shown half-filled or with a dot. A fully filled symbol means affected.' },
          { text: 'An affected female', explanation: 'Filled does mean affected, but a square is male. An affected female is a filled circle.' },
          { text: 'An affected male', explanation: 'Correct. Squares are males and filled symbols are affected individuals.' },
        ],
      },
      {
        id: 'genetics-2-c4',
        conceptId: 'gen.pedigrees',
        difficulty: 2,
        prompt: 'A pedigree shows an affected father with an affected son, and affected people of both sexes in every generation. Which pattern fits best?',
        answer: 1,
        choices: [
          { text: 'X-linked recessive', explanation: 'A father passes his Y, not his X, to a son, so father to son transmission rules out X-linked inheritance.' },
          { text: 'Autosomal dominant', explanation: 'Correct. Appearance in every generation, in both sexes, with father to son transmission is the signature of an [[autosomal|autosome]] [[dominant]] trait.' },
          { text: 'Autosomal recessive', explanation: 'Recessive traits usually skip generations and appear in children of unaffected parents. Every-generation transmission makes this unlikely.' },
          { text: 'Not inherited, since both sexes are affected', explanation: 'Affecting both sexes is exactly what autosomal inheritance predicts. It does not argue against inheritance.' },
        ],
      },
    ],
    challenge: [
      {
        id: 'genetics-2-x1',
        conceptId: 'gen.mendelian',
        difficulty: 3,
        prompt: 'Two unaffected parents have a child with an autosomal recessive condition, so both parents must be carriers. Their other child is an unaffected adult. What is the probability that this unaffected child is a carrier?',
        answer: 2,
        choices: [
          { text: '1/4', explanation: '1/4 is the chance of each single cell of the square. Carrier status covers two cells, and one cell has been ruled out.' },
          { text: '1/2', explanation: '1/2 is the carrier probability before you know anything about the child. Knowing the child is unaffected removes the a/a cell and changes the answer.' },
          { text: '2/3', explanation: 'Correct. The child is not a/a, so three equally likely cells remain: A/A, A/a, A/a. Two of the three are carriers.' },
          { text: '3/4', explanation: '3/4 is the chance of being unaffected, which is the condition you were given, not the answer.' },
        ],
      },
      {
        id: 'genetics-2-x2',
        conceptId: 'gen.pedigrees',
        difficulty: 3,
        prompt: 'In a pedigree, two unaffected parents who are first cousins have five children. A daughter and a son are affected by a rare condition. No one in earlier generations was affected. Which reading is best supported?',
        answer: 0,
        choices: [
          { text: 'Autosomal recessive. Related parents are more likely to both carry the same rare allele inherited from a shared grandparent', explanation: 'Correct. Unaffected parents with affected children of both sexes fits recessive inheritance, and shared ancestry explains how both parents carry the same rare allele.' },
          { text: 'Autosomal dominant, because two of five children is close to one half', explanation: 'A dominant allele would normally show in a parent too. Two of five is also consistent with a 1/4 risk in a family this small.' },
          { text: 'X-linked recessive, because a son is affected', explanation: 'An affected daughter would need the allele on both X chromosomes, including one from her father, who would then be affected himself.' },
          { text: 'Not Mendelian, because the ratio is not exactly 1/4', explanation: 'The 1/4 is a probability per child. Small families routinely deviate from the expected ratio.' },
        ],
      },
    ],
  },

  // ------------------------------------------------------------------ 3
  {
    id: 'genetics-3',
    strand: 'genetics',
    order: 3,
    tier: 'developing',
    title: 'Types of variants and their effects',
    minutes: 9,
    conceptIds: ['gen.variant-types', 'gen.variant-effects'],
    summary:
      'Variants are classified two ways: by what changed in the DNA, and by what that change does to a gene product.',
    body: [
      { type: 'h', text: 'What changed in the DNA' },
      {
        type: 'p',
        text: 'A variant is any place where a genome differs from the reference sequence. The first classification is purely structural: how many bases changed, and how. Sizes are given in base pairs (bp).',
      },
      {
        type: 'table',
        head: ['Type', 'What it is', 'Typical size'],
        rows: [
          ['[[SNV]]', 'One base swapped for another. Called a SNP when it is common in a population.', '1 bp'],
          ['[[Indel]]', 'A short insertion or deletion.', '1 to about 50 bp'],
          ['[[Copy-number variant]]', 'A segment deleted or duplicated, changing how many copies a person has.', 'Thousands to millions of bp'],
          ['[[Structural variant]]', 'Any large rearrangement. Includes copy-number variants, plus inversions (a flipped segment) and translocations (a segment moved to another chromosome).', 'Over about 50 bp'],
          ['[[Repeat expansion]]', 'A short motif repeated back to back many more times than usual.', 'Tens to thousands of repeats'],
        ],
      },
      {
        type: 'p',
        text: 'The best known repeat expansion in neurodegeneration is in the gene C9orf72. Most people carry a handful of copies of the six-base motif GGGGCC in a non-coding part of the gene. Affected people can carry hundreds or thousands. It is the most common known genetic cause of both FTD and the motor neuron disease ALS.',
      },
      {
        type: 'note',
        kind: 'open-question',
        text: 'How the C9orf72 expansion damages neurons is not settled. Proposed mechanisms include reduced production of the normal C9orf72 protein, toxic clumps of repeat-containing RNA, and abnormal small proteins translated from the repeat. They may act together, and their relative importance is debated.',
      },
      { type: 'h', text: 'What the change does' },
      {
        type: 'p',
        text: 'The second classification is by consequence. Recall that the protein-coding part of a gene is read three bases at a time. Each triplet is a [[codon]] that specifies one amino acid or a stop signal. Coding segments ([[exons|exon]]) are separated by non-coding segments (introns) that are cut out of the RNA in a step called splicing.',
      },
      {
        type: 'table',
        head: ['Consequence', 'Effect'],
        rows: [
          ['[[Synonymous|synonymous-variant]]', 'The codon changes but still encodes the same amino acid.'],
          ['[[Missense|missense-variant]]', 'One amino acid is replaced by another.'],
          ['[[Nonsense|nonsense-variant]]', 'A codon becomes a stop signal, so the protein is cut short.'],
          ['[[Frameshift|frameshift-variant]]', 'An indel whose length is not a multiple of 3 shifts every later codon.'],
          ['[[Splice-site|splice-site-variant]]', 'The signal at an exon boundary is damaged, so an exon is skipped or intron sequence is kept.'],
          ['[[Regulatory|regulatory-variant]]', 'Lies outside the coding sequence and changes how much product is made, where or when.'],
        ],
      },
      {
        type: 'p',
        text: 'Nonsense, frameshift and splice-site variants often produce no working protein at all, and are grouped as [[loss-of-function]] variants.',
      },
      {
        type: 'note',
        kind: 'caution',
        text: 'A consequence label is a prediction from sequence, not a measured effect. Many missense variants are harmless. Some synonymous variants disrupt splicing. Size does not predict severity either: a single-base nonsense variant can do more harm than a large duplication.',
      },
      {
        type: 'note',
        kind: 'key',
        text: 'Describe a variant twice: by type (what changed in the DNA) and by consequence (what it does to the gene product). The two are independent axes.',
      },
    ],
    analogy: {
      text: 'Variant types are edit operations on a string: substitute a character (SNV), insert or delete a few (indel), duplicate or remove a block (copy-number variant), reverse or move a block (structural variant). A frameshift is like dropping one byte from a stream that is parsed in fixed 3-byte records with no delimiters: every record after the drop is misread.',
      breaksDown:
        'There is no compiler to reject a bad edit. The cell builds whatever the edited sequence specifies, or nothing. Most of the genome is not parsed in codons at all, so the same edit operation can be harmless in one place and severe in another. And because you have two copies of most genes, a broken copy is often partly covered by the intact one.',
    },
    workedExample: {
      title: 'Four edits to the start of the insulin coding sequence',
      blocks: [
        {
          type: 'p',
          text: 'The precursor of insulin begins with the amino acids Met-Ala-Leu-Trp-Met-Arg. Here are six codons that encode them, followed by four single edits. This is an illustration of consequence classes, not a list of known patient variants.',
        },
        {
          type: 'code',
          text: `Reference    ATG GCC CTG TGG ATG CGC
             Met Ala Leu Trp Met Arg

1. CTG→CTA   ATG GCC CTA TGG ATG CGC
             Met Ala Leu Trp Met Arg      synonymous

2. GCC→GTC   ATG GTC CTG TGG ATG CGC
             Met Val Leu Trp Met Arg      missense

3. TGG→TGA   ATG GCC CTG TGA
             Met Ala Leu STOP             nonsense

4. delete C  ATG GCC TGT GGA TGC GC.
   of CTG    Met Ala Cys Gly Cys ...      frameshift`,
        },
        {
          type: 'list',
          ordered: true,
          items: [
            'Edits 1 to 3 are all [[SNVs|snv]]. Same variant type, three different consequences.',
            'Edit 1 changes the DNA but not the protein, because CTG and CTA both encode leucine.',
            'Edit 3 turns the tryptophan codon into a stop [[codon]]. The protein ends after three amino acids.',
            'Edit 4 is a 1 bp [[indel]]. Every codon after the deletion is regrouped, so the downstream protein sequence is unrelated to the original.',
          ],
        },
      ],
    },
    checks: [
      {
        id: 'genetics-3-c1',
        conceptId: 'gen.variant-types',
        difficulty: 1,
        prompt: 'A person has a T where the reference genome has a C at one position, and nothing else differs nearby. What type of variant is this?',
        answer: 0,
        choices: [
          { text: 'A single-nucleotide variant', explanation: 'Correct. One base substituted for another is an [[SNV]].' },
          { text: 'An indel', explanation: 'An indel inserts or deletes bases. Here the length is unchanged and one base is substituted.' },
          { text: 'A copy-number variant', explanation: 'A copy-number variant changes how many copies of a large segment are present. This is a one-base substitution.' },
          { text: 'A repeat expansion', explanation: 'A repeat expansion is a tandem motif repeated more times than usual, not a single base swap.' },
        ],
      },
      {
        id: 'genetics-3-c2',
        conceptId: 'gen.variant-types',
        difficulty: 2,
        prompt: 'What kind of variant is the C9orf72 change that causes some cases of FTD and ALS?',
        answer: 3,
        choices: [
          { text: 'A missense SNV that changes one amino acid of the C9orf72 protein', explanation: 'The C9orf72 change is not a single-base substitution and lies in a non-coding part of the gene.' },
          { text: 'A deletion of the whole gene', explanation: 'The gene is still present. A short motif inside it has been repeated many extra times.' },
          { text: 'A translocation joining C9orf72 to another chromosome', explanation: 'Nothing is moved between chromosomes. The change is a local expansion of a repeated motif.' },
          { text: 'An expansion of a six-base GGGGCC repeat from a few copies to hundreds or thousands', explanation: 'Correct. It is a hexanucleotide [[repeat expansion]]. How it causes disease is still debated.' },
        ],
      },
      {
        id: 'genetics-3-c3',
        conceptId: 'gen.variant-effects',
        difficulty: 2,
        prompt: 'A single-base change converts a codon for the amino acid glutamine into a stop codon. What is the consequence class?',
        answer: 2,
        choices: [
          { text: 'Missense', explanation: 'Missense replaces one amino acid with another. Here an amino acid codon became a stop signal.' },
          { text: 'Frameshift', explanation: 'A frameshift needs an insertion or deletion that is not a multiple of 3. A substitution does not shift the reading frame.' },
          { text: 'Nonsense', explanation: 'Correct. A [[nonsense|nonsense-variant]] variant creates a premature stop codon and truncates the protein.' },
          { text: 'Synonymous', explanation: 'Synonymous variants leave the encoded amino acid unchanged. This one ends the protein early.' },
        ],
      },
      {
        id: 'genetics-3-c4',
        conceptId: 'gen.variant-effects',
        difficulty: 2,
        prompt: 'Which statement about a deletion of exactly 3 bases inside a coding sequence is most accurate?',
        answer: 1,
        choices: [
          { text: 'It causes a frameshift, like any deletion in a coding sequence', explanation: 'Only indels whose length is not a multiple of 3 shift the frame. Removing 3 bases keeps later codons intact.' },
          { text: 'It keeps the reading frame, so later codons are read as before', explanation: 'Correct. Three bases is one codon length, so the downstream frame is preserved. Typically one amino acid is lost, which may or may not matter.' },
          { text: 'It is synonymous, because the reading frame is preserved', explanation: 'Synonymous means the protein sequence is unchanged. Here an amino acid is lost.' },
          { text: 'It is a regulatory variant, because it changes the amount of DNA', explanation: 'Regulatory variants lie outside the coding sequence and alter expression. This deletion is inside the coding sequence.' },
        ],
      },
    ],
    challenge: [
      {
        id: 'genetics-3-x1',
        conceptId: 'gen.variant-effects',
        difficulty: 3,
        prompt: 'A coding sequence reads ATG GCC CTG TGG ATG. A patient has a single extra G inserted directly after GCC. Using the facts that TGT encodes Cys and TGA is a stop codon, which description is correct?',
        answer: 1,
        choices: [
          { text: 'A missense variant: one amino acid changes and the rest of the protein is unaffected', explanation: 'An inserted base regroups every later codon, so more than one amino acid is affected.' },
          { text: 'A frameshift: the new reading is ATG GCC GCT GTG GAT G.., so every codon after the insertion changes', explanation: 'Correct. A 1 bp insertion shifts the frame. The bases regroup as GCT, GTG, GAT and so on, giving a different protein from that point.' },
          { text: 'A nonsense variant: the insertion immediately creates the stop codon TGA', explanation: 'Regrouping after the insertion gives GCT then GTG, not TGA. A frameshift often meets a stop codon later, but the class here is frameshift.' },
          { text: 'A synonymous variant, because a G was added next to an existing G-rich region', explanation: 'Synonymous variants are substitutions that keep the amino acid. An insertion changes the length and the frame.' },
        ],
      },
      {
        id: 'genetics-3-x2',
        conceptId: 'gen.variant-types',
        difficulty: 3,
        prompt: 'A pipeline ranks variants for follow-up by the number of bases changed, on the assumption that larger changes are more damaging. Which case best shows the flaw?',
        answer: 3,
        choices: [
          { text: 'A 1 bp substitution in a region between genes with no known function', explanation: 'This variant is small and probably harmless, which agrees with the size ranking rather than exposing its flaw.' },
          { text: 'A deletion spanning several whole genes', explanation: 'This is large and likely damaging, so it also agrees with the ranking.' },
          { text: 'Two SNVs that are both synonymous', explanation: 'Both are small and likely mild, so they do not challenge the assumption.' },
          { text: 'A 1 bp substitution creating a premature stop early in a gene, ranked below a 30 bp deletion inside an intron', explanation: 'Correct. The single-base nonsense variant can abolish the protein, while a small intronic deletion often does nothing. Type and size are a separate axis from consequence.' },
        ],
      },
    ],
  },

  // ------------------------------------------------------------------ 4
  {
    id: 'genetics-4',
    strand: 'genetics',
    order: 4,
    tier: 'developing',
    title: 'Sequencing and reference genomes',
    minutes: 8,
    conceptIds: ['gen.sequencing', 'gen.reference-genome'],
    summary:
      'Sequencers produce many short fragments that are placed onto a versioned reference genome, and both the fragment length and the reference version shape what you can conclude.',
    body: [
      { type: 'h', text: 'Reads, not genomes' },
      {
        type: 'p',
        text: 'No machine reads a chromosome end to end. A sequencer reads many DNA fragments and reports the bases of each one as a [[read]]. Each base comes with a quality score estimating the chance it was called wrongly. A score of Q30 means about 1 error in 1,000.',
      },
      {
        type: 'table',
        head: ['', 'Short reads', 'Long reads'],
        rows: [
          ['Typical length', '100 to 300 bases', 'Thousands to tens of thousands of bases, sometimes more'],
          ['Strengths', 'Cheap per base, very accurate per base', 'Span repeats and large rearrangements'],
          ['Weak at', 'Repetitive regions, [[structural variants|structural-variant]], long [[repeat expansions|repeat-expansion]]', 'Cost per base. Raw error rates were historically higher, though they have improved a lot'],
        ],
      },
      { type: 'h', text: 'Coverage' },
      {
        type: 'p',
        text: 'Reads land at random positions, so each base of the genome is read a variable number of times. [[Coverage]], also called depth, is the average number of reads over a position, written 30×. You need depth for two reasons: to outvote sequencing errors, and to sample both of a person\'s two alleles at a [[heterozygous]] site.',
      },
      {
        type: 'code',
        text: 'mean coverage = (number of reads × read length) / genome size',
      },
      { type: 'h', text: 'The reference genome as a coordinate system' },
      {
        type: 'p',
        text: 'To make sense of reads, software finds where each one best matches a [[reference genome]]. This step is [[alignment]]. Positions where the aligned reads consistently differ from the reference are reported as variants, written as chromosome, position, reference allele and alternate allele.',
      },
      {
        type: 'p',
        text: 'The human reference is maintained in numbered [[builds|genome-build]]. The two you will meet most are GRCh37 (also called hg19) and GRCh38 (hg38). Between builds, errors were fixed and gaps filled, so the same biological site usually has a different position number in each.',
      },
      {
        type: 'table',
        head: ['Build', 'Position of the TCF7L2 variant rs7903146'],
        rows: [
          ['GRCh37', 'chr10:114,758,349'],
          ['GRCh38', 'chr10:112,998,590'],
        ],
      },
      {
        type: 'p',
        text: 'Identifiers such as rs7903146 name the variant itself and stay stable across builds. Converting coordinates between builds is called [[liftover]].',
      },
      {
        type: 'note',
        kind: 'caution',
        text: 'The reference is not a healthy or average genome. It is one stitched-together sequence from a small number of donors. Where it carries a rare allele, most people will appear to have a "variant" there.',
      },
      {
        type: 'note',
        kind: 'key',
        text: 'A genomic coordinate means nothing without its build. Record the build with every file, and never join two datasets by position until you have confirmed they use the same one.',
      },
    ],
    analogy: {
      text: 'A genome build is a tagged release of a shared file, and a coordinate is a line number in that release. Line 114,758,349 at tag GRCh37 and line 112,998,590 at tag GRCh38 hold the same content. Joining datasets on line numbers from different tags fails silently, exactly like applying a patch to the wrong commit. Liftover is the tool that maps line numbers between tags.',
      breaksDown:
        'Line mapping between two commits is exact. Liftover is not: some regions were restructured, so a position can fail to convert or map to more than one place. And no person\'s genome is the reference. Sequence that is absent from the reference has no coordinate at all, which is one motivation for newer references built from many genomes.',
    },
    workedExample: {
      title: 'How deep is this run, and is it deep enough?',
      blocks: [
        {
          type: 'p',
          text: 'A short-read run on one person produces 620 million reads of 150 bases. Take the genome as 3.1 billion bases.',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            'Total bases sequenced: 620,000,000 × 150 = 93,000,000,000 (93 billion).',
            'Mean [[coverage]]: 93 billion / 3.1 billion = 30×.',
            'At a heterozygous C/T site, each read comes from one of the two chromosome copies at random. With 30 reads you expect about 15 showing C and 15 showing T, with some spread. A split such as 13 to 17 is normal.',
            'A lone T in 30 reads is more likely a sequencing error than a real allele. This is why depth matters.',
            'Now the C9orf72 question. A disease-length GGGGCC expansion can be thousands of bases long. A 150-base read that falls inside it contains only repeat, with nothing unique to anchor it, so short reads cannot count the repeats. A 20,000-base [[read]] can cross the whole expansion and the unique sequence on both sides.',
          ],
        },
        {
          type: 'p',
          text: 'So this run is well suited to calling [[SNVs|snv]] and small indels, and poorly suited to sizing a long repeat expansion.',
        },
      ],
    },
    checks: [
      {
        id: 'genetics-4-c1',
        conceptId: 'gen.sequencing',
        difficulty: 1,
        prompt: 'In whole-genome sequencing, what does "30× coverage" mean?',
        answer: 2,
        choices: [
          { text: 'The genome was sequenced in 30 separate runs', explanation: 'Coverage says nothing about the number of runs. It is about how many reads overlap each position.' },
          { text: 'Each read is 30 bases long', explanation: 'That would be read length. Coverage is the number of reads stacked over a position.' },
          { text: 'On average, each position in the genome is covered by 30 reads', explanation: 'Correct. [[Coverage]] is mean read depth per position. Actual depth varies from place to place.' },
          { text: '30% of the genome was sequenced', explanation: 'Coverage of 30× is a depth, not a percentage of the genome.' },
        ],
      },
      {
        id: 'genetics-4-c2',
        conceptId: 'gen.sequencing',
        difficulty: 2,
        prompt: 'Why are long reads better than short reads for measuring a repeat expansion that is several thousand bases long?',
        answer: 0,
        choices: [
          { text: 'A long read can span the whole repeat plus unique sequence on both sides, so its length can be measured', explanation: 'Correct. A short read inside the repeat contains only repeat and cannot be placed or used to count copies.' },
          { text: 'Long reads have a lower error rate per base than short reads', explanation: 'Per-base accuracy has traditionally been the strength of short reads. The advantage of long reads here is length.' },
          { text: 'Long reads give higher coverage for the same number of reads at no extra cost', explanation: 'Cost per base is usually higher for long reads. Their benefit for repeats is spanning them, not cheap depth.' },
          { text: 'Short reads cannot be aligned to a reference genome', explanation: 'Short reads align well across most of the genome. They struggle specifically in repetitive regions.' },
        ],
      },
      {
        id: 'genetics-4-c3',
        conceptId: 'gen.reference-genome',
        difficulty: 1,
        prompt: 'What is the main role of the reference genome in analysing a sequenced sample?',
        answer: 3,
        choices: [
          { text: 'It is the genome of a person confirmed to have no disease, used to define healthy DNA', explanation: 'The reference is a composite from a few donors and contains risk alleles of its own. It is not a standard of health.' },
          { text: 'It is the average of all human genomes', explanation: 'It is a single representative sequence, not a statistical average.' },
          { text: 'It stores every known human variant', explanation: 'Variant catalogues are separate databases. The reference holds one sequence per chromosome.' },
          { text: 'It provides a shared coordinate system for placing reads and describing variants', explanation: 'Correct. Reads are aligned to it, and variants are described as differences at its coordinates.' },
        ],
      },
      {
        id: 'genetics-4-c4',
        conceptId: 'gen.reference-genome',
        difficulty: 2,
        prompt: 'A variant is listed at chr10:114,758,349 in one file and chr10:112,998,590 in another, with the same rs identifier. What is the most likely explanation?',
        answer: 1,
        choices: [
          { text: 'They are two different variants in the same gene', explanation: 'The shared rs identifier indicates the same variant. The position numbers differ for another reason.' },
          { text: 'The files use different reference builds, such as GRCh37 and GRCh38', explanation: 'Correct. The same site has different position numbers in different [[builds|genome-build]], while the rs identifier stays the same.' },
          { text: 'One file was produced from long reads and the other from short reads', explanation: 'Read technology does not change coordinates. Coordinates come from the reference the reads were aligned to.' },
          { text: 'One of the two files contains a sequencing error at this position', explanation: 'A sequencing error would change a base call, not shift the coordinate by nearly two million.' },
        ],
      },
    ],
    challenge: [
      {
        id: 'genetics-4-x1',
        conceptId: 'gen.sequencing',
        difficulty: 3,
        prompt: 'A site is truly heterozygous, and exactly 4 reads cover it. Each read comes from either chromosome copy with probability 1/2, and there are no sequencing errors. What is the probability that all 4 reads show the same allele, so the site looks homozygous?',
        answer: 2,
        choices: [
          { text: '1/16', explanation: '1/16 is the chance all four reads show one specific allele. Either allele could be the one that dominates, so the value doubles.' },
          { text: '1/4', explanation: 'This overestimates. The chance is 2 × (1/2)⁴, since both all-C and all-T outcomes count.' },
          { text: '1/8', explanation: 'Correct. P(all four from copy 1) + P(all four from copy 2) = 2 × (1/2)⁴ = 1/8. At 30 reads the same calculation gives a negligible number, which is why depth matters.' },
          { text: '1/2', explanation: '1/2 is the chance for a single read to match a given allele, not for four reads to all agree.' },
        ],
      },
      {
        id: 'genetics-4-x2',
        conceptId: 'gen.reference-genome',
        difficulty: 3,
        prompt: 'You join a table of patient variants (GRCh37 positions) to a table of gene annotations (GRCh38 positions) on chromosome and position. The join runs without error and returns far fewer matches than expected, some in unexpected genes. What is the right fix?',
        answer: 0,
        choices: [
          { text: 'Convert one table to the other build with a liftover tool (or re-align the reads), check for positions that fail to convert, then join', explanation: 'Correct. The tables use different coordinate versions. They must be brought to one build first, and failed or ambiguous conversions need to be inspected rather than ignored.' },
          { text: 'Add a constant offset to every GRCh37 position', explanation: 'The shift between builds is not constant. It varies by region because sequence was inserted, removed and corrected in many places.' },
          { text: 'Increase sequencing coverage so more variants are detected', explanation: 'The problem is mismatched coordinates, not missing data. More depth would not change the positions.' },
          { text: 'Accept the matches that were found, since matching positions on the same chromosome must be the same site', explanation: 'A matching number in two different builds usually refers to two different sites. Those matches are coincidences and are the most dangerous rows.' },
        ],
      },
    ],
  },

  // ------------------------------------------------------------------ 5
  {
    id: 'genetics-5',
    strand: 'genetics',
    order: 5,
    tier: 'proficient',
    title: 'GWAS and linkage disequilibrium',
    minutes: 10,
    conceptIds: ['gen.gwas', 'gen.linkage-disequilibrium'],
    summary:
      'A GWAS tests millions of common variants for association with a trait, and because neighbouring variants are correlated, a hit marks a region rather than a cause.',
    body: [
      { type: 'h', text: 'The design' },
      {
        type: 'p',
        text: 'A genome-wide association study ([[GWAS]]) takes thousands of people with a disease (cases) and without it (controls), genotypes each at millions of common variants, and runs one statistical test per variant: is this allele more frequent in cases than in controls? No hypothesis about which gene matters is needed in advance.',
      },
      {
        type: 'p',
        text: 'Testing millions of variants means many will look associated by chance. The field therefore uses a strict threshold, [[genome-wide significance]], of p < 5 × 10⁻⁸. It is roughly a 0.05 threshold corrected for about a million independent tests.',
      },
      {
        type: 'figure',
        figure: 'manhattan',
        caption: 'A Manhattan plot shows one point per variant: position along the genome on the x axis and −log₁₀(p) on the y axis. Peaks that rise above the genome-wide significance line are associated regions.',
      },
      { type: 'h', text: 'Effect sizes are small' },
      {
        type: 'p',
        text: 'The effect of an allele is usually reported as an [[odds ratio]]: the odds of disease for carriers of the allele divided by the odds for non-carriers. An odds ratio of 1 means no association. For common variants in common diseases, most odds ratios fall between about 1.05 and 1.2 per copy of the allele.',
      },
      {
        type: 'p',
        text: 'The classic strong signal is in TCF7L2 for type 2 diabetes. Each copy of the risk allele raises the odds by roughly 1.4 times. That is large for a common variant and still far from deterministic.',
      },
      { type: 'h', text: 'Linkage disequilibrium' },
      {
        type: 'p',
        text: 'Chromosomes are inherited in long segments. The shuffling process that breaks them up, [[recombination]], rarely cuts between two sites that sit close together. So nearby alleles tend to travel together through generations, and knowing a person\'s allele at one site lets you predict their alleles at neighbouring sites. This correlation is [[linkage disequilibrium]] (LD), commonly measured as r², from 0 (independent) to 1 (perfectly correlated).',
      },
      {
        type: 'list',
        items: [
          'LD is useful: a genotyping array can measure a subset of variants and still capture most common variation.',
          'LD is a problem: every variant correlated with the causal one also shows association. A GWAS peak is a cluster of correlated variants.',
          'The variant with the smallest p-value in a peak is the [[lead SNP]]. It may be causal or may only tag the causal variant.',
        ],
      },
      {
        type: 'p',
        text: 'Narrowing a peak down to likely causal variants is called [[fine-mapping]]. It uses LD patterns, data from populations with different LD structure, and laboratory evidence.',
      },
      {
        type: 'note',
        kind: 'caution',
        text: 'A GWAS peak is usually named after the nearest gene, but that is a label, not a finding. Most hits lie in non-coding DNA, and the gene they act through can be some distance away. Association can also arise from confounding: if cases and controls differ in ancestry, alleles that differ in frequency between ancestries will look associated with the disease.',
      },
      {
        type: 'note',
        kind: 'key',
        text: 'A GWAS finds regions of the genome that are statistically associated with a trait. Because of LD, it does not by itself identify the causal variant, the gene or the mechanism.',
      },
    ],
    analogy: {
      text: 'LD is correlated features. If you fit one univariate model per feature, a block of correlated features all come out significant, and the top-scoring one is not necessarily the one driving the outcome. A GWAS is exactly that: millions of single-feature tests, with significance spreading across each correlated block.',
      breaksDown:
        'In machine learning you can often drop redundant features without loss. Here the goal is to find which variant in the block is causal, so the redundancy is the obstacle. The correlation also has a physical cause that general features lack: it decays with distance along the chromosome and differs between populations with different histories, which is what fine-mapping exploits.',
    },
    workedExample: {
      title: 'An odds ratio from allele counts',
      blocks: [
        {
          type: 'p',
          text: 'A study genotypes 5,000 people with type 2 diabetes and 5,000 controls at the TCF7L2 variant from earlier lessons. Each group has 10,000 chromosome copies. The numbers are invented but realistic.',
        },
        {
          type: 'table',
          head: ['', 'T alleles', 'C alleles', 'T frequency'],
          rows: [
            ['Cases', '3,400', '6,600', '0.34'],
            ['Controls', '2,800', '7,200', '0.28'],
          ],
        },
        {
          type: 'list',
          ordered: true,
          items: [
            'Odds of T among case alleles: 3,400 / 6,600 ≈ 0.515.',
            'Odds of T among control alleles: 2,800 / 7,200 ≈ 0.389.',
            '[[Odds ratio]]: 0.515 / 0.389 ≈ 1.32.',
            'Interpretation: T is enriched in cases, but the frequencies differ by only 6 percentage points. Most cases carry C alleles, and many controls carry T.',
            'With 20,000 alleles this difference gives a p-value far below 5 × 10⁻⁸. Large samples make small effects detectable. They do not make them large.',
            'Before calling this variant causal, check its neighbours. Any variant with high r² to it would show nearly the same table.',
          ],
        },
      ],
    },
    checks: [
      {
        id: 'genetics-5-c1',
        conceptId: 'gen.gwas',
        difficulty: 1,
        prompt: 'What does a case-control GWAS test at each variant?',
        answer: 1,
        choices: [
          { text: 'Whether the variant changes the amino acid sequence of a protein', explanation: 'That is a consequence prediction from sequence. A GWAS is a statistical comparison and does not look at protein effects.' },
          { text: 'Whether an allele differs in frequency between people with and without the trait', explanation: 'Correct. A [[GWAS]] runs one association test per variant, comparing allele frequencies in cases and controls.' },
          { text: 'Whether the variant follows a dominant or recessive pattern in families', explanation: 'That is pedigree analysis. A GWAS typically uses unrelated individuals, not families.' },
          { text: 'Whether the variant is absent from the reference genome', explanation: 'Presence in the reference is irrelevant. The test is about association with the trait.' },
        ],
      },
      {
        id: 'genetics-5-c2',
        conceptId: 'gen.gwas',
        difficulty: 2,
        prompt: 'Why is the conventional GWAS significance threshold 5 × 10⁻⁸ rather than 0.05?',
        answer: 3,
        choices: [
          { text: 'Genotyping is error-prone, so stronger evidence is needed for each call', explanation: 'Genotyping error is handled by quality control. The threshold exists because of the number of tests.' },
          { text: 'Effect sizes in GWAS are large, so real signals easily pass a strict threshold', explanation: 'Effect sizes are usually small. The strict threshold is needed despite that, and is why very large samples are required.' },
          { text: 'It guarantees that the lead SNP is the causal variant', explanation: 'No p-value threshold separates a causal variant from correlated neighbours.' },
          { text: 'Millions of variants are tested, so the threshold must be corrected for multiple testing', explanation: 'Correct. Roughly a million independent tests at 0.05 would yield tens of thousands of false positives. 0.05 / 1,000,000 = 5 × 10⁻⁸.' },
        ],
      },
      {
        id: 'genetics-5-c3',
        conceptId: 'gen.linkage-disequilibrium',
        difficulty: 2,
        prompt: 'What is linkage disequilibrium?',
        answer: 0,
        choices: [
          { text: 'Correlation between alleles at different sites, usually nearby ones, because they tend to be inherited together', explanation: 'Correct. [[Recombination]] rarely separates close sites, so their alleles stay associated in the population.' },
          { text: 'A difference in allele frequency between cases and controls', explanation: 'That is an association signal. LD is about alleles at two sites being correlated with each other.' },
          { text: 'The tendency of a disease to appear in every generation of a family', explanation: 'That describes dominant inheritance in a pedigree, not correlation between variants.' },
          { text: 'An imbalance in the number of reads covering each allele', explanation: 'That is allelic imbalance in sequencing data, an unrelated concept.' },
        ],
      },
      {
        id: 'genetics-5-c4',
        conceptId: 'gen.linkage-disequilibrium',
        difficulty: 2,
        prompt: 'A GWAS peak contains 40 variants that all pass genome-wide significance. What is the most reasonable interpretation?',
        answer: 2,
        choices: [
          { text: 'All 40 variants independently contribute to the disease', explanation: 'Possible in principle but unlikely. Correlated variants share one signal, so 40 significant variants do not imply 40 causes.' },
          { text: 'The variant with the smallest p-value is the causal one', explanation: 'The lead SNP may only tag the causal variant. Small differences in p-value among correlated variants are often noise.' },
          { text: 'The variants are in LD, and one or a few of them, possibly not even genotyped, may be causal', explanation: 'Correct. LD spreads a single association across a block. Identifying the causal variant needs [[fine-mapping]] and further evidence.' },
          { text: 'The peak is an artefact, because real signals involve a single variant', explanation: 'A cluster of correlated significant variants is the normal appearance of a real signal.' },
        ],
      },
    ],
    challenge: [
      {
        id: 'genetics-5-x1',
        conceptId: 'gen.gwas',
        difficulty: 3,
        prompt: 'In a study, the risk allele makes up 2,400 of 8,000 case alleles and 2,000 of 8,000 control alleles. What is the allelic odds ratio, to two decimal places?',
        answer: 1,
        choices: [
          { text: '1.20', explanation: 'That is the ratio of frequencies, 0.30 / 0.25. An odds ratio compares odds, not proportions.' },
          { text: '1.29', explanation: 'Correct. Case odds = 2,400 / 5,600 ≈ 0.429. Control odds = 2,000 / 6,000 ≈ 0.333. Ratio ≈ 1.29.' },
          { text: '0.78', explanation: 'That is the inverse, control odds divided by case odds. It would describe the other allele.' },
          { text: '1.05', explanation: 'That treats the 5 percentage point difference as the effect. The odds ratio is computed from the odds in each group.' },
        ],
      },
      {
        id: 'genetics-5-x2',
        conceptId: 'gen.linkage-disequilibrium',
        difficulty: 3,
        prompt: 'In a European-ancestry GWAS, variants A and B have r² = 0.98 and nearly identical p-values. In an African-ancestry study of the same disease, A and B have r² = 0.3, and only B is associated. What does this suggest?',
        answer: 3,
        choices: [
          { text: 'The disease has a different genetic cause in each population', explanation: 'A simpler explanation fits: one causal variant, with LD patterns that differ between the populations.' },
          { text: 'A is causal, and the second study lacked power to detect it', explanation: 'If A were causal, B would lose its signal where the two are weakly correlated. The opposite was observed.' },
          { text: 'Neither is causal, since results must match exactly across populations', explanation: 'Differences driven by LD are expected and informative. They do not invalidate the signal.' },
          { text: 'B, or something tightly correlated with B in both populations, is more likely causal, and A was tagging it', explanation: 'Correct. Where LD between A and B is weak, the signal follows B. This is how populations with different LD structure help [[fine-mapping]].' },
        ],
      },
    ],
  },

  // ------------------------------------------------------------------ 6
  {
    id: 'genetics-6',
    strand: 'genetics',
    order: 6,
    tier: 'proficient',
    title: 'Rare and common variants, penetrance and polygenic risk',
    minutes: 9,
    conceptIds: ['gen.penetrance', 'gen.polygenic-risk'],
    summary:
      'Disease risk comes from rare variants with large effects and many common variants with small effects, and neither kind turns a genotype into a certain outcome.',
    body: [
      { type: 'h', text: 'Two ends of a spectrum' },
      {
        type: 'table',
        head: ['', 'Rare, large effect', 'Common, small effect'],
        rows: [
          ['Frequency', 'Well under 1% of people', 'Often 5% to 50% of chromosome copies'],
          ['Effect', 'Can raise risk many-fold', 'Odds ratio typically 1.05 to 1.2'],
          ['Found by', 'Family studies, sequencing', '[[GWAS]]'],
          ['Example', 'GRN or MAPT variants in FTD', 'TCF7L2 and hundreds of other loci in type 2 diabetes'],
        ],
      },
      {
        type: 'p',
        text: 'The trade-off has an evolutionary logic. An allele that strongly harms carriers tends to be removed from the population over generations, so it stays rare. An allele with a tiny effect can drift to high frequency.',
      },
      { type: 'h', text: 'Penetrance' },
      {
        type: 'p',
        text: '[[Penetrance]] is the fraction of people carrying a variant who develop the associated condition. Disease-causing variants in GRN, which reduce the amount of the protein progranulin, and in MAPT, which encodes the protein tau, both cause dominantly inherited FTD with high penetrance.',
      },
      {
        type: 'list',
        items: [
          'Penetrance is often **age-dependent**. For GRN, roughly half of carriers have symptoms by about age 60 and around 90% by 70. A 45-year-old carrier is usually well.',
          'Penetrance can be **incomplete**: some carriers never develop the disease in a normal lifespan.',
          'Carriers of the same variant, even in one family, can differ by decades in age at onset.',
        ],
      },
      {
        type: 'note',
        kind: 'open-question',
        text: 'Why carriers of the same GRN or C9orf72 variant differ so much in age at onset, and why a few stay well, is only partly understood. Some modifying variants in other genes have been found, but they explain a small share of the variation.',
      },
      { type: 'h', text: 'Polygenic scores' },
      {
        type: 'p',
        text: 'Most common diseases are polygenic: thousands of variants each shift risk slightly. A [[polygenic score]] adds them up. For each variant, multiply the number of risk alleles a person carries (0, 1 or 2) by a weight from a GWAS, usually the natural log of the [[odds ratio]], then sum.',
      },
      {
        type: 'code',
        text: 'score = Σ over variants ( weight × number of risk alleles )',
      },
      {
        type: 'p',
        text: 'The score places a person within a population distribution. People in the top few percent can have several times the average risk. The limits are real:',
      },
      {
        type: 'list',
        items: [
          'It is probabilistic. Many high scorers stay healthy and many cases have ordinary scores.',
          'It transfers poorly across ancestries. Weights are learned mostly in European-ancestry cohorts, and the measured variants tag causal ones through [[linkage disequilibrium]], which differs between populations. Accuracy drops, often sharply, elsewhere.',
          'It omits rare large-effect variants, environment and lifestyle.',
          'A relative risk needs a baseline to become an absolute risk.',
        ],
      },
      {
        type: 'note',
        kind: 'key',
        text: 'Rare variants can have large effects but still depend on age and chance. Common variants have small effects that only matter in aggregate. In both cases genotype gives a probability, not a verdict.',
      },
    ],
    analogy: {
      text: 'A polygenic score is a linear model: a dot product of a weight vector (from a GWAS) with a feature vector of allele counts (0, 1 or 2 per variant). Penetrance is the conditional probability P(disease | variant), and for age-dependent penetrance it is a cumulative function of age.',
      breaksDown:
        'A trained linear model is normally applied to data from the same distribution it was fitted on. Polygenic weights are noisy estimates attached to tag variants rather than causal ones, so applying them to a population with different LD and allele frequencies is a distribution shift that degrades accuracy. The additive form also ignores interactions between variants and with environment.',
    },
    workedExample: {
      title: 'Computing a three-variant score',
      blocks: [
        {
          type: 'p',
          text: 'Real scores use thousands to millions of variants. Three are enough to see the arithmetic. Weights are ln(odds ratio).',
        },
        {
          type: 'table',
          head: ['Variant', 'Odds ratio', 'Weight', 'Ana', 'Ben'],
          rows: [
            ['V1 (TCF7L2-like)', '1.40', '0.336', '2', '0'],
            ['V2', '1.10', '0.095', '1', '2'],
            ['V3', '1.05', '0.049', '0', '2'],
          ],
        },
        {
          type: 'list',
          ordered: true,
          items: [
            'Ana: 2 × 0.336 + 1 × 0.095 + 0 × 0.049 = 0.767.',
            'Ben: 0 × 0.336 + 2 × 0.095 + 2 × 0.049 = 0.288.',
            'Difference: 0.767 − 0.288 = 0.479. Since weights are log odds ratios, exponentiate: e^0.479 ≈ 1.6. The model gives Ana about 1.6 times the odds of Ben.',
            'Convert to something concrete. If Ben\'s risk were 10%, his odds are 0.10 / 0.90 = 0.111. Ana\'s odds are 0.111 × 1.6 ≈ 0.18, a risk of 0.18 / 1.18 ≈ 15%.',
            'Note what the [[polygenic score]] ignores: diet, weight, age, and any rare variant either person carries. If the weights came from a population with different ancestry from Ana and Ben, the estimate is less reliable still.',
          ],
        },
      ],
    },
    checks: [
      {
        id: 'genetics-6-c1',
        conceptId: 'gen.penetrance',
        difficulty: 1,
        prompt: 'What does penetrance measure?',
        answer: 2,
        choices: [
          { text: 'How common a variant is in the population', explanation: 'That is allele frequency. Penetrance is about what happens to the people who carry the variant.' },
          { text: 'How severe the disease is in affected carriers', explanation: 'Severity is a different property, sometimes called expressivity. Penetrance is about whether disease occurs at all.' },
          { text: 'The fraction of carriers of a variant who develop the associated condition', explanation: 'Correct. [[Penetrance]] is P(condition | carrying the variant), often stated by a given age.' },
          { text: 'The fraction of patients with a disease who carry the variant', explanation: 'That is the reverse conditional probability. A variant can be fully penetrant yet explain only a small share of cases.' },
        ],
      },
      {
        id: 'genetics-6-c2',
        conceptId: 'gen.penetrance',
        difficulty: 2,
        prompt: 'A 48-year-old with no symptoms carries a known disease-causing GRN variant that affected her mother at 62. What is the best interpretation?',
        answer: 0,
        choices: [
          { text: 'This is expected. GRN penetrance is age-dependent, and most carriers are still well at 48', explanation: 'Correct. Penetrance rises with age, so being unaffected in middle age is the usual state for a carrier and says little about later risk.' },
          { text: 'The variant must be benign in her, since she would have symptoms by now', explanation: 'Onset typically comes later in life and varies by decades between carriers, even within a family.' },
          { text: 'She cannot have inherited the variant from her mother', explanation: 'Lack of symptoms at 48 gives no evidence about where the variant came from.' },
          { text: 'She will develop symptoms at 62, as her mother did', explanation: 'Age at onset differs widely between carriers of the same variant. A parent\'s onset age is not a reliable prediction.' },
        ],
      },
      {
        id: 'genetics-6-c3',
        conceptId: 'gen.polygenic-risk',
        difficulty: 2,
        prompt: 'How is a basic polygenic score computed for one person?',
        answer: 3,
        choices: [
          { text: 'By counting how many rare loss-of-function variants they carry', explanation: 'Polygenic scores are built from common variants with GWAS-derived weights, not from counts of rare variants.' },
          { text: 'By taking the largest single odds ratio among their risk alleles', explanation: 'The score aggregates across all included variants. No single variant dominates by design.' },
          { text: 'By multiplying together the allele frequencies of their risk alleles', explanation: 'Frequencies describe populations. The score uses per-allele effect weights and the person\'s own allele counts.' },
          { text: 'By summing, over many variants, the number of risk alleles times a per-allele weight from a GWAS', explanation: 'Correct. A [[polygenic score]] is a weighted sum of allele counts, with weights usually equal to log odds ratios.' },
        ],
      },
      {
        id: 'genetics-6-c4',
        conceptId: 'gen.polygenic-risk',
        difficulty: 2,
        prompt: 'Why does a polygenic score built from European-ancestry GWAS data usually predict less well in people of other ancestries?',
        answer: 1,
        choices: [
          { text: 'People of other ancestries have different genes', explanation: 'All humans share the same genes. What differs is allele frequencies and correlation patterns between variants.' },
          { text: 'LD patterns and allele frequencies differ, so the scored variants tag the causal ones less well and the weights fit less well', explanation: 'Correct. Scores rely on tag variants and population-specific estimates, and both transfer imperfectly when [[linkage disequilibrium]] and frequencies differ.' },
          { text: 'Common diseases are not heritable outside Europe', explanation: 'Heritability of common diseases is seen across populations. The problem is where the training data came from.' },
          { text: 'Sequencing machines are less accurate on non-European DNA', explanation: 'Sequencing chemistry does not depend on ancestry. The limitation is statistical, not technical.' },
        ],
      },
    ],
    challenge: [
      {
        id: 'genetics-6-x1',
        conceptId: 'gen.polygenic-risk',
        difficulty: 3,
        prompt: 'A report says a person\'s polygenic score puts their odds of type 2 diabetes at 2.0 times the population average. The average lifetime risk in that population is 20%. Assuming the report is accurate, what is this person\'s approximate lifetime risk?',
        answer: 2,
        choices: [
          { text: '40%', explanation: 'This doubles the probability. The factor applies to odds: 0.25 × 2 = 0.5, which converts to 33%, not 40%.' },
          { text: '22%', explanation: 'This adds 2 percentage points. A doubling of odds is a much larger change than that.' },
          { text: '33%', explanation: 'Correct. Baseline odds = 0.20 / 0.80 = 0.25. Doubled odds = 0.50. Risk = 0.50 / 1.50 ≈ 33%. Even at double the odds, most such people would not develop the disease.' },
          { text: '50%', explanation: '0.50 is the new odds, not the new probability. Convert with odds / (1 + odds).' },
        ],
      },
      {
        id: 'genetics-6-x2',
        conceptId: 'gen.penetrance',
        difficulty: 3,
        prompt: 'A team estimates the penetrance of a dominant FTD variant by counting affected carriers among the relatives of patients seen at a specialist clinic. They report 95% and apply it to carriers found by screening the general population. What is the main flaw?',
        answer: 0,
        choices: [
          { text: 'Families reach the clinic because several members are affected, so the estimate is biased upward, and it also ignores the ages of the carriers', explanation: 'Correct. Selecting families through affected people over-represents cases, and penetrance is age-dependent, so the figure may not transfer to carriers found without a family history.' },
          { text: 'Penetrance cannot be estimated for dominant variants', explanation: 'It can be, and routinely is. The issue is how the sample was collected.' },
          { text: 'Penetrance should be computed as the fraction of FTD patients who carry the variant', explanation: 'That is the reverse conditional probability and answers a different question.' },
          { text: 'A polygenic score should have been used instead, since it measures penetrance directly', explanation: 'A polygenic score summarises common-variant risk. It does not measure the penetrance of a specific rare variant.' },
        ],
      },
    ],
  },
];
