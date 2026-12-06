import type { Lesson } from '../types';

export const cellLessons: Lesson[] = [
  // ------------------------------------------------------------------ 1
  {
    id: 'cell-1',
    strand: 'cell',
    order: 1,
    tier: 'novice',
    title: 'Cells and the molecules of life',
    minutes: 7,
    conceptIds: ['cell.cell-structure', 'cell.macromolecules'],
    summary:
      'Cells are membrane-bound compartments whose work is divided among organelles and carried out by four classes of large molecules.',
    body: [
      { type: 'h', text: 'The cell is the unit of life' },
      {
        type: 'p',
        text: 'Every living thing is made of [[cells|cell]]: tiny compartments, each wrapped in a [[cell membrane]], that take in nutrients, use energy and can copy themselves. Your body has tens of trillions of them, of a few hundred types. A neuron and an insulin-producing [[beta cell]] in the pancreas look and behave very differently, yet both carry the same DNA.',
      },
      {
        type: 'p',
        text: 'Human cells are [[eukaryotic|eukaryote]]: their DNA sits inside a membrane-bound compartment called the [[nucleus]]. Bacteria are prokaryotes. They have no nucleus, and their DNA lies loose in the cell interior.',
      },
      { type: 'h', text: 'Compartments with jobs' },
      {
        type: 'p',
        text: 'Everything between the nucleus and the outer membrane is the [[cytoplasm]]. It contains [[organelles|organelle]], structures that each handle a particular task.',
      },
      {
        type: 'table',
        head: ['Part', 'Job'],
        rows: [
          ['Nucleus', 'Holds the DNA. RNA copies of genes are made here.'],
          ['[[Ribosome]]', 'Builds proteins from RNA instructions. A molecular machine with no membrane of its own.'],
          ['[[Endoplasmic reticulum]] (ER)', 'Folds and modifies proteins that are headed for membranes or for export.'],
          ['[[Golgi apparatus]]', 'Sorts those proteins and packages them into small membrane sacs called vesicles.'],
          ['[[Mitochondrion]]', 'Converts energy from nutrients into [[ATP]], the molecule cells spend as energy currency.'],
          ['Lysosome', 'Breaks down worn-out molecules so their parts can be reused.'],
        ],
      },
      {
        type: 'p',
        text: 'The membrane itself is a double layer of [[lipids|lipid]] with an oily interior. Small, oily molecules slip through it. Charged or water-loving molecules, such as glucose, cannot, and need protein channels or transporters set into the membrane. This makes the membrane a controlled interface, not just a wall.',
      },
      { type: 'h', text: 'Four classes of large molecules' },
      {
        type: 'p',
        text: 'Most of the dry mass of a cell is made of four kinds of [[macromolecule]]. Three of them are polymers: chains built by linking many small units.',
      },
      {
        type: 'table',
        head: ['Class', 'Built from', 'Main roles'],
        rows: [
          ['[[Nucleic acids|nucleic-acid]] (DNA, RNA)', 'Nucleotides', 'Store and carry information'],
          ['[[Proteins|protein]]', '[[Amino acids|amino-acid]] (20 kinds)', 'Most of the work: enzymes that speed up reactions, structure, signals, transport'],
          ['[[Carbohydrates|carbohydrate]]', 'Sugars', 'Fuel (glucose), storage (glycogen), tags on proteins'],
          ['Lipids', 'Fatty acids and related molecules (not true polymers)', 'Membranes, energy storage, some hormones'],
        ],
      },
      {
        type: 'note',
        kind: 'key',
        text: 'Information is stored in nucleic acids, and most work is done by proteins. Much of this course is about how the first specifies the second, and what happens when that goes wrong.',
      },
      {
        type: 'note',
        kind: 'caution',
        text: 'A cell is not a bag of freely mixing liquid. Its interior is crowded and organised, and where a molecule sits matters as much as whether it exists. In many FTD cases a protein called TDP-43, which normally works mainly in the nucleus, is found clumped in the cytoplasm instead.',
      },
    ],
    analogy: {
      text: 'Think of a cell as a containerised service. The membrane is the boundary, and its transporters and receptors are the defined interfaces through which anything gets in or out. The nucleus is protected storage for the master data. Organelles are subsystems with separate responsibilities: a build system (ribosomes), a packaging and release pipeline (ER and Golgi), a power supply (mitochondria) and garbage collection (lysosomes).',
      breaksDown:
        'There is no scheduler and no central controller. Molecules find each other by random collisions, everything runs in parallel, and outcomes are noisy. The parts are also not cleanly modular: one protein can have several unrelated jobs. And a cell builds, repairs and copies its own hardware, which no container does.',
    },
    workedExample: {
      title: 'Following insulin through a beta cell',
      blocks: [
        {
          type: 'p',
          text: '[[Insulin]] is a small protein hormone made by beta cells in the pancreas. Tracing how one cell makes and releases it touches most of the parts above.',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            '**Nucleus.** The insulin gene, INS, is copied from DNA into a messenger RNA.',
            '**Ribosome and ER.** The RNA leaves the nucleus. A ribosome starts building the protein chain and docks on the ER, feeding the chain inside, where it folds.',
            '**Golgi.** The folded precursor is sorted and packed into vesicles. Inside them, enzymes cut it into mature insulin.',
            '**Waiting.** The vesicles sit near the cell membrane.',
            '**Trigger.** When blood glucose rises, glucose enters through a transporter protein in the membrane. Mitochondria burn it and ATP levels rise.',
            '**Release.** The rise in ATP sets off a chain of events that makes the vesicles fuse with the membrane and empty insulin into the blood.',
          ],
        },
        {
          type: 'p',
          text: 'All four classes of macromolecule appear: nucleic acids (the gene and its RNA copy), proteins (insulin, the transporter, the enzymes), a carbohydrate (glucose) and lipids (every membrane involved).',
        },
      ],
    },
    checks: [
      {
        id: 'cell-1-c1',
        conceptId: 'cell.cell-structure',
        difficulty: 1,
        prompt: 'What distinguishes a eukaryotic cell, such as a human cell, from a bacterium?',
        answer: 1,
        choices: [
          { text: 'It has a cell membrane', explanation: 'Every cell has a membrane, bacteria included. It does not separate the two groups.' },
          { text: 'Its DNA is enclosed in a nucleus', explanation: 'Correct. Eukaryotic cells keep their DNA in a membrane-bound [[nucleus]]. Bacterial DNA lies loose in the cell interior.' },
          { text: 'It contains ribosomes', explanation: 'Bacteria also have ribosomes, because every cell needs to build proteins.' },
          { text: 'It uses DNA to store information', explanation: 'All cells store hereditary information in DNA. The difference is where the DNA is kept.' },
        ],
      },
      {
        id: 'cell-1-c2',
        conceptId: 'cell.macromolecules',
        difficulty: 1,
        prompt: 'Which class of macromolecule does most of the work in a cell, including speeding up chemical reactions?',
        answer: 2,
        choices: [
          { text: 'Nucleic acids', explanation: 'Nucleic acids mainly store and carry information. They specify proteins, which then do most of the work.' },
          { text: 'Carbohydrates', explanation: 'Carbohydrates are mainly fuel, storage and tags. They are not the main catalysts.' },
          { text: 'Proteins', explanation: 'Correct. [[Proteins|protein]] act as enzymes, structural parts, signals and transporters.' },
          { text: 'Lipids', explanation: 'Lipids form membranes and store energy. They do not catalyse most reactions.' },
        ],
      },
      {
        id: 'cell-1-c3',
        conceptId: 'cell.cell-structure',
        difficulty: 1,
        prompt: 'Which organelle produces most of a human cell\'s ATP?',
        answer: 0,
        choices: [
          { text: 'The mitochondrion', explanation: 'Correct. Mitochondria convert energy from nutrients into [[ATP]].' },
          { text: 'The Golgi apparatus', explanation: 'The Golgi sorts and packages proteins. It consumes ATP and does not produce it.' },
          { text: 'The nucleus', explanation: 'The nucleus stores DNA and is where RNA is made. It is not the energy producer.' },
          { text: 'The ribosome', explanation: 'Ribosomes build proteins, which uses energy.' },
        ],
      },
      {
        id: 'cell-1-c4',
        conceptId: 'cell.macromolecules',
        difficulty: 2,
        prompt: 'Liver and muscle cells store glucose as glycogen, a large branched chain of glucose units. Which class of macromolecule is glycogen?',
        answer: 3,
        choices: [
          { text: 'Protein', explanation: 'Proteins are chains of amino acids. Glycogen is made of sugar units.' },
          { text: 'Lipid', explanation: 'Lipids also store energy, but they are built from fatty acids and related molecules, not sugars.' },
          { text: 'Nucleic acid', explanation: 'Nucleic acids are chains of nucleotides and carry sequence information. Glycogen carries none.' },
          { text: 'Carbohydrate', explanation: 'Correct. A polymer of sugar units is a [[carbohydrate]].' },
        ],
      },
    ],
    challenge: [
      {
        id: 'cell-1-x1',
        conceptId: 'cell.cell-structure',
        difficulty: 3,
        prompt: 'In a cultured beta cell line, the insulin RNA is present at normal levels and the insulin precursor protein is being made, but it piles up inside the endoplasmic reticulum and almost none is released. Which step has most likely failed?',
        answer: 2,
        choices: [
          { text: 'Copying the INS gene into RNA in the nucleus', explanation: 'The RNA is present at normal levels, so the copying step in the nucleus is working.' },
          { text: 'Building the protein chain on ribosomes', explanation: 'The precursor protein exists, so ribosomes are building it.' },
          { text: 'Folding in the ER or transport from the ER to the Golgi', explanation: 'Correct. Protein that is made but stuck in the [[endoplasmic reticulum]] points to a failure of folding or of onward transport to the [[Golgi apparatus]].' },
          { text: 'ATP production by mitochondria in response to glucose', explanation: 'ATP is the trigger for releasing finished vesicles. A fault there would leave full vesicles waiting at the membrane, not protein stuck in the ER.' },
        ],
      },
      {
        id: 'cell-1-x2',
        conceptId: 'cell.macromolecules',
        difficulty: 3,
        prompt: 'Two candidate drugs are the same size. Drug A is oily and uncharged. Drug B carries an electric charge and dissolves readily in water. With no transporter available, which is expected to enter cells more easily, and why?',
        answer: 0,
        choices: [
          { text: 'Drug A, because the membrane interior is made of oily lipid tails that it can dissolve into', explanation: 'Correct. The [[cell membrane]] is a double layer of [[lipids|lipid]]. Oily, uncharged molecules pass through its interior, and charged ones do not.' },
          { text: 'Drug B, because the inside of the cell is mostly water', explanation: 'The cytoplasm is watery, but the drug must first cross the oily core of the membrane, which excludes charged molecules.' },
          { text: 'Drug B, because membranes are made of protein and proteins bind charged molecules', explanation: 'Membranes contain proteins, but the barrier itself is lipid. Without a specific channel or transporter, a charged molecule stays out.' },
          { text: 'Neither, because nothing crosses a membrane without a transporter', explanation: 'Small oily molecules cross lipid membranes unaided. Transporters are needed for molecules like glucose that the lipid layer excludes.' },
        ],
      },
    ],
  },

  // ------------------------------------------------------------------ 2
  {
    id: 'cell-2',
    strand: 'cell',
    order: 2,
    tier: 'novice',
    title: 'DNA structure: the stored data',
    minutes: 8,
    conceptIds: ['cell.dna-structure', 'cell.base-pairing'],
    summary:
      'DNA is two antiparallel strands of nucleotides held together by A·T and G·C base pairs, so each strand determines the other.',
    body: [
      { type: 'h', text: 'A chain of four letters' },
      {
        type: 'p',
        text: '[[DNA]] is a polymer of [[nucleotides|nucleotide]]. Each nucleotide has three parts: a sugar (deoxyribose), a phosphate group and one of four [[bases|base]]: adenine (A), cytosine (C), guanine (G) or thymine (T). The sugars and phosphates link into a repetitive backbone, and the bases stick out from it. The order of the bases is the information.',
      },
      { type: 'h', text: 'Strands have a direction' },
      {
        type: 'p',
        text: 'The carbon atoms of the sugar are numbered 1′ to 5′. Each phosphate joins the 5′ carbon of one sugar to the 3′ carbon of the next, so the two ends of a strand are chemically different: a 5′ end and a 3′ end. By convention, sequences are written 5′ → 3′. The enzymes that copy DNA and RNA build new strands only in that direction, adding to the 3′ end.',
      },
      { type: 'h', text: 'Two strands, paired' },
      {
        type: 'p',
        text: 'In cells, DNA is double-stranded. Two strands wind around each other as a [[double helix]], held together by weak bonds called hydrogen bonds between their bases. The pairing is specific: A pairs with T (two hydrogen bonds) and G pairs with C (three). Each such pair is a [[base pair]]. The strands are [[antiparallel]]: one runs 5′ → 3′ and its partner runs the opposite way.',
      },
      {
        type: 'code',
        text: `5′-ATGGCCCTGTGG-3′
   ||||||||||||
3′-TACCGGGACACC-5′`,
        caption: 'Twelve base pairs. Note the opposite directions of the two strands.',
      },
      {
        type: 'p',
        text: 'Because of the pairing rules, each strand fully determines the other. The strands are [[complementary]]. To write the partner of a sequence in the usual 5′ → 3′ form, complement every base and then reverse the result. This is the [[reverse complement]]. One consequence: in double-stranded DNA the amount of A equals T and the amount of G equals C.',
      },
      { type: 'h', text: 'Scale' },
      {
        type: 'p',
        text: 'The human [[genome]] is about 3.1 billion base pairs, split across 23 [[chromosomes|chromosome]]. Most cells carry two copies, one from each parent. A [[gene]] is a stretch of DNA that specifies a functional product, usually a protein. Humans have roughly 20,000 protein-coding genes, and their protein-coding portions add up to only 1 to 2 percent of the genome.',
      },
      {
        type: 'note',
        kind: 'key',
        text: 'Each strand determines the other. That redundancy is what makes copying, repair and nearly every sequencing and lab technique possible.',
      },
      {
        type: 'note',
        kind: 'caution',
        text: 'The two strands are not identical copies. Read 5′ → 3′, they are different sequences, and a gene can lie on either strand. Sequence files show one strand only, and the other is implied.',
      },
    ],
    analogy: {
      text: 'DNA is data at rest: a string over a four-letter alphabet, so two bits per base, or roughly 800 MB for one copy of the human genome. It is stable, kept in protected storage (the nucleus), and read far more often than it is written. The second strand acts like a mirror of the first, stored in complemented form, which lets the cell detect and repair damage to one strand by consulting the other.',
      breaksDown:
        'DNA is a physical molecule, not an abstract string. How it is folded and chemically marked decides which regions can be read at all. There are no addresses and no file system: proteins find their targets by diffusing and recognising local sequence and shape. A mismatch between the strands shows that something is wrong, but not which strand is right. And most of the genome is not "files" that encode proteins.',
    },
    workedExample: {
      title: 'Writing a reverse complement and checking the base counts',
      blocks: [
        {
          type: 'p',
          text: 'Suppose you need a short single strand of DNA that will stick to this target sequence: 5′-ATGGCCCTGTGG-3′.',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            '**Complement each base** (A↔T, G↔C), keeping position: `TACCGGGACACC`. This strand lies under the target, so as written it runs 3′ → 5′.',
            '**Reverse it** to follow the 5′ → 3′ convention: `CCACAGGGCCAT`. This is the reverse complement, and it is what you would type into an order form or a search tool.',
            '**Count bases in the target:** A = 1, T = 3, G = 5, C = 3.',
            '**Count bases in the partner:** A = 3, T = 1, G = 3, C = 5. The A and T counts swap, and so do G and C.',
            '**Add the two strands:** A = 4 and T = 4, G = 8 and C = 8. In the duplex A = T and G = C, as the pairing rules require. Within a single strand there is no such constraint.',
          ],
        },
        {
          type: 'p',
          text: 'The fraction of G plus C is 16 of 24, about 67 percent. G·C pairs have three hydrogen bonds and A·T pairs have two, so GC-rich duplexes hold together more strongly and need more heat to separate.',
        },
      ],
    },
    checks: [
      {
        id: 'cell-2-c1',
        conceptId: 'cell.dna-structure',
        difficulty: 1,
        prompt: 'What are the three parts of a DNA nucleotide?',
        answer: 3,
        choices: [
          { text: 'An amino acid, a sugar and a base', explanation: 'Amino acids are the units of proteins, not of DNA.' },
          { text: 'A sugar, a lipid and a phosphate', explanation: 'Lipids are a separate class of molecule. The part that carries information, the base, is missing here.' },
          { text: 'Two bases joined by a hydrogen bond', explanation: 'That describes a base pair between two strands, not a single nucleotide.' },
          { text: 'A sugar, a phosphate and a base', explanation: 'Correct. Sugar and phosphate form the backbone, and the [[base]] carries the information.' },
        ],
      },
      {
        id: 'cell-2-c2',
        conceptId: 'cell.base-pairing',
        difficulty: 2,
        prompt: 'One strand of a DNA duplex reads 5′-AAGC-3′. What is the other strand, written 5′ → 3′?',
        answer: 0,
        choices: [
          { text: '5′-GCTT-3′', explanation: 'Correct. Complementing gives TTCG, which lies 3′ → 5′. Reversing it gives GCTT, the [[reverse complement]].' },
          { text: '5′-TTCG-3′', explanation: 'These are the right complementary bases but in the wrong direction. The strands are antiparallel, so the complement must be reversed.' },
          { text: '5′-CGAA-3′', explanation: 'This is the original sequence reversed, with no bases complemented.' },
          { text: '5′-UUCG-3′', explanation: 'U occurs in RNA, not DNA, and the sequence would also need reversing.' },
        ],
      },
      {
        id: 'cell-2-c3',
        conceptId: 'cell.dna-structure',
        difficulty: 2,
        prompt: 'What does it mean that the two strands of DNA are antiparallel?',
        answer: 1,
        choices: [
          { text: 'They carry opposite electric charges', explanation: 'Both backbones are negatively charged because of their phosphates. Antiparallel is about direction.' },
          { text: 'They run in opposite 5′ → 3′ directions', explanation: 'Correct. The 5′ end of one strand lies next to the 3′ end of the other. See [[antiparallel]].' },
          { text: 'They have identical sequences written backwards', explanation: 'The partner is the reverse complement, not simply the reverse.' },
          { text: 'Only one of the two can carry genes', explanation: 'Genes lie on both strands. Antiparallel describes strand orientation only.' },
        ],
      },
      {
        id: 'cell-2-c4',
        conceptId: 'cell.base-pairing',
        difficulty: 1,
        prompt: 'A sample of double-stranded DNA is 30% adenine (A). What percentage is thymine (T)?',
        answer: 2,
        choices: [
          { text: '20%', explanation: '20% is the share of G, and also of C, in this sample. T must match A.' },
          { text: '70%', explanation: '70% is everything that is not A. T is only the part of it that pairs with A.' },
          { text: '30%', explanation: 'Correct. Every A on one strand pairs with a T on the other, so the two amounts are equal.' },
          { text: 'It cannot be worked out', explanation: 'In double-stranded DNA the pairing rules fix it: T equals A.' },
        ],
      },
    ],
    challenge: [
      {
        id: 'cell-2-x1',
        conceptId: 'cell.dna-structure',
        difficulty: 3,
        prompt: 'You search one strand of the human genome (about 3 × 10⁹ bases) for a specific 10-base sequence. Treating the genome as random with equal base frequencies, and given 4¹⁰ ≈ 10⁶, about how many matches would you expect by chance?',
        answer: 1,
        choices: [
          { text: 'About 1, because a specific 10-letter word is essentially unique', explanation: 'There are only about a million distinct 10-base sequences, far fewer than the number of positions in the genome.' },
          { text: 'About 3,000', explanation: 'Correct. Each position matches with probability 1 in 4¹⁰ ≈ 10⁻⁶, and 3 × 10⁹ × 10⁻⁶ = 3,000. Short sequences are not unique addresses in a genome.' },
          { text: 'About 3 × 10⁸', explanation: 'That divides the genome length by 10. The relevant quantity is the number of possible sequences, 4¹⁰, not the length of the query.' },
          { text: 'About 30', explanation: 'That would follow if there were 10⁸ possible 10-base sequences. With four letters there are 4¹⁰ ≈ 10⁶.' },
        ],
      },
      {
        id: 'cell-2-x2',
        conceptId: 'cell.base-pairing',
        difficulty: 3,
        prompt: 'The DNA genome of a newly isolated virus is 30% A, 20% T, 28% G and 22% C. What is the most reasonable conclusion?',
        answer: 3,
        choices: [
          { text: 'The measurement must be wrong, because A always equals T in DNA', explanation: 'A equals T only when the DNA is double-stranded. The rule comes from pairing, not from DNA chemistry as such.' },
          { text: 'The genome uses different pairing rules, with A pairing with G', explanation: 'A and G counts are not equal either, and there is a far simpler explanation.' },
          { text: 'The genome is double-stranded but rich in G·C pairs', explanation: 'In any double-stranded DNA, A would equal T and G would equal C regardless of GC content.' },
          { text: 'The genome is single-stranded', explanation: 'Correct. With no partner strand there is no constraint that A = T or G = C. Some viruses do have single-stranded DNA genomes.' },
        ],
      },
    ],
  },

  // ------------------------------------------------------------------ 3
  {
    id: 'cell-3',
    strand: 'cell',
    order: 3,
    tier: 'developing',
    title: 'The central dogma and transcription',
    minutes: 8,
    conceptIds: ['cell.central-dogma', 'cell.transcription'],
    summary:
      'Sequence information flows from DNA to RNA to protein, and transcription is the step in which RNA polymerase copies one strand of a gene into RNA.',
    body: [
      { type: 'h', text: 'Information flows one way' },
      {
        type: 'p',
        text: 'The [[central dogma]] summarises how cells use their DNA: DNA → RNA → protein. A gene is first copied into RNA, a step called [[transcription]]. The RNA is then read to build a protein, a step called [[translation]]. Sequence information does not flow back from protein into DNA or RNA. Using a gene to make its product is called [[gene expression]].',
      },
      { type: 'h', text: 'RNA: the working copy' },
      {
        type: 'p',
        text: '[[RNA]] is chemically close to DNA, with three differences. Its sugar is ribose. It uses uracil (U) where DNA uses T. And it is usually single-stranded. RNA is much less stable than DNA, and most RNA molecules last minutes to hours. The RNA that carries a protein-coding message is [[messenger RNA]] (mRNA).',
      },
      { type: 'h', text: 'How transcription works' },
      {
        type: 'list',
        ordered: true,
        items: [
          'Proteins bind a region at the start of the gene called the [[promoter]] and recruit the enzyme [[RNA polymerase]].',
          'The polymerase opens a short stretch of the helix and reads one strand, the [[template strand]], moving along it 3′ → 5′.',
          'It builds RNA 5′ → 3′ by adding the complementary nucleotide at each step: G opposite C, C opposite G, A opposite T, and U opposite A.',
          'At the end of the gene the RNA is released and the DNA closes again, unchanged.',
        ],
      },
      {
        type: 'p',
        text: 'Because the RNA is complementary to the template, it has the same sequence as the other DNA strand, the [[coding strand]], with U in place of T. This is why databases report genes as the coding strand.',
      },
      { type: 'h', text: 'Processing before export' },
      {
        type: 'p',
        text: 'In eukaryotes the first transcript, called [[pre-mRNA]], is modified inside the nucleus. A protective cap is added to the 5′ end, a tail of a few hundred A nucleotides is added to the 3′ end, and internal segments called introns are cut out (lesson 5). The finished mRNA is then exported to the cytoplasm. One gene can be transcribed many times, and each mRNA can be translated many times, so the signal is amplified at both steps.',
      },
      {
        type: 'note',
        kind: 'key',
        text: 'The mRNA has the sequence of the coding strand with U instead of T. It is built 5′ → 3′ by reading the template strand 3′ → 5′.',
      },
      {
        type: 'note',
        kind: 'caution',
        text: 'The central dogma is a statement about sequence information, not a claim that every gene makes a protein. Many genes produce RNAs that are never translated and work as RNA. Some viruses, such as HIV, copy RNA back into DNA using an enzyme called reverse transcriptase. What has never been observed is protein sequence being read back into nucleic acid.',
      },
    ],
    analogy: {
      text: 'Transcription is like reading a file from disk into memory. The DNA is the master copy and stays in the nucleus. The mRNA is a transient working copy: many can be made from one gene, they are used for a while, and then they are discarded without touching the master. How many copies exist at a given moment reflects how actively the gene is being used, which is exactly what RNA sequencing experiments measure.',
      breaksDown:
        'The copy is not byte-identical. It is made of different chemistry and is edited (capped, tailed, spliced) before use. Nothing "calls" a read: transcription starts at random moments, at a rate set by the proteins bound near the gene, so two identical cells can hold different numbers of copies. And mRNA count is not protein count. Translation rate and protein lifetime sit in between.',
    },
    workedExample: {
      title: 'Transcribing a short stretch of DNA by hand',
      blocks: [
        { type: 'p', text: 'Here is a made-up 12 base pair segment from the start of a gene. The gene lies on the top strand.' },
        {
          type: 'code',
          text: `coding    5′-ATGGAGCCTAAG-3′
template  3′-TACCTCGGATTC-5′`,
        },
        {
          type: 'list',
          ordered: true,
          items: [
            'RNA polymerase reads the template 3′ → 5′, so it starts at the left end of the bottom strand: T, A, C, C, ...',
            'For each template base it adds the complementary RNA nucleotide: T → A, A → U, C → G, C → G, and so on.',
            'The RNA grows 5′ → 3′: `5′-AUGGAGCCUAAG-3′`.',
            'Check against the coding strand: ATGGAGCCTAAG with every T replaced by U. It matches.',
          ],
        },
        {
          type: 'p',
          text: 'Now suppose the gene lay on the bottom strand instead. The top strand would be the template, and the polymerase would read it 3′ → 5′, which means travelling right to left. The RNA would be the reverse complement of the top strand: `5′-CUUAGGCUCCAU-3′`. The DNA is the same, but the RNA is completely different. Which strand is transcribed, and from where, is decided by where the promoter sits and which way it points.',
        },
      ],
    },
    checks: [
      {
        id: 'cell-3-c1',
        conceptId: 'cell.central-dogma',
        difficulty: 1,
        prompt: 'In the central dogma, what is the role of messenger RNA?',
        answer: 2,
        choices: [
          { text: 'It is the permanent store of hereditary information', explanation: 'That is DNA. mRNA is short-lived and is not passed on as the genome.' },
          { text: 'It speeds up the chemical reactions of the cell', explanation: 'That is mainly the job of proteins called enzymes. mRNA carries a message.' },
          { text: 'It carries a gene\'s sequence from DNA to the protein-building machinery', explanation: 'Correct. [[Messenger RNA]] is the intermediate between a gene and its protein.' },
          { text: 'It copies DNA before a cell divides', explanation: 'Copying DNA into DNA is replication, carried out by DNA polymerase.' },
        ],
      },
      {
        id: 'cell-3-c2',
        conceptId: 'cell.transcription',
        difficulty: 2,
        prompt: 'A template strand reads 3′-TACGGT-5′. Which RNA does RNA polymerase make from it?',
        answer: 0,
        choices: [
          { text: '5′-AUGCCA-3′', explanation: 'Correct. Each template base is paired with its complement, with U opposite A, and the RNA grows 5′ → 3′.' },
          { text: '5′-ATGCCA-3′', explanation: 'This has the right order but uses T. RNA contains U in place of T.' },
          { text: '5′-UACGGU-3′', explanation: 'This copies the template itself with U for T. RNA is complementary to the template, not identical to it.' },
          { text: '5′-ACCGUA-3′', explanation: 'This is the correct RNA written backwards. The 5′ end of the RNA pairs with the 3′ end of the template.' },
        ],
      },
      {
        id: 'cell-3-c3',
        conceptId: 'cell.transcription',
        difficulty: 1,
        prompt: 'Which of these is a real difference between RNA and DNA?',
        answer: 3,
        choices: [
          { text: 'RNA is built from amino acids, DNA from nucleotides', explanation: 'Both are chains of nucleotides. Amino acids are the units of proteins.' },
          { text: 'RNA uses a different base in place of guanine', explanation: 'The substitution is uracil for thymine. G is used by both.' },
          { text: 'RNA is more stable than DNA and lasts for the life of the cell', explanation: 'It is the reverse. Most RNA is short-lived, and DNA is the stable store.' },
          { text: 'RNA uses uracil in place of thymine and is usually single-stranded', explanation: 'Correct. [[RNA]] also has ribose as its sugar where DNA has deoxyribose.' },
        ],
      },
      {
        id: 'cell-3-c4',
        conceptId: 'cell.central-dogma',
        difficulty: 2,
        prompt: 'HIV copies its RNA genome into DNA using reverse transcriptase. How does this fit with the central dogma?',
        answer: 1,
        choices: [
          { text: 'It disproves the central dogma, which is now considered obsolete', explanation: 'The usual DNA → RNA → protein flow still describes how cells express genes. Reverse transcription is an added route between nucleic acids.' },
          { text: 'Information can pass between nucleic acids in both directions, but still not from protein back to nucleic acid', explanation: 'Correct. RNA → DNA copying uses base pairing, like transcription. No mechanism reads a protein sequence back into RNA or DNA.' },
          { text: 'It shows that proteins can be used as templates for DNA', explanation: 'Reverse transcriptase is a protein, but it acts as the copying enzyme. The template is RNA.' },
          { text: 'It only happens because viruses do not use the genetic code', explanation: 'Viruses use the same genetic code as their hosts. Reverse transcription is unrelated to how codons are read.' },
        ],
      },
    ],
    challenge: [
      {
        id: 'cell-3-x1',
        conceptId: 'cell.transcription',
        difficulty: 3,
        prompt: 'A DNA segment has top strand 5′-TTAGCCAT-3′ and bottom strand 3′-AATCGGTA-5′. RNA polymerase transcribes it while travelling from right to left. What RNA is produced?',
        answer: 2,
        choices: [
          { text: '5′-UUAGCCAU-3′', explanation: 'This is a copy of the top strand, which would require the bottom strand as template and travel from left to right.' },
          { text: '5′-AAUCGGUA-3′', explanation: 'These are the bases complementary to the top strand, but labelled in the wrong direction. Read 5′ → 3′ the RNA starts at the other end.' },
          { text: '5′-AUGGCUAA-3′', explanation: 'Correct. The template is read 3′ → 5′, and only the top strand has that orientation from right to left. The RNA is its reverse complement, equal to the bottom strand read 5′ → 3′ with U for T.' },
          { text: '5′-UACCGAUU-3′', explanation: 'This is the top strand reversed without complementing. RNA is built by base pairing, so every base must be complemented.' },
        ],
      },
      {
        id: 'cell-3-x2',
        conceptId: 'cell.central-dogma',
        difficulty: 3,
        prompt: 'An RNA sequencing experiment finds twice as much mRNA for a gene in patient neurons as in control neurons. A colleague concludes that the patients have twice as much of the protein. What is the main flaw?',
        answer: 0,
        choices: [
          { text: 'Protein level also depends on how fast the mRNA is translated and how fast the protein is broken down, neither of which was measured', explanation: 'Correct. mRNA is an intermediate. Changes in translation rate or protein lifetime can amplify, cancel or reverse a change in mRNA level.' },
          { text: 'mRNA is not involved in making protein, so the two are unrelated', explanation: 'mRNA is the direct template for protein. The levels are related, just not in a fixed ratio.' },
          { text: 'Doubling mRNA must quadruple protein, because each mRNA is translated many times', explanation: 'Repeated translation scales protein output roughly in proportion to mRNA if nothing else changes. It does not square it.' },
          { text: 'The DNA of the gene must have doubled, so the result reflects extra gene copies', explanation: 'More mRNA usually means more transcription or slower mRNA decay from the same DNA. Nothing here indicates extra gene copies.' },
        ],
      },
    ],
  },

  // ------------------------------------------------------------------ 4
  {
    id: 'cell-4',
    strand: 'cell',
    order: 4,
    tier: 'developing',
    title: 'Translation and the genetic code',
    minutes: 9,
    conceptIds: ['cell.genetic-code', 'cell.translation'],
    summary:
      'Ribosomes read mRNA three bases at a time, and the genetic code maps each of the 64 codons to an amino acid or a stop signal.',
    body: [
      { type: 'h', text: 'Three bases per amino acid' },
      {
        type: 'p',
        text: 'A protein is a chain of [[amino acids|amino-acid]], of which there are 20 kinds. mRNA has only four letters. Pairs of letters give 16 combinations, too few. Triplets give 64, which is enough. The cell reads mRNA in non-overlapping triplets called [[codons|codon]], and the mapping from codon to amino acid is the [[genetic code]]. Part of it:',
      },
      {
        type: 'table',
        head: ['Codons', 'Meaning'],
        rows: [
          ['AUG', 'Methionine (Met), also the start signal'],
          ['UGG', 'Tryptophan (Trp)'],
          ['GCU, GCC, GCA, GCG', 'Alanine (Ala)'],
          ['GAA, GAG', 'Glutamate (Glu)'],
          ['CUU, CUC, CUA, CUG, UUA, UUG', 'Leucine (Leu)'],
          ['CGU, CGC, CGA, CGG, AGA, AGG', 'Arginine (Arg)'],
          ['UAA, UAG, UGA', 'Stop'],
        ],
      },
      {
        type: 'p',
        text: 'Of the 64 codons, 61 specify amino acids and 3 mean stop. Most amino acids have several codons, so the code is redundant. Synonymous codons mostly differ at the third position, so many single-base changes there leave the protein unchanged. The code is nearly universal: bacteria read the human insulin gene the same way human cells do, which is how insulin is manufactured in microbes. Mitochondria use a slightly different table.',
      },
      { type: 'h', text: 'The machinery' },
      {
        type: 'p',
        text: 'The [[ribosome]], a large complex of RNA and protein, binds the mRNA near its 5′ end and scans to the first AUG, the [[start codon]]. That choice fixes the [[reading frame]]. Amino acids are delivered by [[transfer RNA]] (tRNA) molecules. Each tRNA has a three-base [[anticodon]] that pairs with one codon, and carries the matching amino acid. The ribosome moves 5′ → 3′ one codon at a time, joining each new amino acid to the growing chain. At a [[stop codon]] no tRNA fits, a release protein binds instead, and the finished chain is set free.',
      },
      {
        type: 'p',
        text: 'The stretches of mRNA before the start codon and after the stop codon are untranslated regions ([[UTR]]s). They are part of the mRNA but not of the protein, and they influence how stable the mRNA is and how often it is translated.',
      },
      {
        type: 'note',
        kind: 'key',
        text: 'The start codon sets the frame, and everything after it is read in threes. Insert or delete a number of bases that is not a multiple of three and every codon downstream changes. This is a [[frameshift]].',
      },
      {
        type: 'note',
        kind: 'caution',
        text: 'Redundant does not mean ambiguous. Several codons can give the same amino acid, but one codon never gives more than one amino acid.',
      },
    ],
    analogy: {
      text: 'The ribosome is an interpreter that reads a tape three symbols at a time. The genetic code is a 64-entry lookup table in which many keys map to the same value. The start codon is the entry point and the stop codons are terminators. UTRs are like header and trailer bytes around the payload.',
      breaksDown:
        'No table is stored anywhere. The mapping exists only as a population of tRNA molecules and the enzymes that load each one with the right amino acid. The output is not a value but a physical chain that must fold into a three-dimensional shape before it does anything. Synonymous codons are not always equivalent in practice: they can change how fast a protein is made or how the mRNA is processed. And many ribosomes read the same mRNA at once, each with a small error rate.',
    },
    workedExample: {
      title: 'Translating a short mRNA by hand',
      blocks: [
        {
          type: 'p',
          text: 'This toy mRNA is based on the first six codons of the human INS (insulin) coding sequence, with a short made-up leader and a stop codon added to keep it small.',
        },
        { type: 'code', text: `5′-GGACCAUGGCCCUGUGGAUGCGCUAAGC-3′` },
        {
          type: 'list',
          ordered: true,
          items: [
            '**Find the start.** Scan from the 5′ end for the first AUG. `GGACC` comes before it and is 5′ UTR.',
            '**Set the frame.** Split into triplets from that AUG: `AUG GCC CUG UGG AUG CGC UAA`, with `GC` left over.',
            '**Look up each codon** in the table: AUG → Met, GCC → Ala, CUG → Leu, UGG → Trp, AUG → Met, CGC → Arg.',
            '**Stop.** UAA is a stop codon. The trailing `GC` is 3′ UTR.',
          ],
        },
        {
          type: 'p',
          text: 'The product is six amino acids: Met-Ala-Leu-Trp-Met-Arg. Note that the second AUG is inside the frame and simply codes for methionine.',
        },
        {
          type: 'p',
          text: 'Now try two single-base changes. Changing CUG to CUC still gives Leu: a synonymous change. Changing UGG to UGA creates a stop codon in the fourth position, and the product is cut down to Met-Ala-Leu.',
        },
      ],
    },
    checks: [
      {
        id: 'cell-4-c1',
        conceptId: 'cell.genetic-code',
        difficulty: 1,
        prompt: 'Why are codons three bases long and not two?',
        answer: 1,
        choices: [
          { text: 'Because the ribosome is too large to read two bases at a time', explanation: 'The size of the ribosome is not the constraint. The constraint is how many distinct codons are needed.' },
          { text: 'Two bases give only 16 combinations, too few for 20 amino acids, and three give 64', explanation: 'Correct. With four letters, 4² = 16 and 4³ = 64. Triplets are the shortest words that can cover 20 amino acids plus stop signals.' },
          { text: 'Because there are three stop codons', explanation: 'The number of stop codons is a feature of the code, not the reason for codon length.' },
          { text: 'Because DNA has three hydrogen bonds between G and C', explanation: 'Hydrogen bonds hold base pairs together. They have nothing to do with how many bases make a codon.' },
        ],
      },
      {
        id: 'cell-4-c2',
        conceptId: 'cell.translation',
        difficulty: 1,
        prompt: 'What does a transfer RNA (tRNA) do during translation?',
        answer: 3,
        choices: [
          { text: 'It carries the gene\'s sequence from the nucleus to the ribosome', explanation: 'That is messenger RNA. tRNA is the adaptor that reads it.' },
          { text: 'It copies the mRNA so that more protein can be made', explanation: 'Nothing copies mRNA during translation. More mRNA comes from more transcription.' },
          { text: 'It cuts the finished protein free at the stop codon', explanation: 'Release at a stop codon is done by a release protein. No tRNA matches a stop codon.' },
          { text: 'It pairs its anticodon with a codon and delivers the matching amino acid', explanation: 'Correct. Each [[transfer RNA]] links one codon to one amino acid, which is how the code is physically implemented.' },
        ],
      },
      {
        id: 'cell-4-c3',
        conceptId: 'cell.genetic-code',
        difficulty: 2,
        prompt: 'The genetic code is described as redundant. What does that mean?',
        answer: 0,
        choices: [
          { text: 'Most amino acids are specified by more than one codon', explanation: 'Correct. There are 61 amino acid codons for 20 amino acids, so most amino acids have several synonymous codons.' },
          { text: 'A single codon can specify different amino acids depending on its neighbours', explanation: 'That would be ambiguity. Each codon has one meaning in a given code.' },
          { text: 'Each gene is present in several copies in the genome', explanation: 'Gene copy number is a separate matter. Redundancy here refers to the codon table.' },
          { text: 'Both DNA strands encode the same protein', explanation: 'The two strands are complementary, not identical, and normally only one is the coding strand for a given gene.' },
        ],
      },
      {
        id: 'cell-4-c4',
        conceptId: 'cell.translation',
        difficulty: 2,
        prompt: 'A single base is deleted from the middle of a protein-coding sequence. What is the typical effect on the protein?',
        answer: 2,
        choices: [
          { text: 'One amino acid is missing and the rest is unchanged', explanation: 'That would follow from deleting three bases. Deleting one shifts the grouping of every later base.' },
          { text: 'One amino acid is changed and the rest is unchanged', explanation: 'That describes a single-base substitution. A deletion changes the reading frame.' },
          { text: 'Every amino acid after the deletion is changed, usually with an early stop codon', explanation: 'Correct. The [[reading frame]] shifts by one, so all downstream codons are different, and a stop codon usually appears soon by chance.' },
          { text: 'No effect, because the code is redundant', explanation: 'Redundancy can hide some substitutions. It cannot rescue a shifted frame.' },
        ],
      },
    ],
    challenge: [
      {
        id: 'cell-4-x1',
        conceptId: 'cell.genetic-code',
        difficulty: 3,
        prompt: 'Using the codon table in this lesson, how many different mRNA coding sequences would produce the peptide Met-Trp-Leu-Arg (not counting the stop codon)?',
        answer: 2,
        choices: [
          { text: '1', explanation: 'That would be true only if every amino acid had a single codon. Leu and Arg each have six.' },
          { text: '12', explanation: 'This adds the codon counts (6 + 6). Choices at different positions are independent, so the counts multiply.' },
          { text: '36', explanation: 'Correct. Met and Trp have one codon each, Leu and Arg have six each: 1 × 1 × 6 × 6 = 36. Going from protein back to mRNA is one-to-many.' },
          { text: '64', explanation: '64 is the total number of codons, not the number of ways to encode this peptide.' },
        ],
      },
      {
        id: 'cell-4-x2',
        conceptId: 'cell.translation',
        difficulty: 3,
        prompt: 'A ribosome translates the mRNA 5′-GCAUGGCCCUGUGAAUGCGC-3′. Stop codons are UAA, UAG and UGA. How many amino acids long is the product?',
        answer: 1,
        choices: [
          { text: '2', explanation: 'This starts at the second AUG. The ribosome begins at the first AUG it meets from the 5′ end.' },
          { text: '3', explanation: 'Correct. The first AUG starts at the third base. From there the frame is AUG GCC CUG UGA, giving Met-Ala-Leu and then a stop.' },
          { text: '4', explanation: 'This counts the stop codon as an amino acid. UGA ends the chain and adds nothing.' },
          { text: '6', explanation: 'This reads triplets from the very first base (GCA UGG ...). Translation starts at the start codon, which sets a different frame.' },
        ],
      },
    ],
  },

  // ------------------------------------------------------------------ 5
  {
    id: 'cell-5',
    strand: 'cell',
    order: 5,
    tier: 'proficient',
    title: 'Gene regulation and splicing',
    minutes: 9,
    conceptIds: ['cell.gene-regulation', 'cell.splicing'],
    summary:
      'Cells with the same genome differ because they transcribe different genes and splice the transcripts differently.',
    body: [
      { type: 'h', text: 'Same genome, different cells' },
      {
        type: 'p',
        text: 'Nearly every cell in your body carries the same DNA. A neuron differs from a beta cell because the two express different subsets of genes. The insulin gene INS is present in every cell and is transcribed almost only in beta cells. Controlling which genes are used, how strongly and when is called [[gene regulation]].',
      },
      { type: 'h', text: 'Switches in and around the DNA' },
      {
        type: 'list',
        items: [
          '**[[Promoter]].** The sequence at the start of a gene where RNA polymerase assembles.',
          '**[[Enhancer]].** A short regulatory sequence that raises transcription of a target gene. It can lie hundreds of thousands of bases away, and the DNA loops to bring it to the promoter.',
          '**[[Transcription factor]].** A protein that recognises a specific short DNA sequence in a promoter or enhancer and raises or lowers transcription. Each cell type has its own set, and signals from outside the cell can switch them on or off.',
          '**[[Chromatin]].** DNA wrapped around [[histone]] proteins. Tightly packed chromatin hides DNA from transcription factors, and open chromatin exposes it. Chemical marks on histones and on the DNA itself help set this state and carry it through cell division.',
        ],
      },
      {
        type: 'p',
        text: 'Regulation continues after transcription, through mRNA stability, translation rate and protein breakdown.',
      },
      { type: 'h', text: 'Splicing' },
      {
        type: 'p',
        text: 'Most human genes are split into pieces. [[Exons|exon]], the parts kept in the mature mRNA, are separated by [[introns|intron]], which are transcribed and then cut out. This is [[splicing]]. It is done by the [[spliceosome]], a large machine of RNA and protein that recognises short signals at each intron boundary. Introns are often far longer than exons.',
      },
      {
        type: 'p',
        text: 'With [[alternative splicing]], a cell includes or skips particular exons, so one gene yields several mRNAs and several protein [[isoforms|isoform]]. Most human multi-exon genes do this. An example is MAPT, which encodes [[tau]], a protein that stabilises microtubules, the structural tracks inside neurons. Exon 10 encodes one of tau\'s repeated microtubule-binding segments. Including it gives tau with four repeats (4R). Skipping it gives three (3R). The healthy adult brain makes roughly equal amounts of each. Some MAPT mutations that cause FTD lie at the edge of exon 10. They may change no amino acid at all, yet they increase exon 10 inclusion and shift the balance toward 4R.',
      },
      {
        type: 'note',
        kind: 'key',
        text: 'The genome is the same in every cell. What differs is which genes are transcribed and how the transcripts are spliced. A DNA change can cause disease without altering any protein sequence.',
      },
      {
        type: 'note',
        kind: 'open-question',
        text: 'Why a shifted 3R to 4R ratio, with each tau isoform normal in sequence, leads to tau aggregation and loss of neurons is not settled.',
      },
    ],
    analogy: {
      text: 'The genome is a codebase shipped in full to every cell. Gene regulation is configuration and conditional execution: transcription factors are the flags, and a promoter with its enhancers behaves a little like `if (factorA && factorB && !repressor) transcribe(gene)`. Alternative splicing resembles conditional compilation, where one source file yields several builds depending on which blocks are included.',
      breaksDown:
        'Outputs are rates, not booleans. Expression is graded and noisy, and factors combine in ways that are rarely clean logic. There is no separate configuration layer: transcription factors are themselves gene products, so the "config" is written by the program it controls, with feedback loops everywhere. Chromatin state is a physical memory with no software counterpart. And splicing is a ratio within each cell, not one build per cell.',
    },
    workedExample: {
      title: 'Six tau isoforms from one gene',
      blocks: [
        {
          type: 'p',
          text: 'In the adult human brain, MAPT pre-mRNA has three exons that can be included or skipped: 2, 3 and 10. Exons 2 and 3 each add 29 amino acids near the start of the protein. Exon 10 adds 31 amino acids, the extra microtubule-binding repeat. Exon 3 is only ever included together with exon 2.',
        },
        {
          type: 'table',
          head: ['Exons included', 'Repeats', 'Length (amino acids)'],
          rows: [
            ['none', '3R', '352'],
            ['2', '3R', '381'],
            ['2, 3', '3R', '410'],
            ['10', '4R', '383'],
            ['2, 10', '4R', '412'],
            ['2, 3, 10', '4R', '441'],
          ],
        },
        {
          type: 'list',
          ordered: true,
          items: [
            '**Check the arithmetic.** 352 + 29 + 29 + 31 = 441, the longest isoform.',
            '**Check the frame.** 31 amino acids is 93 bases, a multiple of three. Skipping exon 10 removes whole codons and leaves the rest of the protein in frame.',
            '**Measure the ratio.** In RNA sequencing data, reads that span the exon 10 to exon 11 junction come from 4R transcripts, and reads that jump from exon 9 straight to exon 11 come from 3R. If a sample has 300 reads on the first junction and 100 on the second, exon 10 inclusion is 300 / 400 = 75 percent, well above the roughly 50 percent expected in healthy adult brain.',
          ],
        },
      ],
    },
    checks: [
      {
        id: 'cell-5-c1',
        conceptId: 'cell.gene-regulation',
        difficulty: 1,
        prompt: 'A neuron and a pancreatic beta cell from the same person behave very differently. What is the main reason?',
        answer: 0,
        choices: [
          { text: 'They express different sets of genes from the same genome', explanation: 'Correct. Cell types share their DNA and differ in which genes are transcribed. This is [[gene regulation]].' },
          { text: 'Each cell type keeps only the genes it needs and deletes the rest', explanation: 'With few exceptions, cells keep the whole genome. Unused genes are silenced, not removed.' },
          { text: 'They use different genetic codes to read the same genes', explanation: 'The codon table is the same in all cell types of the body.' },
          { text: 'They inherited different DNA from the two parents', explanation: 'Both cell types descend from the same fertilised egg and carry the same DNA.' },
        ],
      },
      {
        id: 'cell-5-c2',
        conceptId: 'cell.gene-regulation',
        difficulty: 2,
        prompt: 'Which statement best describes an enhancer?',
        answer: 3,
        choices: [
          { text: 'A protein that binds DNA and raises transcription', explanation: 'That is a transcription factor. An enhancer is the DNA sequence such proteins bind.' },
          { text: 'The site at the start of a gene where RNA polymerase assembles', explanation: 'That is the promoter. Enhancers act on promoters, often from far away.' },
          { text: 'An exon that is included only in some cell types', explanation: 'That describes alternative splicing. An enhancer regulates transcription and is not part of the mRNA.' },
          { text: 'A regulatory DNA sequence, possibly far from the gene, that raises its transcription when bound by transcription factors', explanation: 'Correct. An [[enhancer]] can sit far away in sequence and is brought to the promoter by looping of the DNA.' },
        ],
      },
      {
        id: 'cell-5-c3',
        conceptId: 'cell.splicing',
        difficulty: 1,
        prompt: 'What does splicing do to a pre-mRNA?',
        answer: 1,
        choices: [
          { text: 'It removes exons and joins the introns', explanation: 'This is the wrong way round. Exons are kept, and introns are removed.' },
          { text: 'It removes introns and joins the exons', explanation: 'Correct. The [[spliceosome]] cuts out each [[intron]] and joins the neighbouring exons to make the mature mRNA.' },
          { text: 'It translates the pre-mRNA into a short protein', explanation: 'Translation is done later by ribosomes in the cytoplasm. Splicing happens in the nucleus.' },
          { text: 'It cuts the introns out of the DNA of the gene', explanation: 'Splicing acts on the RNA copy. The DNA keeps its introns.' },
        ],
      },
      {
        id: 'cell-5-c4',
        conceptId: 'cell.splicing',
        difficulty: 2,
        prompt: 'A mutation at the edge of MAPT exon 10 increases how often that exon is included in the mRNA. What is the direct result?',
        answer: 2,
        choices: [
          { text: 'Every tau molecule carries an altered amino acid', explanation: 'Such mutations may change no amino acid at all. What changes is the mix of isoforms.' },
          { text: 'More 3R tau relative to 4R tau', explanation: 'This is the wrong direction. Skipping exon 10 gives 3R, and including it gives 4R.' },
          { text: 'More 4R tau relative to 3R tau', explanation: 'Correct. Exon 10 encodes the extra microtubule-binding repeat, so more inclusion means more four-repeat [[tau]].' },
          { text: 'No tau is produced', explanation: 'Both isoforms are still made. The mutation shifts their ratio.' },
        ],
      },
    ],
    challenge: [
      {
        id: 'cell-5-x1',
        conceptId: 'cell.gene-regulation',
        difficulty: 3,
        prompt: 'The strongest common genetic association with type 2 diabetes lies inside an intron of TCF7L2, a gene that encodes a transcription factor. The associated variant does not change the protein sequence. Which kind of mechanism is most plausible?',
        answer: 1,
        choices: [
          { text: 'None. A variant in an intron is spliced out, so the association must be a false positive', explanation: 'Introns are removed from the RNA, but the DNA of an intron can contain regulatory sequences. The association is among the most replicated in human genetics.' },
          { text: 'The variant alters a regulatory element, changing how much, where or when a gene is expressed', explanation: 'Correct. Introns often hold [[enhancers|enhancer]] and other regulatory DNA. The precise mechanism at TCF7L2 is still being worked out, but a regulatory effect is the natural class of explanation.' },
          { text: 'The intron is translated in beta cells, so the variant changes an amino acid there', explanation: 'Introns are removed before translation. If no protein sequence changes, this cannot be the route.' },
          { text: 'The variant changes the genetic code used by beta cells', explanation: 'The codon table is fixed across cell types. A single DNA variant cannot change it.' },
        ],
      },
      {
        id: 'cell-5-x2',
        conceptId: 'cell.splicing',
        difficulty: 3,
        prompt: 'A gene has three exons, P, Q and R, that can each be included or skipped. As with MAPT exons 2 and 3, Q is only ever included when P is also included. R is independent of both. How many distinct mRNA isoforms are possible?',
        answer: 3,
        choices: [
          { text: '3', explanation: 'This counts one isoform per optional exon. Isoforms are combinations of choices.' },
          { text: '4', explanation: 'This drops too many combinations. P and Q allow three states (neither, P alone, P with Q), each of which can occur with or without R.' },
          { text: '8', explanation: '2³ = 8 would hold if all three exons were independent. The rule that Q needs P removes two combinations.' },
          { text: '6', explanation: 'Correct. P and Q give three allowed states, and R doubles them: 3 × 2 = 6. This is why adult brain has six tau isoforms.' },
        ],
      },
    ],
  },

  // ------------------------------------------------------------------ 6
  {
    id: 'cell-6',
    strand: 'cell',
    order: 6,
    tier: 'proficient',
    title: 'Replication, mutation and repair',
    minutes: 8,
    conceptIds: ['cell.replication', 'cell.mutation-repair'],
    summary:
      'DNA is copied by using each strand as a template, and the few errors and lesions that escape proofreading and repair become mutations.',
    body: [
      { type: 'h', text: 'Copying the genome' },
      {
        type: 'p',
        text: 'Before a cell divides, it must copy all of its roughly 6 billion base pairs. [[DNA replication]] relies on base pairing. An enzyme called [[helicase]] separates the two strands, and [[DNA polymerase]] builds a new partner for each one. The result is two double helices, each with one old strand and one new strand. This is called [[semiconservative replication]].',
      },
      {
        type: 'p',
        text: 'DNA polymerase can only extend a 3′ end, so it builds 5′ → 3′, and it needs a short RNA primer to start. Because the two template strands are antiparallel, one new strand (the leading strand) is made continuously as the helix opens. The other (the lagging strand) is made backwards in short pieces that are later joined. Replication starts at many sites along each chromosome at once.',
      },
      { type: 'h', text: 'Three layers of accuracy' },
      {
        type: 'table',
        head: ['Layer', 'What happens', 'Errors per base after this layer (order of magnitude)'],
        rows: [
          ['Base selection', 'Only a correctly paired nucleotide fits the polymerase well', '10⁻⁵'],
          ['[[Proofreading]]', 'The polymerase senses a mispaired base it has just added, removes it and tries again', '10⁻⁷'],
          ['[[Mismatch repair]]', 'Separate proteins scan the new DNA for mispaired bases and correct the new strand', '10⁻⁹ to 10⁻¹⁰'],
        ],
      },
      { type: 'h', text: 'Damage, repair and mutation' },
      {
        type: 'p',
        text: 'DNA is also damaged between divisions, by reactive by-products of metabolism, ultraviolet light, chemicals and spontaneous decay. A cell sustains thousands of such lesions a day. [[DNA repair]] pathways fix most of them, usually by cutting out the damaged stretch and refilling it using the intact strand as the template. Breaks across both strands are more dangerous, because no intact template is left at that spot.',
      },
      {
        type: 'p',
        text: 'A change that escapes repair and is copied becomes a [[mutation]]: a permanent change in sequence, inherited by every descendant of that cell. A mutation in the [[germline]], the cells that give rise to eggs and sperm, can be passed to children. Each child carries roughly 50 to 100 new ones. A [[somatic]] mutation, in any other cell, stays within that body. Repeated sequences are especially error-prone, because the polymerase can slip and change the number of repeats.',
      },
      {
        type: 'note',
        kind: 'key',
        text: 'A mutation is an error or lesion that repair missed and replication then made permanent. The rate per base is tiny, but the genome is large, so a few new mutations per cell division is normal.',
      },
      {
        type: 'note',
        kind: 'caution',
        text: 'Mutation does not mean disease. Most new mutations fall where a change has no detectable effect.',
      },
      {
        type: 'note',
        kind: 'open-question',
        text: 'One of the most common genetic causes of FTD is an expanded GGGGCC repeat in the gene C9orf72: hundreds to thousands of copies where most people have fewer than about 30. How the repeat expands, and which consequence drives disease (reduced C9orf72 protein, toxic repeat RNA, or toxic proteins translated from the repeat), is unresolved.',
      },
    ],
    analogy: {
      text: 'Replication is a copy with several layers of error checking. Proofreading is verify-after-write: the polymerase checks each base it has just added and retries on failure. Mismatch repair is a later scrub that compares the new strand against the old one. The two-strand design works like a mirrored disk, where a damaged block on one side is rebuilt from the other.',
      breaksDown:
        'No checksum is computed or stored. Errors are detected locally and physically, because a mispaired or damaged base distorts the helix. Once a wrong base has been copied so that both strands agree, nothing in the cell records what the sequence should have been, and the change is invisible to repair. The system is also not tuned for zero errors: the residual mutations are the raw material of evolution.',
    },
    workedExample: {
      title: 'How many errors per cell division?',
      blocks: [
        {
          type: 'p',
          text: 'A human cell copies about 6 × 10⁹ base pairs each time it divides. Multiply by the error rate after each layer of checking.',
        },
        {
          type: 'table',
          head: ['Layers working', 'Error rate per base', 'Expected errors per division'],
          rows: [
            ['Base selection only', '10⁻⁵', '6 × 10⁹ × 10⁻⁵ = 60,000'],
            ['Plus proofreading', '10⁻⁷', '600'],
            ['Plus mismatch repair', '10⁻⁹ to 10⁻¹⁰', '0.6 to 6'],
          ],
        },
        {
          type: 'list',
          ordered: true,
          items: [
            'With all three layers, a division introduces on the order of one new mutation. These rates are rough, but the scale is right.',
            'Remove one layer and the count rises about a hundredfold. People who inherit a defect in a mismatch repair gene have cells that can lose that layer entirely, and they have a much higher risk of certain cancers.',
            'Compare with inheritance. The measured rate is about 1.2 × 10⁻⁸ new mutations per base per generation. A child receives two genome copies of 3.1 × 10⁹ bases each: 2 × 3.1 × 10⁹ × 1.2 × 10⁻⁸ ≈ 74 new mutations.',
            'The per-generation rate is higher than the per-division rate because many cell divisions, and years of accumulated damage, separate one generation from the next.',
          ],
        },
      ],
    },
    checks: [
      {
        id: 'cell-6-c1',
        conceptId: 'cell.replication',
        difficulty: 1,
        prompt: 'What does semiconservative replication mean?',
        answer: 2,
        choices: [
          { text: 'Only half of the genome is copied in each cell division', explanation: 'The whole genome is copied every time. The term describes how old and new strands are distributed.' },
          { text: 'One daughter cell receives the original double helix and the other receives an entirely new one', explanation: 'That would be conservative replication, which experiments have ruled out.' },
          { text: 'Each new double helix has one original strand and one newly made strand', explanation: 'Correct. Each old strand serves as the template for a new partner and stays paired with it.' },
          { text: 'Each strand is a patchwork of old and new segments', explanation: 'That model, called dispersive replication, was also ruled out. Old strands stay intact.' },
        ],
      },
      {
        id: 'cell-6-c2',
        conceptId: 'cell.replication',
        difficulty: 2,
        prompt: 'Why is one of the two new strands made in short pieces during replication?',
        answer: 0,
        choices: [
          { text: 'DNA polymerase only builds 5′ → 3′, and the two template strands run in opposite directions', explanation: 'Correct. On one template the polymerase can follow the opening helix. On the other it must work backwards, in pieces, as more template is exposed.' },
          { text: 'One template strand contains genes and the other does not', explanation: 'Genes lie on both strands, and gene content does not affect how replication proceeds.' },
          { text: 'Helicase can only unwind one strand at a time', explanation: 'Helicase separates both strands together. The asymmetry comes from the polymerase.' },
          { text: 'Short pieces let the cell skip regions it does not need to copy', explanation: 'The pieces are joined into a complete strand. Nothing is skipped.' },
        ],
      },
      {
        id: 'cell-6-c3',
        conceptId: 'cell.mutation-repair',
        difficulty: 1,
        prompt: 'What is proofreading in DNA replication?',
        answer: 3,
        choices: [
          { text: 'A ribosome checking that the correct amino acid was added', explanation: 'Ribosomes act in translation. Proofreading here refers to DNA polymerase.' },
          { text: 'Comparing the finished genome against a stored checksum', explanation: 'Cells keep no checksum. Errors are detected locally from the shape of mispaired bases.' },
          { text: 'Repair of DNA damaged by ultraviolet light', explanation: 'That is a DNA repair pathway acting on damage, separate from the polymerase checking its own work.' },
          { text: 'DNA polymerase removing a mispaired base it has just added and trying again', explanation: 'Correct. [[Proofreading]] improves accuracy about a hundredfold over base selection alone.' },
        ],
      },
      {
        id: 'cell-6-c4',
        conceptId: 'cell.mutation-repair',
        difficulty: 2,
        prompt: 'A new mutation arises in a skin cell of an adult. Which statement is correct?',
        answer: 1,
        choices: [
          { text: 'It will be passed to about half of that person\'s children', explanation: 'Only mutations in the germline can be inherited. A skin cell does not contribute to eggs or sperm.' },
          { text: 'It is inherited by the descendants of that cell but cannot be passed to the person\'s children', explanation: 'Correct. It is a [[somatic]] mutation, confined to one lineage of cells in that body.' },
          { text: 'It will spread to neighbouring cells through contact', explanation: 'Mutations are not transferred between cells. They are passed on only when the mutated cell divides.' },
          { text: 'It will be removed the next time the cell replicates its DNA', explanation: 'Replication copies the change faithfully onto both daughter helices. It makes the change permanent.' },
        ],
      },
    ],
    challenge: [
      {
        id: 'cell-6-x1',
        conceptId: 'cell.mutation-repair',
        difficulty: 3,
        prompt: 'During replication a T is wrongly placed opposite a G on the template, and both proofreading and mismatch repair miss it. The cell then goes through one more round of replication. What is the state of that position in the two resulting double helices?',
        answer: 0,
        choices: [
          { text: 'One has a normal G·C pair, the other a properly paired A·T pair that repair can no longer recognise as an error', explanation: 'Correct. The G strand templates a C and the T strand templates an A. The A·T pair is a perfect match, so nothing marks it as wrong: the mutation is now fixed.' },
          { text: 'Both have G·T mismatches, which mismatch repair can still correct', explanation: 'Each strand of the mismatch is copied separately and receives its correct partner. The mismatch itself does not persist.' },
          { text: 'Both have G·C pairs, because replication always restores the original sequence', explanation: 'Replication copies whatever is on each template. The strand carrying T has no record that G was the original.' },
          { text: 'One has a G·C pair and the other has a gap where the T was removed', explanation: 'Nothing removes the T at this stage. It is a normal base and is copied like any other.' },
        ],
      },
      {
        id: 'cell-6-x2',
        conceptId: 'cell.replication',
        difficulty: 3,
        prompt: 'Bacteria are grown until both strands of all their DNA contain a heavy isotope, then moved to normal (light) medium for exactly two rounds of replication. What fraction of the resulting double helices contain one heavy strand?',
        answer: 2,
        choices: [
          { text: 'All of them', explanation: 'That is the answer after one round. In the second round each hybrid helix yields one hybrid and one fully light helix.' },
          { text: 'One quarter', explanation: 'One quarter of the single strands are heavy (2 of 8), but each heavy strand sits in a different helix, so 2 of 4 helices carry one.' },
          { text: 'Half', explanation: 'Correct. One heavy helix gives two hybrids after round one, then two hybrids and two fully light helices after round two. The two original strands are never destroyed or split up.' },
          { text: 'None, because the heavy strands are diluted away', explanation: 'The original strands remain intact indefinitely. Their share falls with each round, but they do not disappear.' },
        ],
      },
    ],
  },
];
