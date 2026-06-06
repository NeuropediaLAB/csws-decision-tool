import React from 'react';
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  ScatterChart,
  Scatter
} from 'recharts';
import './DataVisualizations.css';

/**
 * Risk Score Gauge Component
 * Displays patient risk level with color coding
 */
export function RiskScoreGauge({ riskScore, riskCategory }) {
  const getGaugeColor = (score) => {
    if (score >= 7) return '#ef4444'; // red
    if (score >= 5) return '#f97316'; // orange
    if (score >= 3) return '#eab308'; // yellow
    return '#22c55e'; // green
  };

  const getRiskPercentage = (score) => {
    return Math.min((score / 10) * 100, 100);
  };

  return (
    <div className="risk-gauge-container">
      <h3>Risk Score Assessment</h3>
      <div className="gauge-display">
        <div className="gauge-arc">
          <div
            className="gauge-progress"
            style={{
              width: `${getRiskPercentage(riskScore)}%`,
              backgroundColor: getGaugeColor(riskScore)
            }}
          ></div>
        </div>
        <div className="gauge-value">
          <span className="score">{riskScore.toFixed(1)}/10</span>
          <span className="category" style={{ color: getGaugeColor(riskScore) }}>
            {riskCategory}
          </span>
        </div>
      </div>
    </div>
  );
}

/**
 * Treatment Efficacy Comparison Chart
 */
