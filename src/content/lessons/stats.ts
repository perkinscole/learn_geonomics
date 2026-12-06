import type { Lesson } from '../types';

export const statsLessons: Lesson[] = [
  // ------------------------------------------------------------------ 1
  {
    id: 'stats-1',
    strand: 'stats',
    order: 1,
    tier: 'novice',
    title: 'Distributions, variability and sampling',
    minutes: 8,
    conceptIds: ['stats.distributions', 'stats.sampling'],
    summary:
      'How to describe a set of biological measurements, and how well a sample tells you about the population it came from.',
    body: [
      { type: 'h', text: 'Describing a set of measurements' },
      {
        type: 'p',
        text: 'A [[distribution]] is the full pattern of values a variable takes: which values occur and how often. Three features describe most distributions.',
      },
      {
        type: 'list',
        items: [
          '**Center.** The [[mean]] (sum divided by count) or the [[median]] (the middle value when sorted).',
          '**Spread.** The [[standard deviation]] (SD), roughly the typical distance of one value from the mean.',
          '**Shape.** Symmetric, or skewed with a long tail on one side.',
        ],
      },
      {
        type: 'p',
        text: 'Mean and median agree for symmetric data and disagree for skewed data. Take five [[gene expression]] measurements: 1, 2, 2, 3 and 42. The mean is 50 / 5 = 10. The median is 2. One extreme value drags the mean, and the median ignores it. Many biological quantities are right-skewed like this, which is why papers often report medians or analyze the logarithm of the values.',
      },
      { type: 'h', text: 'The normal distribution' },
      {
        type: 'p',
        text: 'The [[normal distribution]] is the symmetric bell curve. It is fully specified by its mean and SD. About 68% of values fall within 1 SD of the mean, about 95% within 2 SD (more exactly 1.96), and about 99.7% within 3 SD.',
      },
      {
        type: 'p',
        text: 'Suppose [[fasting glucose]], the blood sugar level after an overnight fast, is roughly normal in healthy adults with mean 90 mg/dL and SD 10 mg/dL. Then about 95% of healthy adults fall between 70 and 110 mg/dL.',
      },
      { type: 'h', text: 'Samples estimate populations' },
      {
        type: 'p',
        text: 'The [[population]] is everyone you want to learn about. The [[sample]] is the subset you actually measure. A sample mean is an estimate of the population mean, and a different sample would give a slightly different estimate. The [[standard error]] (SE) measures how much the estimate would vary from sample to sample.',
      },
      { type: 'code', text: 'SE of the mean = SD / √n', caption: 'n is the number of independent observations in the sample.' },
      {
        type: 'p',
        text: 'Because of the square root, precision is expensive. To halve the SE you need four times as many participants. A further useful fact, the central limit theorem, says that sample means are approximately normally distributed when n is reasonably large, even if the individual values are skewed. That is why so many methods built on the normal distribution work in practice.',
      },
      {
        type: 'note',
        kind: 'caution',
        text: 'SD and SE are not interchangeable. SD describes how much individuals differ and stays about the same however many people you measure. SE describes how uncertain your estimate of the mean is and shrinks as n grows. Error bars in figures can show either, so check the legend.',
      },
      {
        type: 'note',
        kind: 'key',
        text: 'SD is about individuals. SE = SD / √n is about your estimate. More data does not make people less variable, it makes your estimate of the mean more precise.',
      },
    ],
    analogy: {
      text: 'Estimating a population mean from a sample is like estimating a service\'s mean latency from a sample of requests. Individual requests vary a lot (the SD). Your estimate of the mean gets steadier as you record more requests (the SE), and it improves with √n, so going from 100 to 10,000 requests buys one extra digit of precision.',
      breaksDown:
        'Requests are cheap, plentiful and easy to sample at random. Patients are none of these. A sample of volunteers from one clinic may differ systematically from the population you care about, and no amount of data fixes that: a large n shrinks random error, not bias. Observations from the same person or family are also not independent, so they count for less than n suggests.',
    },
    workedExample: {
      title: 'Fasting glucose in 25 people, then 100',
      blocks: [
        {
          type: 'p',
          text: 'You measure fasting glucose in a random sample of 25 healthy adults. The sample mean is 92 mg/dL and the sample SD is 10 mg/dL.',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            '**Spread of individuals.** With SD 10, most people (about 95%) are expected within 92 ± 20, so 72 to 112 mg/dL.',
            '**Precision of the mean.** SE = 10 / √25 = 10 / 5 = 2 mg/dL.',
            '**Plausible range for the population mean.** Roughly the estimate ± 2 SE: 92 ± 4, so 88 to 96 mg/dL.',
            '**Quadruple the sample.** With n = 100 and the same SD, SE = 10 / √100 = 1 mg/dL. The range for the mean narrows to about 90 to 94.',
          ],
        },
        {
          type: 'p',
          text: 'The two ranges answer different questions. "72 to 112" describes where individual people fall. "88 to 96" describes where the true average probably lies. Measuring four times as many people halved the second range and left the first unchanged.',
        },
      ],
    },
    checks: [
      {
        id: 'stats-1-c1',
        conceptId: 'stats.distributions',
        difficulty: 1,
        prompt:
          'Insulin levels in a group of patients are strongly right-skewed: most values are low and a few are very high. How do the mean and median compare?',
        answer: 1,
        choices: [
          {
            text: 'The mean is lower than the median',
            explanation: 'That happens with a long tail of low values (left skew). Here the extreme values are high, so they pull the mean up.',
          },
          {
            text: 'The mean is higher than the median',
            explanation: 'Correct. The few very high values pull the [[mean]] upward, while the [[median]] stays at the middle of the sorted values.',
          },
          {
            text: 'They are equal, because both measure the center',
            explanation: 'They agree only for symmetric distributions. Skew separates them.',
          },
          {
            text: 'It cannot be predicted from the shape',
            explanation: 'The direction of the skew tells you the direction of the gap: the mean moves toward the long tail.',
          },
        ],
      },
      {
        id: 'stats-1-c2',
        conceptId: 'stats.distributions',
        difficulty: 1,
        prompt:
          'A lab value is normally distributed with mean 100 and SD 15. Roughly what share of people have values between 70 and 130?',
        answer: 2,
        choices: [
          { text: 'About 50%', explanation: 'Half of values lie within about 0.67 SD of the mean. The range 70 to 130 is much wider: 2 SD each side.' },
          { text: 'About 68%', explanation: '68% is the share within 1 SD, which here is 85 to 115.' },
          { text: 'About 95%', explanation: 'Correct. 70 to 130 is the mean ± 2 SD, which covers about 95% of a [[normal distribution]].' },
          { text: 'About 99.7%', explanation: '99.7% is the share within 3 SD, which here is 55 to 145.' },
        ],
      },
      {
        id: 'stats-1-c3',
        conceptId: 'stats.sampling',
        difficulty: 1,
        prompt: 'A sample of 64 people has a mean HbA1c of 6.0% with SD 0.8. What is the standard error of the mean?',
        answer: 0,
        choices: [
          { text: '0.1', explanation: 'Correct. SE = SD / √n = 0.8 / 8 = 0.1.' },
          { text: '0.8', explanation: 'That is the SD, the spread of individuals. The [[standard error]] divides it by √n.' },
          { text: '0.0125', explanation: 'That divides by n (0.8 / 64). The formula divides by the square root of n.' },
          { text: '6.4', explanation: 'That multiplies SD by √n. Uncertainty in the mean falls with more data, it does not rise.' },
        ],
      },
      {
        id: 'stats-1-c4',
        conceptId: 'stats.sampling',
        difficulty: 2,
        prompt: 'You increase a study from 50 to 5,000 participants drawn from the same population. What do you expect?',
        answer: 3,
        choices: [
          {
            text: 'Both the SD and the SE shrink by a factor of 10',
            explanation: 'Only the SE shrinks. The SD estimates how variable people are, and people do not become more alike because you measured more of them.',
          },
          {
            text: 'The SD shrinks by a factor of 10 and the SE stays the same',
            explanation: 'This swaps the two. SD is a property of the population; SE depends on n.',
          },
          {
            text: 'The SE shrinks by a factor of 100',
            explanation: 'SE falls with √n, not n. A 100-fold increase in n gives a 10-fold decrease in SE.',
          },
          {
            text: 'The SD stays about the same and the SE shrinks by a factor of 10',
            explanation: 'Correct. n grew 100-fold, √100 = 10, so the [[standard error]] falls 10-fold while the [[standard deviation]] is unchanged.',
          },
        ],
      },
    ],
    challenge: [
      {
        id: 'stats-1-x1',
        conceptId: 'stats.sampling',
        difficulty: 3,
        prompt:
          'A pilot study with 25 participants estimates mean fasting glucose with a standard error of 2 mg/dL. You want a standard error of 0.5 mg/dL. Assuming the same SD, how many participants do you need?',
        answer: 2,
        choices: [
          { text: '100', explanation: 'Four times the sample halves the SE, giving 1 mg/dL. You need to quarter it.' },
          { text: '200', explanation: 'This scales n by 8, which divides the SE by √8 ≈ 2.8, giving about 0.7 mg/dL.' },
          {
            text: '400',
            explanation: 'Correct. The SD is 2 × √25 = 10. For SE 0.5 you need √n = 10 / 0.5 = 20, so n = 400: a 4-fold cut in SE costs 16 times the sample.',
          },
          { text: '1,600', explanation: 'That would give SE = 10 / 40 = 0.25 mg/dL, twice as precise as required.' },
        ],
      },
      {
        id: 'stats-1-x2',
        conceptId: 'stats.distributions',
        difficulty: 3,
        prompt:
          'A paper reports the expression of a gene in 100 patients as "5.0 ± 0.3" without saying what the ± means. A second lab measures one new patient at 7.0. Under which reading is that new value unremarkable?',
        answer: 1,
        choices: [
          {
            text: 'If 0.3 is the SD, because 7.0 is then within the normal range of individuals',
            explanation: 'With SD 0.3, a value of 7.0 is more than 6 SD above the mean, which would be extremely unusual.',
          },
          {
            text: 'If 0.3 is the SE, because the SD is then 3.0 and 7.0 is less than 1 SD above the mean',
            explanation: 'Correct. SD = SE × √n = 0.3 × 10 = 3.0, so 7.0 sits about 0.67 SD above the mean, an ordinary individual value.',
          },
          {
            text: 'Under either reading, because one patient cannot be compared with a mean',
            explanation: 'A single value can be compared with a distribution, as long as you use the SD. The two readings give very different answers.',
          },
          {
            text: 'Under neither reading, because 7.0 lies outside 5.0 ± 0.3 in both cases',
            explanation: 'An interval of mean ± SE describes uncertainty in the mean, not the range of individuals. Individuals spread over several SD.',
          },
        ],
      },
    ],
  },

  // ------------------------------------------------------------------ 2
  {
    id: 'stats-2',
    strand: 'stats',
    order: 2,
    tier: 'novice',
    title: 'What a p-value is and is not',
    minutes: 8,
    conceptIds: ['stats.hypothesis-testing', 'stats.p-value'],
    summary:
      'The logic of a hypothesis test, the exact definition of a p-value, and the misreadings that appear even in published papers.',
    body: [
      { type: 'h', text: 'The logic of a test' },
      {
        type: 'p',
        text: 'A hypothesis test starts from a [[null hypothesis]] (H0), usually "no difference" or "no association", and an [[alternative hypothesis]] (H1) that there is one. From the data you compute a [[test statistic]]: one number that measures how far the result is from what H0 predicts. A common form is',
      },
      { type: 'code', text: 'z = (observed estimate − value expected under H0) / standard error' },
      {
        type: 'p',
        text: 'Before looking at the data you choose a [[significance level]], α, conventionally 0.05. If the p-value falls below α you reject H0. Two errors are possible.',
      },
      {
        type: 'table',
        head: ['', 'H0 is true', 'H0 is false'],
        rows: [
          ['Reject H0', '[[Type I error]] (false positive), rate α', 'Correct detection'],
          ['Do not reject H0', 'Correct', '[[Type II error]] (false negative), rate β'],
        ],
      },
      { type: 'h', text: 'The exact definition' },
      {
        type: 'p',
        text: 'The [[p-value]] is the probability, computed assuming the null hypothesis and the model\'s other assumptions are true, of obtaining a test statistic at least as extreme as the one actually observed.',
      },
      {
        type: 'p',
        text: 'In symbols it is P(data this extreme | H0). It is a statement about the data given a hypothesis, not about the hypothesis given the data. For a z statistic and a two-sided test, |z| = 1.96 gives p = 0.05, |z| = 2.58 gives p = 0.01 and |z| = 3.29 gives p = 0.001.',
      },
      { type: 'h', text: 'Common misreadings' },
      {
        type: 'list',
        items: [
          '**"p is the probability that H0 is true."** No. That is P(H0 | data), which also depends on how plausible H0 was beforehand.',
          '**"p is the probability the result is due to chance."** No. The calculation already assumes chance alone is operating.',
          '**"1 − p is the probability the effect is real."** No, for the same reason.',
          '**"A small p means a large effect."** No. A tiny effect gives a tiny p when the sample is huge.',
          '**"p > 0.05 shows there is no effect."** No. Failing to reject H0 can simply mean the study was too small.',
          '**"p = 0.03 means a 97% chance the result will replicate."** No. Replication depends on the true effect and the size of the new study.',
        ],
      },
      {
        type: 'note',
        kind: 'caution',
        text: 'The threshold 0.05 is a convention, not a law of nature. p = 0.049 and p = 0.051 are practically the same evidence. Report the actual p-value and the estimated effect, not just "significant" or "not significant".',
      },
      {
        type: 'note',
        kind: 'key',
        text: 'A p-value answers one question: if there were truly no effect, how often would data at least this extreme turn up? It does not tell you the probability that the hypothesis is true, or how big the effect is.',
      },
    ],
    analogy: {
      text: 'A significance level works like the alert threshold on a monitor. You set the threshold so that, when the system is healthy, the alarm fires only 5% of the time. That 5% is the false-alarm rate, α. A p-value below α is the alarm firing. A type II error is an outage the monitor missed.',
      breaksDown:
        'With a monitor you usually know from history how often real incidents occur, so you can judge how likely a given alert is to be real. A p-value contains no such information: the same p = 0.03 means something different for a well-motivated hypothesis than for one of 10,000 long shots. A monitor also checks continuously against a fixed rule, while researchers can change the analysis after seeing the data, which silently raises the false-alarm rate.',
    },
    workedExample: {
      title: 'A small trial of a glucose-lowering drug',
      blocks: [
        {
          type: 'p',
          text: 'A trial gives 50 people a new drug and 50 a placebo, then compares the fall in [[fasting glucose]]. The drug group falls by 8 mg/dL more on average. The SD of the change is 20 mg/dL in each group.',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            '**State H0.** The drug and placebo produce the same average change, so the true difference is 0.',
            '**Standard error of the difference.** √(20²/50 + 20²/50) = √(8 + 8) = √16 = 4 mg/dL.',
            '**Test statistic.** z = (8 − 0) / 4 = 2.0.',
            '**P-value.** For a two-sided test, |z| = 2.0 gives p ≈ 0.046.',
            '**Decision.** 0.046 < 0.05, so H0 is rejected at α = 0.05.',
          ],
        },
        {
          type: 'p',
          text: 'What this means: if the drug did nothing, a difference of 8 mg/dL or more in either direction would arise in about 4.6% of such trials. What it does not mean: that there is a 95.4% chance the drug works. The result sits just under the threshold, so a sensible reader treats it as moderate evidence that needs replication.',
        },
      ],
    },
    checks: [
      {
        id: 'stats-2-c1',
        conceptId: 'stats.hypothesis-testing',
        difficulty: 1,
        prompt:
          'A study compares HbA1c between people who carry a genetic variant and people who do not. What is the usual null hypothesis?',
        answer: 0,
        choices: [
          {
            text: 'Mean HbA1c is the same in carriers and non-carriers',
            explanation: 'Correct. The [[null hypothesis]] is the "no difference" claim that the test tries to find evidence against.',
          },
          {
            text: 'Mean HbA1c is higher in carriers',
            explanation: 'That is a directional alternative hypothesis, the kind of claim the study hopes to support.',
          },
          {
            text: 'Mean HbA1c differs between carriers and non-carriers',
            explanation: 'That is the two-sided alternative hypothesis, not the null.',
          },
          {
            text: 'The sample is too small to detect a difference',
            explanation: 'That is a statement about the study\'s power, not a hypothesis about the population.',
          },
        ],
      },
      {
        id: 'stats-2-c2',
        conceptId: 'stats.hypothesis-testing',
        difficulty: 1,
        prompt:
          'A trial concludes that a drug lowers blood glucose, but in truth the drug has no effect. What kind of error is this?',
        answer: 2,
        choices: [
          {
            text: 'A type II error',
            explanation: 'A [[type II error]] is the opposite: missing an effect that really exists.',
          },
          {
            text: 'A sampling error that a larger trial would always avoid',
            explanation: 'At a fixed α, false positives occur at rate α when the null is true, whatever the sample size.',
          },
          {
            text: 'A type I error',
            explanation: 'Correct. Rejecting a true null hypothesis is a [[type I error]], a false positive.',
          },
          {
            text: 'A confounding error',
            explanation: 'Confounding is a flaw in design, covered later. Here the error is simply chance pushing a true null past the threshold.',
          },
        ],
      },
      {
        id: 'stats-2-c3',
        conceptId: 'stats.p-value',
        difficulty: 1,
        prompt: 'A test gives p = 0.02. Which statement is correct?',
        answer: 3,
        choices: [
          {
            text: 'There is a 2% probability that the null hypothesis is true',
            explanation: 'This is the most common misreading. A p-value is computed assuming the null is true, so it cannot be the probability of the null.',
          },
          {
            text: 'There is a 98% probability that the effect is real',
            explanation: 'This is the same misreading turned around. The probability of the hypothesis depends on prior plausibility, which p ignores.',
          },
          {
            text: 'The effect is large enough to matter clinically',
            explanation: 'A p-value says nothing direct about size. Small effects give small p-values in large samples.',
          },
          {
            text: 'If the null hypothesis were true, data at least this extreme would occur about 2% of the time',
            explanation: 'Correct. That is the definition of a [[p-value]]: P(data this extreme | H0).',
          },
        ],
      },
      {
        id: 'stats-2-c4',
        conceptId: 'stats.p-value',
        difficulty: 2,
        prompt:
          'A study of 16 patients finds that a treatment changes a blood marker, with p = 0.30. The authors write: "the treatment has no effect on the marker." What is wrong?',
        answer: 1,
        choices: [
          {
            text: 'Nothing. p > 0.05 demonstrates that the null hypothesis is true',
            explanation: 'A test can reject the null or fail to reject it. It never proves the null.',
          },
          {
            text: 'A non-significant result in a small study is also consistent with a real effect the study could not detect',
            explanation: 'Correct. Absence of evidence is not evidence of absence. With 16 patients the [[type II error]] rate may be high.',
          },
          {
            text: 'They should have said there is a 30% chance that the treatment works',
            explanation: 'A p-value is not the probability of either hypothesis.',
          },
          {
            text: 'They should have used α = 0.50 so that the result counted as significant',
            explanation: 'Raising α after seeing the data just raises the false positive rate. The threshold must be set in advance.',
          },
        ],
      },
    ],
    challenge: [
      {
        id: 'stats-2-x1',
        conceptId: 'stats.p-value',
        difficulty: 3,
        prompt:
          'A lab tests 1,000 candidate drug targets. Suppose 100 have a real effect and 900 do not. Each test uses α = 0.05 and detects a real effect 80% of the time. Among the targets that come out significant, roughly what share are false positives?',
        answer: 2,
        choices: [
          {
            text: 'About 5%, because α = 0.05',
            explanation: 'α is the false positive rate among true nulls, not the share of false positives among significant results. Mixing these up is the core misreading of p-values.',
          },
          {
            text: 'About 20%, because 20% of real effects are missed',
            explanation: 'The 20% is the type II error rate. It reduces true positives but is not the share of false ones.',
          },
          {
            text: 'About 36%',
            explanation: 'Correct. True positives: 0.8 × 100 = 80. False positives: 0.05 × 900 = 45. Share false = 45 / 125 = 36%.',
          },
          {
            text: 'About 90%, because 90% of the hypotheses are null',
            explanation: 'Only 5% of the nulls reach significance, so they are heavily filtered. 90% is their share before testing.',
          },
        ],
      },
      {
        id: 'stats-2-x2',
        conceptId: 'stats.hypothesis-testing',
        difficulty: 3,
        prompt:
          'Expression of a gene is 1.5 units higher in diseased tissue than in healthy tissue, with a standard error of 0.5 for the difference. Using a two-sided z test, where does the p-value fall?',
        answer: 0,
        choices: [
          {
            text: 'Between 0.001 and 0.01',
            explanation: 'Correct. z = 1.5 / 0.5 = 3.0, which lies between 2.58 (p = 0.01) and 3.29 (p = 0.001). The exact value is about 0.003.',
          },
          {
            text: 'Between 0.01 and 0.05',
            explanation: 'That range corresponds to |z| between 1.96 and 2.58. Here z = 3.0.',
          },
          {
            text: 'Above 0.05',
            explanation: 'That would need |z| below 1.96. The estimate is 3 standard errors from zero.',
          },
          {
            text: 'Below 0.001',
            explanation: 'That needs |z| above 3.29. z = 3.0 falls just short.',
          },
        ],
      },
    ],
  },

  // ------------------------------------------------------------------ 3
  {
    id: 'stats-3',
    strand: 'stats',
    order: 3,
    tier: 'developing',
    title: 'Confidence intervals, effect size and power',
    minutes: 9,
    conceptIds: ['stats.confidence-intervals', 'stats.power'],
    summary:
      'Why an estimate with a range tells you more than a p-value, and how to judge whether a study was big enough to find what it looked for.',
    body: [
      { type: 'h', text: 'A range instead of a verdict' },
      {
        type: 'p',
        text: 'A [[confidence interval]] (CI) puts a range around an estimate. For estimates that are approximately normal, the 95% CI is',
      },
      { type: 'code', text: '95% CI = estimate ± 1.96 × SE' },
      {
        type: 'p',
        text: 'Say a drug lowers [[HbA1c]] (a blood measure of average glucose over recent months) by 0.5 percentage points more than placebo, with SE 0.2. The 95% CI is 0.5 ± 0.39, so 0.11 to 0.89.',
      },
      {
        type: 'p',
        text: 'The correct interpretation is about the procedure. If you repeated the study many times and built an interval each time, about 95% of those intervals would contain the true value. Informally, the interval is the set of true values reasonably compatible with the data. It also links to testing: a 95% CI that excludes zero corresponds to a two-sided p below 0.05.',
      },
      {
        type: 'note',
        kind: 'caution',
        text: 'A 95% CI is not the range that contains 95% of patients, and strictly it is not "a 95% probability that the true value is in this particular interval". The true value is fixed. It is the interval that varies from study to study.',
      },
      { type: 'h', text: 'Effect size versus significance' },
      {
        type: 'p',
        text: 'The [[effect size]] is how big the difference is, in real units. A p-value blends effect size with sample size, so it cannot tell you whether a result matters. A trial with 100,000 people per arm could find an HbA1c difference of 0.02 points (SD 1) with z ≈ 4.5 and p < 0.0001. That is highly significant and far too small to matter to any patient. The estimate and its CI show this at a glance. The p-value hides it.',
      },
      { type: 'h', text: 'Power' },
      {
        type: 'p',
        text: '[[Statistical power]] is the probability that a study rejects the null hypothesis when a real effect of a specified size exists. It equals 1 − β, where β is the type II error rate. Studies are conventionally designed for 80% or 90% power. Four things drive it.',
      },
      {
        type: 'table',
        head: ['Driver', 'Change', 'Effect on power'],
        rows: [
          ['Sample size n', 'Larger', 'Higher, because SE shrinks'],
          ['True effect size', 'Larger', 'Higher, because the signal is easier to see'],
          ['Variance of the outcome', 'Smaller', 'Higher, because there is less noise'],
          ['Significance level α', 'Stricter (smaller)', 'Lower, because the bar is higher'],
        ],
      },
      {
        type: 'p',
        text: 'Low power has two costs. Real effects are missed. And when an underpowered study does reach significance, its estimate tends to exaggerate the true effect, because only the lucky overestimates clear the bar.',
      },
      {
        type: 'note',
        kind: 'key',
        text: 'Read the estimate and its confidence interval first. They tell you how big the effect might be and how precisely it is known. Significance alone tells you neither.',
      },
    ],
    analogy: {
      text: 'Power is like the sensitivity of a benchmark for catching a performance regression. If run-to-run timing noise is large and the regression is 1%, three runs will not show it. More runs (n), a bigger regression (effect size) or a quieter machine (variance) all make detection more likely. A stricter rule for declaring a regression (α) makes it less likely.',
      breaksDown:
        'You can rerun a benchmark a thousand times for almost nothing and you can measure the noise first. Each extra participant in a clinical study costs money, time and some risk to a person, and the true effect size is unknown when the study is planned, so power calculations rest on an assumed effect that may be wrong.',
    },
    workedExample: {
      title: 'How many patients for an HbA1c trial?',
      blocks: [
        {
          type: 'p',
          text: 'You plan a two-arm trial. You want 80% power to detect a true difference of δ = 0.5 HbA1c points, at two-sided α = 0.05. The SD of HbA1c in such patients is about σ = 1.0. The standard formula for the size of each group is',
        },
        { type: 'code', text: 'n per group = 2 × (z_α + z_β)² × σ² / δ²' },
        {
          type: 'list',
          ordered: true,
          items: [
            '**Constants.** z_α = 1.96 for two-sided α = 0.05. z_β = 0.84 for 80% power.',
            '**Sum and square.** (1.96 + 0.84)² = 2.8² = 7.84.',
            '**Plug in.** n = 2 × 7.84 × 1.0² / 0.5² = 15.68 / 0.25 = 62.7. Round up: 63 per group, 126 in total.',
            '**Halve the effect.** For δ = 0.25, n = 15.68 / 0.0625 = 250.9, so 251 per group. Half the effect needs four times the patients.',
            '**Halve the noise.** With σ = 0.5 and δ = 0.5, n = 2 × 7.84 × 0.25 / 0.25 = 15.7, so 16 per group.',
          ],
        },
        {
          type: 'p',
          text: 'Sample size depends on the ratio σ / δ, squared. This is why researchers work hard on precise measurement and why small effects, such as those of most common genetic variants, need very large studies.',
        },
      ],
    },
    checks: [
      {
        id: 'stats-3-c1',
        conceptId: 'stats.confidence-intervals',
        difficulty: 1,
        prompt:
          'A treatment lowers fasting glucose by 10 mg/dL compared with placebo, with a standard error of 3 mg/dL. What is the approximate 95% confidence interval?',
        answer: 1,
        choices: [
          { text: '7 to 13 mg/dL', explanation: 'That is the estimate ± 1 SE, which covers only about 68%.' },
          { text: '4.1 to 15.9 mg/dL', explanation: 'Correct. 10 ± 1.96 × 3 = 10 ± 5.88.' },
          { text: '1 to 19 mg/dL', explanation: 'That is ± 3 SE, roughly a 99.7% interval.' },
          { text: '9.4 to 10.6 mg/dL', explanation: 'That divides the SE by 5 for no reason. The SE is already the uncertainty of the estimate.' },
        ],
      },
      {
        id: 'stats-3-c2',
        conceptId: 'stats.confidence-intervals',
        difficulty: 2,
        prompt: 'Which is the correct interpretation of "95% CI for the mean difference: 0.11 to 0.89"?',
        answer: 3,
        choices: [
          {
            text: '95% of patients had a difference between 0.11 and 0.89',
            explanation: 'A CI describes uncertainty about the average effect, not the spread of individual responses.',
          },
          {
            text: 'If the study were repeated, 95% of the new estimates would fall between 0.11 and 0.89',
            explanation: 'The interval is built to capture the true value, not future estimates, which would each have their own interval.',
          },
          {
            text: 'The null hypothesis has a 5% probability of being true',
            explanation: 'Neither a CI nor a p-value gives the probability of a hypothesis.',
          },
          {
            text: 'The interval came from a procedure that captures the true difference in about 95% of repeated studies',
            explanation: 'Correct. The 95% describes the long-run success rate of the method that produced the [[confidence interval]].',
          },
        ],
      },
      {
        id: 'stats-3-c3',
        conceptId: 'stats.power',
        difficulty: 1,
        prompt: 'Which change would reduce the power of a planned study?',
        answer: 0,
        choices: [
          {
            text: 'Tightening the significance level from 0.05 to 0.001',
            explanation: 'Correct. A stricter α raises the bar for rejection, so a real effect is missed more often unless n is increased.',
          },
          {
            text: 'Recruiting more participants',
            explanation: 'More participants shrink the standard error and raise power.',
          },
          {
            text: 'Using a more precise assay that reduces measurement noise',
            explanation: 'Lower variance makes the same effect easier to detect, which raises power.',
          },
          {
            text: 'Studying a dose expected to produce a larger effect',
            explanation: 'Larger true effects are easier to detect, which raises power.',
          },
        ],
      },
      {
        id: 'stats-3-c4',
        conceptId: 'stats.power',
        difficulty: 2,
        prompt: 'A study has 80% power to detect a 0.5 point difference in HbA1c. What does that mean?',
        answer: 2,
        choices: [
          {
            text: 'There is an 80% probability that the true difference is 0.5 points',
            explanation: 'Power is calculated assuming a particular true effect. It says nothing about how likely that effect is.',
          },
          {
            text: 'If the study gives a significant result, there is an 80% chance it is a true positive',
            explanation: 'That quantity also depends on how often tested hypotheses are true, which power does not include.',
          },
          {
            text: 'If the true difference is 0.5 points, the study will reach significance about 80% of the time',
            explanation: 'Correct. [[Statistical power]] is the probability of detection given that an effect of the stated size exists.',
          },
          {
            text: 'The study will produce a false positive 20% of the time',
            explanation: 'The 20% is the false negative rate, β. The false positive rate is α.',
          },
        ],
      },
    ],
    challenge: [
      {
        id: 'stats-3-x1',
        conceptId: 'stats.power',
        difficulty: 3,
        prompt:
          'Using n per group = 2 × (z_α + z_β)² × σ² / δ² with (1.96 + 0.84)² = 7.84, how many participants per group are needed to detect a 5 mg/dL difference in fasting glucose when the SD is 15 mg/dL (80% power, two-sided α = 0.05)?',
        answer: 3,
        choices: [
          { text: '48', explanation: 'That uses σ / δ = 3 without squaring it: 2 × 7.84 × 3 ≈ 47. The ratio must be squared.' },
          { text: '63', explanation: 'That is the answer when σ / δ = 2. Here σ / δ = 15 / 5 = 3.' },
          { text: '71', explanation: 'That omits the factor of 2 for comparing two groups: 7.84 × 9 ≈ 70.6.' },
          { text: '142', explanation: 'Correct. n = 2 × 7.84 × 15² / 5² = 2 × 7.84 × 9 = 141.1, rounded up to 142.' },
        ],
      },
      {
        id: 'stats-3-x2',
        conceptId: 'stats.confidence-intervals',
        difficulty: 3,
        prompt:
          'Study A (20 patients): HbA1c reduction 0.6 points, 95% CI −0.1 to 1.3, p = 0.09. Study B (20,000 patients): reduction 0.05 points, 95% CI 0.01 to 0.09, p = 0.01. Which reading is best supported?',
        answer: 1,
        choices: [
          {
            text: 'B shows the drug works and A shows it does not',
            explanation: 'This reads only the p-values. A does not show absence of an effect: its interval includes large benefits.',
          },
          {
            text: 'A is compatible with anything from no effect to a large one, while B pins down an effect that is real but very small',
            explanation: 'Correct. A is imprecise and cannot rule a meaningful effect in or out. B is precise, and its whole interval is too small to matter clinically.',
          },
          {
            text: 'A shows the larger effect, so its drug is the better one',
            explanation: 'A\'s estimate is larger but so uncertain that its interval includes zero. A point estimate from 20 patients is not reliable on its own.',
          },
          {
            text: 'The two studies contradict each other, so one must be flawed',
            explanation: 'B\'s interval lies inside A\'s. The results are statistically compatible; they differ in precision.',
          },
        ],
      },
    ],
  },

  // ------------------------------------------------------------------ 4
  {
    id: 'stats-4',
    strand: 'stats',
    order: 4,
    tier: 'developing',
    title: 'Confounding and study designs',
    minutes: 9,
    conceptIds: ['stats.confounding', 'stats.study-designs'],
    summary:
      'How a third variable can fake or hide an association, and what each of the four main study designs can and cannot show.',
    body: [
      { type: 'h', text: 'What confounding is' },
      {
        type: 'p',
        text: 'Studies ask whether an exposure (a drug, a habit, a gene variant) affects an outcome (a disease, a lab value). A [[confounder]] is a third variable that distorts the comparison. It must meet three conditions.',
      },
      {
        type: 'list',
        ordered: true,
        items: [
          'It is associated with the exposure.',
          'It affects the outcome independently of the exposure.',
          'It is not on the causal path from exposure to outcome.',
        ],
      },
      {
        type: 'p',
        text: 'Example: people who drink diet soda have more [[type 2 diabetes]]. Obesity is a plausible confounder. Heavier people more often choose diet drinks (condition 1), obesity raises diabetes risk whatever you drink (condition 2), and diet soda does not act by causing obesity in this story (condition 3).',
      },
      {
        type: 'p',
        text: 'A variable that fails condition 3 is a [[mediator]]. If exercise lowers diabetes risk partly by reducing weight, weight is a step in the mechanism. Adjusting for it would remove part of the real effect. A separate problem is [[reverse causation]]: early, undiagnosed diabetes might make people switch to diet soda.',
      },
      { type: 'h', text: 'Four designs' },
      {
        type: 'table',
        head: ['Design', 'How it works', 'Can show', 'Cannot show or main weakness'],
        rows: [
          [
            '[[Randomized controlled trial]]',
            'Chance assigns the exposure',
            'Causation: randomization balances known and unknown confounders on average',
            'Often short, costly and done in selected patients. Many exposures cannot be randomized',
          ],
          [
            '[[Cohort study]]',
            'Record exposure, follow people forward',
            'Time order, incidence, relative risk, several outcomes',
            'Confounding remains. Slow and inefficient for rare diseases',
          ],
          [
            '[[Case-control study]]',
            'Pick cases and controls, look back at exposure',
            'Associations for rare diseases, as odds ratios',
            'No incidence or absolute risk. Prone to [[recall bias]] and poor choice of controls',
          ],
          [
            '[[Cross-sectional study]]',
            'Measure exposure and outcome once',
            'Prevalence and associations at one moment',
            'No time order, so cause and effect cannot be separated',
          ],
        ],
      },
      { type: 'h', text: 'Dealing with confounding' },
      {
        type: 'p',
        text: 'Observational studies handle measured confounders by restricting who is included, matching, stratifying or adjusting in a regression model. None of these touches confounders that were not measured or were measured badly. That leftover is called residual confounding, and it is the main reason observational findings are sometimes overturned by trials.',
      },
      {
        type: 'p',
        text: 'Genetic studies are usually case-control and have one advantage: your inherited DNA is fixed at conception, so disease cannot change it and reverse causation is ruled out. They still have a confounder of their own, [[population stratification]]: if cases and controls differ in ancestry, any variant whose frequency differs by ancestry will look associated with the disease.',
      },
      {
        type: 'note',
        kind: 'caution',
        text: '"Adjusted for confounders" means adjusted for the confounders the authors measured. It is not a guarantee that the remaining association is causal.',
      },
      {
        type: 'note',
        kind: 'key',
        text: 'Only randomization deals with confounders you did not think of. Every observational design leaves the question "what else differs between these groups?" open.',
      },
    ],
    analogy: {
      text: 'A randomized trial is an A/B test: users are assigned to a variant by a random number, so nothing about the user can explain a difference in outcome. An observational study is like mining production logs to compare users who turned a feature on with users who did not. Those who opted in may be power users to begin with, and that pre-existing difference is a confounder.',
      breaksDown:
        'In software you can almost always run the A/B test. In human disease you often cannot: nobody can be randomized to smoke, to carry a gene variant, or to twenty years of a diet. Users in an A/B test are also numerous and quick to measure, while trial participants are few, selected, and followed for a short time compared with the decades over which diseases such as dementia develop.',
    },
    workedExample: {
      title: 'Diet soda and diabetes, stratified by obesity',
      blocks: [
        {
          type: 'p',
          text: 'An invented cohort of 2,000 adults is followed for ten years. Overall, 130 of 800 diet soda drinkers develop type 2 diabetes (16.25%) against 120 of 1,200 non-drinkers (10%). The crude [[relative risk]] is 16.25 / 10 ≈ 1.6. Now split the cohort by obesity.',
        },
        {
          type: 'table',
          head: ['Stratum', 'Diet soda', 'No diet soda', 'Relative risk'],
          rows: [
            ['Not obese', '10 / 200 = 5%', '40 / 800 = 5%', '1.0'],
            ['Obese', '120 / 600 = 20%', '80 / 400 = 20%', '1.0'],
            ['Everyone', '130 / 800 = 16.25%', '120 / 1,200 = 10%', '≈ 1.6'],
          ],
        },
        {
          type: 'list',
          ordered: true,
          items: [
            '**Condition 1.** Obesity is linked to exposure: 600 of 800 drinkers are obese (75%), against 400 of 1,200 non-drinkers (33%).',
            '**Condition 2.** Obesity raises risk on its own: 20% against 5% among non-drinkers.',
            '**Result.** Within each stratum, drinkers and non-drinkers have identical risk.',
          ],
        },
        {
          type: 'p',
          text: 'The crude association arose entirely because drinkers were more often obese. Real data are never this clean, and stratifying only works for confounders you measured.',
        },
      ],
    },
    checks: [
      {
        id: 'stats-4-c1',
        conceptId: 'stats.confounding',
        difficulty: 1,
        prompt:
          'An observational study finds that coffee drinkers have more lung cancer. Smoking is proposed as a confounder. Which pair of facts would make it one?',
        answer: 2,
        choices: [
          {
            text: 'Smoking is caused by coffee, and smoking causes lung cancer',
            explanation: 'Then smoking would lie on the causal path from coffee to cancer. That makes it a mediator, not a confounder.',
          },
          {
            text: 'Smoking causes lung cancer, and smokers and non-smokers drink equal amounts of coffee',
            explanation: 'If smoking is unrelated to coffee drinking it cannot distort the coffee comparison. Condition 1 fails.',
          },
          {
            text: 'Smokers drink more coffee than non-smokers, and smoking causes lung cancer',
            explanation: 'Correct. Smoking is associated with the exposure and independently causes the outcome, without being a consequence of coffee.',
          },
          {
            text: 'Smokers drink more coffee, and smoking has no effect on lung cancer',
            explanation: 'A variable with no effect on the outcome cannot confound. Condition 2 fails.',
          },
        ],
      },
      {
        id: 'stats-4-c2',
        conceptId: 'stats.confounding',
        difficulty: 2,
        prompt:
          'A drug lowers heart attack risk by lowering blood pressure. An analyst "adjusts for" blood pressure measured after treatment and finds the drug no longer appears to help. What went wrong?',
        answer: 0,
        choices: [
          {
            text: 'Blood pressure is a mediator, so adjusting for it removed the effect the drug actually has',
            explanation: 'Correct. A [[mediator]] is on the causal path. Holding it fixed blocks the mechanism you are trying to measure.',
          },
          {
            text: 'Blood pressure is a confounder, and the adjusted result is the true one',
            explanation: 'A confounder must not be caused by the exposure. Here the drug changes blood pressure, which violates condition 3.',
          },
          {
            text: 'The sample must have been too small',
            explanation: 'Sample size is not the issue. The adjustment itself removes the real effect at any sample size.',
          },
          {
            text: 'This is reverse causation',
            explanation: 'Reverse causation would mean heart attacks causing drug use. The problem here is adjusting for a step in the mechanism.',
          },
        ],
      },
      {
        id: 'stats-4-c3',
        conceptId: 'stats.study-designs',
        difficulty: 1,
        prompt:
          'Researchers recruit 500 people with frontotemporal dementia and 500 people of similar age without it, then compare how many in each group carry a particular genetic variant. What design is this?',
        answer: 3,
        choices: [
          {
            text: 'A randomized controlled trial',
            explanation: 'Nothing was assigned by the researchers. Genotypes cannot be randomized by an investigator.',
          },
          {
            text: 'A cohort study',
            explanation: 'A cohort starts from exposure and follows people forward to see who becomes ill. This study started from disease status.',
          },
          {
            text: 'A cross-sectional study',
            explanation: 'A cross-sectional study samples a population without selecting on the outcome. Here participants were chosen because they were cases or controls.',
          },
          {
            text: 'A case-control study',
            explanation: 'Correct. Participants are selected by outcome and then compared on exposure, the defining feature of a [[case-control study]].',
          },
        ],
      },
      {
        id: 'stats-4-c4',
        conceptId: 'stats.study-designs',
        difficulty: 2,
        prompt:
          'A survey measures vitamin D levels and depression in 3,000 adults on a single day and finds that low vitamin D goes with depression. What can this design not establish?',
        answer: 1,
        choices: [
          {
            text: 'How common depression is in the surveyed population',
            explanation: 'Prevalence is exactly what a cross-sectional study estimates well.',
          },
          {
            text: 'Whether low vitamin D came before the depression or after it',
            explanation: 'Correct. A [[cross-sectional study]] has no time order, so depressed people going outdoors less would produce the same data.',
          },
          {
            text: 'Whether the association is statistically significant',
            explanation: 'Significance can be tested in any design. It does not depend on time order.',
          },
          {
            text: 'Whether vitamin D and depression are associated in this sample',
            explanation: 'The association is the one thing the survey does show. What it means causally is the open question.',
          },
        ],
      },
    ],
    challenge: [
      {
        id: 'stats-4-x1',
        conceptId: 'stats.confounding',
        difficulty: 3,
        prompt:
          'In a cohort, type 2 diabetes develops in 64 of 500 people with low vitamin D and 35 of 600 with normal vitamin D. Split by obesity: among lean people, 4 of 100 (low) versus 20 of 500 (normal); among obese people, 60 of 400 (low) versus 15 of 100 (normal). What do these numbers show?',
        answer: 2,
        choices: [
          {
            text: 'Low vitamin D roughly doubles diabetes risk in both lean and obese people',
            explanation: 'Within strata the risks are equal: 4% versus 4% in lean people and 15% versus 15% in obese people.',
          },
          {
            text: 'Low vitamin D is harmful only in obese people',
            explanation: 'In obese people the risk is 60 / 400 = 15% with low vitamin D and 15 / 100 = 15% with normal levels. No difference.',
          },
          {
            text: 'The crude relative risk of about 2.2 disappears within strata, so obesity confounds the association',
            explanation: 'Correct. Crude: 12.8% versus 5.8%. Within strata the relative risk is 1.0. Obese people more often have low vitamin D (400 of 500 versus 100 of 600) and have higher risk.',
          },
          {
            text: 'Obesity is a mediator, so the crude relative risk is the correct causal estimate',
            explanation: 'Nothing in the data shows low vitamin D causing obesity. The pattern, an association that vanishes within strata, is what confounding by obesity produces.',
          },
        ],
      },
      {
        id: 'stats-4-x2',
        conceptId: 'stats.study-designs',
        difficulty: 3,
        prompt:
          'You want to know whether head injury in midlife raises the risk of frontotemporal dementia, a rare disease that appears decades later. Which design is the most practical first step, and what is its main weakness?',
        answer: 0,
        choices: [
          {
            text: 'A case-control study. Injury history relies on memory, which patients and their families may report differently from controls',
            explanation: 'Correct. Sampling on a rare outcome is efficient, but exposure is reconstructed afterwards, which invites [[recall bias]], made worse here because patients have memory problems.',
          },
          {
            text: 'A randomized controlled trial. It is expensive',
            explanation: 'Head injury cannot ethically be assigned. Cost is not the barrier.',
          },
          {
            text: 'A cross-sectional survey. Its sample would be too small',
            explanation: 'A general survey would capture very few people with a rare dementia, and it would still give no time order.',
          },
          {
            text: 'A new cohort study. It cannot establish time order',
            explanation: 'A cohort does establish time order. Its real problem here is needing a huge number of people followed for decades to see enough cases.',
          },
        ],
      },
    ],
  },

  // ------------------------------------------------------------------ 5
  {
    id: 'stats-5',
    strand: 'stats',
    order: 5,
    tier: 'proficient',
    title: 'Multiple testing and false discovery rate',
    minutes: 9,
    conceptIds: ['stats.multiple-testing', 'stats.fdr'],
    summary:
      'Why testing thousands of genes or millions of variants needs stricter thresholds, and how Bonferroni and Benjamini–Hochberg set them.',
    body: [
      { type: 'h', text: 'Many tests, many false alarms' },
      {
        type: 'p',
        text: 'A threshold of α = 0.05 allows a false positive in 5% of tests where the null hypothesis is true. That is tolerable for one test. Genomics runs thousands at once. An [[RNA-seq]] experiment, which measures the activity of every gene, tests about 20,000 genes. If no gene truly differs, 0.05 × 20,000 = 1,000 genes will still have p < 0.05.',
      },
      {
        type: 'p',
        text: 'The [[family-wise error rate]] (FWER) is the probability of at least one false positive across all the tests. For m independent tests of true nulls,',
      },
      { type: 'code', text: 'FWER = 1 − (1 − α)^m\nm = 20, α = 0.05:  1 − 0.95^20 ≈ 0.64' },
      { type: 'h', text: 'Bonferroni and the GWAS threshold' },
      {
        type: 'p',
        text: 'The [[Bonferroni correction]] tests each hypothesis at α / m. This keeps the FWER at or below α, whether or not the tests are independent.',
      },
      {
        type: 'p',
        text: 'A [[genome-wide association study]] (GWAS) tests millions of [[genetic variants]] for association with a disease. Neighboring variants are inherited together, a correlation called [[linkage disequilibrium]], so the tests are far from independent. Estimates for European-ancestry genomes put the effective number of independent common-variant tests at about one million. Bonferroni then gives',
      },
      { type: 'code', text: '0.05 / 1,000,000 = 5 × 10⁻⁸', caption: 'The conventional genome-wide significance threshold.' },
      { type: 'h', text: 'False discovery rate' },
      {
        type: 'p',
        text: 'Bonferroni guards against even one false positive. In an expression study that is too strict: you would accept a few false leads to avoid missing hundreds of real ones. The [[false discovery rate]] (FDR) is the expected proportion of false positives among the results you call significant. Controlling FDR at 5% means that, on average, about 5 of every 100 genes on your list are false.',
      },
      {
        type: 'p',
        text: 'The [[Benjamini–Hochberg procedure]] (BH) controls FDR at a chosen level q:',
      },
      {
        type: 'list',
        ordered: true,
        items: [
          'Sort the m p-values from smallest to largest and number them i = 1 to m.',
          'Compare each with its own threshold, (i / m) × q.',
          'Find the largest rank k whose p-value is at or below its threshold.',
          'Call ranks 1 to k significant, including any below k that missed their own threshold.',
        ],
      },
      {
        type: 'p',
        text: 'Software usually reports the result as an adjusted p-value or q-value per gene (the `padj` column in common RNA-seq tools). Keeping genes with adjusted p below 0.05 is the same as running BH with q = 0.05.',
      },
      {
        type: 'note',
        kind: 'caution',
        text: 'An FDR of 5% describes the list as a whole. It does not mean each gene on the list has a 5% chance of being false: genes near the cutoff are much more likely to be false than those at the top.',
      },
      {
        type: 'note',
        kind: 'key',
        text: 'FWER control (Bonferroni) limits the chance of any false positive. FDR control (Benjamini–Hochberg) limits the share of false positives among your hits. Choose by what a false lead costs you.',
      },
    ],
    analogy: {
      text: 'Multiple testing is a suite of flaky tests. If each test fails spuriously 5% of the time, one test is fairly trustworthy, but a suite of 1,000 will show about 50 red results on a perfectly good commit. Bonferroni is like making every test so strict that the whole suite almost never goes red by accident. FDR control is like accepting a triage queue in which a known small share of failures are flakes.',
      breaksDown:
        'A flaky test can be rerun in seconds, which is the cheapest correction of all. Rerunning a GWAS means recruiting tens of thousands of new people. Flaky tests are also treated as independent, while genomic tests are correlated (neighboring variants, co-regulated genes), which changes how many effective tests there are. And a real biological signal is not binary: effects can be real but tiny.',
    },
    workedExample: {
      title: 'Benjamini–Hochberg by hand on ten genes',
      blocks: [
        {
          type: 'p',
          text: 'Ten genes are tested for a difference in [[gene expression]] between diabetic and healthy pancreatic tissue. Use q = 0.05, so the threshold at rank i is (i / 10) × 0.05 = 0.005 × i.',
        },
        {
          type: 'table',
          head: ['Rank i', 'p-value', 'BH threshold', 'p ≤ threshold?'],
          rows: [
            ['1', '0.001', '0.005', 'Yes'],
            ['2', '0.004', '0.010', 'Yes'],
            ['3', '0.012', '0.015', 'Yes'],
            ['4', '0.018', '0.020', 'Yes'],
            ['5', '0.031', '0.025', 'No'],
            ['6', '0.045', '0.030', 'No'],
            ['7', '0.090', '0.035', 'No'],
            ['8', '0.210', '0.040', 'No'],
            ['9', '0.480', '0.045', 'No'],
            ['10', '0.770', '0.050', 'No'],
          ],
        },
        {
          type: 'list',
          ordered: true,
          items: [
            '**Largest passing rank.** k = 4, so BH calls genes 1 to 4 significant.',
            '**Compare with no correction.** Six genes have p < 0.05.',
            '**Compare with Bonferroni.** The threshold is 0.05 / 10 = 0.005, so only genes 1 and 2 pass.',
          ],
        },
        {
          type: 'p',
          text: 'BH sits between the two: stricter than raw p-values, less strict than Bonferroni. With 20,000 genes instead of ten the gap between the methods becomes very large.',
        },
      ],
    },
    checks: [
      {
        id: 'stats-5-c1',
        conceptId: 'stats.multiple-testing',
        difficulty: 2,
        prompt:
          'You run 10 independent tests at α = 0.05 and every null hypothesis is true. What is the probability of at least one false positive?',
        answer: 1,
        choices: [
          { text: '5%', explanation: 'That is the rate for a single test. The chance of at least one false alarm grows with the number of tests.' },
          { text: 'About 40%', explanation: 'Correct. 1 − 0.95¹⁰ ≈ 1 − 0.60 = 0.40. This is the [[family-wise error rate]].' },
          { text: '50%', explanation: 'Adding 10 × 0.05 gives 0.50, an upper bound. The exact value for independent tests is 1 − 0.95¹⁰ ≈ 0.40.' },
          { text: 'About 64%', explanation: 'That is the value for 20 tests: 1 − 0.95²⁰ ≈ 0.64.' },
        ],
      },
      {
        id: 'stats-5-c2',
        conceptId: 'stats.multiple-testing',
        difficulty: 2,
        prompt: 'Why is 5 × 10⁻⁸ used as the significance threshold in genome-wide association studies?',
        answer: 3,
        choices: [
          {
            text: 'It is 0.05 divided by the number of human genes',
            explanation: 'There are roughly 20,000 protein-coding genes, which would give 2.5 × 10⁻⁶. GWAS tests variants, not genes.',
          },
          {
            text: 'It is 0.05 divided by the three billion bases in the genome',
            explanation: 'That would be about 1.7 × 10⁻¹¹. Most bases do not vary commonly, and nearby variants are correlated.',
          },
          {
            text: 'It is the false discovery rate that journals require',
            explanation: 'The threshold controls the family-wise error rate through a Bonferroni correction. It is not an FDR.',
          },
          {
            text: 'It is 0.05 divided by roughly one million effectively independent common-variant tests',
            explanation: 'Correct. Because of [[linkage disequilibrium]], millions of tested variants behave like about a million independent tests, and 0.05 / 10⁶ = 5 × 10⁻⁸.',
          },
        ],
      },
      {
        id: 'stats-5-c3',
        conceptId: 'stats.fdr',
        difficulty: 2,
        prompt: 'An RNA-seq analysis reports 400 genes at FDR < 0.05. What is the best reading?',
        answer: 0,
        choices: [
          {
            text: 'About 20 of the 400 genes are expected to be false positives',
            explanation: 'Correct. FDR is the expected share of false positives among the discoveries: 0.05 × 400 = 20.',
          },
          {
            text: 'There is a 5% chance that the list contains any false positive at all',
            explanation: 'That describes the family-wise error rate. FDR allows some false positives by design.',
          },
          {
            text: 'Each gene had a raw p-value below 0.05',
            explanation: 'True but much too weak. Passing an FDR cutoff requires far smaller raw p-values than 0.05 when thousands of genes are tested.',
          },
          {
            text: '5% of all genes tested are false positives',
            explanation: 'FDR is a proportion of the genes called significant, not of all genes tested.',
          },
        ],
      },
      {
        id: 'stats-5-c4',
        conceptId: 'stats.fdr',
        difficulty: 2,
        prompt: 'When is controlling the FDR usually preferred over a Bonferroni correction?',
        answer: 2,
        choices: [
          {
            text: 'When only one hypothesis is being tested',
            explanation: 'With one test neither correction changes anything.',
          },
          {
            text: 'When a single false positive would be very costly, as in a confirmatory drug trial',
            explanation: 'That is the case for family-wise control, which limits the chance of any false positive.',
          },
          {
            text: 'In exploratory screens where many true effects are expected and hits will be followed up',
            explanation: 'Correct. Tolerating a small known share of false leads recovers many more real effects, and follow-up experiments weed out the false ones.',
          },
          {
            text: 'When the tests are correlated, because Bonferroni is invalid for correlated tests',
            explanation: 'Bonferroni remains valid under any correlation. It becomes conservative, not invalid.',
          },
        ],
      },
    ],
    challenge: [
      {
        id: 'stats-5-x1',
        conceptId: 'stats.fdr',
        difficulty: 3,
        prompt:
          'Five tests give sorted p-values 0.008, 0.025, 0.028, 0.045 and 0.300. Applying Benjamini–Hochberg at q = 0.05, how many are called significant?',
        answer: 2,
        choices: [
          {
            text: '1',
            explanation: 'This stops at the first failure (0.025 > 0.02). BH is a step-up procedure: you look for the largest passing rank, not the first failing one.',
          },
          {
            text: '2',
            explanation: 'This counts only the ranks that pass their own threshold (ranks 1 and 3). Everything up to the largest passing rank is included.',
          },
          {
            text: '3',
            explanation: 'Correct. Thresholds are 0.01, 0.02, 0.03, 0.04, 0.05. Rank 3 passes (0.028 ≤ 0.03) and is the largest that does, so ranks 1 to 3 are significant, including rank 2.',
          },
          {
            text: '4',
            explanation: 'That counts every p-value below 0.05, which is no correction at all. Rank 4 fails: 0.045 > 0.04.',
          },
        ],
      },
      {
        id: 'stats-5-x2',
        conceptId: 'stats.multiple-testing',
        difficulty: 3,
        prompt:
          'An experiment tests 20,000 genes and finds 1,500 with unadjusted p < 0.05. Assuming the large majority of genes truly do not differ, roughly what share of those 1,500 are false positives?',
        answer: 3,
        choices: [
          {
            text: 'About 5%',
            explanation: 'This confuses α with the false discovery proportion. α applies to the null genes, not to the list of hits.',
          },
          {
            text: 'About 7.5%, since 1,500 / 20,000 = 0.075',
            explanation: 'That is the share of genes with p < 0.05, not the share of those that are false.',
          },
          {
            text: 'About one third',
            explanation: 'This inverts the answer. Roughly 1,000 of the 1,500 are expected to be false, leaving about a third that are real.',
          },
          {
            text: 'About two thirds',
            explanation: 'Correct. Close to 0.05 × 20,000 = 1,000 null genes pass by chance, and 1,000 / 1,500 ≈ 67%. This is why raw p-values are not used for gene lists.',
          },
        ],
      },
    ],
  },

  // ------------------------------------------------------------------ 6
  {
    id: 'stats-6',
    strand: 'stats',
    order: 6,
    tier: 'proficient',
    title: 'Regression and odds ratios',
    minutes: 10,
    conceptIds: ['stats.regression', 'stats.odds-ratios'],
    summary:
      'How regression models estimate one variable\'s association with an outcome while holding others fixed, and how to compute and read an odds ratio.',
    body: [
      { type: 'h', text: 'Linear regression' },
      {
        type: 'p',
        text: '[[Linear regression]] models a continuous outcome as a weighted sum of predictors plus random error:',
      },
      { type: 'code', text: 'HbA1c = β0 + β1 × BMI + β2 × age + error' },
      {
        type: 'p',
        text: 'Each coefficient is a slope. If β1 = 0.05, then comparing two people of the same age, the one whose [[BMI]] (a weight-for-height index) is one unit higher has an [[HbA1c]] that is 0.05 points higher on average. Software reports each coefficient with a standard error, a confidence interval and a p-value for the null hypothesis that the coefficient is zero.',
      },
      { type: 'h', text: 'Adjusting for covariates' },
      {
        type: 'p',
        text: 'The phrase "of the same age" is the point. Including a [[covariate]] in the model means the other coefficients are estimated with that covariate held fixed. This is how observational studies adjust for measured confounders. Genetic association studies routinely include age, sex and measures of ancestry as covariates.',
      },
      {
        type: 'note',
        kind: 'caution',
        text: 'Adjustment only handles variables that are in the model, measured well, and related to the outcome in the form the model assumes. It does not turn an association into a causal effect, and adjusting for a mediator removes part of the effect you wanted to measure.',
      },
      { type: 'h', text: 'Logistic regression and odds' },
      {
        type: 'p',
        text: 'For a yes/no outcome such as disease status, a straight line can predict probabilities below 0 or above 1. [[Logistic regression]] instead models the log of the [[odds]], where odds = p / (1 − p):',
      },
      { type: 'code', text: 'log(odds of disease) = β0 + β1 × exposure + β2 × age + ...\nodds ratio for exposure = e^β1' },
      {
        type: 'p',
        text: 'The [[odds ratio]] (OR) compares the odds of the outcome between two groups. OR = 1 means no association, above 1 means higher odds with exposure, below 1 means lower. From a 2×2 table it is the cross-product ratio.',
      },
      {
        type: 'table',
        head: ['', 'Disease', 'No disease'],
        rows: [
          ['Exposed', 'a = 20', 'b = 80'],
          ['Unexposed', 'c = 10', 'd = 90'],
        ],
      },
      { type: 'code', text: 'OR = (a × d) / (b × c) = (20 × 90) / (80 × 10) = 2.25' },
      { type: 'h', text: 'Odds ratio versus relative risk' },
      {
        type: 'p',
        text: 'If that table came from a cohort, you can also compute risks: 20 / 100 = 20% and 10 / 100 = 10%. The [[relative risk]] (RR) is 2.0. The OR of 2.25 is further from 1. This always happens, and the gap grows as the outcome gets more common. For a rare outcome (2% versus 1%) the OR is 2.02, nearly equal to the RR.',
      },
      {
        type: 'p',
        text: 'A [[case-control study]] fixes the ratio of cases to controls by design, so risks cannot be computed from it. The OR can, because it comes out the same whether you sample by exposure or by outcome. That is why genetic studies report ORs.',
      },
      {
        type: 'note',
        kind: 'key',
        text: 'A regression coefficient is an association with the other variables in the model held fixed. In logistic regression, e^β is an odds ratio, and an odds ratio only approximates a relative risk when the outcome is rare.',
      },
    ],
    analogy: {
      text: 'Adjusting for a covariate is close in spirit to a GROUP BY. Instead of comparing exposed and unexposed people across the whole table, you compare them within groups that share the same age and sex, then combine the within-group differences. Regression does this with a formula instead of explicit groups, which lets it handle continuous covariates and many of them at once.',
      breaksDown:
        'A GROUP BY assumes nothing about the data. Regression assumes a specific form, for example that each extra year of age shifts the outcome by the same amount, and gives misleading answers when that form is wrong. And neither can group by a column that is not in the table: unmeasured confounders stay unadjusted.',
    },
    workedExample: {
      title: 'A TCF7L2 variant in a diabetes case-control study',
      blocks: [
        {
          type: 'p',
          text: 'TCF7L2 is a gene in which a common [[variant]] is one of the strongest known common genetic risk factors for [[type 2 diabetes]]. The counts below are invented to give a realistic effect size. A study genotypes 500 cases and 500 controls and records who carries the risk [[allele]] (the version of the DNA sequence linked to higher risk).',
        },
        {
          type: 'table',
          head: ['', 'Cases (diabetes)', 'Controls'],
          rows: [
            ['Carrier', '280', '235'],
            ['Non-carrier', '220', '265'],
          ],
        },
        {
          type: 'list',
          ordered: true,
          items: [
            '**Odds of carrying, cases.** 280 / 220 = 1.27.',
            '**Odds of carrying, controls.** 235 / 265 = 0.89.',
            '**Odds ratio.** (280 × 265) / (220 × 235) = 74,200 / 51,700 ≈ 1.44.',
            '**Link to logistic regression.** A model of case status on carrier status would return β = ln(1.44) ≈ 0.36, and e^0.36 ≈ 1.43 recovers the OR up to rounding.',
          ],
        },
        {
          type: 'p',
          text: 'Carriers have about 1.4 times the odds of diabetes. You cannot say that 280 / 515 = 54% of carriers get diabetes: half the sample are cases because the researchers chose it that way. In practice the model would also include age, sex and ancestry covariates.',
        },
      ],
    },
    checks: [
      {
        id: 'stats-6-c1',
        conceptId: 'stats.regression',
        difficulty: 2,
        prompt:
          'A model gives: fasting glucose = 60 + 1.2 × BMI + 0.3 × age (glucose in mg/dL). What does the coefficient 1.2 mean?',
        answer: 1,
        choices: [
          {
            text: 'Raising a person\'s BMI by one unit will raise their glucose by 1.2 mg/dL',
            explanation: 'This is a causal claim about changing one person. An observational regression only describes average differences between people.',
          },
          {
            text: 'Among people of the same age, a one-unit higher BMI goes with 1.2 mg/dL higher glucose on average',
            explanation: 'Correct. A coefficient is the expected difference in outcome per unit of the predictor, with the other [[covariates]] held fixed.',
          },
          {
            text: 'BMI explains 1.2% of the variation in glucose',
            explanation: 'A coefficient is a slope in the units of the outcome, not a share of variance explained.',
          },
          {
            text: 'BMI is four times as important as age, because 1.2 / 0.3 = 4',
            explanation: 'Coefficients are per unit of each predictor, and a BMI unit and a year of age are not comparable units.',
          },
        ],
      },
      {
        id: 'stats-6-c2',
        conceptId: 'stats.regression',
        difficulty: 1,
        prompt:
          'You want to model whether each participant has type 2 diabetes (yes or no) as a function of genotype, age and sex. Which model fits the outcome?',
        answer: 0,
        choices: [
          {
            text: 'Logistic regression',
            explanation: 'Correct. [[Logistic regression]] models the log odds of a binary outcome and returns an odds ratio for each predictor.',
          },
          {
            text: 'Linear regression',
            explanation: 'Linear regression suits continuous outcomes. For a yes/no outcome it can predict impossible probabilities.',
          },
          {
            text: 'A Bonferroni correction',
            explanation: 'Bonferroni adjusts thresholds across many tests. It is not a model of an outcome.',
          },
          {
            text: 'A two-sample comparison of mean age',
            explanation: 'That compares one variable between two groups. It does not model disease status with several predictors.',
          },
        ],
      },
      {
        id: 'stats-6-c3',
        conceptId: 'stats.odds-ratios',
        difficulty: 2,
        prompt:
          'In a case-control study, 40 of 100 cases and 20 of 100 controls were exposed. What is the odds ratio for exposure?',
        answer: 3,
        choices: [
          { text: '0.38', explanation: 'That is the inverse, (20 × 60) / (40 × 80), which would be the odds ratio for being unexposed.' },
          { text: '1.33', explanation: 'That is 80 / 60, which compares only the unexposed counts. The odds ratio uses all four cells: (40 × 80) / (60 × 20).' },
          { text: '2.0', explanation: 'That is the ratio of proportions exposed, 40% / 20%. An odds ratio uses odds: 40 / 60 and 20 / 80.' },
          { text: '2.67', explanation: 'Correct. OR = (40 × 80) / (60 × 20) = 3,200 / 1,200 ≈ 2.67.' },
        ],
      },
      {
        id: 'stats-6-c4',
        conceptId: 'stats.odds-ratios',
        difficulty: 2,
        prompt: 'When is an odds ratio a good approximation of the relative risk?',
        answer: 2,
        choices: [
          {
            text: 'When the sample size is large',
            explanation: 'Sample size affects precision, not the mathematical gap between odds and risk.',
          },
          {
            text: 'When the exposure is rare',
            explanation: 'It is the outcome that needs to be rare. A rare exposure with a common outcome still gives an OR far from the RR.',
          },
          {
            text: 'When the outcome is rare in both groups',
            explanation: 'Correct. When p is small, p / (1 − p) ≈ p, so the ratio of odds is close to the ratio of risks.',
          },
          {
            text: 'Always, because they are two names for the same quantity',
            explanation: 'They differ whenever the outcome is common. Reading an OR of 2.25 as "more than double the risk" can overstate the effect.',
          },
        ],
      },
    ],
    challenge: [
      {
        id: 'stats-6-x1',
        conceptId: 'stats.odds-ratios',
        difficulty: 3,
        prompt:
          'In a cohort of patients with obesity, 60% of those with a family history of diabetes develop prediabetes, against 40% of those without. A news article reports the logistic regression result as "more than twice as likely". What are the relative risk and odds ratio, and is the headline fair?',
        answer: 1,
        choices: [
          {
            text: 'RR = 1.5 and OR = 1.5. The headline is wrong about both',
            explanation: 'The RR is right, but the OR is (0.6 / 0.4) / (0.4 / 0.6) = 1.5 / 0.667 = 2.25, not 1.5.',
          },
          {
            text: 'RR = 1.5 and OR = 2.25. The headline reads an odds ratio as a risk ratio and overstates the effect',
            explanation: 'Correct. Risks are 60% and 40%, so RR = 1.5. Odds are 1.5 and 0.667, so OR = 2.25. With a common outcome the two diverge, and "twice as likely" describes risk.',
          },
          {
            text: 'RR = 2.25 and OR = 1.5. The headline is fair',
            explanation: 'These are swapped. The OR is always further from 1 than the RR.',
          },
          {
            text: 'RR = 1.5 and OR = 2.25. The headline is fair because the OR is the more accurate measure',
            explanation: 'The numbers are right but the conclusion is not. Neither measure is more accurate; "likely" means probability, so the RR of 1.5 is what the phrase describes.',
          },
        ],
      },
      {
        id: 'stats-6-x2',
        conceptId: 'stats.regression',
        difficulty: 3,
        prompt:
          'A cohort study finds that people who skip breakfast have higher odds of type 2 diabetes: OR 1.8 (95% CI 1.5 to 2.2). After adding BMI to the logistic model the OR is 1.1 (95% CI 0.9 to 1.3). Which interpretation is most defensible?',
        answer: 0,
        choices: [
          {
            text: 'Most of the crude association is accounted for by BMI. Whether that is confounding or mediation depends on whether skipping breakfast itself changes BMI, which the model cannot tell you',
            explanation: 'Correct. The adjusted interval includes 1. If BMI is a [[confounder]] the adjusted OR is the better estimate; if BMI is a [[mediator]], adjustment has removed a real pathway.',
          },
          {
            text: 'The adjusted model proves that skipping breakfast has no effect on diabetes',
            explanation: 'An interval of 0.9 to 1.3 is compatible with a modest effect, and non-significance is not proof of no effect.',
          },
          {
            text: 'The crude OR of 1.8 is the correct one because its confidence interval excludes 1',
            explanation: 'Statistical significance does not protect an estimate from confounding. A biased estimate can be very precise.',
          },
          {
            text: 'Adding BMI reduced the sample size, which is why the association vanished',
            explanation: 'Adding a covariate does not remove participants, and the adjusted interval is narrow, so loss of precision is not the explanation.',
          },
        ],
      },
    ],
  },
];
