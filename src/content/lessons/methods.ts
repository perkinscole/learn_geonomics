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

  // ------------------------------------------------------------------ 4
  {
    id: 'methods-4',
    strand: 'methods',
    order: 4,
    tier: 'developing',
    title: 'Model systems and human cohorts',
    minutes: 9,
    conceptIds: ['met.model-systems', 'met.cohorts'],
    summary:
      'Cells, mice and donated tissue let you manipulate biology but only approximate human disease, while cohorts and biobanks show real human disease that you can only observe.',
    body: [
      { type: 'h', text: 'Why not just study patients' },
      {
        type: 'p',
        text: 'You cannot take samples from the brain of a living person at will, or switch off a gene in a person to see what happens. So researchers use a [[model system]]: something simpler that can be manipulated and is assumed to share the relevant biology with the human disease. Every model trades realism for control.',
      },
      { type: 'h', text: 'Experimental models' },
      {
        type: 'table',
        head: ['System', 'What it is', 'Main limits'],
        rows: [
          [
            '[[Cell line]]',
            'Cells that divide indefinitely in a dish, such as HeLa. Cheap, fast and uniform.',
            'Usually not the cell type the disease affects. Genetically abnormal. No ageing.',
          ],
          [
            '[[iPSC]]-derived neurons',
            'Skin or blood cells from a person, reprogrammed into stem cells and then turned into neurons. They carry the genome of that person.',
            'The neurons resemble immature ones, while FTD takes decades to appear. Slow and costly.',
          ],
          [
            '[[Transgenic]] mouse',
            'A mouse with an added gene, often a mutant human one such as MAPT, which encodes the [[tau]] protein.',
            'The added gene is often made at far above normal levels. A mouse lives about two years.',
          ],
          ['[[Knockout]] mouse', 'A mouse with one gene disabled.', 'Losing a gene can have different effects in mice and in humans.'],
          [
            '[[Post-mortem tissue]]',
            'Brain or pancreas donated after death. The real human disease.',
            'One snapshot, usually of the end stage. Molecules degrade after death.',
          ],
        ],
      },
      {
        type: 'p',
        text: 'Two examples of mismatch. People with one faulty copy of GRN develop FTD, but mice with one faulty copy of the equivalent gene show much milder changes. In diabetes, widely used obese mouse strains owe their condition to a single broken gene in appetite control, while human type 2 diabetes arises from many variants of small effect plus environment. Mouse and human [[islets]], the pancreas cell clusters that contain insulin-producing beta cells, also differ in layout.',
      },
      { type: 'h', text: 'Human cohorts and biobanks' },
      {
        type: 'p',
        text: 'A [[cohort]] is a defined group of people followed over time, with data collected before anyone knows who will get sick. A [[biobank]] stores biological samples, such as blood or DNA, with linked health data. [[UK Biobank]] is both: about 500,000 volunteers, aged 40 to 69 when recruited, with genetic data, questionnaires and linked medical records.',
      },
      {
        type: 'p',
        text: 'Cohorts show human disease as it actually develops. Their limits are different:',
      },
      {
        type: 'list',
        items: [
          'They are observational. You can find associations but cannot intervene.',
          'Volunteers tend to be healthier and wealthier than average, and in UK Biobank most are of European ancestry, so results may not transfer.',
          'A rare disease such as FTD yields few cases even in a huge cohort. A common one such as type 2 diabetes yields tens of thousands.',
          'Use is bound by the [[informed consent]] participants gave. Access needs an approved application.',
        ],
      },
      {
        type: 'note',
        kind: 'caution',
        text: 'A "mouse model of FTD" is a mouse with some features of FTD, not a mouse with FTD. Many treatments that worked in mice have failed in human trials.',
      },
      {
        type: 'note',
        kind: 'key',
        text: 'No single system is enough. A finding is convincing when it holds across systems with different weaknesses, for example human genetics, patient-derived cells and an animal model.',
      },
    ],
    analogy: {
      text: 'A model system is like a staging environment or an emulator: you can break things, attach probes and rerun at will, none of which is allowed in production. A cohort is like production telemetry: real behavior at real scale, but read-only.',
      breaksDown:
        'A staging environment is built from the same source code as production, so you can list exactly how the two differ. A mouse or a dish of cells was not built from the human specification. It is a different system that shares ancestry with the human one, and nobody can list all the differences in advance. You only learn whether the model was faithful when the result is checked in people.',
    },
    workedExample: {
      title: 'How many cases will a cohort give you?',
      blocks: [
        {
          type: 'p',
          text: 'You have access to a cohort of 500,000 adults and want to study two diseases. The rates are round, illustrative figures, not exact epidemiology.',
        },
        {
          type: 'table',
          head: ['Disease', 'Assumed share who develop it during follow-up', 'Expected cases'],
          rows: [
            ['Type 2 diabetes', '6%', '500,000 × 0.06 = 30,000'],
            ['FTD', '0.02% (1 in 5,000)', '500,000 × 0.0002 = 100'],
          ],
        },
        {
          type: 'list',
          ordered: true,
          items: [
            'For diabetes, 30,000 cases is enough to test millions of genetic variants and still detect small effects.',
            'For FTD, 100 cases is too few for that. FTD also has genetic subtypes. If roughly one case in ten carries a GRN variant, that is about 10 people.',
            'Diagnoses come from linked hospital records, where FTD is often recorded as another dementia. Some of the 100 are mislabelled and some real cases are missing.',
            'So use the general cohort for diabetes. For FTD, use a disease-specific cohort that recruits patients and relatives through specialist clinics across many centers.',
          ],
        },
        {
          type: 'p',
          text: 'Human data of either kind can suggest a mechanism. Testing it then needs a system you can manipulate, such as iPSC-derived neurons or mice.',
        },
      ],
    },
    checks: [
      {
        id: 'methods-4-c1',
        conceptId: 'met.model-systems',
        difficulty: 1,
        prompt: 'What is an iPSC-derived neuron?',
        answer: 2,
        choices: [
          {
            text: 'A neuron removed from the brain of a patient during surgery',
            explanation: 'Living human neurons are almost never available this way, which is the reason iPSC methods are used.',
          },
          {
            text: 'A mouse neuron that carries an added human gene',
            explanation: 'That describes a neuron from a [[transgenic]] mouse. iPSC-derived neurons are human cells.',
          },
          {
            text: 'A neuron made in the lab from skin or blood cells of a person that were first reprogrammed into stem cells',
            explanation: 'Correct. The adult cells are reprogrammed to [[iPSC|ipsc]] and then guided to become neurons that carry the genome of the donor.',
          },
          {
            text: 'A cancer-derived cell line that happens to look like a neuron',
            explanation: 'Such lines exist, but they are not derived from a specific person by reprogramming and they carry the abnormalities of the original tumor.',
          },
        ],
      },
      {
        id: 'methods-4-c2',
        conceptId: 'met.model-systems',
        difficulty: 2,
        prompt: 'What is a major limitation of iPSC-derived neurons for studying FTD?',
        answer: 0,
        choices: [
          {
            text: 'They resemble immature neurons, while FTD develops after decades of ageing',
            explanation: 'Correct. Reprogramming resets the cells to an early state, so features of disease that depend on age may not appear in the dish.',
          },
          {
            text: 'They do not carry the disease-causing variants of the patient',
            explanation: 'They do. Carrying the genome of the donor, including any disease variant, is their main advantage.',
          },
          {
            text: 'They cannot be treated with compounds or genetically edited',
            explanation: 'They can be treated and edited freely. That manipulability is why they are used.',
          },
          {
            text: 'They can only be made from brain tissue collected after death',
            explanation: 'They are made from accessible cells such as skin or blood from living donors.',
          },
        ],
      },
      {
        id: 'methods-4-c3',
        conceptId: 'met.cohorts',
        difficulty: 1,
        prompt: 'Which description best fits a cohort study?',
        answer: 3,
        choices: [
          {
            text: 'Participants are randomly assigned to a drug or an inactive pill',
            explanation: 'That is a randomized trial. In a cohort nothing is assigned by the researchers.',
          },
          {
            text: 'A detailed account of one unusual patient',
            explanation: 'That is a case report. A cohort involves many people followed in a planned way.',
          },
          {
            text: 'Tissue from deceased donors is examined under a microscope',
            explanation: 'That is a post-mortem tissue study, which gives a single end-stage snapshot.',
          },
          {
            text: 'A defined group of people is followed over time to see who develops disease',
            explanation: 'Correct. Information is collected before outcomes are known, and participants are observed, not treated.',
          },
        ],
      },
      {
        id: 'methods-4-c4',
        conceptId: 'met.cohorts',
        difficulty: 2,
        prompt: 'Why is a large general-population cohort such as UK Biobank a weak resource for studying FTD specifically?',
        answer: 1,
        choices: [
          {
            text: 'It contains no genetic data',
            explanation: 'Genetic data on its participants is one of its main features.',
          },
          {
            text: 'FTD is rare, so even half a million people include few cases, and those are not always correctly recorded',
            explanation: 'Correct. Case numbers set the statistical power, and a rare disease gives few cases however large the [[cohort]].',
          },
          {
            text: 'Its participants were too young at recruitment ever to develop dementia',
            explanation: 'Participants were middle-aged at recruitment and are followed for decades, so dementia does occur among them.',
          },
          {
            text: 'Cohorts cannot study brain diseases, because no brain tissue is collected',
            explanation: 'Cohorts can study brain disease through genetics, blood samples, scans and health records without brain tissue.',
          },
        ],
      },
    ],
    challenge: [
      {
        id: 'methods-4-x1',
        conceptId: 'met.model-systems',
        difficulty: 3,
        prompt: 'A drug lowers tau clumps in a transgenic mouse that makes mutant human tau at several times the normal level. What is the most appropriate next conclusion?',
        answer: 1,
        choices: [
          {
            text: 'The drug will work in patients, because the mouse carries the human gene',
            explanation: 'Carrying the human gene does not make the mouse brain, lifespan or tau level human. Many such results have not carried over.',
          },
          {
            text: 'The effect might depend on the artificially high tau level, so it should be tested in a system with normal levels, such as patient-derived neurons',
            explanation: 'Correct. Overexpression is a known weakness of this [[model system]]. Agreement in a model with a different weakness would make the result more convincing, and only human trials can settle it.',
          },
          {
            text: 'Mouse results are irrelevant to human disease and should be disregarded',
            explanation: 'Mouse studies are imperfect but informative. The right response is to check the result elsewhere, not to discard it.',
          },
          {
            text: 'The drug should next be tested by applying it to post-mortem brain tissue',
            explanation: 'Post-mortem tissue is no longer alive, so it cannot show a biological response to treatment over time.',
          },
        ],
      },
      {
        id: 'methods-4-x2',
        conceptId: 'met.cohorts',
        difficulty: 3,
        prompt: 'In a volunteer cohort, people who reported more exercise at enrollment later developed type 2 diabetes 30% less often. A commentator concludes that prescribing exercise would cut diabetes by 30% across the whole population. Which critique is strongest?',
        answer: 3,
        choices: [
          {
            text: 'The conclusion holds, because exercise was recorded before diabetes developed',
            explanation: 'The right time order is necessary for causation but not enough. Something else could drive both exercise and lower risk.',
          },
          {
            text: 'Cohorts cannot reliably record who develops diabetes',
            explanation: 'Linked medical records capture a common, routinely diagnosed condition such as diabetes reasonably well.',
          },
          {
            text: 'The only problem is that a cohort is too small to estimate a 30% difference',
            explanation: 'Large cohorts estimate such differences precisely. Precision is not the issue. Interpretation is.',
          },
          {
            text: 'The data are observational, so exercisers may differ in diet, weight or income, and volunteers may not represent the wider population',
            explanation: 'Correct. Possible confounding undermines the causal claim, and the healthy-volunteer makeup of the cohort undermines the generalization.',
          },
        ],
      },
    ],
  },

  // ------------------------------------------------------------------ 5
  {
    id: 'methods-5',
    strand: 'methods',
    order: 5,
    tier: 'proficient',
    title: 'Reproducibility and analytic flexibility',
    minutes: 8,
    conceptIds: ['met.reproducibility', 'met.p-hacking'],
    summary:
      'Rerunning an analysis and repeating a study are different checks, and both are undermined when analysis choices are made after seeing the results.',
    body: [
      { type: 'h', text: 'Two different checks' },
      {
        type: 'p',
        text: 'These terms are used inconsistently between fields. This course uses the common convention below.',
      },
      {
        type: 'table',
        head: ['Term', 'Same data?', 'Question'],
        rows: [
          ['[[Reproducibility]]', 'Yes: the original data and code', 'Do I get the same numbers the paper reports?'],
          ['[[Replication]]', 'No: a new sample, often a new lab', 'Does the finding show up again?'],
        ],
      },
      {
        type: 'p',
        text: 'Reproducibility is the lower bar, and it still fails often: data are unavailable, software versions are unrecorded, a step was done by hand in a spreadsheet. Replication is the scientific test. A finding can be perfectly reproducible and still be a fluke of one sample. Large replication projects in psychology and in cancer biology found that a sizeable share of published findings did not hold up or came out much weaker.',
      },
      { type: 'h', text: 'Analytic flexibility' },
      {
        type: 'p',
        text: 'Any dataset can be analyzed in many ways: which outcome to report, which samples to exclude, which variables to adjust for, when to stop collecting. Each choice can be defensible. The trouble starts when choices are made after seeing which give a small [[p-value]], the probability of data at least this extreme if there were no real effect. Trying options until one crosses p < 0.05 is [[p-hacking]]. It does not require dishonesty. It only requires stopping when the result looks right.',
      },
      {
        type: 'p',
        text: 'The arithmetic is unforgiving. With no real effect, one test gives a false positive 5% of the time. Twenty independent tests give at least one with probability 1 − 0.95²⁰ ≈ 64%. This is the [[multiple testing]] problem.',
      },
      {
        type: 'p',
        text: '[[HARKing]] is hypothesizing after the results are known: finding a pattern, then writing the paper as if you had predicted it. It disguises an exploratory result as a confirmation.',
      },
      { type: 'h', text: 'Defenses' },
      {
        type: 'list',
        items: [
          '**[[Preregistration]].** Before collecting or seeing the data, file a time-stamped public plan stating the hypothesis, sample size, primary outcome and analysis. Deviations are allowed but must be declared.',
          '**Correction for multiple tests.** If you run many tests, use a stricter threshold.',
          '**Sharing data and code.** Others can rerun the analysis, try other reasonable choices and find errors. Human data often cannot be fully public for privacy and consent reasons, so access may be controlled.',
          '**Independent replication** before building on a result.',
        ],
      },
      {
        type: 'note',
        kind: 'caution',
        text: 'Preregistration does not ban exploration. It makes the line between planned and unplanned analyses visible, so readers can weigh them differently.',
      },
      {
        type: 'note',
        kind: 'key',
        text: 'A p-value means what it claims only if the analysis was fixed before the data were seen. Ask of any result: how many other analyses could have been run, and would I have heard about them?',
      },
    ],
    analogy: {
      text: 'Reproducibility is a deterministic build: same source, same pinned dependencies, same output on any machine. Preregistration is writing the test before the code, so the test cannot be bent to fit whatever the code happens to do. P-hacking is editing the assertions until the suite goes green.',
      breaksDown:
        'A deterministic build says nothing about whether the program is correct, and reproducing the numbers in a paper likewise does not show that its conclusion is true. Replication has no build equivalent: a new sample of people or mice differs by chance, so "the same result" means a statistically consistent one, never identical output. And a test suite can be rerun for free, while a cohort or an animal study may be impossible to collect twice.',
    },
    workedExample: {
      title: 'Counting the forking paths',
      blocks: [
        {
          type: 'p',
          text: 'A team tests whether a supplement improves blood sugar control in 80 people with type 2 diabetes. Suppose the supplement does nothing. The study was not preregistered, and the team has choices. One outcome is [[HbA1c]], a blood test reflecting average blood sugar over the past two to three months.',
        },
        {
          type: 'table',
          head: ['Choice', 'Options', 'Count'],
          rows: [
            ['Outcome', 'Fasting glucose, HbA1c, insulin level', '3'],
            ['Exclusions', 'Keep everyone, or drop people who missed doses', '2'],
            ['Adjustment', 'Adjust for body weight, or not', '2'],
          ],
        },
        {
          type: 'list',
          ordered: true,
          items: [
            'Total analyses: 3 × 2 × 2 = 12.',
            'If the 12 were independent, the chance that at least one gives p < 0.05 is 1 − 0.95¹² ≈ 46%.',
            'They reuse the same people, so they are correlated and the true figure is lower, but still far above the 5% a reader assumes.',
            'The paper reports only: "HbA1c improved in participants who took every dose, after adjusting for body weight (p = 0.03)."',
          ],
        },
        {
          type: 'p',
          text: 'Under a preregistered plan naming HbA1c in all participants as the single primary outcome, that sentence would have to be labelled as an unplanned secondary analysis, and readers would discount it accordingly.',
        },
      ],
    },
    checks: [
      {
        id: 'methods-5-c1',
        conceptId: 'met.reproducibility',
        difficulty: 1,
        prompt: 'You download the data and code from a paper, run them, and get the same figures the authors published. What have you demonstrated?',
        answer: 0,
        choices: [
          {
            text: 'Reproducibility',
            explanation: 'Correct. Same data plus same analysis giving the same output is [[reproducibility]].',
          },
          {
            text: 'Replication',
            explanation: '[[Replication]] needs new data. Rerunning the original data cannot show that the effect appears in a fresh sample.',
          },
          {
            text: 'That the conclusion of the paper is true',
            explanation: 'Matching numbers show the analysis was run as described. The conclusion could still rest on chance or on a flawed design.',
          },
          {
            text: 'That the study was preregistered',
            explanation: 'Preregistration is a plan filed before the study. Shared code tells you nothing about when the analysis was chosen.',
          },
        ],
      },
      {
        id: 'methods-5-c2',
        conceptId: 'met.reproducibility',
        difficulty: 2,
        prompt: 'A finding reproduces exactly from the original data but fails in three independent replication attempts. What is the most reasonable interpretation?',
        answer: 2,
        choices: [
          {
            text: 'The replication labs must have made errors, since the original analysis reproduces',
            explanation: 'Reproducing the original computation says nothing about new samples. Three independent failures are hard to dismiss as error.',
          },
          {
            text: 'The original authors must have fabricated their data',
            explanation: 'Fraud is not needed to explain this. Chance and flexible analysis produce false positives in honest work.',
          },
          {
            text: 'The original analysis was run as reported, but the effect was probably a chance result or specific to that one sample',
            explanation: 'Correct. Reproducibility confirms the computation. Replication tests the claim, and here the claim did not survive.',
          },
          {
            text: 'Reproducibility and replication disagree, so nothing can be concluded',
            explanation: 'They answer different questions, so they do not conflict. Together they point to a correctly computed false positive.',
          },
        ],
      },
      {
        id: 'methods-5-c3',
        conceptId: 'met.p-hacking',
        difficulty: 2,
        prompt: 'Which scenario is an example of HARKing?',
        answer: 3,
        choices: [
          {
            text: 'A team registers its hypothesis and analysis plan before collecting data',
            explanation: 'That is preregistration, the main defense against HARKing.',
          },
          {
            text: 'A team repeats a published experiment in a new sample',
            explanation: 'That is replication.',
          },
          {
            text: 'A team reports all 30 outcomes it measured and applies a stricter significance threshold',
            explanation: 'That is transparent reporting with correction for [[multiple testing]], which is good practice.',
          },
          {
            text: 'A team scans 30 blood markers, finds one linked to dementia, and writes the introduction as if that marker had been its hypothesis from the start',
            explanation: 'Correct. The hypothesis was created after seeing the results and presented as a prior prediction, which is what [[HARKing]] means.',
          },
        ],
      },
      {
        id: 'methods-5-c4',
        conceptId: 'met.p-hacking',
        difficulty: 2,
        prompt: 'What does preregistration accomplish?',
        answer: 1,
        choices: [
          {
            text: 'It guarantees that the result of the study will be correct',
            explanation: 'A preregistered study can still be biased, underpowered or unlucky. Preregistration addresses one problem: undisclosed flexibility.',
          },
          {
            text: 'It fixes the hypothesis and analysis plan in public before the data are seen, so later departures are visible',
            explanation: 'Correct. Readers can tell which analyses were planned and which were chosen after the fact.',
          },
          {
            text: 'It forbids any analysis that was not in the original plan',
            explanation: 'Unplanned analyses are allowed. They must simply be labelled as exploratory.',
          },
          {
            text: 'It means reviewers have checked the raw data',
            explanation: 'Preregistration is a record of the plan. It involves no inspection of data, which do not yet exist.',
          },
        ],
      },
    ],
    challenge: [
      {
        id: 'methods-5-x1',
        conceptId: 'met.p-hacking',
        difficulty: 3,
        prompt: 'A study with no real effects tests 10 independent outcomes, each at the p < 0.05 threshold. What is the approximate probability that at least one outcome comes out "significant"?',
        answer: 2,
        choices: [
          {
            text: 'About 5%',
            explanation: 'That is the false positive rate for a single test. With ten chances, the probability of at least one is much higher.',
          },
          {
            text: 'About 50%',
            explanation: 'This comes from adding 10 × 0.05. Probabilities of overlapping events do not simply add. The correct calculation is 1 − 0.95¹⁰.',
          },
          {
            text: 'About 40%',
            explanation: 'Correct. The chance that all ten are negative is 0.95¹⁰ ≈ 0.60, so the chance of at least one false positive is about 0.40.',
          },
          {
            text: 'About 0.5%',
            explanation: 'This divides 5% by 10, which would be the stricter per-test threshold used to correct for ten tests, not the chance of a false positive.',
          },
        ],
      },
      {
        id: 'methods-5-x2',
        conceptId: 'met.reproducibility',
        difficulty: 3,
        prompt: 'A paper shares its data and code. You rerun everything and all figures match. Reading the code, you see that 14 of 90 participants are dropped by a rule that is not mentioned in the paper. Rerunning with all 90 gives p = 0.20 instead of p = 0.04. What is the best summary?',
        answer: 0,
        choices: [
          {
            text: 'The paper is reproducible, and that reproducibility exposed an undisclosed analysis choice on which the result depends',
            explanation: 'Correct. The numbers reproduce, so the paper passes that check, but the finding is fragile. Sharing code is what made the hidden choice visible.',
          },
          {
            text: 'The paper is not reproducible, because the result changes when the analysis is changed',
            explanation: 'Reproducibility means the same analysis gives the same output, which it did. Sensitivity to a different analysis is a separate problem.',
          },
          {
            text: 'The finding is confirmed, because the published figures match exactly',
            explanation: 'Matching figures confirm the computation only. A result that disappears when excluded participants are restored is not confirmed.',
          },
          {
            text: 'The exclusion rule proves the authors committed fraud',
            explanation: 'An unreported exclusion may have an innocent justification. It needs explaining, and the result should be treated as uncertain, but intent cannot be inferred.',
          },
        ],
      },
    ],
  },

  // ------------------------------------------------------------------ 6
  {
    id: 'methods-6',
    strand: 'methods',
    order: 6,
    tier: 'proficient',
    title: 'Strength of evidence and causal claims',
    minutes: 9,
    conceptIds: ['met.evidence-hierarchy', 'met.causal-inference'],
    summary:
      'Study designs differ in how well they rule out alternatives to a causal explanation, and Mendelian randomization uses inherited variants as a natural experiment when trials are impossible.',
    body: [
      { type: 'h', text: 'A rough ranking of study designs' },
      {
        type: 'table',
        head: ['Design', 'What it is', 'Main weakness'],
        rows: [
          ['[[Case report]]', 'A description of one or a few patients', 'No comparison group'],
          ['[[Case-control study]]', 'Compare people with a disease to people without', 'Choice of controls, and recall of past exposures'],
          ['Cohort study', 'Follow people forward and see who develops disease', 'Confounding'],
          ['[[Randomized controlled trial]]', 'Assign a treatment at random and compare outcomes', 'Costly and short. Impossible or unethical for many questions.'],
          ['[[Meta-analysis]]', 'Statistically pool many studies of one question', 'Inherits the flaws of what it pools, and misses what was never published'],
        ],
      },
      {
        type: 'p',
        text: 'The first three are [[observational|observational-study]]: the researcher records but does not assign. Lower rows generally rule out more alternative explanations. This ranking is a rule of thumb for asking whether a treatment works. A careful cohort can beat a small sloppy trial, and a meta-analysis of biased studies gives a precise wrong answer.',
      },
      { type: 'h', text: 'Why association is not causation' },
      {
        type: 'p',
        text: 'If A and B occur together, four explanations compete with "A causes B":',
      },
      {
        type: 'list',
        items: [
          '**Chance.** The pattern is noise.',
          '**[[Confounding|confounder]].** A third factor causes both. Age raises the risk of both diabetes and dementia.',
          '**[[Reverse causation]].** B causes A. Early, undiagnosed dementia can cause weight loss, which makes low weight look like a risk factor.',
          '**Selection.** The way people entered the study created the link.',
        ],
      },
      {
        type: 'p',
        text: 'The [[Bradford Hill considerations]], from 1965, are features that make a causal reading more credible: a strong association, consistency across studies, cause preceding effect, a dose-response gradient, a plausible mechanism and supporting experiments. Only the time order is strictly required. The rest aid judgment and are not a checklist.',
      },
      { type: 'h', text: 'Mendelian randomization' },
      {
        type: 'p',
        text: 'Trials are often impossible: nobody can be randomized to decades of obesity. [[Mendelian randomization]] (MR) uses a natural lottery instead. Which gene variants you inherit is settled at conception, roughly at random, and is not changed by later lifestyle or illness. So if variants that raise body mass index (BMI) also raise the rate of type 2 diabetes in proportion, that supports BMI as a cause and not just a marker. MR rests on three assumptions:',
      },
      {
        type: 'list',
        ordered: true,
        items: [
          'The variants really do affect the exposure.',
          'The variants are not tied to confounders of exposure and outcome, for example through ancestry differences.',
          'The variants affect the outcome only through the exposure. This fails when a variant has other effects, called [[pleiotropy]], and it cannot be fully verified.',
        ],
      },
      {
        type: 'note',
        kind: 'caution',
        text: 'Mendelian randomization is not a randomized trial. It is an observational method resting on assumptions, and it estimates the effect of a small lifelong difference, which may not match the effect of a drug taken for a few years.',
      },
      {
        type: 'note',
        kind: 'key',
        text: 'A causal claim needs something that stands in for random assignment: a trial, a natural experiment such as MR, or several independent lines of evidence that would fail in different ways.',
      },
    ],
    analogy: {
      text: 'Mendelian randomization is like discovering that an A/B test already ran by accident: long ago, users were bucketed by a hash of their account id into slightly different default settings. The hash was fixed at signup and has nothing to do with later behavior, so comparing buckets tells you what the setting causes.',
      breaksDown:
        'A hash bucket changes exactly one setting, and you can read the config to confirm it. A gene variant may change several things at once (pleiotropy), and there is no config to read. Variants also shift the exposure only slightly and for a whole lifetime, and ancestry can correlate with both the variant and the outcome, which a true random hash would not.',
    },
    workedExample: {
      title: 'A one-variant Mendelian randomization estimate',
      blocks: [
        {
          type: 'p',
          text: 'Question: does higher BMI cause type 2 diabetes? The numbers are invented for easy arithmetic. Effects on disease are given as [[log-odds|odds]], the logarithm of p ÷ (1 − p).',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            'Pick a variant known to raise BMI. In one large study, each copy raises BMI by 0.5 units on average.',
            'In a separate study, each copy raises the log-odds of type 2 diabetes by 0.05.',
            'If the variant acts on diabetes only through BMI, the effect of BMI is the ratio: 0.05 ÷ 0.5 = 0.10 log-odds per BMI unit.',
            'Convert: e^0.10 ≈ 1.11. Each extra BMI unit multiplies the odds of diabetes by about 1.11.',
            'Check assumption 3. Suppose the variant also acts directly in beta cells to lower insulin release. Then part of the 0.05 bypasses BMI, and the estimate is too high.',
          ],
        },
        {
          type: 'p',
          text: 'Real analyses use many variants. If dozens of independent variants give similar ratios, a shared flaw is less likely, since all would need the same side effect. Published MR studies do support higher BMI as a cause of type 2 diabetes, in agreement with weight-loss trials.',
        },
      ],
    },
    checks: [
      {
        id: 'methods-6-c1',
        conceptId: 'met.evidence-hierarchy',
        difficulty: 1,
        prompt: 'In which study design do the researchers decide, by a chance process, who receives the treatment?',
        answer: 3,
        choices: [
          {
            text: 'Cohort study',
            explanation: 'In a cohort, people are observed as they live. Exposures are recorded, not assigned.',
          },
          {
            text: 'Case-control study',
            explanation: 'A case-control study compares people who already have or lack a disease. Nothing is assigned.',
          },
          {
            text: 'Case report',
            explanation: 'A case report describes what happened to individual patients, with no assignment and no comparison group.',
          },
          {
            text: 'Randomized controlled trial',
            explanation: 'Correct. Random assignment is the defining feature of a [[randomized controlled trial]], and it is what balances confounders between groups.',
          },
        ],
      },
      {
        id: 'methods-6-c2',
        conceptId: 'met.evidence-hierarchy',
        difficulty: 2,
        prompt: 'Why is a meta-analysis not automatically the strongest evidence on a question?',
        answer: 1,
        choices: [
          {
            text: 'Pooling studies always reduces the total sample size',
            explanation: 'Pooling increases the total sample size, which is its main advantage.',
          },
          {
            text: 'It inherits the biases of the studies it pools, and unpublished negative studies are missing from it',
            explanation: 'Correct. Combining biased studies gives a precise but biased estimate, and [[publication bias]] tilts the available studies toward positive results.',
          },
          {
            text: 'It contains no original data, so it does not count as evidence',
            explanation: 'It analyzes real data from the underlying studies. A sound meta-analysis of sound trials is strong evidence.',
          },
          {
            text: 'It can only combine case reports',
            explanation: 'Meta-analyses most often combine trials or cohort studies. Case reports have no comparison to pool.',
          },
        ],
      },
      {
        id: 'methods-6-c3',
        conceptId: 'met.causal-inference',
        difficulty: 2,
        prompt: 'In a cohort, people with type 2 diabetes develop dementia more often than people without. Which explanation is an example of confounding?',
        answer: 0,
        choices: [
          {
            text: 'Older age raises the risk of both diabetes and dementia',
            explanation: 'Correct. A third factor that drives both produces an association even if neither condition affects the other. That is what a [[confounder]] is.',
          },
          {
            text: 'Early dementia changes eating habits, which leads to diabetes',
            explanation: 'That is [[reverse causation]]: the supposed outcome causing the supposed exposure.',
          },
          {
            text: 'High blood sugar damages blood vessels in the brain',
            explanation: 'That is a causal mechanism from diabetes to dementia, the very claim that confounding would be an alternative to.',
          },
          {
            text: 'The difference arose by chance in this particular sample',
            explanation: 'Chance is a separate alternative explanation. Confounding is systematic and would recur in new samples.',
          },
        ],
      },
      {
        id: 'methods-6-c4',
        conceptId: 'met.causal-inference',
        difficulty: 2,
        prompt: 'Why can inherited genetic variants act as a substitute for random assignment in Mendelian randomization?',
        answer: 2,
        choices: [
          {
            text: 'Variants have such large effects that confounding becomes negligible',
            explanation: 'Most variants used have small effects. The method relies on how variants are allocated, not on effect size.',
          },
          {
            text: 'Genotypes are measured more accurately than lifestyle factors',
            explanation: 'Accurate measurement helps but is not the logic of the method. An accurately measured exposure can still be confounded.',
          },
          {
            text: 'They are allocated roughly at random at conception and are not altered by later lifestyle or disease',
            explanation: 'Correct. This makes confounding by behavior and reverse causation much less likely, though the other assumptions still need to hold.',
          },
          {
            text: 'Variants cause disease directly, so no exposure needs to be considered',
            explanation: '[[Mendelian randomization]] requires the opposite: that the variant affects the outcome only through the exposure.',
          },
        ],
      },
    ],
    challenge: [
      {
        id: 'methods-6-x1',
        conceptId: 'met.causal-inference',
        difficulty: 3,
        prompt: 'A variant raises an exposure by 2 units per copy and raises the log-odds of a disease by 0.06 per copy. Under the Mendelian randomization assumptions, what is the estimated effect of the exposure on the disease, and what is the key caveat?',
        answer: 1,
        choices: [
          {
            text: '0.12 log-odds per unit, provided the variant is common',
            explanation: 'This multiplies the two effects. The estimate is the outcome effect divided by the exposure effect, and variant frequency is not the key assumption.',
          },
          {
            text: '0.03 log-odds per unit, valid only if the variant affects the disease solely through the exposure',
            explanation: 'Correct. 0.06 ÷ 2 = 0.03. If the variant also reaches the disease by another route ([[pleiotropy]]), the ratio no longer measures the effect of the exposure.',
          },
          {
            text: '0.06 log-odds per unit, valid because genotypes are fixed at conception',
            explanation: 'This ignores that 0.06 corresponds to a 2-unit change in the exposure. Fixed genotypes help with reverse causation but do not rescale the estimate.',
          },
          {
            text: 'About 33 log-odds per unit, valid only if the sample is large',
            explanation: 'This inverts the ratio (2 ÷ 0.06). The estimate is outcome effect over exposure effect.',
          },
        ],
      },
      {
        id: 'methods-6-x2',
        conceptId: 'met.evidence-hierarchy',
        difficulty: 3,
        prompt: 'Cohort studies consistently find that people with higher levels of blood marker H have less disease. Mendelian randomization with variants that raise H shows no effect on disease, and a large randomized trial of a drug that raises H shows no benefit. What is the best overall reading?',
        answer: 3,
        choices: [
          {
            text: 'The cohorts include the most people, so their result should be preferred',
            explanation: 'Sample size gives precision, not freedom from confounding. Many large cohorts can share the same confounder.',
          },
          {
            text: 'The trial must have used the wrong dose, so H is still likely protective',
            explanation: 'This explains away a failed prediction without evidence, and it ignores that the genetic result independently points the same way.',
          },
          {
            text: 'The three kinds of study disagree, so no conclusion can be drawn',
            explanation: 'The designs differ in how well they rule out confounding. Weighing them by that gives a clear answer.',
          },
          {
            text: 'H is probably a marker and not a cause: the two methods that approximate random assignment agree, and the cohort association likely reflects confounding',
            explanation: 'Correct. The trial and the genetic analysis have different weaknesses and both find no effect, which outweighs a consistent but confoundable observational association.',
          },
        ],
      },
    ],
  },
];
