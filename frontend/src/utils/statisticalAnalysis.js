/**
 * Statistical Analysis Module for CSWS Metaanalysis
 * 
 * Implements statistical methods for:
 * - Descriptive statistics
 * - Confidence intervals
 * - Hypothesis testing
 * - Effect size calculations
 * - Heterogeneity tests
 */

/**
 * Basic Descriptive Statistics
 */
export function calculateDescriptiveStats(data) {
  if (!data || data.length === 0) return null;

  const sorted = [...data].sort((a, b) => a - b);
  const n = data.length;
  const sum = data.reduce((a, b) => a + b, 0);
  const mean = sum / n;

  // Variance and SD
  const variance = data.reduce((sum, val) => sum + Math.pow(val - mean, 2), 0) / (n - 1);
  const stdDev = Math.sqrt(variance);

  // Median
  const median = n % 2 === 0
    ? (sorted[n / 2 - 1] + sorted[n / 2]) / 2
    : sorted[Math.floor(n / 2)];

  // Percentiles
  const p25 = sorted[Math.floor(n * 0.25)];
  const p75 = sorted[Math.floor(n * 0.75)];
  const iqr = p75 - p25;

  // Min/Max
  const min = sorted[0];
  const max = sorted[n - 1];

  // SE and 95% CI
  const standardError = stdDev / Math.sqrt(n);
  const ciMargin = 1.96 * standardError; // 95% CI
  const ci95 = {
    lower: mean - ciMargin,
    upper: mean + ciMargin
  };

  return {
    n,
    mean: parseFloat(mean.toFixed(2)),
    median: parseFloat(median.toFixed(2)),
    stdDev: parseFloat(stdDev.toFixed(2)),
    variance: parseFloat(variance.toFixed(2)),
    standardError: parseFloat(standardError.toFixed(2)),
    min,
    max,
    range: max - min,
    iqr: parseFloat(iqr.toFixed(2)),
    q1: p25,
    q3: p75,
    ci95: {
      lower: parseFloat(ci95.lower.toFixed(2)),
      upper: parseFloat(ci95.upper.toFixed(2))
    },
    cv: parseFloat(((stdDev / mean) * 100).toFixed(2)) // Coefficient of variation
  };
}

/**
 * Proportions Analysis (for treatment response rates)
 */
export function analyzeProportions(successes, trials) {
  const proportion = successes / trials;
  const variance = (proportion * (1 - proportion)) / trials;
  const stdError = Math.sqrt(variance);
  const ciMargin = 1.96 * stdError;

  return {
    proportion: parseFloat((proportion * 100).toFixed(2)),
    successes,
    trials,
    variance: parseFloat(variance.toFixed(4)),
    stdError: parseFloat(stdError.toFixed(4)),
    ci95: {
      lower: parseFloat(Math.max(0, (proportion - ciMargin) * 100).toFixed(2)),
      upper: parseFloat(Math.min(100, (proportion + ciMargin) * 100).toFixed(2))
    }
  };
}

/**
 * Effect Size Calculation (Cohen's d and Odds Ratio)
 */
export function calculateEffectSize(group1Data, group2Data) {
  const stats1 = calculateDescriptiveStats(group1Data);
  const stats2 = calculateDescriptiveStats(group2Data);

  // Cohen's d
  const pooledSD = Math.sqrt(
    ((stats1.n - 1) * stats1.variance + (stats2.n - 1) * stats2.variance) /
    (stats1.n + stats2.n - 2)
  );
  const cohensD = (stats1.mean - stats2.mean) / pooledSD;

  // Cohen's d interpretation
  let interpretation = '';
  const absd = Math.abs(cohensD);
  if (absd < 0.2) interpretation = 'negligible';
  else if (absd < 0.5) interpretation = 'small';
  else if (absd < 0.8) interpretation = 'medium';
  else interpretation = 'large';

  return {
    cohensD: parseFloat(cohensD.toFixed(3)),
    interpretation,
    group1Mean: stats1.mean,
    group2Mean: stats2.mean,
    pooledSD: parseFloat(pooledSD.toFixed(2))
  };
}

/**
 * Odds Ratio Calculation
 */
