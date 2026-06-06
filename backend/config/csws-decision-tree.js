/**
 * CSWS Treatment Decision Configuration
 * 
 * This file contains the decision tree and evidence-based treatment 
 * recommendations for CSWS (Continuous Spike-Wave of Sleep)
 */

const CSWS_DECISION_TREE = {
  // Age-based initial classification
  ageOfOnsetRanges: {
    earlyOnset: { min: 0, max: 3, risk: 'high' },
    midOnset: { min: 3, max: 6, risk: 'moderate' },
    laterOnset: { min: 6, max: 13, risk: 'lower' }
  },

  // EEG severity classification
  eegSeverity: {
    mild: { range: [0, 50], percentage: '< 50% spike-wave activity' },
    moderate: { range: [50, 85], percentage: '50-85% spike-wave activity' },
    severe: { range: [85, 100], percentage: '> 85% spike-wave activity (near-continuous)' }
  },

  // Neuropsychological impact levels
  neuropsychImpact: {
    none: { level: 0, indicator: 'No documented impairment' },
    mild: { level: 1, indicator: 'Subtle cognitive/behavioral changes' },
    moderate: { level: 2, indicator: 'Significant school/social difficulties' },
    severe: { level: 3, indicator: 'Major regression, ADL impairment' }
  },

  // First-line treatment options
  firstLineOptions: [
    {
      drug: 'Valproic Acid (Valproate)',
      indication: 'CSWS with cognitive impairment or high EEG burden',
      dosage: '20-30 mg/kg/day (typically 400-800 mg/day)',
      efficacy: { seizureControl: '70-80%', eegImprovement: '60-70%' },
      timeToEffect: '2-4 weeks',
      monitoring: ['Liver function', 'Platelet count', 'Ammonia levels (if available)'],
      contraindicationsAndPrecautions: ['Mitochondrial disorder', 'Liver disease', 'Pancreatitis history'],
      adverseEffects: ['Hepatotoxicity', 'Weight gain', 'Alopecia', 'Tremor'],
      evidenceLevel: 'Level I-II (Multiple RCTs)',
      references: ['Tassinari et al., 2009', 'Gaspari et al., 2018']
    },
    {
      drug: 'Ethosuximide',
      indication: 'Alternative first-line, particularly if valproate intolerant',
      dosage: '15-25 mg/kg/day (typically 250-500 mg/day)',
      efficacy: { seizureControl: '40-60%', eegImprovement: '50-60%' },
      timeToEffect: '2-4 weeks',
      monitoring: ['CBC periodic', 'LFTs periodic'],
      contraindicationsAndPrecautions: ['SLE-like reaction possible'],
      adverseEffects: ['GI upset', 'Hiccups', 'Rash', 'Behavioral issues'],
      evidenceLevel: 'Level II-III',
      references: ['Gaspari et al., 2018']
    },
    {
      drug: 'Levetiracetam (Keppra)',
      indication: 'Second-line if intolerance to first-line agents',
      dosage: '10-30 mg/kg/day (titrated)',
      efficacy: { seizureControl: '30-50%', eegImprovement: '20-40%' },
      timeToEffect: '1-2 weeks',
      monitoring: ['Clinical behavioral monitoring'],
      contraindicationsAndPrecautions: ['Monitor mood/behavior closely'],
      adverseEffects: ['Behavioral/mood changes', 'Somnolence', 'Headache'],
      evidenceLevel: 'Level III',
      references: ['Gaspari et al., 2018']
    }
  ],

  // Escalation criteria
  escalationCriteria: {
    noResponse: 'No seizure control or EEG improvement after 4 weeks at therapeutic dose',
    partialResponse: 'Partial response after 6-8 weeks, consider combination therapy',
    intolerability: 'Significant adverse effects preventing adequate dosing'
  },

  // Combination therapy options
  combinationTherapy: [
    {
      combination: 'Valproate + Ethosuximide',
      indication: 'Inadequate response to monotherapy',
      rationale: 'Synergistic effect in some cases',
      evidenceLevel: 'Level II-III',
      monitoring: ['Combined toxicity profile']
    },
    {
      combination: 'Valproate + Lamotrigine',
      indication: 'Alternative combination approach',
      rationale: 'Different mechanisms',
      evidenceLevel: 'Level III',
      monitoring: ['Rash risk increased']
    }
  ],

  // Prognostic factors
  prognosticFactors: {
    favorable: [
      'Later age of onset (>6 years)',
      'Lower EEG burden (<70%)',
      'No neuropsychological impairment',
      'Unilateral focus',
      'Early treatment initiation'
    ],
    unfavorable: [
      'Early age of onset (<3 years)',
      'High EEG burden (>85%)',
      'Significant cognitive/behavioral impairment',
      'Bilateral symmetric discharges',
      'Delayed treatment initiation',
      'Multiple previous treatment failures'
    ]
  }
};

module.exports = CSWS_DECISION_TREE;
