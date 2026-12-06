import type { Capstone } from './types';

// Guided mini-projects on real public data. The databases they use are live:
// counts, page layouts and filter names change. Steps therefore describe what
// to look for, and checkpoints test stable facts or accept a range.

export const capstones: Capstone[] = [
  {
    id: 't2d-gwas',
    order: 1,
    title: 'Explore a type 2 diabetes GWAS',
    summary: 'Use the GWAS Catalog to find the strongest common-variant signal for type 2 diabetes and work out what it does and does not tell you.',
    minutes: 60,
    lessonIds: ['genetics-5', 'stats-5', 'stats-6'],
    sources: [
      { name: 'NHGRI-EBI GWAS Catalog', url: 'https://www.ebi.ac.uk/gwas/' },
      { name: 'dbSNP', url: 'https://www.ncbi.nlm.nih.gov/snp/' },
      { name: 'Ensembl', url: 'https://www.ensembl.org/' },
    ],
    intro: [
      { type: 'p', text: 'Type 2 diabetes is one of the most heavily studied traits in human genetics. Hundreds of regions of the genome have been associated with it, almost all with small effects. In this project you look up the published results yourself, starting from the best-known signal, and practise reading them critically.' },
      { type: 'p', text: 'You need a web browser and, for the last step, optionally Python with pandas on your own machine. Keep a notes file open: the final checkpoint asks for a short written summary.' },
      { type: 'note', kind: 'caution', text: 'The GWAS Catalog is updated continuously, and its page layout changes from time to time. If a button or column is not where a step says, look for the same information under a nearby name. The numbers you see will differ from anyone else\'s snapshot.' },
    ],
    steps: [
      {
        id: 'find-trait',
        title: 'Find the trait',
        blocks: [
          { type: 'list', ordered: true, items: [
            'Open the [GWAS Catalog](https://www.ebi.ac.uk/gwas/) and search for **type 2 diabetes**.',
            'In the results, choose the entry listed as a *trait* (traits are standardised terms from an ontology), not an individual paper.',
            'On the trait page, find the counts of studies and associations, and scroll to the associations table.',
          ] },
          { type: 'p', text: 'Note in your file how many studies and associations are listed today. Then look at the columns of the associations table: variant and risk allele, p-value, odds ratio or beta, confidence interval, mapped gene, and the study each row came from.' },
        ],
        checkpoint: {
          type: 'choice',
          prompt: 'What does one row of the associations table represent?',
          answer: 1,
          choices: [
            { text: 'One gene that causes type 2 diabetes', explanation: 'Rows are variants, and the "mapped gene" column is only the nearest or overlapping gene. Neither the variant nor the gene is established as causal by the association alone.' },
            { text: 'One variant–trait association reported by one study', explanation: 'Correct. The same variant appears in many rows because many studies reported it, often with slightly different effect estimates.' },
            { text: 'One person in a study who carries a risk variant', explanation: 'The Catalog holds summary results across whole studies. It contains no individual-level data.' },
            { text: 'One unique variant, with results averaged across all studies', explanation: 'The Catalog does not pool studies. Each row is one study\'s reported result.' },
          ],
        },
      },
      {
        id: 'top-signal',
        title: 'Look up the classic signal: rs7903146',
        blocks: [
          { type: 'p', text: 'Variants are named with "rs" identifiers assigned by the dbSNP database. Search the Catalog for **rs7903146**, the most consistently replicated common variant for type 2 diabetes in people of European ancestry.' },
          { type: 'list', ordered: true, items: [
            'Open the variant page and note its chromosome and position, and which genome build the position refers to.',
            'Note the mapped gene and the functional class (where the variant sits relative to the gene).',
            'In the associations table for this variant, note which allele is reported as the risk allele.',
          ] },
        ],
        checkpoint: {
          type: 'text',
          prompt: 'Which gene does the Catalog map rs7903146 to? Enter the gene symbol.',
          accept: ['TCF7L2'],
          explanation: 'rs7903146 lies in an intron of **TCF7L2** on chromosome 10, and the T allele is the risk allele. Being intronic, it does not change the protein sequence. The working explanation is that it affects gene regulation, and the full molecular mechanism is still being studied.',
        },
      },
      {
        id: 'effect-size',
        title: 'Read the effect size',
        blocks: [
          { type: 'p', text: 'Stay on the rs7903146 page and look down the odds ratio column for rows where the trait is type 2 diabetes. Each study gives its own estimate with a 95% confidence interval.' },
          { type: 'list', items: [
            'Pick one large study and write down its odds ratio, confidence interval and p-value.',
            'Compare a few rows. Do the confidence intervals overlap?',
            'Check the ancestry of each study\'s participants, shown on the study page.',
          ] },
          { type: 'note', kind: 'key', text: 'An odds ratio in a GWAS is per copy of the risk allele. Someone with two copies has roughly the odds ratio squared, under the usual multiplicative model.' },
        ],
        checkpoint: {
          type: 'number',
          prompt: 'Enter the per-allele odds ratio for type 2 diabetes that you wrote down for rs7903146.',
          min: 1.15,
          max: 1.7,
          explanation: 'Most studies report an odds ratio of roughly 1.3 to 1.5 per T allele. That is large for a common variant and small for an individual: it shifts the odds, and most carriers never develop diabetes because of it. If you entered a value far outside this range, check that the row is for type 2 diabetes and not a related trait such as fasting glucose, where the effect is a beta in different units.',
        },
      },
      {
        id: 'frequency',
        title: 'Check how common the risk allele is',
        blocks: [
          { type: 'p', text: 'Effect size is half of what determines a variant\'s impact on a population. The other half is how common it is.' },
          { type: 'list', ordered: true, items: [
            'Open [Ensembl](https://www.ensembl.org/), search for **rs7903146** and open the variant page.',
            'Find the population genetics section, which shows allele frequencies in different populations.',
            'Write down the frequency of the T allele in a European population and in an East Asian population.',
          ] },
        ],
        checkpoint: {
          type: 'choice',
          prompt: 'The T allele is common in Europeans (around 30%) and much rarer in East Asians. What follows for GWAS?',
          answer: 2,
          choices: [
            { text: 'The variant has no effect on diabetes risk in East Asians', explanation: 'Frequency and effect are different things. A rare allele can have the same per-allele effect; there are just fewer carriers.' },
            { text: 'East Asian populations have a lower rate of type 2 diabetes', explanation: 'They do not, and one variant\'s frequency could not tell you that. Risk depends on many variants and on environment.' },
            { text: 'A study in East Asians has less power to detect this variant, and a study in Europeans will miss variants that are rare in Europeans', explanation: 'Correct. Power depends on allele frequency as well as effect size. This is one reason results and polygenic scores built in one ancestry transfer imperfectly to others, and why studying diverse populations finds new loci.' },
            { text: 'The European estimate must be a false positive', explanation: 'This is one of the most replicated associations in human genetics. Different allele frequencies between populations are normal.' },
          ],
        },
      },
      {
        id: 'coding-variant',
        title: 'Compare with a variant that changes a protein',
        blocks: [
          { type: 'p', text: 'Most GWAS signals, like rs7903146, are in non-coding DNA. A minority change a protein, which makes the affected gene much easier to identify.' },
          { type: 'list', ordered: true, items: [
            'Search the GWAS Catalog for **rs13266634** and confirm it is associated with type 2 diabetes.',
            'Note its mapped gene and its functional class.',
            'Compare its odds ratio with the one you recorded for rs7903146.',
            'Look up the gene in [NCBI Gene](https://www.ncbi.nlm.nih.gov/gene/) and read the summary of what its protein does.',
          ] },
        ],
        checkpoint: {
          type: 'text',
          prompt: 'Which gene contains rs13266634? Enter the gene symbol.',
          accept: ['SLC30A8'],
          explanation: 'rs13266634 is a missense variant in **SLC30A8**, which encodes a zinc transporter (ZnT8) found in the insulin-containing granules of beta cells. A coding change in a gene active in beta cells is a far more direct lead than an intronic variant. Its odds ratio is smaller than that of rs7903146, a reminder that how interpretable a signal is has nothing to do with how strong it is.',
        },
      },
      {
        id: 'summary',
        title: 'Analyse the associations yourself and write it up',
        blocks: [
          { type: 'p', text: 'The trait page has a download option for the full associations table as a tab-separated file. Download it and explore it. The sketch below is a starting point; column names change between Catalog releases, so print them first.' },
          { type: 'code', caption: 'Run on your own machine. The in-app Python has no pandas and cannot read downloaded files.', text: `import pandas as pd

df = pd.read_csv("gwas-association-download.tsv", sep="\\t", low_memory=False)
print(df.columns.tolist())          # find the p-value, odds ratio and gene columns

p = pd.to_numeric(df["P-VALUE"], errors="coerce")
print(len(df), "associations")
print((p < 5e-8).sum(), "reach genome-wide significance")

# Which variants are reported most often?
print(df["SNPS"].value_counts().head(10))

# Distribution of effect sizes (the column mixes odds ratios and betas: check the units)
effect = pd.to_numeric(df["OR or BETA"], errors="coerce")
print(effect.describe())` },
          { type: 'p', text: 'Questions to answer from the data: How many distinct variants are there? What share of reported odds ratios are below 1.2? Which mapped genes come up most often, and is TCF7L2 among them?' },
        ],
        checkpoint: {
          type: 'reflect',
          prompt: 'Write a summary of four or five sentences: what the strongest signal is, how large its effect is, what the typical effect size looks like, and one thing these results cannot tell you.',
          guidance: 'A good summary separates what is established (a robust statistical association at TCF7L2, with a per-allele odds ratio near 1.4) from what is not (the causal variant, the gene it acts through in every case, and any individual\'s outcome). It should mention that most effects are much smaller, and that the results depend on which ancestries were studied.',
        },
      },
    ],
    wrapUp: [
      { type: 'p', text: 'You have gone from a trait name to specific variants, effect sizes and allele frequencies using only public data. That is the first hour of many real projects.' },
      { type: 'list', items: [
        'To go further, the [Type 2 Diabetes Knowledge Portal](https://t2d.hugeamp.org/) combines association results with functional data for each gene and region.',
        'The lesson on GWAS and linkage disequilibrium explains why the lead variant is not necessarily the causal one.',
      ] },
    ],
  },

  {
    id: 'ftd-variants',
    order: 2,
    title: 'Variants in FTD genes: GRN, MAPT and C9orf72',
    summary: 'Use ClinVar and gnomAD to compare how three genes cause frontotemporal dementia, and see how variant type and population frequency are used as evidence.',
    minutes: 75,
    lessonIds: ['genetics-3', 'genetics-6', 'biochem-6'],
    sources: [
      { name: 'NCBI Gene', url: 'https://www.ncbi.nlm.nih.gov/gene/' },
      { name: 'ClinVar', url: 'https://www.ncbi.nlm.nih.gov/clinvar/' },
      { name: 'gnomAD', url: 'https://gnomad.broadinstitute.org/' },
    ],
    intro: [
      { type: 'p', text: 'A sizeable minority of frontotemporal dementia is inherited, and three genes account for most of the inherited cases: GRN, MAPT and C9orf72. They cause disease in three different ways, and you can see the difference in public variant databases without running any code.' },
      { type: 'p', text: '**ClinVar** collects interpretations of variants (pathogenic, benign, uncertain) submitted by clinical labs and researchers. **gnomAD** reports how often each variant is seen in a very large number of sequenced people who were not selected for having a severe childhood-onset disease.' },
      { type: 'note', kind: 'caution', text: 'This project is about how the evidence is organised. Do not use it to interpret anyone\'s genetic test. Classifications change as evidence accumulates, and interpretation for a person is a job for a clinical genetics service.' },
    ],
    steps: [
      {
        id: 'locate',
        title: 'Locate the three genes',
        blocks: [
          { type: 'p', text: 'Search [NCBI Gene](https://www.ncbi.nlm.nih.gov/gene/) for **GRN**, **MAPT** and **C9orf72**, choosing the human entry each time. For each gene write down:' },
          { type: 'list', items: [
            'the chromosome and band (for example "9p21"),',
            'the full name of the gene and one sentence on what the protein does,',
            'the number of exons.',
          ] },
        ],
        checkpoint: {
          type: 'number',
          prompt: 'GRN and MAPT are on the same chromosome. Which one?',
          min: 17,
          max: 17,
          explanation: 'Both are on chromosome 17, at 17q21, less than two million bases apart. This caused real confusion in the early 2000s: families with FTD linked to this region had no MAPT mutation, and the second gene, GRN, was identified in 2006. C9orf72 is on the short arm of chromosome 9.',
        },
      },
      {
        id: 'grn-clinvar',
        title: 'What kinds of GRN variants are pathogenic?',
        blocks: [
          { type: 'list', ordered: true, items: [
            'Open [ClinVar](https://www.ncbi.nlm.nih.gov/clinvar/) and search for `GRN[gene]`.',
            'Use the filters to keep only variants classified **Pathogenic** (and, if you like, Likely pathogenic).',
            'Look at the **molecular consequence** filter, which shows how many of the remaining variants are frameshift, nonsense, splice site, missense and so on. Write the counts down.',
            'Open two or three records and look at the review status (shown as stars) and the condition named.',
          ] },
        ],
        checkpoint: {
          type: 'choice',
          prompt: 'Which pattern do you see among pathogenic GRN variants, and what does it suggest?',
          answer: 0,
          choices: [
            { text: 'Mostly frameshift, nonsense and splice-site variants, which suggests disease comes from losing the function of one gene copy', explanation: 'Correct. These variant types typically stop a working protein being made from that copy. Carriers make roughly half the normal amount of progranulin, a mechanism called haploinsufficiency.' },
            { text: 'Mostly missense variants clustered in one region, which suggests an altered protein with a new harmful activity', explanation: 'That is closer to the MAPT pattern you will see in the next step. For GRN, variants that destroy the product dominate.' },
            { text: 'Mostly synonymous variants, which suggests the gene is unimportant', explanation: 'Synonymous variants are usually benign and are rarely classified pathogenic.' },
            { text: 'Mostly large repeat expansions, which suggests a toxic RNA', explanation: 'That describes C9orf72, not GRN.' },
          ],
        },
      },
      {
        id: 'grn-r493x',
        title: 'Find one well-known variant',
        blocks: [
          { type: 'p', text: 'One of the most frequently reported GRN mutations changes the codon for arginine at position 493 into a stop codon. It is written p.Arg493Ter in the standard notation, and often R493X in papers.' },
          { type: 'list', ordered: true, items: [
            'In ClinVar, search for `GRN[gene] AND Arg493Ter`.',
            'Open the record. Find the full variant name, which includes the change at the DNA level in the form `c.` followed by a position and a base change.',
            'Note the classification, the review status, and how many submitters there are.',
          ] },
        ],
        checkpoint: {
          type: 'text',
          prompt: 'What is the coding DNA change for p.Arg493Ter? Enter it in the form c.123A>G.',
          accept: ['c.1477C>T', '1477C>T'],
          explanation: 'It is **c.1477C>T**: the codon CGA (arginine) becomes TGA (stop). A C-to-T change at a CG site is the most common kind of point mutation in the human genome, which helps explain why this same mutation has arisen in unrelated families.',
        },
      },
      {
        id: 'mapt-contrast',
        title: 'Contrast with MAPT',
        blocks: [
          { type: 'list', ordered: true, items: [
            'Repeat the search with `MAPT[gene]`, filtered to Pathogenic.',
            'Look at the molecular consequence counts again and compare them with your GRN numbers.',
            'Find the record for **p.Pro301Leu** (P301L), the mutation used in many tau mouse models. Note its consequence type.',
            'Look for pathogenic variants described as intronic or splice-region, near exon 10.',
          ] },
          { type: 'p', text: 'MAPT encodes tau. Recall from the gene regulation lesson that exon 10 is alternatively spliced, giving tau with three or four microtubule-binding repeats.' },
          { type: 'note', kind: 'open-question', text: 'That these MAPT variants cause disease is well established. How altered tau, or an altered ratio of tau isoforms, leads to the death of neurons is not.' },
        ],
        checkpoint: {
          type: 'choice',
          prompt: 'Pathogenic MAPT variants are mostly missense changes and variants near the exon 10 splice site, with few simple loss-of-function variants. What is the most reasonable reading?',
          answer: 3,
          choices: [
            { text: 'MAPT has been studied less than GRN, so loss-of-function variants have not been found yet', explanation: 'MAPT has been studied intensively since 1998. The absence of a loss-of-function pattern is informative, not a gap.' },
            { text: 'Missense variants are always more harmful than nonsense variants', explanation: 'In general it is the reverse: a nonsense variant usually removes the product entirely.' },
            { text: 'MAPT disease is recessive', explanation: 'MAPT-related FTD is dominantly inherited, as is GRN-related FTD.' },
            { text: 'Disease seems to need tau that is present but altered, in its sequence or in its isoform ratio, not simply half as much tau', explanation: 'Correct. The contrast with GRN is the point of this step: the type of variant that causes disease in a gene is evidence about mechanism.' },
          ],
        },
      },
      {
        id: 'gnomad',
        title: 'Use population frequency as evidence',
        blocks: [
          { type: 'list', ordered: true, items: [
            'Open [gnomAD](https://gnomad.broadinstitute.org/) and search for **GRN**.',
            'On the gene page, find the constraint section, which compares the number of loss-of-function variants observed with the number expected by chance.',
            'In the variant table, filter to loss-of-function (pLoF) variants. Look at the allele counts and frequencies.',
            'Now filter to synonymous variants and compare: how many are there, and how common is the most frequent one?',
          ] },
          { type: 'p', text: 'A variant that causes a dominant disease in most carriers cannot be common in the general population. Frequency is therefore used as evidence when classifying variants: one that is too common to be compatible with the disease\'s prevalence is very unlikely to be its cause.' },
        ],
        checkpoint: {
          type: 'choice',
          prompt: 'A GRN variant is absent from gnomAD. What does that tell you?',
          answer: 1,
          choices: [
            { text: 'It is pathogenic', explanation: 'Most rare variants are harmless. Everyone carries many variants that are absent from every database.' },
            { text: 'It is consistent with being pathogenic, but rarity alone is weak evidence', explanation: 'Correct. Being common is strong evidence against causing a rare dominant disease. Being rare only fails to rule it out. Classification combines frequency with variant type, family data and functional evidence.' },
            { text: 'It is benign, because real variants appear in gnomAD', explanation: 'gnomAD samples a finite number of people. Very rare variants are routinely missing.' },
            { text: 'Nothing, because gnomAD only includes healthy people', explanation: 'It is informative, and gnomAD is not guaranteed healthy: FTD starts in later life, so some participants will go on to develop it. That is why a few known pathogenic variants do appear at very low counts.' },
          ],
        },
      },
      {
        id: 'c9orf72',
        title: 'The one that does not fit: C9orf72',
        blocks: [
          { type: 'p', text: 'The most common genetic cause of FTD is not a single-base change. It is an expansion of a six-base repeat, GGGGCC, in a non-coding part of C9orf72: from a handful of copies to hundreds or thousands.' },
          { type: 'list', ordered: true, items: [
            'Search ClinVar for `C9orf72[gene]` and filter to Pathogenic. Note how few records there are compared with GRN, and how the expansion is described.',
            'Search gnomAD for C9orf72 and look at its ordinary variant table. The expansion is not in it.',
            'Check whether gnomAD has a separate page or section for tandem repeats, where known disease repeats are genotyped with specialised methods.',
          ] },
          { type: 'note', kind: 'open-question', text: 'How the expansion causes disease is unresolved. Reduced C9orf72 protein, toxic repeat-containing RNA and abnormal proteins translated from the repeat all have supporting evidence.' },
        ],
        checkpoint: {
          type: 'choice',
          prompt: 'Why is the C9orf72 expansion missing from standard short-read variant tables?',
          answer: 2,
          choices: [
            { text: 'It is too rare to have been seen', explanation: 'It is the most common genetic cause of FTD and ALS in people of European ancestry, and is present at low frequency in the general population.' },
            { text: 'Non-coding regions are not sequenced', explanation: 'Whole-genome sequencing covers non-coding DNA. The problem is specific to long repeats.' },
            { text: 'Reads of about 150 bases cannot span thousands of bases of repeat, so its length cannot be read directly', explanation: 'Correct. Short reads that fall wholly inside a repeat look identical wherever they came from. Sizing large expansions needs repeat-primed PCR, Southern blotting, long-read sequencing or dedicated statistical tools.' },
            { text: 'Databases exclude variants with unknown mechanisms', explanation: 'Databases record variants and their classifications whether or not the mechanism is understood.' },
          ],
        },
      },
      {
        id: 'summary',
        title: 'Summarise the comparison',
        blocks: [
          { type: 'p', text: 'Build a three-row table in your notes, one row per gene, with these columns: chromosome, typical pathogenic variant type, what that implies about mechanism, the protein that aggregates in the brain (from the misfolding lesson), and how the variant is detected.' },
        ],
        checkpoint: {
          type: 'reflect',
          prompt: 'In three or four sentences, explain how the same clinical syndrome can arise from three different kinds of genetic change, and name one thing about each gene that remains unknown.',
          guidance: 'A strong answer contrasts loss of one GRN copy (too little progranulin, TDP-43 pathology), altered tau from MAPT variants (tau pathology), and the C9orf72 repeat expansion (TDP-43 pathology, mechanism debated). For unknowns, consider: how low progranulin leads to TDP-43 aggregation, how altered tau kills neurons, which C9orf72 mechanism matters most, and why age at onset varies so much between carriers of the same variant.',
        },
      },
    ],
    wrapUp: [
      { type: 'p', text: 'You have used two of the most important resources in human genetics to compare three disease mechanisms. The same approach, variant type plus population frequency, is the starting point for interpreting variants in any gene.' },
      { type: 'list', items: [
        'ClinVar\'s full data can be downloaded as a VCF file, which you could filter with the parsing skills from the coding exercises.',
        '[Alzforum](https://www.alzforum.org/) maintains curated mutation tables and research news for neurodegenerative disease genes.',
      ] },
    ],
  },

  {
    id: 'rnaseq-volcano',
    order: 3,
    title: 'From a public RNA-seq dataset to a volcano plot',
    summary: 'Take a well-known public expression dataset from GEO, run a differential expression analysis in the browser, and interpret the result.',
    minutes: 75,
    lessonIds: ['compbio-6', 'stats-5', 'research-3'],
    sources: [
      { name: 'NCBI Gene Expression Omnibus (GEO), series GSE52778', url: 'https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE52778' },
      { name: 'GEO2R', url: 'https://www.ncbi.nlm.nih.gov/geo/geo2r/?acc=GSE52778' },
      { name: 'NCBI Gene', url: 'https://www.ncbi.nlm.nih.gov/gene/' },
    ],
    intro: [
      { type: 'p', text: 'Most published expression experiments deposit their data in GEO, and anyone can reanalyse them. This project uses GEO series **GSE52778**: human airway smooth muscle cells from several donors, treated with the glucocorticoid drug dexamethasone or left untreated, then profiled by RNA-seq. It is small, clean and widely used for teaching, so there are many published analyses to compare your result with.' },
      { type: 'p', text: 'The link to this course: glucocorticoids are among the most prescribed drugs, and raised blood glucose is one of their best-known side effects. The cells here are from the airway, not from liver, muscle or pancreas, so treat this as practice in method. A closing step points you to disease datasets.' },
      { type: 'note', kind: 'caution', text: 'GEO2R is NCBI\'s in-browser analysis tool. Its interface changes, and RNA-seq support depends on NCBI having computed a count matrix for the series. If it is unavailable for this series when you try, the same analysis can be done locally: the series page links to count data, and DESeq2 (R) or pydeseq2 (Python) will run it.' },
    ],
    steps: [
      {
        id: 'read-record',
        title: 'Read the dataset record before touching the data',
        blocks: [
          { type: 'list', ordered: true, items: [
            'Open the [GSE52778 series page](https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE52778).',
            'Read the summary and overall design. Find the linked publication.',
            'Scroll to the list of samples. Open two of them and read the characteristics: which cell line (donor) and which treatment.',
            'Make a small table in your notes: one row per sample, with donor and treatment.',
          ] },
          { type: 'p', text: 'This step is what the research-skills lesson on running a project calls understanding the metadata. Skipping it is the most common cause of a wrong analysis.' },
        ],
        checkpoint: {
          type: 'number',
          prompt: 'How many samples does the series contain?',
          min: 16,
          max: 16,
          explanation: 'There are 16: cells from four donors, each under four conditions (untreated, dexamethasone, albuterol, and both drugs). This project uses the eight untreated and dexamethasone-only samples.',
        },
      },
      {
        id: 'design',
        title: 'Understand the design',
        blocks: [
          { type: 'p', text: 'Each donor\'s cells were split and given every treatment. Look at your table and decide what the unit of replication is and what a fair comparison would be.' },
        ],
        checkpoint: {
          type: 'choice',
          prompt: 'Why does it matter that the treated and untreated samples come from the same four donors?',
          answer: 2,
          choices: [
            { text: 'It makes the eight samples eight independent biological replicates', explanation: 'There are four donors, so four biological replicates per condition. Two samples from one donor are not independent of each other.' },
            { text: 'It removes the need for multiple-testing correction', explanation: 'Thousands of genes are still tested, so correction is still needed.' },
            { text: 'Each donor serves as their own control, so differences between donors can be separated from the effect of the drug', explanation: 'Correct. This is a paired design. Donors differ a lot at baseline, and comparing within donor removes that variation. A full analysis includes donor as a term in the model.' },
            { text: 'It guarantees the result will apply to all people', explanation: 'Four donors of one cell type cannot guarantee that. Generalising needs more donors and other tissues.' },
          ],
        },
      },
      {
        id: 'run',
        title: 'Run the comparison',
        blocks: [
          { type: 'list', ordered: true, items: [
            'Open [GEO2R for GSE52778](https://www.ncbi.nlm.nih.gov/geo/geo2r/?acc=GSE52778).',
            'Define two groups, for example "dex" and "untreated".',
            'Assign the four dexamethasone-only samples to one group and the four untreated samples to the other. Leave the albuterol samples unassigned.',
            'Run the analysis. GEO2R fits a differential expression model and returns a table of genes with log2 fold change, p-value and adjusted p-value, plus plots.',
            'Check the direction: work out from the output whether a positive log2 fold change means higher in dexamethasone or higher in untreated. This depends on the order of your groups.',
            'Download the full results table.',
          ] },
          { type: 'p', text: 'Now find the gene **FKBP5** in the table. It is a textbook glucocorticoid-responsive gene, so it works as a positive control for your analysis.' },
        ],
        checkpoint: {
          type: 'choice',
          prompt: 'In dexamethasone-treated cells compared with untreated cells, FKBP5 expression is:',
          answer: 0,
          choices: [
            { text: 'Strongly higher', explanation: 'Correct. FKBP5 is induced by glucocorticoids in many cell types. If your table shows it strongly lower, your groups are the other way round, which is exactly what a positive control is for.' },
            { text: 'Strongly lower', explanation: 'FKBP5 is induced by glucocorticoids. A strongly negative value means your fold change is untreated relative to treated. Swap the interpretation or the group order.' },
            { text: 'Unchanged', explanation: 'FKBP5 is one of the most reliably induced genes. If it shows no change, check that the right samples are in each group.' },
            { text: 'Not measurable by RNA-seq', explanation: 'It is a protein-coding gene with an ordinary mRNA and is readily measured.' },
          ],
        },
      },
      {
        id: 'volcano',
        title: 'Read the volcano plot',
        blocks: [
          { type: 'p', text: 'Open the volcano plot GEO2R produced, or make your own from the downloaded table with the sketch below.' },
          { type: 'code', caption: 'Run on your own machine. Column names depend on the GEO2R version: print them first.', text: `import numpy as np
import pandas as pd
import matplotlib.pyplot as plt

df = pd.read_csv("GSE52778_results.tsv", sep="\\t")
print(df.columns.tolist())

lfc = df["log2FoldChange"]
padj = df["padj"]
sig = (padj < 0.05) & (lfc.abs() > 1)

plt.scatter(lfc[~sig], -np.log10(padj[~sig]), s=4, color="lightgray")
plt.scatter(lfc[sig], -np.log10(padj[sig]), s=6, color="tab:blue")
plt.axhline(-np.log10(0.05), linestyle="--", color="gray")
plt.xlabel("log2 fold change (dex vs untreated)")
plt.ylabel("-log10 adjusted p")
plt.show()

print(sig.sum(), "genes pass both thresholds")` },
          { type: 'list', items: [
            'How many genes pass an adjusted p-value below 0.05 and an absolute log2 fold change above 1?',
            'Are there more genes up or down?',
            'Find a gene with a large fold change that is not significant, and look at its expression level.',
          ] },
        ],
        checkpoint: {
          type: 'choice',
          prompt: 'A gene has a log2 fold change of 4 but an adjusted p-value of 0.6. What is the most likely explanation?',
          answer: 1,
          choices: [
            { text: 'It is the most important gene in the experiment', explanation: 'A large estimate with weak evidence is not a finding. Fold change alone says nothing about reliability.' },
            { text: 'It has very few reads, so the fold change is a noisy ratio of small numbers', explanation: 'Correct. Going from 1 read to 16 reads is a 16-fold change and is well within noise. Low-count genes produce extreme, unreliable fold changes, which is why methods shrink them and why you should check the mean expression.' },
            { text: 'The adjusted p-value was calculated wrongly', explanation: 'Nothing here suggests an error. Large fold change with weak evidence is a normal pattern for low-count genes.' },
            { text: 'Multiple-testing correction has removed a real effect', explanation: 'Correction raises all p-values somewhat, but a gene this far from significance had weak evidence before correction as well.' },
          ],
        },
      },
      {
        id: 'biology',
        title: 'Connect the top genes to biology',
        blocks: [
          { type: 'list', ordered: true, items: [
            'Sort your table by adjusted p-value and take the ten most significant genes.',
            'Look each one up in [NCBI Gene](https://www.ncbi.nlm.nih.gov/gene/) and write one line on what it does.',
            'Check whether any of them appear in the original paper\'s abstract or main figures.',
            'Search the literature for whether your top genes are known glucocorticoid targets.',
          ] },
          { type: 'p', text: 'Two honest limits to keep in mind. These are airway muscle cells in a dish, exposed to one dose for one duration. And a change in mRNA is not a change in protein or in cell behaviour until someone measures those.' },
        ],
        checkpoint: {
          type: 'reflect',
          prompt: 'Name three of your top genes, say what each does in one line, and state whether your results agree with the published analysis.',
          guidance: 'Analyses of this dataset consistently report induction of genes such as FKBP5, PER1, TSC22D3, DUSP1, KLF15 and ZBTB16. If several of these are in your list with positive fold changes, your analysis reproduces the known result. Exact ranks and gene counts will differ with the method and thresholds used.',
        },
      },
      {
        id: 'extend',
        title: 'Find a dataset closer to your interests',
        blocks: [
          { type: 'p', text: 'Now use the same process on a disease-relevant dataset. Search [GEO DataSets](https://www.ncbi.nlm.nih.gov/gds/) with queries such as:' },
          { type: 'list', items: [
            '`type 2 diabetes pancreatic islets RNA-seq`',
            '`frontotemporal dementia frontal cortex RNA-seq`',
            '`GRN knockout RNA-seq` or `progranulin iPSC neurons`',
          ] },
          { type: 'p', text: 'For each candidate, read the record the way you did in step 1 and judge it before analysing anything: how many donors, how the groups are matched for age and sex, what tissue, and for post-mortem brain, whether cell-type composition differs between groups. A diseased brain region has lost neurons, so many "differentially expressed genes" simply reflect fewer neurons in the sample.' },
        ],
        checkpoint: {
          type: 'reflect',
          prompt: 'Give the accession of one dataset you found, its comparison and sample size per group, and the main limitation you would raise before trusting a differential expression result from it.',
          guidance: 'Good limitations to name: few donors per group, groups not matched for age, sex or post-mortem interval, batch effects confounded with disease status, bulk tissue with changing cell-type composition, or a model system that may not reflect human disease.',
        },
      },
    ],
    wrapUp: [
      { type: 'p', text: 'You have reproduced a published expression result from public data and practised judging a dataset before analysing it. The mechanics are the easy part. Deciding whether a dataset can answer your question is the skill.' },
      { type: 'list', items: [
        'To run the full analysis yourself, including donor as a covariate, work through the Bioconductor RNA-seq workflow, which uses this same dataset (packaged as "airway") as its example.',
        'The lesson on common statistical mistakes covers pseudoreplication and confounding, the two issues most likely to affect a disease dataset.',
      ] },
    ],
  },
];
