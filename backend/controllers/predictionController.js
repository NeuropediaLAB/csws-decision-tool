/**
 * Prediction Controller
 * 
 * Implements evidence-based treatment recommendations for CSWS
 * Based on literature 2016-2026 (Gaspari, Ebus, Deonna)
 */

const METAANALYSIS = require('../data/metaanalysis-2016-2026.json');

class PredictionController {
  /**
   * Calculate risk score based on patient characteristics
   */
  calculateRiskScore(patient) {
    let riskScore = 0;
    let riskFactors = [];

    const { age, ageOfOnset, eeg, neuropsych } = patient;
    const diseaseDuration = age - ageOfOnset;

    // Age of onset risk (0-3 points)
    if (ageOfOnset < 3) {
      riskScore += 3;
      riskFactors.push('Very early onset (<3 years): HIGH RISK');
    } else if (ageOfOnset < 6) {
      riskScore += 1.5;
      riskFactors.push('Early onset (3-6 years): MODERATE RISK');
    } else {
      riskScore += 0.5;
      riskFactors.push('Later onset (>6 years): LOWER RISK');
    }

    // EEG burden risk (0-3 points)
    const dischargePercent = eeg.dischargePercentage;
    if (dischargePercent > 85) {
      riskScore += 3;
      riskFactors.push(`Very high EEG burden (${dischargePercent}%): HIGH RISK`);
    } else if (dischargePercent > 70) {
      riskScore += 2;
      riskFactors.push(`High EEG burden (${dischargePercent}%): MODERATE-HIGH RISK`);
    } else if (dischargePercent > 50) {
      riskScore += 1;
      riskFactors.push(`Moderate EEG burden (${dischargePercent}%): MODERATE RISK`);
    } else {
      riskScore += 0.5;
      riskFactors.push(`Lower EEG burden (${dischargePercent}%): LOWER RISK`);
    }

    // Bilaterality risk (0-1.5 points)
    if (eeg.bilateral && !eeg.unilateral) {
      riskScore += 1.5;
      riskFactors.push('Bilateral symmetric pattern: HIGHER RISK');
    } else if (eeg.bilateral && eeg.unilateral) {
      riskScore += 1;
      riskFactors.push('Bilateral independent discharges: MODERATE RISK');
    } else if (eeg.unilateral) {
      riskScore += 0.5;
      riskFactors.push('Unilateral focus: FAVORABLE');
    }

    // Neuropsychological impairment risk (0-2 points)
    if (neuropsych.hasImpairment) {
      if (neuropsych.severity === 'severe') {
        riskScore += 2;
        riskFactors.push('Severe neuropsych impairment: VERY HIGH RISK');
      } else if (neuropsych.severity === 'moderate') {
        riskScore += 1.5;
        riskFactors.push('Moderate neuropsych impairment: HIGH RISK');
      } else if (neuropsych.severity === 'mild') {
        riskScore += 1;
        riskFactors.push('Mild neuropsych impairment: MODERATE RISK');
      }
    } else {
      riskFactors.push('No neuropsych impairment: FAVORABLE');
    }

    // Disease duration (if known)
    if (diseaseDuration > 1) {
      riskScore += 0.5;
      riskFactors.push(`Delayed diagnosis (${diseaseDuration} years): WORSE PROGNOSIS`);
    }

    return { riskScore, riskFactors };
  }

  /**
   * Get expected response rates from metaanalysis
   */
  getResponseRates(patient) {
    const { ageOfOnset, eeg, neuropsych } = patient;

    // Find matching subgroup
    let ageGroup = METAANALYSIS.patientSubgroupAnalysis.byAgeOfOnset.find(
      ag => ageOfOnset >= ag.ageRange.split('-')[0] && ageOfOnset < parseInt(ag.ageRange.split('-')[1]) + 1
    );

    let eegGroup = METAANALYSIS.patientSubgroupAnalysis.byEEGBurden.find(
      eg => eeg.dischargePercentage >= parseInt(eg.dischargeRange.split('-')[0]) &&
            eeg.dischargePercentage <= parseInt(eg.dischargeRange.split('-')[1])
    );

    let neuropsychGroup = METAANALYSIS.patientSubgroupAnalysis.byNeuropsychologicalStatus.find(
      ng => {
        if (!neuropsych.hasImpairment && ng.status.includes('No impairment')) return true;
        if (neuropsych.hasImpairment && neuropsych.severity === 'mild' && ng.status.includes('Mild')) return true;
        if (neuropsych.hasImpairment && neuropsych.severity === 'moderate' && ng.status.includes('Moderate')) return true;
        if (neuropsych.hasImpairment && neuropsych.severity === 'severe' && ng.status.includes('Severe')) return true;
        return false;
      }
    );

    // Default groups if not found
    if (!ageGroup) ageGroup = METAANALYSIS.patientSubgroupAnalysis.byAgeOfOnset[1]; // midOnset
    if (!eegGroup) eegGroup = METAANALYSIS.patientSubgroupAnalysis.byEEGBurden[1]; // moderate
    if (!neuropsychGroup) neuropsychGroup = METAANALYSIS.patientSubgroupAnalysis.byNeuropsychologicalStatus[1]; // mild

    return { ageGroup, eegGroup, neuropsychGroup };
  }

