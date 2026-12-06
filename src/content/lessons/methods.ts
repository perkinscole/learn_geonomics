import type { Lesson } from '../types';

export const methodsLessons: Lesson[] = [
  // ------------------------------------------------------------------ 1
  {
    id: 'methods-1',
    strand: 'methods',
    order: 1,
    tier: 'novice',
    title: 'The scientific method in practice',
    minutes: 7,
    conceptIds: ['met.scientific-method', 'met.hypothesis'],
    summary:
      'Science runs as a repeated loop of observation, hypothesis, prediction, test and revision, and it only works when the hypothesis could be shown wrong.',
    body: [
      { type: 'h', text: 'A loop, not a checklist' },
      {
        type: 'p',
        text: 'Textbooks draw the scientific method as a straight line. In a working lab it is a loop that runs many times, and most passes end with "that was not it".',
      },
      {
        type: 'list',
        ordered: true,
        items: [
          '**Observe.** Notice a pattern worth explaining, in your own data or in published work.',
          '**Propose a [[hypothesis]].** State a specific explanation for the pattern.',
          '**Derive a [[prediction]].** Work out what you should see in one particular experiment if the hypothesis is true, and what you should see if it is false.',
          '**Test.** Run the experiment or analysis, with the design fixed in advance.',
          '**Revise.** Keep, narrow or discard the hypothesis, then go round again.',
        ],
      },
      {
        type: 'p',
        text: 'The loop is run by a community, not by one person. Other groups try to break your explanation using different methods, and a claim earns trust by surviving those attempts.',
      },
      { type: 'h', text: 'What makes a hypothesis testable' },
      {
        type: 'p',
        text: 'A useful hypothesis is [[falsifiable]]: some result that you could realistically obtain would show it to be wrong. Compare two statements about [[progranulin]], a protein whose shortage causes one inherited form of frontotemporal dementia (FTD), a disease in which neurons in the front and sides of the brain die.',
      },
      {
        type: 'table',
        head: ['Statement', 'Testable?', 'Why'],
        rows: [
          ['Progranulin is important for brain health', 'No', 'No measurement could contradict it. "Important" is not defined.'],
          [
            'Neurons carrying a disease-causing GRN [[variant]] release less progranulin into their culture liquid than neurons without it',
            'Yes',
            'It names what to measure, in what, and in which direction. Equal levels would contradict it.',
          ],
        ],
      },
      {
        type: 'p',
        text: 'Vague claims are safe and useless. Specific claims are risky, and the risk is what makes them informative.',
      },
      { type: 'h', text: 'Hypothesis, prediction and null' },
      {
        type: 'p',
        text: 'These three are easy to blur. The hypothesis is the explanation. The prediction is its concrete, measurable consequence in one experiment. The [[null hypothesis]] is the default statement that there is no effect or no difference, and it is what a statistical test actually examines: you ask how surprising your data would be if the null were true.',
      },
      {
        type: 'p',
        text: 'One hypothesis yields many predictions. Testing several different predictions is stronger than testing one prediction many times, because each test has different weaknesses.',
      },
      { type: 'h', text: 'Exploring versus confirming' },
      {
        type: 'p',
        text: 'Not every study starts with a hypothesis. Exploratory work, such as measuring the activity of every gene in diseased and healthy tissue, scans widely to generate hypotheses. Confirmatory work tests a hypothesis that was stated beforehand. Both are legitimate. The mistake is to present a pattern found by exploring as if it had been predicted.',
      },
      {
        type: 'note',
        kind: 'caution',
        text: 'Experiments do not prove a hypothesis true. A result can match the prediction for reasons that have nothing to do with your explanation. Evidence rules explanations out and makes the survivors more credible.',
      },
      {
        type: 'note',
        kind: 'key',
        text: 'Before running an experiment, write down which result would make you abandon the hypothesis. If no result would, it is not yet a hypothesis.',
      },
    ],
    analogy: {
      text: 'This is the loop you already run when debugging. You observe a failure, guess a cause ("the cache returns stale entries after a restart"), predict what a specific log line or breakpoint will show if the guess is right, check, and revise. A good bug hypothesis, like a good scientific one, tells you exactly which observation would kill it.',
      breaksDown:
        'A program is deterministic enough that one clean reproduction can settle the matter, and you can read the source. Living systems are noisy, so a single run tells you little and you need repeated measurements and statistics. There is also no source code to read: you can only infer the mechanism from outside, so a biological explanation stays provisional in a way a located bug does not.',
    },
    workedExample: {
      title: 'From observation to prediction: TCF7L2 and type 2 diabetes',
      blocks: [
        {
          type: 'p',
          text: 'Type 2 diabetes is a condition of persistently high blood sugar. [[Insulin]] is the hormone that lowers blood sugar, and it is made by [[beta cells|beta-cell]] in the pancreas.',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            '**Observation.** In large genetic studies, people carrying a particular common variant in the gene TCF7L2 develop type 2 diabetes more often than non-carriers.',
            '**Hypothesis.** The variant reduces how much insulin beta cells release when blood sugar rises.',
            '**Prediction.** Give a standard sugar drink to carriers and non-carriers of similar age and body weight, none of whom has diabetes. Thirty minutes later, carriers will have lower blood insulin on average.',
            '**Null hypothesis.** Average insulin is the same in the two groups.',
            '**What would count against it.** A large, well-run study in which both groups show the same insulin response.',
          ],
        },
        {
          type: 'p',
          text: 'A rival hypothesis is that the variant makes muscle and liver respond less to insulin. That predicts normal or raised insulin in carriers. The experiment is worth running because the two explanations disagree about its outcome.',
        },
        {
          type: 'note',
          kind: 'open-question',
          text: 'Studies of this kind have generally linked the TCF7L2 risk variant to weaker insulin release, but the molecular steps between the variant and the beta cell are still not fully worked out.',
        },
      ],
    },
    checks: [
      {
        id: 'methods-1-c1',
        conceptId: 'met.scientific-method',
        difficulty: 1,
        prompt: 'A well-designed experiment gives a result that contradicts the prediction. What is the usual next step in the scientific loop?',
        answer: 2,
        choices: [
          {
            text: 'Repeat the identical experiment until it matches the prediction',
            explanation: 'Repeating to check for a technical error is reasonable, but repeating until you get the answer you wanted selects for flukes.',
          },
          {
            text: 'Set the result aside, because negative results carry no information',
            explanation: 'A failed prediction is highly informative. It is the main way explanations get ruled out.',
          },
          {
            text: 'Revise or discard the hypothesis and derive a new prediction to test',
            explanation: 'Correct. The loop continues: the hypothesis is narrowed, replaced or dropped, and the new version is tested.',
          },
          {
            text: 'Conclude that the scientific method does not apply to this question',
            explanation: 'A contradicted prediction is the method working as intended, not a sign that it has failed.',
          },
        ],
      },
      {
        id: 'methods-1-c2',
        conceptId: 'met.hypothesis',
        difficulty: 1,
        prompt: 'Which of these is a testable hypothesis?',
        answer: 0,
        choices: [
          {
            text: 'Adults with type 2 diabetes who take drug X for 12 weeks will have lower fasting blood sugar than those given an inactive pill',
            explanation: 'Correct. It names the group, the treatment, the measurement and the direction, so a specific result (no difference) would contradict it.',
          },
          {
            text: 'Insulin is central to human metabolism',
            explanation: 'This is true as background, but "central" is undefined and no single observation could contradict it.',
          },
          {
            text: 'Drug X may or may not affect blood sugar, depending on circumstances',
            explanation: 'This statement is compatible with every possible result, so it can never be shown wrong.',
          },
          {
            text: 'Diet probably matters for diabetes in some people',
            explanation: 'It does not say which diet, which people, or what would be measured, so nothing could count against it.',
          },
        ],
      },
      {
        id: 'methods-1-c3',
        conceptId: 'met.hypothesis',
        difficulty: 2,
        prompt: 'A lab compares progranulin release from neurons with and without a GRN variant, expecting the variant neurons to release less. What is the null hypothesis?',
        answer: 3,
        choices: [
          {
            text: 'Neurons with the variant release less progranulin',
            explanation: 'That is the prediction the researchers hope to support. The null is the no-difference statement it is compared against.',
          },
          {
            text: 'GRN variants cause frontotemporal dementia',
            explanation: 'That is broad background knowledge motivating the study, not the statement this experiment tests statistically.',
          },
          {
            text: 'The measurement will fail for technical reasons',
            explanation: 'A [[null hypothesis]] is about there being no effect in the system studied. Technical failure is handled by controls, not by the null.',
          },
          {
            text: 'Neurons with and without the variant release the same amount of progranulin',
            explanation: 'Correct. The null hypothesis states that there is no difference between the groups, and the statistical test asks how surprising the data would be if that were so.',
          },
        ],
      },
      {
        id: 'methods-1-c4',
        conceptId: 'met.scientific-method',
        difficulty: 2,
        prompt: 'A team measures the activity of 20,000 genes in FTD and healthy brain tissue with no prior hypothesis. Gene Z stands out, and the paper is written as if they set out to test gene Z. What is the problem?',
        answer: 1,
        choices: [
          {
            text: 'Studies without a prior hypothesis are not legitimate science',
            explanation: 'Exploratory work is a normal and valuable way to generate hypotheses. The issue is how the result was presented.',
          },
          {
            text: 'An exploratory finding is being presented as a confirmed prediction, when it still needs testing in new data',
            explanation: 'Correct. When 20,000 genes are scanned, some will stand out by chance. Gene Z is now a hypothesis, and confirming it needs an independent test.',
          },
          {
            text: 'Measuring many genes at once makes every individual measurement invalid',
            explanation: 'The measurements can be accurate. The risk is in interpreting the most extreme one as if it were the only one examined.',
          },
          {
            text: 'Healthy tissue should not have been included',
            explanation: 'Healthy tissue is the comparison that makes the disease data interpretable. Removing it would make things worse.',
          },
        ],
      },
    ],
    challenge: [
      {
        id: 'methods-1-x1',
        conceptId: 'met.hypothesis',
        difficulty: 3,
        prompt: 'Hypothesis A: a diabetes risk variant lowers insulin release from beta cells. Hypothesis B: the variant makes tissues respond less to insulin. In a large study, carriers have clearly higher blood insulin than non-carriers after a sugar drink. What is the best reading?',
        answer: 1,
        choices: [
          {
            text: 'The result supports A, because any difference between carriers and non-carriers shows the variant matters',
            explanation: 'A predicted lower insulin specifically. A difference in the opposite direction contradicts A, even though it shows the variant does something.',
          },
          {
            text: 'The result counts against A and is consistent with B, though other explanations for raised insulin remain possible',
            explanation: 'Correct. A predicted lower insulin and was contradicted. B predicted normal or raised insulin and survived this test, which makes it more credible without proving it.',
          },
          {
            text: 'The result proves B',
            explanation: 'Agreement with a prediction does not prove the explanation behind it. Something else could raise insulin in carriers.',
          },
          {
            text: 'The result is uninformative, because the two hypotheses were about different tissues',
            explanation: 'The experiment was informative precisely because the two hypotheses predicted different insulin levels.',
          },
        ],
      },
      {
        id: 'methods-1-x2',
        conceptId: 'met.scientific-method',
        difficulty: 3,
        prompt: 'A researcher plans a mouse study and says: "If treated mice improve, the drug works. If they do not, the dose or the timing must have been wrong." What is the main flaw in this plan?',
        answer: 0,
        choices: [
          {
            text: 'No outcome can count against the drug, so the plan should fix the dose, timing and success criterion in advance',
            explanation: 'Correct. Both outcomes are read as compatible with "the drug works", so the claim is not [[falsifiable]] as stated. Committing in advance to what counts as failure fixes this.',
          },
          {
            text: 'The plan uses mice, and animal studies cannot test hypotheses',
            explanation: 'Animal studies can test hypotheses well. The flaw here is in the logic, not the choice of organism.',
          },
          {
            text: 'The null hypothesis should have been that the drug works',
            explanation: 'The null is conventionally the no-effect statement. Swapping it would not stop the researcher from explaining away a failure.',
          },
          {
            text: 'The only flaw is that the number of mice was not stated',
            explanation: 'Sample size matters, but even with many mice, a plan that explains away every negative result cannot test the claim.',
          },
        ],
      },
    ],
  },

  // ------------------------------------------------------------------ 2
  {
    id: 'methods-2',
    strand: 'methods',
    order: 2,
    tier: 'novice',
    title: 'Controls, randomization and blinding',
    minutes: 8,
    conceptIds: ['met.controls', 'met.bias-reduction'],
    summary:
      'Controls rule out alternative explanations for a result, while randomization and blinding stop hidden differences and expectations from creating one.',
    body: [
      { type: 'h', text: 'Why one measurement means nothing' },
      {
        type: 'p',
        text: 'Suppose you add a compound to cells and the level of a protein rises. The compound might have done that. So might the liquid it was dissolved in, the extra handling, the position of the dish in the incubator, or a faulty measuring kit. A control is an extra condition, run alongside, that differs from the test condition in one known way. Each control removes one alternative explanation.',
      },
      { type: 'h', text: 'Three kinds of control' },
      {
        type: 'table',
        head: ['Control', 'What it is', 'Question it answers'],
        rows: [
          ['[[Negative control]]', 'A condition where no effect is expected, such as untreated cells', 'What does the readout look like when nothing is happening?'],
          ['[[Vehicle control]]', 'Cells given only the solvent that the compound is dissolved in, at the same amount', 'Is the effect from the compound or from its solvent?'],
          ['[[Positive control]]', 'A condition already known to produce the effect', 'Could this experiment have detected an effect at all?'],
        ],
      },
      {
        type: 'p',
        text: 'The vehicle control is a stricter negative control. Many compounds do not dissolve in water, so they are dissolved in a solvent such as DMSO, which can itself change how cells behave.',
      },
      {
        type: 'p',
        text: 'The positive control matters most when the result is "no effect". Without it you cannot tell a true negative from a broken [[assay]], the lab word for a measurement procedure. Each condition is also run as several [[replicates|replicate]], so you can see how much the readout varies when nothing is changed.',
      },
      { type: 'h', text: 'Randomization' },
      {
        type: 'p',
        text: 'Experimental units, whether mice, patients or wells in a culture plate, differ in ways you cannot see. If you choose which ones get the treatment, your choices can line up with those differences. Picking the liveliest mice for the drug group is the classic case. [[Randomization]] hands the choice to a random number generator, so hidden differences are spread across groups by chance and not by a pattern. A hidden difference that tracks both the treatment and the outcome is called a [[confounder]].',
      },
      { type: 'h', text: 'Blinding' },
      {
        type: 'p',
        text: '[[Blinding]] means the people measuring outcomes do not know which sample belongs to which group. It matters wherever judgment enters: counting cells under a microscope, scoring how a mouse moves, deciding which data points are "outliers". In human trials the participants are usually blinded too, using a [[placebo]], because expecting to improve changes what people report.',
      },
      {
        type: 'note',
        kind: 'caution',
        text: 'Controls must be run at the same time, on the same batch of cells, with the same reagents as the test condition. A control from last month is a different experiment.',
      },
      {
        type: 'note',
        kind: 'key',
        text: 'For every result, ask what else could have produced it, then check whether a control rules that out. A negative result without a working positive control cannot be interpreted.',
      },
    ],
    analogy: {
      text: 'A negative control is the baseline arm of an A/B test: without it, a metric of 4.2% means nothing. A positive control is a test of the test harness: you plant a known bug and confirm the suite goes red. If the suite stays green with the bug planted, a green run on your real change tells you nothing. Randomization is the reason A/B buckets are assigned by hash and not by letting engineers pick the users.',
      breaksDown:
        'In software the two arms can run the identical binary with exactly one flag changed, and you can know that is the only difference. Two dishes of cells or two mice are never identical, so one control comparison is not enough: you need replicates, randomization and statistics to see the effect through the variation. Controls also only cover the alternative explanations someone thought of.',
    },
    workedExample: {
      title: 'Does compound X raise progranulin?',
      blocks: [
        {
          type: 'p',
          text: 'A lab is looking for a compound that raises progranulin, for the form of FTD caused by having too little of it. They grow cells in a 96-well plate (a plastic tray of 96 small wells), treat them for 24 hours, then measure progranulin in the liquid by [[ELISA]], an assay in which [[antibodies|antibody]] capture one specific protein and produce a color whose intensity reflects the amount. The numbers are invented.',
        },
        {
          type: 'table',
          head: ['Condition', 'Progranulin (ng/mL, mean of 6 wells)'],
          rows: [
            ['Liquid with no cells (blank)', '0.2'],
            ['Untreated cells', '10.0'],
            ['DMSO only (vehicle)', '12.9'],
            ['Compound X in DMSO', '13.1'],
            ['Treatment known to raise progranulin (positive control)', '24.0'],
          ],
        },
        {
          type: 'list',
          ordered: true,
          items: [
            'Blank ≈ 0: the kit is not producing signal from the liquid itself.',
            'Positive control reads 2.4× untreated: the assay can detect a rise.',
            'Compound X versus untreated: +31%. This looks like a hit.',
            'Compound X versus vehicle: 13.1 versus 12.9, about +2%. Almost all of the rise comes from the DMSO.',
          ],
        },
        {
          type: 'p',
          text: 'Two further precautions: conditions were assigned to wells at random, because wells at the edge of a plate lose water faster, and the person running the ELISA worked from coded labels.',
        },
      ],
    },
    checks: [
      {
        id: 'methods-2-c1',
        conceptId: 'met.controls',
        difficulty: 1,
        prompt: 'What is the purpose of a positive control?',
        answer: 1,
        choices: [
          {
            text: 'To show what the readout looks like when nothing is happening',
            explanation: 'That is the job of a [[negative control]]. A positive control is a condition where an effect is known to occur.',
          },
          {
            text: 'To show that the experiment is capable of detecting an effect when one is present',
            explanation: 'Correct. If a treatment known to work gives no signal, the assay is broken and other negative results cannot be trusted.',
          },
          {
            text: 'To increase the number of samples so the statistics are stronger',
            explanation: 'Controls are separate conditions, not extra samples of the test condition. More samples of the test condition are replicates.',
          },
          {
            text: 'To prove that the treatment being tested has a positive effect',
            explanation: '"Positive" refers to a known effect in the control condition, not to a favorable outcome for the thing under test.',
          },
        ],
      },
      {
        id: 'methods-2-c2',
        conceptId: 'met.controls',
        difficulty: 1,
        prompt: 'A compound is dissolved in ethanol before being added to cells. Which condition is the vehicle control?',
        answer: 3,
        choices: [
          {
            text: 'Cells that receive nothing at all',
            explanation: 'Untreated cells are a useful negative control, but they do not reveal whether ethanol itself changes the readout.',
          },
          {
            text: 'Cells given a double dose of the compound in ethanol',
            explanation: 'That tests dose, and it changes both the compound and the ethanol at once.',
          },
          {
            text: 'Cells given the compound dissolved in water instead',
            explanation: 'This changes the solvent while keeping the compound, which is the opposite of what a vehicle control isolates.',
          },
          {
            text: 'Cells given the same amount of ethanol with no compound',
            explanation: 'Correct. The [[vehicle control]] contains everything except the compound, so any difference from it can be attributed to the compound.',
          },
        ],
      },
      {
        id: 'methods-2-c3',
        conceptId: 'met.bias-reduction',
        difficulty: 2,
        prompt: 'A researcher gives the drug to the first ten mice she catches from a cage and uses the remaining ten as the untreated group. Why is this a problem?',
        answer: 0,
        choices: [
          {
            text: 'Mice that are easier to catch may differ systematically, for example by being slower or sicker, and that difference is now tied to treatment',
            explanation: 'Correct. Ease of capture becomes a possible [[confounder]]. Assigning mice by random number breaks the link between hidden traits and treatment.',
          },
          {
            text: 'Ten mice per group is always too few',
            explanation: 'Whether ten is enough depends on the effect size and variability. The flaw described is in how mice were assigned, not how many.',
          },
          {
            text: 'The untreated group makes the experiment unblinded',
            explanation: 'Having an untreated group is necessary. Blinding concerns who knows the group labels during measurement, which is a separate issue.',
          },
          {
            text: 'All twenty mice came from the same cage',
            explanation: 'Sharing a cage is not the flaw here. The issue is that the order of capture, not chance, decided who was treated.',
          },
        ],
      },
      {
        id: 'methods-2-c4',
        conceptId: 'met.bias-reduction',
        difficulty: 2,
        prompt: 'In which task does blinding the experimenter protect the result most directly?',
        answer: 2,
        choices: [
          {
            text: 'Using a random number generator to assign mice to groups',
            explanation: 'That is [[randomization]]. It deals with hidden differences between subjects, not with the expectations of the person measuring.',
          },
          {
            text: 'Dissolving the compound in its solvent',
            explanation: 'Preparation needs care, but there is no judgment about outcomes at this step for expectations to influence.',
          },
          {
            text: 'Counting surviving neurons by eye in microscope images',
            explanation: 'Correct. Deciding what counts as a surviving neuron involves judgment, and knowing which images are from treated cells can shift that judgment without the counter noticing.',
          },
          {
            text: 'Choosing how many replicate wells to include before the experiment starts',
            explanation: 'This is decided before any outcome exists, so knowledge of group labels cannot bias a measurement here.',
          },
        ],
      },
    ],
    challenge: [
      {
        id: 'methods-2-x1',
        conceptId: 'met.controls',
        difficulty: 3,
        prompt: 'An assay for tau protein gives these readings (arbitrary units): untreated cells 100, vehicle only 101, drug in vehicle 99, positive control 102. The positive control is a treatment that normally doubles the reading. What should the team conclude?',
        answer: 2,
        choices: [
          {
            text: 'The drug has no effect on tau',
            explanation: 'That would be the conclusion only if the assay had shown it can detect a change. Here it did not.',
          },
          {
            text: 'The vehicle is harmless, so the drug must be harmless too',
            explanation: 'The vehicle reading cannot be trusted any more than the others in a run where the assay failed to respond.',
          },
          {
            text: 'Nothing about the drug: the assay failed to detect a known effect, so the run cannot be interpreted',
            explanation: 'Correct. The [[positive control]] should have read about 200. Since it did not, a flat reading for the drug could mean no effect or a broken assay, and the run must be repeated.',
          },
          {
            text: 'The treatment used as the positive control has been shown not to work',
            explanation: 'One failed run is far more likely to reflect a technical problem, such as a degraded reagent, than to overturn an established effect.',
          },
        ],
      },
      {
        id: 'methods-2-x2',
        conceptId: 'met.bias-reduction',
        difficulty: 3,
        prompt: 'In a mouse study, all treated mice are housed on rack A near the door and all untreated mice on rack B. The researcher who gave the injections also scores how well each mouse moves. Treated mice score better. Which assessment is most accurate?',
        answer: 3,
        choices: [
          {
            text: 'The design is sound as long as the number of mice is large',
            explanation: 'More mice make a biased comparison more precise, not less biased. The rack and the scorer would still favor one group.',
          },
          {
            text: 'Blinding the scorer would fix the study, since rack effects average out',
            explanation: 'Rack effects cannot average out when every treated mouse is on one rack. Blinding fixes only the scoring problem.',
          },
          {
            text: 'The only missing element is a positive control',
            explanation: 'A positive control checks that the scoring can detect improvement. It does not address housing or the expectations of the scorer.',
          },
          {
            text: 'Housing is a confounder because it was not randomized, and the scoring is open to expectation because it was not blinded',
            explanation: 'Correct. Noise, light or temperature on rack A could explain the difference, and a scorer who knows the groups can shift subjective scores. Both [[randomization]] of housing and [[blinding]] of scoring are needed.',
          },
        ],
      },
    ],
  },

  // ------------------------------------------------------------------ 3
  {
    id: 'methods-3',
    strand: 'methods',
    order: 3,
    tier: 'developing',
    title: 'Anatomy of a paper and peer review',
    minutes: 8,
    conceptIds: ['met.paper-anatomy', 'met.peer-review'],
    summary:
      'Each section of a research paper has a distinct job, and peer review is a useful filter on papers that does not certify them as correct.',
    body: [
      { type: 'h', text: 'A fixed layout with a purpose' },
      {
        type: 'p',
        text: 'Most research papers in biology follow the same layout, often called IMRaD: introduction, methods, results and discussion. Knowing what each part is for tells you where to look and how much weight to give what you find there.',
      },
      {
        type: 'table',
        head: ['Section', 'Job', 'Read it for'],
        rows: [
          ['[[Abstract]]', 'A summary of a few hundred words', 'Deciding whether to read on. It is the pitch, so it states the claim at its most confident.'],
          ['Introduction', 'Background and the gap the study fills', 'The question and the hypothesis'],
          ['Methods', 'What was done, in enough detail to repeat it', 'Sample sizes, controls, how groups were assigned, statistical tests'],
          ['Results', 'What was found, with figures and tables', 'The evidence itself, before interpretation'],
          ['Discussion', 'What the authors think it means', 'Interpretation, comparison with earlier work, admitted limitations'],
          ['[[Supplementary material]]', 'Extra figures, tables and data files', 'Details and checks that did not fit in the main text'],
        ],
      },
      {
        type: 'p',
        text: 'Results are observations. Discussion is argument. A claim in the abstract or discussion is only as strong as the figure that supports it, and that figure is only as strong as the methods behind it. Papers also declare funding and competing interests, and many state where the data and code can be obtained.',
      },
      { type: 'h', text: 'Preprints' },
      {
        type: 'p',
        text: 'A [[preprint]] is a complete manuscript posted publicly before any journal has reviewed it. [[bioRxiv]] hosts preprints in biology and [[medRxiv]] hosts those in medicine and health. The servers screen submissions for basics such as scope, but nobody checks the science. Preprints make findings available months earlier and are free to read. Many are later published in journals, sometimes with changed conclusions, and some never are.',
      },
      { type: 'h', text: 'What peer review does and does not do' },
      {
        type: 'p',
        text: 'In [[peer review]], a journal editor sends the manuscript to a few independent researchers in the field, typically two or three. They judge whether the methods can support the conclusions, ask for extra controls or analyses, and recommend acceptance, revision or rejection. Review catches missing controls, overreaching claims and gaps in logic. It is a filter, not a certificate:',
      },
      {
        type: 'list',
        items: [
          'Reviewers rarely see the raw data and almost never repeat an experiment or rerun the code.',
          'They are unlikely to detect fabricated data that looks plausible.',
          'They share the assumptions and blind spots of their field.',
          'A famous journal name shows that editors found the work important and interesting, not that it is correct.',
        ],
      },
      {
        type: 'p',
        text: 'Published papers are sometimes corrected, and occasionally withdrawn altogether, which is called a [[retraction]].',
      },
      {
        type: 'note',
        kind: 'caution',
        text: 'Peer-reviewed does not mean true, and preprint does not mean false. Both deserve the same question: do the methods and results support the claim?',
      },
      {
        type: 'note',
        kind: 'key',
        text: 'Trust flows upward from methods to results to claims. Peer review checks that chain by reading it, not by redoing the work.',
      },
    ],
    analogy: {
      text: 'A paper is like a pull request. The abstract is the PR description, the methods are the diff and build instructions, the results are the test output, and the discussion is the author arguing why it should be merged. Peer review is code review by two or three maintainers, and a preprint is a public branch that nobody has reviewed yet.',
      breaksDown:
        'Code reviewers can check out the branch and CI runs the tests. Paper reviewers usually cannot run anything: they see a description of the experiment and the summary figures, not the cells, the mice or often the raw data. And a merged PR can be patched or reverted the next day, while a published paper is rarely corrected and keeps being cited even after problems are found.',
    },
    workedExample: {
      title: 'Where to look: a preprint about an FTD blood test',
      blocks: [
        {
          type: 'p',
          text: 'An invented medRxiv preprint is titled "Blood protein P distinguishes FTD from healthy ageing", and its abstract reports 94% accuracy. Each question you should ask has a section that answers it.',
        },
        {
          type: 'table',
          head: ['Question', 'Section', 'What you find'],
          rows: [
            ['How many people?', 'Methods', '40 patients and 40 healthy volunteers from one clinic'],
            ['How were groups chosen?', 'Methods', 'Patients had advanced disease. Volunteers were 10 years younger on average.'],
            ['Was the person measuring blinded?', 'Methods', 'Not stated'],
            ['How much do the groups overlap?', 'Results, figures', 'Means differ, but many individual values overlap'],
            ['Was it checked in a second group?', 'Results or supplementary', 'No'],
            ['What do the authors concede?', 'Discussion', '"Larger studies are needed"'],
          ],
        },
        {
          type: 'p',
          text: 'Each answer lowers confidence in the abstract. Age could explain the difference, which makes it a [[confounder]]. Advanced cases are the easiest to tell apart from healthy people. Accuracy measured on the same people used to choose the cutoff is optimistic. Peer review might raise these points or might not. The weakness is the design, not the fact that it is a preprint.',
        },
      ],
    },
    checks: [
      {
        id: 'methods-3-c1',
        conceptId: 'met.paper-anatomy',
        difficulty: 1,
        prompt: 'Where in a paper would you look to find how many mice were used and how they were assigned to groups?',
        answer: 1,
        choices: [
          {
            text: 'The abstract',
            explanation: 'The abstract summarizes the claim in a few hundred words and rarely has room for design details such as group assignment.',
          },
          {
            text: 'The methods',
            explanation: 'Correct. The methods section describes what was done, including sample sizes, controls, assignment and statistical tests.',
          },
          {
            text: 'The introduction',
            explanation: 'The introduction gives background and states the question. It does not describe the experimental design in detail.',
          },
          {
            text: 'The discussion',
            explanation: 'The discussion interprets the findings. It may mention limitations but is not where the design is specified.',
          },
        ],
      },
      {
        id: 'methods-3-c2',
        conceptId: 'met.paper-anatomy',
        difficulty: 2,
        prompt: 'What is the key difference between the results and the discussion sections?',
        answer: 3,
        choices: [
          {
            text: 'Results are written by the authors, and the discussion is written by the reviewers',
            explanation: 'The authors write both sections. Reviewer reports are separate documents and are often not published.',
          },
          {
            text: 'Results cover the main experiments, and the discussion covers the control experiments',
            explanation: 'Controls belong in the results alongside the experiments they support.',
          },
          {
            text: 'Results state the conclusions, and the discussion gives the supporting data',
            explanation: 'This is reversed. The data are in the results, and the conclusions drawn from them are argued in the discussion.',
          },
          {
            text: 'Results report what was observed, and the discussion argues what it means',
            explanation: 'Correct. Results are the evidence. The discussion is interpretation, which you are free to disagree with while accepting the data.',
          },
        ],
      },
      {
        id: 'methods-3-c3',
        conceptId: 'met.peer-review',
        difficulty: 1,
        prompt: 'What is a preprint?',
        answer: 0,
        choices: [
          {
            text: 'A full manuscript posted publicly before peer review',
            explanation: 'Correct. Servers such as [[bioRxiv]] and [[medRxiv]] host these manuscripts after basic screening, without scientific review.',
          },
          {
            text: 'A short summary released by a journal ahead of the full paper',
            explanation: 'A preprint is the complete manuscript, posted by the authors, not a teaser from a journal.',
          },
          {
            text: 'A paper that was rejected by journals',
            explanation: 'Most preprints are posted before or alongside journal submission, and many go on to be published.',
          },
          {
            text: 'A registered plan for a study that has not yet been run',
            explanation: 'That describes a preregistration. A preprint reports work that has already been done.',
          },
        ],
      },
      {
        id: 'methods-3-c4',
        conceptId: 'met.peer-review',
        difficulty: 2,
        prompt: 'Which statement best describes what peer reviewers typically do?',
        answer: 2,
        choices: [
          {
            text: 'They repeat the key experiments in their own labs before approving the paper',
            explanation: 'Reviewers are unpaid volunteers with a few weeks to respond. Repeating experiments is almost never part of review.',
          },
          {
            text: 'They rerun the analysis code on the raw data to confirm the numbers',
            explanation: 'Reviewers often do not have the raw data or code, and rerunning analyses is the exception, not the norm.',
          },
          {
            text: 'They read the manuscript and judge whether the methods and data shown support the conclusions',
            explanation: 'Correct. [[Peer review]] is expert reading. It catches design flaws and overreach but takes the reported data largely on trust.',
          },
          {
            text: 'They certify that the findings are true',
            explanation: 'Review is a filter on quality, not a guarantee. Peer-reviewed papers are sometimes wrong and occasionally retracted.',
          },
        ],
      },
    ],
    challenge: [
      {
        id: 'methods-3-x1',
        conceptId: 'met.peer-review',
        difficulty: 3,
        prompt: 'A paper in a famous journal reports that a drug protects neurons in mice: 3 mice per group, no mention of randomization or blinding. A bioRxiv preprint reports no protection: 60 mice per group, randomized, blinded scoring, data and code shared. How should you weigh them?',
        answer: 2,
        choices: [
          {
            text: 'The journal paper should be trusted, because it passed peer review and the preprint did not',
            explanation: 'Peer review does not repair a design with 3 animals per group and no protection against bias. Venue is weaker evidence than design.',
          },
          {
            text: 'The preprint should be ignored until a journal publishes it',
            explanation: 'Its methods are described and its data are open to inspection. Ignoring it discards the better-designed study.',
          },
          {
            text: 'The design of each study matters more than where it appeared, so the preprint deserves more weight, though neither is final',
            explanation: 'Correct. Larger groups, randomization, blinding and open data make the preprint the stronger evidence. It could still be wrong, so further replication would settle it.',
          },
          {
            text: 'The two results cancel out, so nothing can be concluded',
            explanation: 'Studies are not votes of equal weight. A small unblinded study and a large blinded one do not cancel.',
          },
        ],
      },
      {
        id: 'methods-3-x2',
        conceptId: 'met.paper-anatomy',
        difficulty: 3,
        prompt: 'An abstract states: "Compound X prevents neuron death." The relevant results figure shows that in one type of cultured cell, at one dose, 15% fewer cells died than with vehicle alone. What is the most accurate assessment?',
        answer: 0,
        choices: [
          {
            text: 'The claim outruns the evidence: a partial reduction in one cultured cell type has been summarized as prevention of neuron death',
            explanation: 'Correct. The figure supports "modestly reduced cell death in this culture system". The abstract generalizes in size (prevents) and in scope (neurons in general).',
          },
          {
            text: 'The abstract is the reviewed summary, so it should be taken as the authoritative statement',
            explanation: 'The [[abstract]] is the authors\' pitch. When it and the data differ, the data in the results take priority.',
          },
          {
            text: 'The figure must contain an error, because it disagrees with the abstract',
            explanation: 'There is no contradiction in the data. The mismatch is between modest data and a strongly worded summary.',
          },
          {
            text: 'The discussion section will hold the real evidence, so the figure can be set aside',
            explanation: 'The discussion holds interpretation. The evidence is in the results, and this figure is it.',
          },
        ],
      },
    ],
  },

  // @@PART2@@
];