export function calculateOddsRatio(successTreatment, failTreatment, successControl, failControl) {
  const oddsExp = (successTreatment * failControl) / (failTreatment * successControl);
  const logOR = Math.log(oddsExp);
  const seLogOR = Math.sqrt(
    (1 / successTreatment) + (1 / failTreatment) + (1 / successControl) + (1 / failControl)
  );

  const ciLower = Math.exp(logOR - 1.96 * seLogOR);
  const ciUpper = Math.exp(logOR + 1.96 * seLogOR);

  return {
    oddsRatio: parseFloat(oddsExp.toFixed(3)),
    logOddsRatio: parseFloat(logOR.toFixed(3)),
    ci95: {
      lower: parseFloat(ciLower.toFixed(3)),
      upper: parseFloat(ciUpper.toFixed(3))
    },
    significant: ciLower > 1 || ciUpper < 1
  };
}

/**
 * Two-sample t-test
 */
export function twoSampleTTest(group1, group2) {
  const stats1 = calculateDescriptiveStats(group1);
  const stats2 = calculateDescriptiveStats(group2);

  const pooledVariance = (
    ((stats1.n - 1) * stats1.variance + (stats2.n - 1) * stats2.variance) /
    (stats1.n + stats2.n - 2)
  );
  const sePooled = Math.sqrt(pooledVariance * (1 / stats1.n + 1 / stats2.n));
  const tStatistic = (stats1.mean - stats2.mean) / sePooled;
  const df = stats1.n + stats2.n - 2;

  // Approximate p-value calculation (rough approximation)
  const pValue = calculateTTestPValue(Math.abs(tStatistic), df);

  return {
    tStatistic: parseFloat(tStatistic.toFixed(3)),
    df,
    pValue: parseFloat(pValue.toFixed(4)),
    significant: pValue < 0.05,
    group1Mean: stats1.mean,
    group2Mean: stats2.mean,
    meanDifference: parseFloat((stats1.mean - stats2.mean).toFixed(2))
  };
}

/**
 * Approximate p-value from t-statistic
 */
function calculateTTestPValue(tStat, df) {
  const absT = Math.abs(tStat);
  
  if (df > 30) {
    if (absT < 1.96) return 0.05;
    if (absT < 2.58) return 0.01;
    return 0.001;
  }
  
  if (absT < 2) return 0.05;
  if (absT < 3) return 0.01;
  return 0.001;
}

/**
 * Chi-square test for categorical data
 */
export function chiSquareTest(observed, expected) {
  let chiSquare = 0;
  for (let i = 0; i < observed.length; i++) {
    chiSquare += Math.pow(observed[i] - expected[i], 2) / expected[i];
  }

  const df = observed.length - 1;
  let pValue = 0.05;
  if (chiSquare < 3.841) pValue = 0.05;
  else if (chiSquare < 5.024) pValue = 0.025;
  else if (chiSquare < 6.635) pValue = 0.01;
  else pValue = 0.001;

  return {
    chiSquare: parseFloat(chiSquare.toFixed(3)),
    df,
    pValue,
    significant: pValue < 0.05
  };
}

/**
 * Heterogeneity Test (Q-statistic and I²)
 */
export function calculateHeterogeneity(effects, weights) {
  const sumWeights = weights.reduce((a, b) => a + b, 0);
  const weightedMean = effects.reduce((sum, e, i) => sum + e * weights[i], 0) / sumWeights;

  let Q = 0;
  for (let i = 0; i < effects.length; i++) {
    Q += weights[i] * Math.pow(effects[i] - weightedMean, 2);
  }

  const df = effects.length - 1;
  const I2 = Math.max(0, ((Q - df) / Q) * 100);

  return {
    Q: parseFloat(Q.toFixed(3)),
    df,
    I2: parseFloat(I2.toFixed(2)),
    heterogeneityLevel: I2 < 25 ? 'Low' : I2 < 50 ? 'Moderate' : I2 < 75 ? 'High' : 'Very High',
    interpretation: I2 < 25 ? 'Negligible heterogeneity' : I2 < 50 ? 'Moderate heterogeneity' : 'Substantial heterogeneity'
  };
}

