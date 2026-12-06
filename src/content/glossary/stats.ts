import type { GlossaryEntry } from '../types';

export const statsGlossary: GlossaryEntry[] = [
  {
    id: 'distribution',
    name: 'Distribution',
    aliases: ['distributions'],
    definition:
      'The full pattern of values a variable takes: which values occur and how often. Usually summarized by its center, spread and shape.',
  },
  {
    id: 'mean',
    name: 'Mean',
    aliases: ['average'],
    definition: 'The sum of the values divided by how many there are. Sensitive to extreme values.',
  },
  {
    id: 'median',
    name: 'Median',
    definition:
      'The middle value when the data are sorted. Half the values lie below it and half above, so extreme values barely move it.',
  },
  {
    id: 'standard-deviation',
    name: 'Standard deviation',
    aliases: ['SD', 'standard deviations'],
    definition:
      'A measure of spread: roughly the typical distance of an individual value from the mean. It describes variability between individuals and does not shrink as you collect more data.',
  },
  {
    id: 'normal-distribution',
    name: 'Normal distribution',
    aliases: ['bell curve', 'normally distributed'],
    definition:
      'A symmetric, bell-shaped distribution fully described by its mean and standard deviation. About 95% of values lie within 1.96 standard deviations of the mean.',
  },
  {
    id: 'population',
    name: 'Population',
    definition:
      'In statistics, the complete set of individuals or measurements you want to draw a conclusion about, for example all adults with type 2 diabetes.',
  },
  {
    id: 'sample',
    name: 'Sample',
    aliases: ['samples'],
    definition:
      'The subset of a population that is actually measured. Statistics computed from a sample are estimates of the population values.',
  },
  {
    id: 'standard-error',
    name: 'Standard error',
    aliases: ['SE', 'SEM', 'standard error of the mean'],
    definition:
      'How much an estimate, such as a sample mean, would vary from one sample to the next. For a mean it equals the standard deviation divided by the square root of the sample size.',
  },
  {
    id: 'null-hypothesis',
    name: 'Null hypothesis',
    aliases: ['null', 'H0'],
    definition:
      'The default claim a test tries to find evidence against, usually "no difference" or "no association".',
  },
  {
    id: 'alternative-hypothesis',
    name: 'Alternative hypothesis',
    aliases: ['H1'],
    definition: 'The claim that competes with the null hypothesis, usually that some difference or association exists.',
  },
  {
    id: 'test-statistic',
    name: 'Test statistic',
    aliases: ['z statistic', 'z-score'],
    definition:
      'A single number computed from the data that measures how far the result is from what the null hypothesis predicts, often the estimate divided by its standard error.',
  },
  {
    id: 'p-value',
    name: 'P-value',
    aliases: ['p value', 'p-values'],
    definition:
      'The probability, calculated assuming the null hypothesis is true, of getting a test statistic at least as extreme as the one observed. It is not the probability that the null hypothesis is true.',
  },
  {
    id: 'significance-level',
    name: 'Significance level',
    aliases: ['alpha', 'α'],
    definition:
      'The p-value threshold, chosen before the study, below which the null hypothesis is rejected. It equals the false positive rate you accept when the null is true, commonly 0.05.',
  },
  {
    id: 'type-i-error',
    name: 'Type I error',
    aliases: ['false positive', 'false positives'],
    definition: 'Rejecting a null hypothesis that is actually true: declaring an effect that is not there.',
  },
  {
    id: 'type-ii-error',
    name: 'Type II error',
    aliases: ['false negative', 'false negatives'],
    definition: 'Failing to reject a null hypothesis that is actually false: missing an effect that is there.',
  },
  {
    id: 'confidence-interval',
    name: 'Confidence interval',
    aliases: ['CI', 'confidence intervals'],
    definition:
      'A range around an estimate built by a procedure that, across many repeated studies, would contain the true value a stated share of the time, usually 95%.',
  },
  {
    id: 'effect-size',
    name: 'Effect size',
    aliases: ['effect sizes'],
    definition:
      'How large a difference or association is, in meaningful units, such as a 0.5 point drop in HbA1c or an odds ratio of 1.4. Separate from how statistically significant it is.',
  },
  {
    id: 'statistical-power',
    name: 'Statistical power',
    aliases: ['power'],
    definition:
      'The probability that a study rejects the null hypothesis when a real effect of a specified size exists. Equal to 1 minus the type II error rate.',
  },
  {
    id: 'confounder',
    name: 'Confounder',
    aliases: ['confounding', 'confounders', 'confounding variable'],
    definition:
      'A variable that is associated with the exposure, independently affects the outcome, and is not a step on the causal path between them. It can create or hide an association between exposure and outcome.',
  },
  {
    id: 'mediator',
    name: 'Mediator',
    aliases: ['mediators'],
    definition:
      'A variable that lies on the causal path between an exposure and an outcome: the exposure changes the mediator, and the mediator changes the outcome.',
  },
  {
    id: 'reverse-causation',
    name: 'Reverse causation',
    definition:
      'When the supposed outcome actually causes the supposed exposure, for example early disease changing a person\'s diet before diagnosis.',
  },
  {
    id: 'randomized-controlled-trial',
    name: 'Randomized controlled trial',
    aliases: ['RCT', 'randomized trial', 'randomized controlled trials'],
    definition:
      'A study in which chance decides which participants receive the intervention and which receive a comparison such as placebo, so the groups are alike on average in everything else.',
  },
  {
    id: 'cohort-study',
    name: 'Cohort study',
    aliases: ['cohort', 'cohort studies'],
    definition:
      'An observational study that records exposures in a group of people and follows them over time to see who develops the outcome.',
  },
  {
    id: 'case-control-study',
    name: 'Case-control study',
    aliases: ['case–control study', 'case-control', 'case–control', 'case-control studies'],
    definition:
      'An observational study that starts from people with a disease (cases) and comparable people without it (controls), then compares how common an exposure or genetic variant is in each group.',
  },
  {
    id: 'cross-sectional-study',
    name: 'Cross-sectional study',
    aliases: ['cross-sectional'],
    definition:
      'An observational study that measures exposure and outcome in each person at a single point in time, like a snapshot.',
  },
  {
    id: 'recall-bias',
    name: 'Recall bias',
    definition:
      'A distortion that arises when people with a disease remember or report past exposures differently from people without it.',
  },
  {
    id: 'population-stratification',
    name: 'Population stratification',
    definition:
      'Confounding by ancestry in genetic studies: if cases and controls come from groups with different ancestry, variants that differ in frequency between the groups look associated with the disease even when they have no effect on it.',
  },
  {
    id: 'family-wise-error-rate',
    name: 'Family-wise error rate',
    aliases: ['FWER'],
    definition: 'The probability of making at least one false positive across a whole set of tests.',
  },
  {
    id: 'bonferroni-correction',
    name: 'Bonferroni correction',
    aliases: ['Bonferroni'],
    definition:
      'A multiple testing correction that divides the significance level by the number of tests, which keeps the family-wise error rate at or below the original level.',
  },
  {
    id: 'false-discovery-rate',
    name: 'False discovery rate',
    aliases: ['FDR'],
    definition:
      'The expected proportion of false positives among all the results declared significant.',
  },
  {
    id: 'benjamini-hochberg',
    name: 'Benjamini–Hochberg procedure',
    aliases: ['Benjamini–Hochberg', 'Benjamini-Hochberg', 'BH'],
    definition:
      'A method that controls the false discovery rate: sort the p-values, compare the p-value at rank i with (i / m) × q, and call significant everything up to the largest rank that passes.',
  },
  {
    id: 'gwas',
    name: 'Genome-wide association study',
    aliases: ['GWAS'],
    definition:
      'A study that tests hundreds of thousands to millions of genetic variants across the genome, one at a time, for association with a disease or trait.',
  },
  {
    id: 'linkage-disequilibrium',
    name: 'Linkage disequilibrium',
    aliases: ['LD'],
    definition:
      'The tendency of genetic variants that sit close together on a chromosome to be inherited together, which makes their statistical tests correlated.',
  },
  {
    id: 'genetic-variant',
    name: 'Genetic variant',
    aliases: ['variant', 'variants', 'genetic variants'],
    definition:
      'A position in the genome where the DNA sequence differs between people. Each version found at that position is called an allele.',
  },
  {
    id: 'allele',
    name: 'Allele',
    aliases: ['alleles', 'risk allele'],
    definition:
      'One of the alternative versions of the DNA sequence at a given position in the genome. A person carries two alleles at most positions, one from each parent.',
  },
  {
    id: 'linear-regression',
    name: 'Linear regression',
    definition:
      'A model that describes a continuous outcome as an intercept plus a weighted sum of predictors. Each weight is the expected change in the outcome per one-unit change in that predictor, holding the others fixed.',
  },
  {
    id: 'logistic-regression',
    name: 'Logistic regression',
    definition:
      'A regression model for a yes/no outcome. It models the log of the odds of the outcome as a weighted sum of predictors, so exponentiating a coefficient gives an odds ratio.',
  },
  {
    id: 'covariate',
    name: 'Covariate',
    aliases: ['covariates'],
    definition:
      'A variable included in a regression model alongside the predictor of interest, usually to adjust for it, such as age, sex or BMI.',
  },
  {
    id: 'odds',
    name: 'Odds',
    definition:
      'The probability that an event happens divided by the probability that it does not: p / (1 − p). A probability of 0.2 is odds of 0.25.',
  },
  {
    id: 'odds-ratio',
    name: 'Odds ratio',
    aliases: ['OR', 'odds ratios'],
    definition:
      'The odds of an outcome in one group divided by the odds in another. A value of 1 means no association. It is the effect measure produced by case-control studies and logistic regression.',
  },
  {
    id: 'relative-risk',
    name: 'Relative risk',
    aliases: ['RR', 'risk ratio'],
    definition:
      'The probability of an outcome in the exposed group divided by the probability in the unexposed group. It needs a design that measures risk directly, such as a cohort study or trial.',
  },
  {
    id: 'hba1c',
    name: 'HbA1c',
    aliases: ['glycated hemoglobin', 'hemoglobin A1c'],
    definition:
      'The percentage of hemoglobin, the oxygen-carrying protein in red blood cells, that has glucose attached. It reflects average blood glucose over roughly the past two to three months and is used to diagnose and monitor diabetes.',
  },
  {
    id: 'fasting-glucose',
    name: 'Fasting glucose',
    aliases: ['fasting plasma glucose', 'fasting blood glucose'],
    definition:
      'The concentration of the sugar glucose in the blood after at least eight hours without food, reported in mg/dL or mmol/L.',
  },
  {
    id: 'type-2-diabetes',
    name: 'Type 2 diabetes',
    aliases: ['T2D'],
    definition:
      'A common disease in which blood glucose stays too high because the body responds poorly to the hormone insulin and the pancreas cannot produce enough insulin to compensate.',
  },
  {
    id: 'gene-expression',
    name: 'Gene expression',
    aliases: ['expression'],
    definition:
      'How actively a gene is being used by a cell, usually measured as the amount of RNA copied from that gene.',
  },
  {
    id: 'rna-seq',
    name: 'RNA-seq',
    aliases: ['RNA sequencing'],
    definition:
      'A method that sequences the RNA in a sample to measure the expression of every gene at once, typically around 20,000 genes in a human sample.',
  },
  {
    id: 'bmi',
    name: 'Body mass index',
    aliases: ['BMI'],
    definition:
      'Weight in kilograms divided by the square of height in meters. A rough measure of body fatness; 30 or above is classed as obesity.',
  },
];
