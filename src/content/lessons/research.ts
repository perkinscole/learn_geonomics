import type { Lesson } from '../types';

export const researchLessons: Lesson[] = [
  // ---------------------------------------------------------------------
  // 1. How to read a scientific paper
  // ---------------------------------------------------------------------
  {
    id: 'research-1',
    strand: 'research',
    order: 1,
    tier: 'novice',
    title: 'How to read a scientific paper',
    minutes: 10,
    conceptIds: ['res.reading-strategy', 'res.paper-walkthrough'],
    summary:
      'Read a paper in passes, starting with its claim and its figures, and practice on the paper that linked C9orf72 to FTD and ALS.',
    body: [
      { type: 'h', text: 'Papers are not written in reading order' },
      {
        type: 'p',
        text: 'A research paper is laid out for archiving: [[abstract]], introduction, results, discussion, methods. Reading it top to bottom, word by word, is the slowest way to understand it. Working scientists read in passes. Each pass has one goal, and after any pass you are allowed to stop.',
      },
      {
        type: 'p',
        text: 'Before you start, write down the question you bring. "Is this dataset usable for my project?" and "Is this claim true?" send you to different sections. Without a question you will read everything and keep little.',
      },
      { type: 'h', text: 'Five passes' },
      {
        type: 'list',
        ordered: true,
        items: [
          '**Title, abstract, figures.** Read the title and abstract, then look at every figure and read its [[figure legend]]. Try to state the main claim in one sentence. Many papers can be dropped here.',
          '**The last paragraph of the introduction.** This is where authors usually say what they did and what they found. The earlier paragraphs give background and the gap in knowledge. Skim them now and return later for the citations.',
          '**Results, with the figures beside you.** For each subsection, ask: what was the question, what was measured, what is the comparison, and does the figure show what the sentence says it shows.',
          '**Methods, as needed.** Go to the methods when a result depends on a detail: how many samples, who the controls were, what counted as a positive. Read methods to answer a specific doubt.',
          '**Discussion, with skepticism.** The discussion is the authors\' interpretation. It is where data ends and argument begins. Look for the limitations paragraph, and note which statements are supported by a figure and which are speculation.',
        ],
      },
      { type: 'h', text: 'What each section is for' },
      {
        type: 'table',
        head: ['Section', 'Its job', 'Your question'],
        rows: [
          ['Abstract', 'A short pitch for the main claim', 'What do they say they showed?'],
          ['Introduction', 'Background, gap, aim', 'What was unknown before this?'],
          ['Results', 'Evidence, one experiment at a time', 'Does each figure support its sentence?'],
          ['Methods', 'Enough detail to repeat the work', 'Who and what was measured, and how?'],
          ['Discussion', 'Interpretation and limits', 'What else could explain this?'],
          ['[[Supplementary material]]', 'Extra data, tables, controls', 'Is the control I wanted hidden here?'],
        ],
      },
      { type: 'h', text: 'Reading as a newcomer' },
      {
        type: 'p',
        text: 'You will hit unknown terms in every sentence at first. Do not look up all of them. Look up the ones in the title, the abstract and the figure axes, because the claim is built from those. Keep a running list of the rest. A [[review article]] on the same topic, read first, often saves hours: reviews summarize a field and are written to be understood by outsiders.',
      },
      {
        type: 'p',
        text: 'Take notes in a fixed shape: the claim, the evidence for it, what was compared with what, and what the paper does not show. That last line is the one newcomers skip, and it is the one that matters most when you plan your own work. Also check where the paper sits. A [[preprint]] has not yet been through [[peer review]], and even a reviewed paper is one piece of evidence that later work may revise.',
      },
      {
        type: 'note',
        kind: 'caution',
        text: 'The abstract is written to persuade. It states the strongest version of the claim and leaves out the caveats. Never cite or rely on a paper from its abstract alone.',
      },
      {
        type: 'note',
        kind: 'key',
        text: 'For every paper, be able to state three things: the claim, the evidence that supports it, and what the paper does not show.',
      },
    ],
    analogy: {
      text: 'Reading a paper is like getting to know an unfamiliar codebase. You start with the README (abstract), look at the public interface and the example outputs (figures), and open the implementation files (methods) only when you need to know how a particular function really behaves. Nobody reads a repository alphabetically, line by line.',
      breaksDown:
        'You can run code and see whether it does what the README says. You cannot run a paper. The figures are outputs the authors chose to show, the raw data may not be available, and a claim is supported by evidence to some degree rather than passing or failing. Judging that degree is the skill.',
    },
    workedExample: {
      title: 'Walking through the paper that found the C9orf72 repeat expansion',
      blocks: [
        {
          type: 'p',
          text: 'The paper: DeJesus-Hernandez et al. (2011), "Expanded GGGGCC hexanucleotide repeat in noncoding region of C9ORF72 causes chromosome 9p-linked FTD and ALS", Neuron 72(2):245–256. It is free to read through the publisher\'s open archive and PubMed Central. Link: https://doi.org/10.1016/j.neuron.2011.09.011',
        },
        {
          type: 'p',
          text: 'Background you need: [[frontotemporal dementia|ftd]] (FTD) is a dementia that affects behavior and language. [[amyotrophic lateral sclerosis|als]] (ALS) is a disease in which the nerve cells that control muscles die. The two sometimes run in the same family.',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            '**Title and abstract.** The title is the whole claim: a six-letter DNA sequence, GGGGCC, repeated many more times than normal (a [[repeat expansion]]) in a part of the C9ORF72 gene that does not code for protein, causes a form of FTD and ALS. Note the strong verb "causes" and hold it up against the evidence.',
            '**Introduction.** It sets up a known puzzle. Earlier family studies had used [[linkage analysis|linkage]] to place a disease gene for FTD and ALS somewhere on the short arm of chromosome 9 ("9p"), but sequencing the genes in that region had not found the mutation. The final paragraph says what the authors found.',
            '**Results, first part.** How the expansion was found and shown to be real. A repeat marker in the region was inherited in a way that broke the normal rules in an affected family, which suggested an allele the standard test could not amplify. Two lab methods then show the expansion: [[repeat-primed PCR]], which gives a characteristic sawtooth trace, and a [[Southern blot]], which shows that the expanded DNA fragment is far larger than normal.',
            '**Results, second part.** How common it is. The authors test groups of FTD patients, ALS patients and healthy controls. Look for the table that gives carrier frequency in each group, split into familial and sporadic cases.',
            '**Results, third part.** What the expansion does in cells. They look at C9ORF72 RNA levels, and they use a fluorescent probe to show clumps of repeat-containing RNA, called [[RNA foci]], in the nuclei of cells in patient brain and spinal cord tissue.',
            '**Discussion.** The authors propose ways the expansion might cause harm. Read this as hypothesis, not result.',
            '**Methods.** In this journal they come after the discussion. Go there to check how patients were diagnosed and where the controls came from.',
          ],
        },
        {
          type: 'p',
          text: 'Exercise: find the exact numbers yourself. How many repeats do healthy people carry, how large are the expansions, and what fraction of familial cases and of controls carry one? Write down which figure or table each number comes from.',
        },
        {
          type: 'note',
          kind: 'open-question',
          text: 'The paper shows that the expansion tracks with disease in families and is far more common in patients than in controls. It does not show how the expansion kills neurons. Reduced C9orf72 protein, toxic repeat RNA, and abnormal small proteins made from the repeat (described by other groups later) are all still studied, and their relative importance remains unsettled.',
        },
      ],
    },
    checks: [
      {
        id: 'research-1-c1',
        conceptId: 'res.reading-strategy',
        difficulty: 1,
        prompt: 'In the multi-pass strategy, what do you read first?',
        answer: 1,
        choices: [
          {
            text: 'The methods, so that you understand every technique before seeing results',
            explanation:
              'Methods are consulted as needed, to resolve a specific doubt about a result. Reading them first costs a lot of time before you know whether the paper matters to you.',
          },
          {
            text: 'The title, the abstract and the figures with their legends',
            explanation:
              'Correct. The first pass aims to get the main claim and a look at the evidence, which is enough to decide whether to keep reading.',
          },
          {
            text: 'The discussion, because it contains the conclusions',
            explanation:
              'The discussion is the authors\' interpretation. Reading it before the evidence makes you accept their framing before you can judge it.',
          },
          {
            text: 'The full introduction, sentence by sentence, including every cited reference',
            explanation:
              'The introduction is mostly background. On a first pass only its last paragraph, which states what was done, is essential.',
          },
        ],
      },
      {
        id: 'research-1-c2',
        conceptId: 'res.reading-strategy',
        difficulty: 2,
        prompt:
          'You want to know whether a paper\'s control group was matched in age to the patients. Where is the most direct place to look?',
        answer: 3,
        choices: [
          {
            text: 'The abstract',
            explanation: 'Abstracts are short pitches and almost never describe how controls were chosen.',
          },
          {
            text: 'The last paragraph of the introduction',
            explanation: 'That paragraph summarizes what was done and found, without the detail of sample selection.',
          },
          {
            text: 'The discussion',
            explanation:
              'The discussion may mention a limitation, but it interprets rather than documents. The actual description of the samples is elsewhere.',
          },
          {
            text: 'The methods and any sample table in the supplementary material',
            explanation:
              'Correct. Methods describe who was measured and how. Detailed sample tables are often placed in the [[supplementary material]].',
          },
        ],
      },
      {
        id: 'research-1-c3',
        conceptId: 'res.paper-walkthrough',
        difficulty: 2,
        prompt:
          'In the C9orf72 paper, which part of the evidence addresses whether the repeat expansion is found more often in patients than in healthy people?',
        answer: 0,
        choices: [
          {
            text: 'The screening of FTD and ALS patient groups and control groups for the expansion',
            explanation:
              'Correct. Comparing carrier frequency in patients and controls is the evidence that the expansion is associated with disease beyond the original family.',
          },
          {
            text: 'The Southern blot',
            explanation:
              'The [[Southern blot]] shows that an expanded DNA fragment exists and is very large. It does not by itself say how common the expansion is.',
          },
          {
            text: 'The RNA foci seen in patient tissue',
            explanation:
              '[[RNA foci]] show something the expansion does inside cells. They are not a frequency comparison.',
          },
          {
            text: 'The proposals about mechanism in the discussion',
            explanation: 'The discussion offers hypotheses about mechanism. It is interpretation, not frequency data.',
          },
        ],
      },
      {
        id: 'research-1-c4',
        conceptId: 'res.paper-walkthrough',
        difficulty: 2,
        prompt: 'Which statement best describes what the C9orf72 paper does not establish?',
        answer: 2,
        choices: [
          {
            text: 'That the disease gene lies on chromosome 9p',
            explanation:
              'Earlier [[linkage analysis|linkage]] studies had already pointed to 9p, and this paper finds the mutation within that region.',
          },
          {
            text: 'That the repeat is expanded in affected family members',
            explanation: 'This is shown directly, with repeat-primed PCR and Southern blot evidence.',
          },
          {
            text: 'The mechanism by which the expansion leads to the death of neurons',
            explanation:
              'Correct. The paper proposes possibilities, but how the expansion causes disease was not shown and is still debated.',
          },
          {
            text: 'That the expansion sits in a noncoding part of the gene',
            explanation: 'The location of the repeat is established in the paper and stated in its title.',
          },
        ],
      },
    ],
    challenge: [
      {
        id: 'research-1-x1',
        conceptId: 'res.paper-walkthrough',
        difficulty: 3,
        prompt:
          'A paper\'s results show that cells from carriers of a mutation contain RNA clumps in the nucleus and non-carrier cells do not. The discussion says the clumps "likely drive neurodegeneration". How should you record this in your notes?',
        answer: 1,
        choices: [
          {
            text: 'Claim shown: RNA clumps cause neurodegeneration',
            explanation:
              'This copies the discussion\'s interpretation as if it were a result. Nothing described tests whether the clumps cause cell death.',
          },
          {
            text: 'Shown: clumps are present in carrier cells and absent in non-carrier cells. Not shown: that the clumps cause cell death',
            explanation:
              'Correct. The observation is an association between the mutation and the clumps. Causation of cell death would need an experiment that removes or adds the clumps and measures survival.',
          },
          {
            text: 'Nothing shown, because the discussion uses the word "likely"',
            explanation:
              'Hedged wording in the discussion does not cancel the observation in the results. The presence of clumps in carrier cells is real evidence of something.',
          },
          {
            text: 'Shown: the clumps are harmless, since the cells were alive when examined',
            explanation:
              'Being alive at one time point says nothing about long-term harm. This overreads the data in the opposite direction.',
          },
        ],
      },
      {
        id: 'research-1-x2',
        conceptId: 'res.reading-strategy',
        difficulty: 3,
        prompt:
          'You have one hour and twelve papers that might contain a public RNA dataset from FTD brain tissue for your project. Which plan uses the time best?',
        answer: 3,
        choices: [
          {
            text: 'Read the first two papers completely, so that at least those are fully understood',
            explanation:
              'Your question is about data availability, not full understanding. Ten papers would go unexamined.',
          },
          {
            text: 'Read all twelve abstracts and choose the papers whose abstracts sound most convincing',
            explanation:
              'Abstracts rarely say whether data are deposited or which tissue was used in enough detail. Persuasiveness is not your criterion.',
          },
          {
            text: 'Read each discussion, since it summarizes what the dataset means',
            explanation:
              'The discussion interprets the findings. It will not tell you sample numbers, tissue type or where the data live.',
          },
          {
            text: 'For each paper, check the abstract and figures, then jump to the methods and data availability statement for tissue, sample size and accession',
            explanation:
              'Correct. The question you bring decides the order. Here the methods and data availability statement answer it, so you go there right after a quick first pass.',
          },
        ],
      },
    ],
  },

  // ---------------------------------------------------------------------
  // 2. From question to hypothesis to experiment
  // ---------------------------------------------------------------------
  {
    id: 'research-2',
    strand: 'research',
    order: 2,
    tier: 'novice',
    title: 'From question to hypothesis to experiment',
    minutes: 9,
    conceptIds: ['res.hypothesis-design', 'res.experiment-design'],
    summary:
      'Narrow a broad question into a prediction that could fail, then fix the comparison, controls, replicates and analysis before any data exist.',
    body: [
      { type: 'h', text: 'Narrowing the question' },
      {
        type: 'p',
        text: 'Research starts with a question too broad to test, such as "why do neurons die in FTD?". No single experiment answers that. The work is to narrow it until one measurement could come out two ways, and each outcome would tell you something.',
      },
      {
        type: 'p',
        text: 'A [[hypothesis]] is a proposed explanation. It is useful only if it makes a [[falsifiable]] prediction: a specific result that, if you do not see it, counts against the idea. "Lysosomes are involved in FTD" forbids nothing. "Cells lacking progranulin have higher expression of lysosomal genes than matched normal cells" can fail.',
      },
      {
        type: 'list',
        items: [
          'Broad question: why does loss of progranulin cause disease?',
          'Narrower: does loss of progranulin change the lysosome?',
          'Hypothesis: without progranulin, lysosomes work poorly and the cell compensates by making more lysosomal components.',
          'Prediction: a predefined set of lysosomal genes shows higher RNA levels in progranulin-deficient cells than in controls.',
        ],
      },
      { type: 'h', text: 'Variables and controls' },
      {
        type: 'p',
        text: 'The [[independent variable]] is what you change or what differs between groups. The [[dependent variable]] is what you measure. Everything else should be the same in both groups, because any other difference is a [[confounder]]: a rival explanation for your result. If all knockout samples are processed on Monday and all controls on Tuesday, the day is confounded with the genotype.',
      },
      {
        type: 'p',
        text: 'Controls make a result interpretable. A [[negative control]] is a condition where you expect no effect, and it shows what "nothing" looks like in your system. A [[positive control]] is a condition where you know the effect exists, and it shows that your method can detect an effect at all.',
      },
      { type: 'h', text: 'Replicates and sample size' },
      {
        type: 'table',
        head: ['Type', 'What is repeated', 'What it tells you'],
        rows: [
          [
            '[[Biological replicate]]',
            'Independent biological units: different animals, patients, or separately grown cultures',
            'Whether the effect holds across the natural variation in biology',
          ],
          [
            '[[Technical replicate]]',
            'The same biological sample measured again',
            'How noisy the measurement itself is',
          ],
        ],
      },
      {
        type: 'p',
        text: 'Your sample size, n, is the number of biological replicates. More technical replicates never raise n. How many you need depends on how large an effect you want to detect and how variable the samples are. The chance of detecting a real effect of a given size is called [[statistical power]], and an underpowered study is likely to miss real effects and to overestimate the ones it does find. Three per group is a common minimum for cell line RNA experiments. Human tissue varies far more and needs far more.',
      },
      { type: 'h', text: 'Decide the analysis in advance' },
      {
        type: 'p',
        text: 'Before the data arrive, write down the primary comparison, the statistical test, the threshold, and the rule for excluding a sample. If you choose these after looking, you can always find some choice that gives a small p-value. Writing the plan down in public before the study is called [[preregistration]]. A dated file in your repository is a reasonable private version.',
      },
      {
        type: 'note',
        kind: 'caution',
        text: 'A prediction that comes true does not prove the hypothesis. Other explanations may predict the same result. Good designs include a measurement that would distinguish your hypothesis from its nearest rival.',
      },
      {
        type: 'note',
        kind: 'key',
        text: 'Before collecting data, write down the prediction, the comparison, the unit that counts as n, and the analysis. If no result could count against your idea, you do not yet have an experiment.',
      },
    ],
    analogy: {
      text: 'Writing the prediction and analysis first is like test-driven development: you write the assertion before the code, so the code cannot quietly redefine what passing means. Controls play the role of the baseline arm in an A/B test, and a confounder is like shipping two changes in one release and then trying to attribute the change in a metric to one of them.',
      breaksDown:
        'A unit test is deterministic: it passes or fails. A biological measurement is noisy, so a single run decides nothing, and you need replicates and statistics to say how surprising the result is. Also, a passing test confirms the behavior you specified, while a confirmed prediction only fails to rule the hypothesis out.',
    },
    workedExample: {
      title: 'Designing an RNA-seq test of the lysosome hypothesis',
      blocks: [
        {
          type: 'p',
          text: 'Background: [[progranulin]] is a protein made from the GRN gene. People with one non-working copy of GRN make about half the normal amount and are at high risk of FTD. Progranulin is found in the [[lysosome]], the compartment where a cell breaks down and recycles material. [[RNA-seq]] measures how much RNA each gene is producing.',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            '**Prediction.** A fixed list of lysosomal genes, taken from a public gene annotation database before looking at any data, has higher average expression in GRN-deficient cells.',
            '**Independent variable.** GRN status: a human cell line with GRN knocked out, compared with the parent line it was made from. The two lines are genetically identical apart from the edit, which removes a person\'s genetic background as a confounder.',
            '**Dependent variable.** RNA level of each gene, summarized over the lysosomal gene set.',
            '**Controls.** Positive control: GRN RNA and protein must be clearly reduced in the knockout, or the experiment is void. Negative control: a randomly chosen gene set of the same size should show no shift.',
            '**Replicates.** Four separately grown cultures per group, grown and processed in mixed order on the same days. n = 4 per group. Sequencing one library twice would be a technical replicate and would not change n.',
            '**Analysis plan.** Standard differential expression, then one gene set test for the lysosomal list at a 5% [[false discovery rate]]. Exclusion rule: drop a sample only for failed sequencing quality, decided before seeing group labels.',
            '**What counts against the hypothesis.** No shift, or a shift no larger than random gene sets show.',
          ],
        },
        {
          type: 'p',
          text: 'One limit to state up front: a single edited cell line can carry unintended changes. A second, independently made knockout line that shows the same shift would make the result much more convincing.',
        },
      ],
    },
    checks: [
      {
        id: 'research-2-c1',
        conceptId: 'res.hypothesis-design',
        difficulty: 1,
        prompt: 'Which statement is a falsifiable prediction?',
        answer: 2,
        choices: [
          {
            text: 'Lysosomes play some role in neurodegeneration',
            explanation: 'No specific result would contradict this. It is a topic, not a prediction.',
          },
          {
            text: 'Progranulin is an important protein',
            explanation: '"Important" is not measurable, so no outcome could count against the statement.',
          },
          {
            text: 'GRN-knockout cells have higher RNA levels of a predefined set of lysosomal genes than their parent line',
            explanation:
              'Correct. It names the groups, the measurement and the direction, so a result showing no difference would count against it.',
          },
          {
            text: 'Further work may reveal how GRN mutations affect the cell',
            explanation: 'This cannot be wrong whatever happens, which is what makes it useless as a prediction.',
          },
        ],
      },
      {
        id: 'research-2-c2',
        conceptId: 'res.experiment-design',
        difficulty: 1,
        prompt:
          'In an experiment comparing GRN-knockout cells with normal cells by RNA-seq, what is the independent variable?',
        answer: 0,
        choices: [
          {
            text: 'GRN status (knockout or normal)',
            explanation: 'Correct. The [[independent variable]] is the factor that differs between the groups by design.',
          },
          {
            text: 'The RNA level of each gene',
            explanation: 'That is what is measured, which makes it the [[dependent variable]].',
          },
          {
            text: 'The day on which each sample was processed',
            explanation:
              'Processing day should be balanced across groups. If it differs between groups it is a [[confounder]], not the variable under study.',
          },
          {
            text: 'The number of replicates per group',
            explanation: 'The number of replicates is a design choice that affects power. It is not a variable being tested.',
          },
        ],
      },
      {
        id: 'research-2-c3',
        conceptId: 'res.experiment-design',
        difficulty: 2,
        prompt:
          'A lab grows one flask of knockout cells and one flask of control cells, then splits the RNA from each flask into three tubes and sequences all six. What is n per group?',
        answer: 3,
        choices: [
          {
            text: '6, because six libraries were sequenced',
            explanation: 'This counts measurements, not independent biological units, and mixes the two groups together.',
          },
          {
            text: '3, because each group has three sequenced tubes',
            explanation:
              'The three tubes come from one flask, so they are [[technical replicates]]. They measure sequencing noise, not biological variation.',
          },
          {
            text: '2, because there are two flasks in total',
            explanation: 'Two is the total number of flasks. Each group contains only one of them.',
          },
          {
            text: '1, because each group has a single independently grown culture',
            explanation:
              'Correct. n counts [[biological replicates]]. With one culture per group, any difference could be a quirk of that one flask.',
          },
        ],
      },
      {
        id: 'research-2-c4',
        conceptId: 'res.hypothesis-design',
        difficulty: 2,
        prompt: 'Why should the list of lysosomal genes be fixed before looking at the expression data?',
        answer: 1,
        choices: [
          {
            text: 'Because gene lists cannot be edited once sequencing has started',
            explanation: 'Nothing technical prevents editing a list later. The reason is about the validity of the test.',
          },
          {
            text: 'Because choosing the genes after seeing which ones changed would guarantee an apparent effect',
            explanation:
              'Correct. If the data select the gene set, the test is no longer able to fail, and the p-value loses its meaning.',
          },
          {
            text: 'Because a fixed list makes the sequencing run cheaper',
            explanation: 'RNA-seq measures all expressed genes regardless of which ones you plan to analyze.',
          },
          {
            text: 'Because the knockout cells will not grow unless the analysis is planned',
            explanation: 'The analysis plan has no effect on the cells. It protects the interpretation of the result.',
          },
        ],
      },
    ],
    challenge: [
      {
        id: 'research-2-x1',
        conceptId: 'res.experiment-design',
        difficulty: 3,
        prompt:
          'A study prepares all four knockout samples in week 1 and all four control samples in week 2. Lysosomal genes are higher in the knockouts. What is the main problem?',
        answer: 0,
        choices: [
          {
            text: 'Preparation week is perfectly confounded with genotype, so the difference could come from either',
            explanation:
              'Correct. Any change in reagents, handling or cell state between the weeks would produce a group difference. No statistical method can separate the two when they line up exactly.',
          },
          {
            text: 'Four replicates per group is too few for any conclusion',
            explanation:
              'Four is modest but usable for a cell line experiment. The fatal issue is the layout, not the count.',
          },
          {
            text: 'The samples are technical replicates rather than biological replicates',
            explanation:
              'Nothing in the description says the samples came from one culture. The problem described is about timing.',
          },
          {
            text: 'There is no positive control showing that the method detects changes',
            explanation:
              'A [[positive control]] would be good to have, but its absence would not explain a difference between groups the way the week effect can.',
          },
        ],
      },
      {
        id: 'research-2-x2',
        conceptId: 'res.hypothesis-design',
        difficulty: 3,
        prompt:
          'Lysosomal genes turn out to be higher in GRN-knockout cells, as predicted. A colleague points out that any stressed cell raises lysosomal genes. Which added measurement best separates "specific to progranulin loss" from "general stress"?',
        answer: 2,
        choices: [
          {
            text: 'Sequencing the same libraries more deeply',
            explanation:
              'Deeper sequencing gives more precise counts for the same samples. Both explanations predict the same result, so precision does not separate them.',
          },
          {
            text: 'Adding four more knockout cultures',
            explanation:
              'More replicates would strengthen the evidence that the shift is real. They would not tell you why it happens.',
          },
          {
            text: 'A knockout of an unrelated gene made the same way, plus knockout cells with progranulin added back',
            explanation:
              'Correct. If the unrelated knockout shows no shift and restoring progranulin reverses it, general stress from the editing procedure becomes an unlikely explanation.',
          },
          {
            text: 'Testing a second, larger list of lysosomal genes',
            explanation:
              'A larger list tests the same prediction again. Both hypotheses predict that lysosomal genes go up.',
          },
        ],
      },
    ],
  },

  // ---------------------------------------------------------------------
  // 3. Reading figures
  // ---------------------------------------------------------------------
  {
    id: 'research-3',
    strand: 'research',
    order: 3,
    tier: 'novice',
    title: 'Reading figures: volcano, Manhattan and survival plots',
    minutes: 10,
    conceptIds: ['res.volcano-manhattan', 'res.survival-curves'],
    summary:
      'Learn what a point, a tower and a step mean in the three plots you will meet most often in disease genomics papers.',
    body: [
      {
        type: 'p',
        text: 'For any plot, read in this order: the axes and their units, what one mark stands for, then the pattern. The three plots below are schematic and use synthetic data.',
      },
      { type: 'h', text: 'Volcano plot: effect size against significance' },
      {
        type: 'figure',
        figure: 'volcano',
        caption:
          'A volcano plot. Each point is one gene. Horizontal position is the log2 fold change between two groups, and height is −log10 of the adjusted p-value. Dashed lines mark the thresholds, and genes passing both are highlighted as up or down.',
      },
      {
        type: 'p',
        text: 'A [[volcano plot]] summarizes a comparison of two groups across thousands of genes. The x axis is the [[log2 fold change]]: +1 means the level doubled, −1 means it halved, 0 means no change. The y axis is −log10 of the [[adjusted p-value]], so higher means stronger statistical evidence: 2 is 0.01 and 5 is 0.00001.',
      },
      {
        type: 'p',
        text: 'Genes of interest sit in the upper left and upper right corners: large change and strong evidence. A point high in the middle is a tiny change measured very consistently. A point far to the side but low is a large change that the data cannot distinguish from noise. Height is not effect size.',
      },
      { type: 'h', text: 'Manhattan plot: significance along the genome' },
      {
        type: 'figure',
        figure: 'manhattan',
        caption:
          'A Manhattan plot from a genome-wide association study. Each point is one genetic variant, placed by chromosome (1 to 22) and position. Height is −log10 p. The dashed line is genome-wide significance, 5×10⁻⁸. The tallest peak here is on chromosome 10.',
      },
      {
        type: 'p',
        text: 'A [[Manhattan plot]] shows the result of a [[genome-wide association study|gwas]], which tests each of millions of common DNA variants for a difference in frequency between people with and without a trait. Each point is one variant. The x axis is position along the genome, and the y axis is −log10 p. Because so many tests are run, the bar is [[genome-wide significance]], p < 5×10⁻⁸, which is about 7.3 on this axis.',
      },
      {
        type: 'p',
        text: 'Signals appear as towers, not single dots, because nearby variants are inherited together and so are correlated, a property called [[linkage disequilibrium]]. A tower marks a region. It does not tell you which variant in it is causal, or which gene is affected. Tower height depends on sample size and on how common the variant is, as well as on effect size.',
      },
      { type: 'h', text: 'Survival curve: events over time' },
      {
        type: 'figure',
        figure: 'survival',
        caption:
          'Kaplan–Meier curves for carriers and non-carriers of a variant. Each step down is one or more events. Small vertical ticks mark censored participants. The dashed line at 50% is used to read median survival.',
      },
      {
        type: 'p',
        text: 'A [[Kaplan–Meier curve]] shows the estimated fraction of a group that has not yet had an event, over time. The event may be death, but also diagnosis or relapse, so check the axis label. The curve starts at 100% and steps down each time an event occurs.',
      },
      {
        type: 'p',
        text: 'Tick marks show [[censoring]]: a participant whose follow-up ended without the event, because the study closed or they left it. They count as at risk up to that moment and then drop out of the calculation. They are not counted as events. [[Median survival]] is the time at which a curve crosses 50%. If a curve never reaches 50%, the median has not been reached.',
      },
      {
        type: 'p',
        text: 'The [[hazard ratio]] compares the groups\' event rates among those still at risk at each moment. A hazard ratio of 2 means carriers have events at twice the rate. It does not mean they survive half as long.',
      },
      {
        type: 'note',
        kind: 'caution',
        text: 'The right-hand tail of a survival curve rests on the few people still being followed. One event there produces a large step. Do not read much into late separations or crossings without the numbers at risk.',
      },
      {
        type: 'note',
        kind: 'key',
        text: 'Ask what one mark is: a gene (volcano), a variant (Manhattan), an event (survival step). Then ask what each axis measures before interpreting any pattern.',
      },
    ],
    analogy: {
      text: 'A Kaplan–Meier curve is the same object as a user retention curve. Users who signed up last week have not had time to churn at month six, so they are censored: they contribute to the estimate for the days you observed them and no further. A Manhattan plot is like scanning a long log file for anomaly scores, where one real incident lights up a run of adjacent lines.',
      breaksDown:
        'Churned users can come back, while death or disease onset happens once. Product data sets have millions of users, so retention curves are smooth, whereas a clinical curve may rest on a few dozen people and each step is one person. In the log analogy, adjacent lines are correlated because of time, while adjacent variants are correlated because of shared inheritance, which differs between populations.',
    },
    workedExample: {
      title: 'Reading values off each plot',
      blocks: [
        {
          type: 'p',
          text: 'Three readings, with made-up values so you can practice the arithmetic.',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            '**Volcano.** A gene sits at x = 3, y = 4. Fold change is 2³ = 8, so it is eight times higher in the first group. Adjusted p is 10⁻⁴ = 0.0001. A second gene sits at x = 0.2, y = 12. That is 2^0.2 ≈ 1.15, a 15% increase, with overwhelming statistical support. It is the higher point and the smaller effect.',
            '**Manhattan.** The top variant in a tower is at y = 9, so p = 10⁻⁹. The line is at −log10(5×10⁻⁸) ≈ 7.3, so the region passes. A lone point at y = 6 elsewhere does not pass: p = 10⁻⁶ sounds small, but with about a million independent tests you expect roughly one such value by chance.',
            '**Survival.** Follow the dashed 50% line across. Suppose it meets the carrier curve at 6 years and the non-carrier curve at 11 years. Median event-free time is 6 years against 11 years. Suppose the reported hazard ratio is 2.1. That is a statement about rates, and the ratio of the medians (11 ÷ 6 ≈ 1.8) is a different number.',
          ],
        },
        {
          type: 'table',
          head: ['Axis value (−log10 p)', 'p-value'],
          rows: [
            ['1.3', '≈ 0.05'],
            ['2', '0.01'],
            ['7.3', '≈ 5×10⁻⁸'],
            ['10', '10⁻¹⁰'],
          ],
        },
        {
          type: 'p',
          text: 'Now apply the same three steps to the plots above: pick one highlighted point, one tower and one curve, and read off their values.',
        },
      ],
    },
    checks: [
      {
        id: 'research-3-c1',
        conceptId: 'res.volcano-manhattan',
        difficulty: 1,
        prompt: 'On a volcano plot, a gene has a log2 fold change of −2. What does that mean?',
        answer: 1,
        choices: [
          {
            text: 'Its level is 2% lower in the first group',
            explanation: 'The axis is a base-2 logarithm of a ratio, not a percentage.',
          },
          {
            text: 'Its level in the first group is one quarter of its level in the second',
            explanation: 'Correct. 2⁻² = 1/4. Each unit on a [[log2 fold change]] axis is a factor of two.',
          },
          {
            text: 'Its level is half that of the second group',
            explanation: 'Halving is a log2 fold change of −1. A value of −2 is two halvings.',
          },
          {
            text: 'Its p-value is 0.01',
            explanation: 'That reads the x value as if it were on the y axis. Fold change is horizontal, significance is vertical.',
          },
        ],
      },
      {
        id: 'research-3-c2',
        conceptId: 'res.volcano-manhattan',
        difficulty: 2,
        prompt: 'Why do true signals on a Manhattan plot usually appear as towers of many points?',
        answer: 3,
        choices: [
          {
            text: 'Because each variant is tested many times and every test is plotted',
            explanation: 'Each variant is tested once and plotted once.',
          },
          {
            text: 'Because disease genes contain many separate causal mutations stacked together',
            explanation:
              'A tower can arise from a single causal variant. The neighbors rise with it without being causal themselves.',
          },
          {
            text: 'Because the plotting software smooths nearby points upward',
            explanation: 'No smoothing is applied. Each point is the p-value of its own test.',
          },
          {
            text: 'Because variants close together are inherited together, so neighbors of a causal variant are also associated',
            explanation:
              'Correct. This correlation is [[linkage disequilibrium]]. It is also why a tower identifies a region and not a specific variant or gene.',
          },
        ],
      },
      {
        id: 'research-3-c3',
        conceptId: 'res.survival-curves',
        difficulty: 1,
        prompt: 'What does a small tick mark on a Kaplan–Meier curve indicate?',
        answer: 0,
        choices: [
          {
            text: 'A participant whose follow-up ended at that time without the event having occurred',
            explanation:
              'Correct. This is [[censoring]]. The person counts as at risk until that time and is then removed from the calculation.',
          },
          {
            text: 'A participant who had the event at that time',
            explanation: 'Events are shown as steps down in the curve, not as ticks.',
          },
          {
            text: 'A participant who was excluded from the study before it began',
            explanation: 'People excluded before the start never appear in the curve at all.',
          },
          {
            text: 'A time point at which a measurement was taken',
            explanation:
              'The curve is built from event and censoring times for individuals, not from scheduled measurements.',
          },
        ],
      },
      {
        id: 'research-3-c4',
        conceptId: 'res.survival-curves',
        difficulty: 2,
        prompt: 'How do you read median survival from a Kaplan–Meier curve?',
        answer: 2,
        choices: [
          {
            text: 'Take the time halfway along the x axis',
            explanation: 'The midpoint of the follow-up period has no link to when half the group has had the event.',
          },
          {
            text: 'Take the survival percentage at the end of follow-up',
            explanation: 'That is the fraction still event-free at the end, which is a percentage and not a time.',
          },
          {
            text: 'Find where the curve crosses 50% and read the time on the x axis',
            explanation: 'Correct. [[Median survival]] is the time by which half the group is estimated to have had the event.',
          },
          {
            text: 'Average the times of all the steps',
            explanation:
              'Averaging event times ignores censored participants and gives a mean of observed events, which is biased downward.',
          },
        ],
      },
    ],
    challenge: [
      {
        id: 'research-3-x1',
        conceptId: 'res.volcano-manhattan',
        difficulty: 3,
        prompt:
          'Two GWAS of the same disease find a tower at the same place. In study A (20,000 people) its top point is at 8. In study B (400,000 people) it is at 40. What is the most reasonable conclusion?',
        answer: 2,
        choices: [
          {
            text: 'The variant has a five times larger effect in study B\'s population',
            explanation:
              'Tower height is not effect size. A fixed effect yields a much smaller p-value when the sample is twenty times larger.',
          },
          {
            text: 'Study A\'s result is a false positive, because it barely crosses the line',
            explanation: 'It passed genome-wide significance and was found again in an independent, larger study, which supports it.',
          },
          {
            text: 'The effect may well be the same size, and the larger sample gives far stronger evidence for it',
            explanation:
              'Correct. Significance grows with sample size for a fixed effect. To compare effects you need the reported effect sizes, such as odds ratios, not the heights.',
          },
          {
            text: 'Study B has found the causal gene, since its tower is so tall',
            explanation:
              'A taller tower still marks a region of correlated variants. Identifying the causal variant and gene needs further work.',
          },
        ],
      },
      {
        id: 'research-3-x2',
        conceptId: 'res.survival-curves',
        difficulty: 3,
        prompt:
          'A study follows 40 carriers. Eight develop dementia during the study. The other 32 are censored, most of them because the study ended. A summary says "80% of carriers never develop dementia". What is wrong with this?',
        answer: 1,
        choices: [
          {
            text: 'Nothing is wrong: 32 of 40 is 80%',
            explanation:
              'The arithmetic is right but the interpretation is not. The 32 were only observed for a limited time.',
          },
          {
            text: 'Censored participants were event-free only while observed, so their later outcome is unknown',
            explanation:
              'Correct. [[Censoring]] means "no event yet, as far as we followed". The Kaplan–Meier estimate at a given time is what the data support, and it says nothing beyond the end of follow-up.',
          },
          {
            text: 'Censored participants should be counted as having developed dementia',
            explanation:
              'Treating censored people as events overstates risk just as treating them as permanently unaffected understates it.',
          },
          {
            text: 'The study should have removed the censored participants and reported 8 of 8',
            explanation:
              'Dropping censored people throws away the information that they stayed event-free for their observed time, and biases the estimate badly.',
          },
        ],
      },
    ],
  },

  // ---------------------------------------------------------------------
  // 4. Common statistical mistakes
  // ---------------------------------------------------------------------
  {
    id: 'research-4',
    strand: 'research',
    order: 4,
    tier: 'novice',
    title: 'Common statistical mistakes and how to spot them',
    minutes: 9,
    conceptIds: ['res.stat-red-flags', 'res.overinterpretation'],
    summary:
      'A field guide to the errors that appear most often in published results, split into flaws in the analysis and flaws in what is concluded from it.',
    body: [
      {
        type: 'p',
        text: 'These errors are common in published work, including in good journals. Most are not fraud. They come from habits and incentives. They fall into two groups: flaws in how the numbers were produced, and flaws in what is concluded from them.',
      },
      { type: 'h', text: 'Red flags in the analysis' },
      {
        type: 'list',
        items: [
          '**[[Pseudoreplication]].** Counting non-independent measurements as n. If you image 50 neurons from each of 3 mice per group, n is 3, not 150. Cells from one animal share that animal\'s genes, age and handling. Treating them as independent makes the p-value far too small.',
          '**Uncorrected [[multiple comparisons]].** At a threshold of 0.05, one in twenty tests of true nulls comes up "significant" by chance. Run 20 such tests and the chance of at least one false positive is about 64%. Look for the number of tests and for a correction.',
          '**[[p-hacking]] and selective reporting.** Trying several outcomes, subgroups, exclusion rules or tests and reporting the one that worked. Signs: many p-values just under 0.05, outcomes that appear in the methods but not the results, unexplained exclusions.',
          '**[[Double dipping]].** Using the same data to select something and then to test it. Example: pick the 50 genes that differ most between patients and controls, then show that those genes separate patients from controls. They must, because that is how they were chosen.',
          '**Bar charts that hide the data.** A bar with an error bar can come from very different distributions: an even shift, two outliers, or two subgroups. With small n, prefer plots that show every point.',
        ],
      },
      { type: 'h', text: 'Overinterpreting a correct analysis' },
      {
        type: 'list',
        items: [
          '**Significance is not size.** A p-value measures how surprising the data are if there is no effect. It does not measure how big the effect is. With enough samples a 1% change is highly significant. Always find the [[effect size]] and its [[confidence interval]].',
          '**Significant versus not significant.** "The drug worked in females (p = 0.03) but not in males (p = 0.09)" does not show a sex difference. The two effects may be nearly identical. The claim needs a direct test of the difference between the groups, often called an interaction test.',
          '**Correlation and causation.** If people with higher levels of a blood protein have more disease, the protein may cause disease, disease may raise the protein (reverse causation), or a third factor such as age may drive both ([[confounding]]).',
          '**Absence of evidence.** p = 0.4 means the study did not detect an effect. It does not show there is none. A small study can miss large effects. Check the confidence interval: if it includes effects that would matter, the question is still open.',
        ],
      },
      { type: 'h', text: 'Questions to ask of any result' },
      {
        type: 'table',
        head: ['Ask', 'Guards against'],
        rows: [
          ['What is n, and n of what?', 'Pseudoreplication'],
          ['How many tests were run?', 'Multiple comparisons, selective reporting'],
          ['Was the selection made on the same data as the test?', 'Double dipping'],
          ['How big is the effect, with what uncertainty?', 'Significance mistaken for importance'],
          ['Was the difference itself tested?', 'Comparing p-values across groups'],
          ['Can I see the individual points?', 'Hidden distributions'],
        ],
      },
      {
        type: 'note',
        kind: 'caution',
        text: 'A p-value is not the probability that the result is due to chance, and 1 − p is not the probability that the hypothesis is true. It is the probability of data at least this extreme if there were no effect.',
      },
      {
        type: 'note',
        kind: 'key',
        text: 'For every claimed result ask three things: n of what, how many tests, and how big is the effect. Most statistical errors in papers are exposed by one of these.',
      },
    ],
    analogy: {
      text: 'p-hacking is overfitting to the test set. If you tune hyperparameters while watching test accuracy, the final number no longer estimates performance on new data. Double dipping is evaluating a model on its own training data. Pseudoreplication is like splitting frames from one video across train and test sets: the examples look numerous but are not independent.',
      breaksDown:
        'In machine learning you can usually hold out fresh data cheaply and the tuning runs are logged. In biology a new sample may be a patient or months of animal work, so there is often no untouched test set, and the many small analysis choices are made by hand without any record. The leak is harder to see and harder to fix.',
    },
    workedExample: {
      title: 'Find the flaws in this results paragraph',
      blocks: [
        {
          type: 'p',
          text: 'This paragraph is fictional. Read it and list the problems before reading on.',
        },
        {
          type: 'code',
          text: `We treated progranulin-deficient mice with compound X or vehicle
(3 mice per group). Lysosome area was reduced in treated neurons
(n = 150 neurons per group, p = 0.004; Fig. 2A, bars show mean ± SEM).
Of 24 further markers measured, two were also changed (p < 0.05).
The effect on lysosome area was significant in females (p = 0.03)
but not in males (p = 0.09), showing that compound X acts in a
sex-specific manner. Compound X did not alter body weight (p = 0.41),
demonstrating that it is safe. Across treated mice, smaller lysosomes
correlated with better memory scores (r = 0.9), showing that
shrinking lysosomes improves memory.`,
          caption: 'A fictional results paragraph with at least six problems.',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            '**Pseudoreplication.** n is 3 mice per group, not 150 neurons. The p-value of 0.004 is not valid.',
            '**Multiple comparisons.** With 24 markers at 0.05, about one false positive is expected by chance. Two hits with no correction is weak evidence.',
            '**Significant versus not.** p = 0.03 against p = 0.09 does not show a sex difference. Splitting 3 mice per group by sex also leaves one or two animals per cell.',
            '**Absence of evidence.** No detected change in body weight in 3 mice does not demonstrate safety.',
            '**Correlation as causation.** A correlation across 3 treated mice cannot show that lysosome size drives memory. With three points, r = 0.9 is not even statistically convincing.',
            '**Hidden data.** A bar of mean ± SEM over 150 pooled neurons hides both the per-mouse values and the spread.',
          ],
        },
        {
          type: 'p',
          text: 'A fair rewrite would average neurons within each mouse, plot three points per group, correct across the 25 markers, and describe the findings as preliminary.',
        },
      ],
    },
    checks: [
      {
        id: 'research-4-c1',
        conceptId: 'res.stat-red-flags',
        difficulty: 1,
        prompt:
          'A study measures 200 cells from each of 4 treated mice and 4 untreated mice and compares the groups. What is the sample size per group?',
        answer: 3,
        choices: [
          {
            text: '800',
            explanation:
              'This counts cells as independent. Cells from the same mouse share that animal\'s biology and handling, which is [[pseudoreplication]].',
          },
          {
            text: '200',
            explanation: '200 is the number of cells per mouse. It is neither the number of animals nor the total number of cells.',
          },
          {
            text: '8',
            explanation: 'Eight is the total number of mice across both groups. Per group it is half that.',
          },
          {
            text: '4',
            explanation: 'Correct. The treatment was applied to mice, so the mouse is the independent unit and n is 4 per group.',
          },
        ],
      },
      {
        id: 'research-4-c2',
        conceptId: 'res.stat-red-flags',
        difficulty: 2,
        prompt:
          'A paper tests 40 blood proteins for a difference between patients and controls and reports two with p < 0.05, without correction. How should you read this?',
        answer: 0,
        choices: [
          {
            text: 'About two such results are expected by chance alone, so this is weak evidence',
            explanation:
              'Correct. 40 × 0.05 = 2 false positives expected if no protein truly differs. The finding needs correction for [[multiple comparisons]] or replication.',
          },
          {
            text: 'Two proteins are confirmed markers, since each passed the standard threshold',
            explanation: 'The threshold of 0.05 applies to one planned test. Across 40 tests it lets through about two by chance.',
          },
          {
            text: 'The other 38 proteins are proven to be unrelated to the disease',
            explanation: 'A non-significant result does not prove no difference. That is absence of evidence, not evidence of absence.',
          },
          {
            text: 'The result is invalid because more than one protein was measured',
            explanation: 'Measuring many things is fine. The error is in not accounting for the number of tests.',
          },
        ],
      },
      {
        id: 'research-4-c3',
        conceptId: 'res.overinterpretation',
        difficulty: 2,
        prompt:
          'A study of 300,000 people finds that carriers of a variant have fasting glucose 0.3% higher than non-carriers, p = 10⁻¹². Which reading is right?',
        answer: 2,
        choices: [
          {
            text: 'The variant has a very large effect on glucose',
            explanation: 'The tiny p-value reflects the huge sample. The effect itself is 0.3%.',
          },
          {
            text: 'The result is probably a false positive because the effect is small',
            explanation: 'A p-value of 10⁻¹² makes chance a poor explanation. Small effects can be real.',
          },
          {
            text: 'The association is very unlikely to be chance, and the effect is small',
            explanation:
              'Correct. Significance and [[effect size]] are separate questions. Here the evidence is strong and the size is small.',
          },
          {
            text: 'Lowering glucose by 0.3% would prevent diabetes in carriers',
            explanation: 'Nothing in an association of this kind supports a claim about prevention or treatment.',
          },
        ],
      },
      {
        id: 'research-4-c4',
        conceptId: 'res.overinterpretation',
        difficulty: 2,
        prompt:
          'A treatment lowers a marker in young mice (p = 0.02) but the test in old mice gives p = 0.15. The authors conclude that the treatment only works in the young. What is missing?',
        answer: 1,
        choices: [
          {
            text: 'A smaller p-value in the young mice',
            explanation: 'Making one p-value smaller still would not test whether the two age groups differ from each other.',
          },
          {
            text: 'A direct test of whether the effect differs between young and old mice',
            explanation:
              'Correct. One significant and one non-significant result can come from nearly equal effects. The claim of a difference needs its own test.',
          },
          {
            text: 'A correction for testing two age groups, after which the conclusion holds',
            explanation:
              'A multiple-testing correction addresses false positives across tests. It does not turn a comparison of two p-values into a test of a difference.',
          },
          {
            text: 'Nothing: one result is significant and the other is not, so the groups differ',
            explanation: 'This is the error itself. The difference between significant and not significant is not itself significant.',
          },
        ],
      },
    ],
    challenge: [
      {
        id: 'research-4-x1',
        conceptId: 'res.stat-red-flags',
        difficulty: 3,
        prompt:
          'An analyst clusters single cells into groups based on their gene expression, then tests which genes differ between cluster 1 and cluster 2 using the same cells, and reports hundreds of genes with tiny p-values as proof that the clusters are distinct cell types. What is the flaw?',
        answer: 3,
        choices: [
          {
            text: 'Too few cells were used, so the test lacks power',
            explanation: 'Low power would produce too few significant genes, not hundreds. The problem is in the logic.',
          },
          {
            text: 'Cells were treated as replicates, so the only issue is pseudoreplication',
            explanation:
              'Counting cells as n can be a problem in other comparisons, but here the deeper issue is that the groups were defined by the tested data.',
          },
          {
            text: 'Gene expression cannot be compared between clusters',
            explanation: 'Comparing expression between clusters is routine and useful for describing them.',
          },
          {
            text: 'The clusters were defined by expression differences, so testing for expression differences on the same data is circular',
            explanation:
              'Correct. This is [[double dipping]]. Clustering would split even uniform noise into groups that then differ "significantly" on the genes used to split them.',
          },
        ],
      },
      {
        id: 'research-4-x2',
        conceptId: 'res.overinterpretation',
        difficulty: 3,
        prompt:
          'A trial with 12 patients per arm reports that a drug did not slow cognitive decline (p = 0.3). The 95% confidence interval for the effect runs from a 40% slowing to a 15% speeding of decline. What should you conclude?',
        answer: 0,
        choices: [
          {
            text: 'The trial is inconclusive: the data are compatible with a large benefit, no effect, or modest harm',
            explanation:
              'Correct. The [[confidence interval]] is wide and includes effects that would matter. The study was too small to settle the question.',
          },
          {
            text: 'The drug has been shown not to work',
            explanation: 'That treats absence of evidence as evidence of absence. An interval that includes a 40% slowing cannot rule out benefit.',
          },
          {
            text: 'The drug slows decline by 40%',
            explanation: 'Forty percent is one end of the interval. The other end is harm, and the data do not favor either end.',
          },
          {
            text: 'There is a 30% chance that the drug works',
            explanation: 'A p-value is not the probability that a hypothesis is true or false.',
          },
        ],
      },
    ],
  },

  // ---------------------------------------------------------------------
  // 5. How a computational research project runs
  // ---------------------------------------------------------------------
  {
    id: 'research-5',
    strand: 'research',
    order: 5,
    tier: 'novice',
    title: 'How a computational research project runs',
    minutes: 10,
    conceptIds: ['res.project-lifecycle', 'res.data-management'],
    summary:
      'Follow a computational project from question to write-up, and set up the data and code habits that keep the result trustworthy.',
    body: [
      { type: 'h', text: 'The stages' },
      {
        type: 'list',
        ordered: true,
        items: [
          '**Question.** State it narrowly enough that you know which data could answer it.',
          '**Find and obtain data.** Much data is public. [[Gene Expression Omnibus|geo]] (GEO) holds expression datasets that anyone can download. The [[GWAS Catalog]] collects published genetic associations and links to summary statistics. Individual-level human data is under [[controlled access]]: [[dbGaP]] and [[UK Biobank]] require an application that states your research purpose, and approval can take weeks to months. Apply early.',
          '**Understand the metadata.** [[Metadata]] is the table that describes each sample: diagnosis, age, sex, tissue, batch, how it was processed. Read it before any analysis. Check which samples come from the same person and whether disease status lines up with batch.',
          '**[[Quality control]] (QC).** Check each sample and remove or flag failures by rules set in advance. Look for mislabeled samples, for instance recorded sex that disagrees with the sex chromosome data.',
          '**Exploratory analysis.** Plot the data before testing anything. See what the main sources of variation are. Often the largest one is technical.',
          '**Main analysis.** Run the planned comparison with the planned method.',
          '**Sanity checks.** Does a known result reproduce in your data? Does a [[negative control]] analysis, such as the same test with shuffled labels, give nothing? If shuffled labels still give hits, the pipeline is producing them.',
          '**Write-up.** Figures, methods precise enough to repeat, limitations, and shared code.',
        ],
      },
      {
        type: 'p',
        text: 'In practice the stages loop. QC sends you back to the metadata, and a surprising result sends you back to QC.',
      },
      { type: 'h', text: 'Where the time goes' },
      {
        type: 'p',
        text: 'The statistical test at the center of a project is often a few lines of code. Most of the time goes to getting access, decoding metadata, reformatting files, matching sample identifiers, QC, and working out why a result looks odd. Plan for that. A surprisingly strong result should be treated as a possible bug until checked.',
      },
      { type: 'h', text: 'Managing data and code' },
      {
        type: 'list',
        items: [
          '**Raw data is read-only.** Never edit the files you downloaded. Every cleaned or derived file is produced by code from the raw files, so it can be regenerated.',
          '**Version control.** Keep code and small configuration files in git. Keep large data out of the repository and record where it came from and its checksum.',
          '**Environments.** Results can change with tool versions. Pin them with an environment file (conda, for example) or a container, and commit that file.',
          '**Notebooks and pipelines.** A notebook suits exploration and figures. It suits long multi-step processing poorly, because cells can be run out of order and hidden state builds up. Once steps are stable, move them into a [[workflow manager]] such as Snakemake or Nextflow, which runs each step from declared inputs to declared outputs.',
          '**README and [[provenance]].** For every dataset record where it came from, the accession and version, the download date and any filtering. For every figure, record the script and commit that made it.',
        ],
      },
      {
        type: 'code',
        text: `project/
  README.md          question, data sources, how to rerun
  environment.yml    pinned tool versions
  data/raw/          downloaded files, never edited
  data/processed/    generated by code, safe to delete
  workflow/          Snakefile or Nextflow pipeline
  notebooks/         exploration and figures
  results/           tables and plots, regenerated by the workflow`,
        caption: 'A common project layout.',
      },
      {
        type: 'note',
        kind: 'caution',
        text: 'Code that runs without errors is not evidence that the analysis is right. A join on the wrong identifier column or an off-by-one coordinate produces clean output and wrong biology.',
      },
      {
        type: 'note',
        kind: 'key',
        text: 'Someone else, or you in a year, should be able to go from the raw data to every figure by running code, without relying on memory.',
      },
    ],
    analogy: {
      text: 'A workflow manager is a build system. Each rule declares its inputs and outputs, the rules form a directed acyclic graph, and only steps whose inputs changed are rerun, as with Make. Raw data is the source, processed files are build artifacts you can delete, and an environment file is a lockfile.',
      breaksDown:
        'A build has a specification, and tests can tell you the output is correct. An analysis has no oracle: every step can succeed and the conclusion can still be wrong, because the inputs are noisy biological measurements and many steps contain judgment calls, such as a QC threshold, that are scientific decisions and not engineering ones. Many tools also give slightly different results across versions, so a rebuild is not always bit-for-bit identical.',
    },
    workedExample: {
      title: 'A reanalysis project, stage by stage',
      blocks: [
        {
          type: 'p',
          text: 'Question: are lysosomal genes expressed at higher levels in brain tissue from FTD patients with GRN mutations than in tissue from unaffected donors? The dataset and its numbers below are invented for illustration.',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            '**Find data.** A GEO search finds an RNA-seq series from frontal cortex with 16 GRN-mutation cases and 16 controls. The gene count table is open. The raw reads are under controlled access, so you start with the counts.',
            '**Metadata.** The sample table lists diagnosis, age, sex, a measure of RNA quality, and sequencing batch. You cross-tabulate diagnosis against batch.',
            '**QC.** Two samples have very low read counts and are excluded by your preset rule. One sample labeled female shows clear expression of Y-chromosome genes. You flag it as a possible label swap and exclude it.',
            '**Exploration.** A plot of overall sample similarity separates samples mainly by batch. You include batch in the statistical model.',
            '**Main analysis.** The predefined lysosomal gene set is higher in cases.',
            '**Sanity checks.** GRN itself is lower in mutation carriers, as it should be. Shuffling the diagnosis labels 1,000 times produces a shift this large only a handful of times.',
            '**Write-up.** You state the main limit: diseased cortex has lost neurons and gained other cell types, so a change in bulk tissue may reflect a change in cell mixture and not a change inside any cell.',
          ],
        },
        {
          type: 'table',
          head: ['', 'Batch 1', 'Batch 2'],
          rows: [
            ['Cases', '9', '7'],
            ['Controls', '7', '9'],
          ],
        },
        {
          type: 'p',
          text: 'The cross-tabulation above is what you hope to see: both groups appear in both batches, so batch can be adjusted for. If it read 16, 0, 0, 16, batch and diagnosis would be inseparable and this dataset could not answer the question.',
        },
      ],
    },
    checks: [
      {
        id: 'research-5-c1',
        conceptId: 'res.project-lifecycle',
        difficulty: 1,
        prompt: 'After downloading a dataset, what should you do before running any analysis?',
        answer: 2,
        choices: [
          {
            text: 'Run the main statistical test, to see whether the project is worth continuing',
            explanation:
              'Testing first means any batch problem, label error or failed sample feeds straight into the result, and it tempts you to adjust QC until the result looks good.',
          },
          {
            text: 'Write the introduction of the paper',
            explanation: 'Writing comes after you know what the data can support.',
          },
          {
            text: 'Read the metadata and run quality control on the samples',
            explanation:
              'Correct. The [[metadata]] tells you what each sample is and how the groups relate to batches, and [[quality control]] catches failed or mislabeled samples.',
          },
          {
            text: 'Delete the samples that look unusual',
            explanation: 'Samples are removed by rules set in advance, with a record, and never by editing raw data.',
          },
        ],
      },
      {
        id: 'research-5-c2',
        conceptId: 'res.project-lifecycle',
        difficulty: 2,
        prompt:
          'You rerun your differential expression analysis after randomly shuffling the case and control labels, and it still reports hundreds of significant genes. What does this indicate?',
        answer: 0,
        choices: [
          {
            text: 'Something in the pipeline produces false positives, so the real result cannot be trusted yet',
            explanation:
              'Correct. Shuffled labels are a [[negative control]]: there is no true signal, so hits there expose a problem in the method or the data structure.',
          },
          {
            text: 'The biological signal is so strong that it survives shuffling',
            explanation: 'Shuffling destroys the link between labels and biology. No true signal can survive it.',
          },
          {
            text: 'The shuffle was not random enough and should be repeated until it gives no hits',
            explanation: 'Repeating a check until it passes defeats the purpose of the check.',
          },
          {
            text: 'The dataset has too few samples to shuffle',
            explanation: 'Small samples limit how many distinct shuffles exist, but they do not explain hundreds of false hits.',
          },
        ],
      },
      {
        id: 'research-5-c3',
        conceptId: 'res.data-management',
        difficulty: 1,
        prompt: 'You find a typo in a sample name in a downloaded raw data file. What is the right way to handle it?',
        answer: 3,
        choices: [
          {
            text: 'Open the raw file and fix the name by hand',
            explanation:
              'A manual edit leaves no record. Nobody, including you, can later tell that the file differs from what was downloaded.',
          },
          {
            text: 'Fix it in a copy of the raw file and delete the original',
            explanation: 'This still loses the original and leaves the change undocumented.',
          },
          {
            text: 'Leave it and remember to account for it during analysis',
            explanation: 'Memory is not a record. The correction would be invisible to anyone rerunning the work.',
          },
          {
            text: 'Leave the raw file untouched and apply the correction in a script that writes a processed file',
            explanation:
              'Correct. The raw data stays as downloaded, and the fix is visible, versioned and repeatable, which preserves [[provenance]].',
          },
        ],
      },
      {
        id: 'research-5-c4',
        conceptId: 'res.data-management',
        difficulty: 2,
        prompt: 'Why move a stable multi-step analysis out of a notebook and into a workflow manager such as Snakemake or Nextflow?',
        answer: 1,
        choices: [
          {
            text: 'Because notebooks cannot produce plots of publication quality',
            explanation: 'Notebooks are well suited to plots and exploration. That is where they are strongest.',
          },
          {
            text: 'Because each step then runs from declared inputs to declared outputs, with no hidden state or dependence on execution order',
            explanation:
              'Correct. A [[workflow manager]] makes the dependency structure explicit and reruns only what is out of date, which notebooks cannot guarantee.',
          },
          {
            text: 'Because a workflow manager checks that the statistics are correct',
            explanation: 'It checks that files exist and steps completed. It knows nothing about whether the analysis is right.',
          },
          {
            text: 'Because workflow managers remove the need to record software versions',
            explanation: 'Tool versions still need to be pinned in an environment file or container, whether or not you use a workflow manager.',
          },
        ],
      },
    ],
    challenge: [
      {
        id: 'research-5-x1',
        conceptId: 'res.project-lifecycle',
        difficulty: 3,
        prompt:
          'In a public dataset, all 20 patient samples were sequenced at one center and all 20 control samples at another. Exploratory plots show the samples split cleanly into two groups. What is the right conclusion?',
        answer: 1,
        choices: [
          {
            text: 'The disease has a very strong effect on gene expression',
            explanation:
              'The split matches the sequencing center exactly as well as it matches the disease, so the data cannot tell these apart.',
          },
          {
            text: 'Disease and sequencing center are fully confounded, so this dataset cannot separate disease effects from technical effects',
            explanation:
              'Correct. Because each center holds only one group, no model can estimate the center effect separately. You need a dataset in which both groups appear in each batch.',
          },
          {
            text: 'Adding sequencing center to the statistical model will fix the problem',
            explanation:
              'Adjustment works only when groups overlap across batches. Here center and disease carry the same information, so the model cannot separate them.',
          },
          {
            text: 'The control samples failed quality control and should be replaced',
            explanation: 'Nothing indicates that either set failed QC. The problem is the study layout.',
          },
        ],
      },
      {
        id: 'research-5-x2',
        conceptId: 'res.data-management',
        difficulty: 3,
        prompt:
          'Six months after submitting a paper, a reviewer asks you to regenerate Figure 3 with one extra sample excluded. Your rerun gives slightly different numbers for the unchanged samples too. Which practice would most directly have prevented this?',
        answer: 2,
        choices: [
          {
            text: 'Keeping the final figures in the git repository',
            explanation: 'Stored images show what was produced. They do not let you reproduce the computation behind them.',
          },
          {
            text: 'Running the analysis in a notebook so that outputs are saved next to the code',
            explanation: 'Saved outputs do not pin the software that produced them, and notebook state can hide the order in which cells were run.',
          },
          {
            text: 'Pinning the versions of all tools in a committed environment file or container',
            explanation:
              'Correct. Unexplained numerical drift after months usually comes from updated software. A pinned environment recreates the original versions.',
          },
          {
            text: 'Using more biological replicates',
            explanation: 'More replicates improve the science. They have no bearing on whether the same code gives the same numbers twice.',
          },
        ],
      },
    ],
  },
];