  /**
   * Generate treatment recommendation
   */
  async predictTreatment(patient) {
    const { riskScore, riskFactors } = this.calculateRiskScore(patient);
    const responseRates = this.getResponseRates(patient);

    let recommendation = {
      riskScore,
      riskCategory: this.getRiskCategory(riskScore),
      riskFactors,
      primaryRecommendation: {},
      alternatives: [],
      escalationCriteria: {},
      expectedOutcomes: {},
      monitoring: {},
      warnings: []
    };

    // Determine primary recommendation based on risk score
    if (riskScore >= 7) {
      // VERY HIGH RISK - aggressive approach
      recommendation.primaryRecommendation = {
        drug: 'Valproic Acid',
        dosage: '30 mg/kg/day (aggressive dosing)',
        rationale: 'Very high risk profile requires maximum efficacy drug',
        escalation: 'Consider combination therapy (Ethosuximide) by week 2-3 if inadequate response',
        confidence: 0.80,
        evidenceLevel: 'Level I-II (Multiple RCTs)'
      };

      recommendation.warnings = [
        'URGENT: Very high risk for cognitive deterioration',
        'Early aggressive intervention critical',
        'Close monitoring required (weekly clinical + EEG at 2-4 weeks)',
        'Be prepared for rapid escalation to combination therapy'
      ];
    } else if (riskScore >= 5) {
      // MODERATE-HIGH RISK
      recommendation.primaryRecommendation = {
        drug: 'Valproic Acid',
        dosage: '25-30 mg/kg/day (titrated)',
        rationale: 'Moderate-high risk warrants gold standard first-line agent',
        escalation: 'If <50% improvement at week 3-4, consider combination or dosage increase',
        confidence: 0.82,
        evidenceLevel: 'Level I-II (Multiple RCTs)'
      };
    } else if (riskScore >= 3) {
      // MODERATE RISK
      recommendation.primaryRecommendation = {
        drug: 'Valproic Acid OR Ethosuximide',
        dosage: 'VPA: 20-30 mg/kg/day | ESU: 15-25 mg/kg/day',
        rationale: 'Moderate risk allows flexibility; choice depends on tolerability profile',
        escalation: 'Escalate by week 4 if inadequate response',
        confidence: 0.84,
        alternativeRationale: 'Ethosuximide may be preferred if VPA contraindicated or intolerance',
        evidenceLevel: 'Level I-II for VPA; Level II-III for ESU'
      };
    } else {
      // LOWER RISK
      recommendation.primaryRecommendation = {
        drug: 'Valproic Acid OR Ethosuximide',
        dosage: 'VPA: 20 mg/kg/day | ESU: 15 mg/kg/day (conservative start)',
        rationale: 'Lower risk allows more conservative approach',
        escalation: 'Monitor closely; escalate by week 4-6 if needed',
        confidence: 0.88,
        evidenceLevel: 'Level I-II'
      };
    }

    // Alternative options
    recommendation.alternatives = [
      {
        drug: 'Levetiracetam',
        dosage: '10-30 mg/kg/day (titrated)',
        indication: 'If first-line intolerant or contraindicated',
        efficacy: METAANALYSIS.treatmentEfficacy.levetiracetam.totalResponseRate + '%',
        advantages: 'No monitoring labs needed; good safety profile',
        disadvantages: 'Lower efficacy; behavioral/mood monitoring important'
      }
    ];

    // Expected outcomes based on subgroup
    recommendation.expectedOutcomes = {
      seizureControlRate: responseRates.ageGroup.vpaResponseRate + '%',
      eegNormalizationRate: responseRates.eegGroup.eegNormalization + '%',
      cognitiveRecoveryRate: responseRates.ageGroup.cognitiveRecoveryRate + '%',
      timelineExpectation: 'EEG improvement: 2-6 weeks | Cognitive gains: 3-6 months'
    };

    // Monitoring plan
    recommendation.monitoring = {
      clinical: {
        frequency: 'Weekly for first month',
        assessment: ['Seizure count', 'Behavioral changes', 'Tolerability']
      },
      eeg: {
        frequency: 'Baseline and 4 weeks',
        goal: 'Assess EEG burden reduction'
      },
      laboratory: {
        baseline: ['LFTs', 'CBC', 'Consider ammonia level'],
        followUp: '4-8 weeks'
      }
    };

    // Escalation criteria
    recommendation.escalationCriteria = {
      noResponse: 'No seizure control or EEG improvement after 4 weeks at therapeutic dose',
      partialResponse: 'Partial response after 6-8 weeks → consider combination therapy',
      intolerability: 'Significant adverse effects → switch to alternative agent',
      nextStep: METAANALYSIS.treatmentEscalationPathways
    };

    return recommendation;
  }

  /**
   * Categorize risk score
   */
  getRiskCategory(score) {
    if (score >= 7) return 'VERY HIGH RISK';
    if (score >= 5) return 'MODERATE-HIGH RISK';
    if (score >= 3) return 'MODERATE RISK';
    return 'LOW-MODERATE RISK';
  }
}

module.exports = new PredictionController();