export function TreatmentEfficacyChart({ data }) {
  const efficacyData = [
    {
      drug: 'Valproic Acid',
      completeResponse: 57.5,
      partialResponse: 22.5,
      noResponse: 20
    },
    {
      drug: 'Ethosuximide',
      completeResponse: 38,
      partialResponse: 27,
      noResponse: 35
    },
    {
      drug: 'Levetiracetam',
      completeResponse: 22,
      partialResponse: 33,
      noResponse: 45
    }
  ];

  return (
    <div className="chart-container">
      <h3>Treatment Response Rates (%)</h3>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={efficacyData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="drug" />
          <YAxis />
          <Tooltip formatter={(value) => `${value}%`} />
          <Legend />
          <Bar dataKey="completeResponse" stackId="a" fill="#22c55e" name="Complete Response" />
          <Bar dataKey="partialResponse" stackId="a" fill="#3b82f6" name="Partial Response" />
          <Bar dataKey="noResponse" stackId="a" fill="#ef4444" name="No Response" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

/**
 * EEG Burden Impact on Response Chart
 */
export function EEGBurdenImpactChart() {
  const eegData = [
    { dischargeRange: '50-60%', responseRate: 88 },
    { dischargeRange: '61-80%', responseRate: 82 },
    { dischargeRange: '81-95%', responseRate: 75 },
    { dischargeRange: '>95%', responseRate: 65 }
  ];

  return (
    <div className="chart-container">
      <h3>Valproate Response by EEG Burden</h3>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={eegData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="dischargeRange" />
          <YAxis label={{ value: 'Response Rate (%)', angle: -90, position: 'insideLeft' }} />
          <Tooltip formatter={(value) => `${value}%`} />
          <Line
            type="monotone"
            dataKey="responseRate"
            stroke="#667eea"
            strokeWidth={3}
            dot={{ fill: '#667eea', r: 6 }}
            activeDot={{ r: 8 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

/**
 * Age of Onset Impact Chart
 */
export function AgeOfOnsetImpactChart() {
  const ageData = [
    { ageRange: '0-2 yrs', responseRate: 70, cognitiveRecovery: 25 },
    { ageRange: '3-5 yrs', responseRate: 82, cognitiveRecovery: 55 },
    { ageRange: '6-10 yrs', responseRate: 85, cognitiveRecovery: 75 },
    { ageRange: '11-13 yrs', responseRate: 88, cognitiveRecovery: 80 }
  ];

  return (
    <div className="chart-container">
      <h3>Response Rates by Age of Onset</h3>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={ageData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="ageRange" />
          <YAxis label={{ value: 'Rate (%)', angle: -90, position: 'insideLeft' }} />
          <Tooltip formatter={(value) => `${value}%`} />
          <Legend />
          <Line
            type="monotone"
            dataKey="responseRate"
            stroke="#22c55e"
            strokeWidth={2}
            name="Treatment Response"
            dot={{ fill: '#22c55e', r: 5 }}
          />
          <Line
            type="monotone"
            dataKey="cognitiveRecovery"
            stroke="#f59e0b"
            strokeWidth={2}
            name="Cognitive Recovery"
            dot={{ fill: '#f59e0b', r: 5 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

/**
 * Treatment Recommendation Probability Chart
 */
export function TreatmentProbabilityChart({ prediction }) {
  if (!prediction || !prediction.alternatives) {
    return null;
  }

  const probData = [
    {
      name: prediction.primaryRecommendation.drug || 'Primary Drug',
      probability: 82
    },
    ...prediction.alternatives.map((alt, idx) => ({
      name: alt.drug,
      probability: alt.probability || (50 - idx * 15)
    }))
  ];

  const COLORS = ['#22c55e', '#3b82f6', '#f59e0b', '#ef4444'];

  return (
    <div className="chart-container">
      <h3>Treatment Recommendation Probabilities</h3>
      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie
            data={probData}
            cx="50%"
            cy="50%"
            labelLine={false}
            label={({ name, probability }) => `${name}: ${probability}%`}
            outerRadius={80}
            fill="#8884d8"
            dataKey="probability"
          >
            {probData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip formatter={(value) => `${value}%`} />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}

/**
 * Risk Factor Analysis Scatter Plot
 */
export function RiskFactorAnalysis({ patient }) {
  const scatterData = [
    {
      ageOfOnset: patient.ageOfOnset,
      eegBurden: patient.eeg.dischargePercentage,
      size: patient.neuropsych.hasImpairment ? 300 : 100,
      name: 'Patient Profile'
    }
  ];

  // Reference points from metaanalysis
  const referenceData = [
    { ageOfOnset: 1.5, eegBurden: 90, size: 50, name: 'Very High Risk' },
    { ageOfOnset: 4.5, eegBurden: 75, size: 50, name: 'Moderate Risk' },
    { ageOfOnset: 9, eegBurden: 55, size: 50, name: 'Lower Risk' }
  ];

  return (
    <div className="chart-container">
      <h3>Patient Profile in Risk Context</h3>
      <ResponsiveContainer width="100%" height={300}>
        <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="ageOfOnset" name="Age of Onset (years)" />
          <YAxis dataKey="eegBurden" name="EEG Burden (%)" />
          <Tooltip cursor={{ strokeDasharray: '3 3' }} />
          <Scatter
            name="Reference Cases"
            data={referenceData}
            fill="#94a3b8"
            opacity={0.5}
          />
          <Scatter
            name="This Patient"
            data={scatterData}
            fill="#ef4444"
            shape="diamond"
          />
        </ScatterChart>
      </ResponsiveContainer>
    </div>
  );
}

/**
 * Treatment Timeline / Escalation Pathway
 */
export function TreatmentTimeline({ riskCategory }) {
  const getTimelineByRisk = (risk) => {
    const timelines = {
      'VERY HIGH RISK': [
        { week: '0-1', action: 'Start VPA 30mg/kg/day', status: 'urgent' },
        { week: '2-3', action: 'Evaluate response; add ESU if needed', status: 'critical' },
        { week: '4-6', action: 'Assess EEG + seizure control', status: 'important' },
        { week: '6-8', action: 'Optimize dosing or switch strategy', status: 'important' }
      ],
      'MODERATE-HIGH RISK': [
        { week: '0-1', action: 'Start VPA 25-30mg/kg/day', status: 'important' },
        { week: '3-4', action: 'Evaluate response; escalate if needed', status: 'important' },
        { week: '4-8', action: 'Assess EEG normalization', status: 'normal' },
        { week: '8+', action: 'Optimize dose or assess long-term management', status: 'normal' }
      ],
      'MODERATE RISK': [
        { week: '0-2', action: 'Start VPA or ESU at standard dose', status: 'normal' },
        { week: '4', action: 'Evaluate response', status: 'normal' },
        { week: '4-8', action: 'Optimize therapy', status: 'normal' },
        { week: '8+', action: 'Long-term monitoring', status: 'normal' }
      ],
      'LOW-MODERATE RISK': [
        { week: '0-2', action: 'Start standard first-line therapy', status: 'normal' },
        { week: '4-6', action: 'Assess response', status: 'normal' },
        { week: '6-12', action: 'Continue optimization', status: 'normal' },
        { week: '12+', action: 'Maintenance therapy', status: 'normal' }
      ]
    };

    return timelines[risk] || timelines['MODERATE RISK'];
  };

  const timelineData = getTimelineByRisk(riskCategory);

  const getStatusColor = (status) => {
    const colors = {
      urgent: '#dc2626',
      critical: '#f97316',
      important: '#f59e0b',
      normal: '#10b981'
    };
    return colors[status] || '#6b7280';
  };

  return (
    <div className="timeline-container">
      <h3>Treatment Timeline ({riskCategory})</h3>
      <div className="timeline">
        {timelineData.map((item, idx) => (
          <div key={idx} className="timeline-item">
            <div
              className="timeline-marker"
              style={{ backgroundColor: getStatusColor(item.status) }}
            ></div>
            <div className="timeline-content">
              <div className="timeline-week">{item.week}</div>
              <div className="timeline-action">{item.action}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/**
 * Main Visualization Dashboard
 */
export function DataVisualizationDashboard({ patient, prediction }) {
  if (!prediction) {
    return (
      <div className="visualization-placeholder">
        <p>Complete the patient form to see visualizations</p>
      </div>
    );
  }

  return (
    <div className="visualization-dashboard">
      <h2>Clinical Decision Support Visualization</h2>

      <div className="viz-grid viz-grid-2">
        <RiskScoreGauge
          riskScore={prediction.riskScore}
          riskCategory={prediction.riskCategory}
        />
        <TreatmentProbabilityChart prediction={prediction} />
      </div>

      <div className="viz-grid viz-grid-1">
        <TreatmentEfficacyChart />
      </div>

      <div className="viz-grid viz-grid-2">
        <EEGBurdenImpactChart />
        <AgeOfOnsetImpactChart />
      </div>

      <div className="viz-grid viz-grid-1">
        <RiskFactorAnalysis patient={patient} />
      </div>

      <div className="viz-grid viz-grid-1">
        <TreatmentTimeline riskCategory={prediction.riskCategory} />
      </div>
    </div>
  );
}
