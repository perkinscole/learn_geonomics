import type { ResourceGroup } from './types';

// Free outside resources for the "Where to go next" page.
export const resources: ResourceGroup[] = [
  {
    title: 'Biology foundations',
    description: 'Fuller treatments of what the cell, genetics and biochemistry strands introduce.',
    items: [
      { name: 'MIT 7.00x Introduction to Biology: The Secret of Life (edX)', url: 'https://www.edx.org/learn/biology/massachusetts-institute-of-technology-introduction-to-biology-the-secret-of-life', note: 'Eric Lander\'s university-level introduction: biochemistry, genetics, molecular biology and genomics. Free to audit. The best single next step after this course.' },
      { name: 'Khan Academy: Biology', url: 'https://www.khanacademy.org/science/biology', note: 'Short videos and exercises. Useful for filling a specific gap quickly.' },
      { name: 'NCBI Bookshelf', url: 'https://www.ncbi.nlm.nih.gov/books/', note: 'Free searchable textbooks, including Molecular Biology of the Cell (older edition) and GeneReviews chapters on GRN, MAPT and C9orf72 disease.' },
      { name: 'iBiology', url: 'https://www.ibiology.org/', note: 'Research talks by working scientists, pitched at students. Good for seeing how questions are framed.' },
    ],
  },
  {
    title: 'Bioinformatics practice',
    description: 'More problems and hands-on tutorials once the coding exercises here feel easy.',
    items: [
      { name: 'Rosalind', url: 'https://rosalind.info/', note: 'Hundreds of auto-graded bioinformatics programming problems. The exercises in this app follow its opening problems; continue with the "Bioinformatics Stronghold".' },
      { name: 'NCBI Learn', url: 'https://www.ncbi.nlm.nih.gov/learn/', note: 'Official tutorials, webinars and courses for BLAST, Gene, ClinVar, GEO and the other NCBI resources.' },
      { name: 'EMBL-EBI Training', url: 'https://www.ebi.ac.uk/training/', note: 'Free on-demand courses for Ensembl, UniProt, the GWAS Catalog and general bioinformatics.' },
      { name: 'Galaxy Training Network', url: 'https://training.galaxyproject.org/', note: 'Step-by-step tutorials for real analyses (RNA-seq, variant calling) that run in a browser on public servers.' },
      { name: 'Data Carpentry: Genomics', url: 'https://datacarpentry.org/genomics-workshop/', note: 'A workshop curriculum covering the command line, quality control and variant calling on a real dataset.' },
    ],
  },
  {
    title: 'Statistics for biology',
    description: 'To take the statistics strand further, with biological data throughout.',
    items: [
      { name: 'Modern Statistics for Modern Biology', url: 'https://www.huber.embl.de/msmb/', note: 'Holmes and Huber\'s textbook, free online, with R code. Covers testing, multiple testing, clustering and high-throughput count data.' },
      { name: 'StatQuest', url: 'https://statquest.org/', note: 'Clear video explanations of statistics and of RNA-seq methods such as normalization and DESeq2.' },
      { name: 'Bioconductor workflows', url: 'https://bioconductor.org/packages/release/BiocViews.html#___Workflow', note: 'Complete worked analyses in R, including the RNA-seq workflow on the dataset used in the third capstone.' },
    ],
  },
  {
    title: 'Disease-specific resources',
    description: 'Where the neurodegeneration and diabetes research communities keep their data and news.',
    items: [
      { name: 'Alzforum', url: 'https://www.alzforum.org/', note: 'Research news, curated mutation tables for genes including MAPT and GRN, and research-model databases for neurodegenerative disease.' },
      { name: 'Type 2 Diabetes Knowledge Portal', url: 'https://t2d.hugeamp.org/', note: 'Aggregated genetic association results for diabetes and related traits, searchable by gene, variant or region.' },
      { name: 'GWAS Catalog', url: 'https://www.ebi.ac.uk/gwas/', note: 'Curated published GWAS associations for all traits, with downloadable summary statistics.' },
      { name: 'gnomAD', url: 'https://gnomad.broadinstitute.org/', note: 'Population allele frequencies and gene constraint scores.' },
    ],
  },
  {
    title: 'Reading papers and deciding what next',
    description: 'For building the habit of reading primary literature and testing whether you want to do this full time.',
    items: [
      { name: 'PubMed Central', url: 'https://pmc.ncbi.nlm.nih.gov/', note: 'Free full text of millions of biomedical papers. Filter any PubMed search to "free full text".' },
      { name: 'bioRxiv', url: 'https://www.biorxiv.org/', note: 'Preprints in biology. The bioinformatics and genomics sections show what the field is working on now, before peer review.' },
      { name: 'PLOS Computational Biology: Ten Simple Rules', url: 'https://collections.plos.org/collection/ten-simple-rules/', note: 'Short practical articles on research practice: reproducible analysis, getting started in a new field, choosing a project.' },
    ],
  },
];