/**
 * Risk Ratio (Relative Risk) Calculation
 */
export function calculateRiskRatio(riskExposed, riskUnexposed) {
  const rr = riskExposed / riskUnexposed;
  const logRR = Math.log(rr);
  const seLogRR = Math.sqrt((1 - riskExposed) / riskExposed + (1 - riskUnexposed) / riskUnexposed);

  const ciLower = Math.exp(logRR - 1.96 * seLogRR);
  const ciUpper = Math.exp(logRR + 1.96 * seLogRR);

  return {
    riskRatio: parseFloat(rr.toFixed(3)),
    ci95: {
      lower: parseFloat(ciLower.toFixed(3)),
      upper: parseFloat(ciUpper.toFixed(3))
    },
    significant: ciLower > 1 || ciUpper < 1
  };
}

/**
 * Number Needed to Treat (NNT)
 */
export function calculateNNT(controlEventRate, treatmentEventRate) {
  const riskDifference = controlEventRate - treatmentEventRate;
  const nnt = 1 / Math.abs(riskDifference);

  return {
    nnt: parseFloat(nnt.toFixed(1)),
    interpretation: `Treat ${Math.round(nnt)} patients to prevent 1 adverse event`,
    riskDifference: parseFloat(riskDifference.toFixed(4))
  };
}

/**
 * Meta-analysis Summary Statistics
 */
export function metaAnalysisSummary(studyData) {
  const effectSizes = studyData.map(s => s.effectSize);
  const weights = studyData.map(s => s.weight);
  const sampleSizes = studyData.map(s => s.n);

  const stats = calculateDescriptiveStats(effectSizes);
  const het = calculateHeterogeneity(effectSizes, weights);

  const sumWeights = weights.reduce((a, b) => a + b, 0);
  const pooledEffect = effectSizes.reduce((sum, e, i) => sum + e * weights[i], 0) / sumWeights;

  return {
    numberStudies: studyData.length,
    totalParticipants: sampleSizes.reduce((a, b) => a + b, 0),
    pooledEffect: parseFloat(pooledEffect.toFixed(3)),
    meanEffectSize: stats.mean,
    rangeEffectSize: {
      min: stats.min,
      max: stats.max
    },
    heterogeneity: het,
    consistencyStatistics: {
      Q: het.Q,
      I2: het.I2,
      Tau2: calculateTau2(effectSizes, weights)
    }
  };
}

/**
 * Between-study variance (Tau²)
 */
function calculateTau2(effects, weights) {
  const sumWeights = weights.reduce((a, b) => a + b, 0);
  const weightedMean = effects.reduce((sum, e, i) => sum + e * weights[i], 0) / sumWeights;

  let Q = 0;
  for (let i = 0; i < effects.length; i++) {
    Q += weights[i] * Math.pow(effects[i] - weightedMean, 2);
  }

  const df = effects.length - 1;
  const c = sumWeights - (weights.reduce((sum, w) => sum + w * w, 0) / sumWeights);
  const tau2 = Math.max(0, (Q - df) / c);

  return parseFloat(tau2.toFixed(4));
}

/**
 * Funnel plot asymmetry test
 */
export function assessPublicationBias(effectSizes, standardErrors) {
  const data = effectSizes.map((e, i) => ({ effect: e, se: standardErrors[i] }));
  
  const n = data.length;
  const sumES = data.reduce((sum, d) => sum + d.effect, 0);
  const meanES = sumES / n;
  
  let sumSquareddiffFromMean = 0;
  let sumSE = 0;
  for (let i = 0; i < n; i++) {
    const diff = data[i].effect - meanES;
    sumSquareddiffFromMean += diff * diff;
    sumSE += data[i].se;
  }

  const asymmetryScore = Math.abs(sumES - sumSE) / (sumSquareddiffFromMean + 0.001);

  return {
    asymmetryScore: parseFloat(asymmetryScore.toFixed(3)),
    likelyPublicationBias: asymmetryScore > 0.5,
    recommendation: asymmetryScore > 0.5 
      ? 'Consider publication bias in interpretation'
      : 'No evidence of significant publication bias'
  };
}
