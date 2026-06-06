import React from 'react';
import { DataVisualizationDashboard } from './DataVisualizations';

export default function PredictionResults({ data, patient }) {
  if (!data) {
    return null;
  }

  const primaryDrug = data.primaryRecommendation.drug || 'Primary Drug';
  const dosage = data.primaryRecommendation.dosage || 'Standard dosage';
  const confidence = data.primaryRecommendation.confidence
    ? Math.round(data.primaryRecommendation.confidence * 100)
    : 80;

  return (
    <div className="prediction-results">
      <h2>Clinical Decision Support Results</h2>

      {/* Risk Assessment Summary */}
      <div className="recommendation-card">
        <div className="primary-recommendation">
          <h3>Primary Treatment Recommendation</h3>
          <p className="drug-name">{primaryDrug}</p>
          <p className="dosage">Dosage: {dosage}</p>
          <p className="confidence">Confidence Level: {confidence}%</p>
          <p className="rationale">{data.primaryRecommendation.rationale}</p>
        </div>

        {data.warnings && data.warnings.length > 0 && (
          <div className="clinical-warnings">
            <h3>⚠️ Clinical Alerts</h3>
            <ul className="warning-list">
              {data.warnings.map((warning, idx) => (
                <li key={idx}>{warning}</li>
              ))}
            </ul>
          </div>
        )}

        {data.expectedOutcomes && (
          <div className="expected-outcomes">
            <h3>Expected Outcomes</h3>
            <div className="outcomes-grid">
              <div className="outcome-item">
                <label>Seizure Control Rate</label>
                <span className="outcome-value">{data.expectedOutcomes.seizureControlRate}</span>
              </div>
              <div className="outcome-item">
                <label>EEG Normalization Rate</label>
                <span className="outcome-value">{data.expectedOutcomes.eegNormalizationRate}</span>
              </div>
              <div className="outcome-item">
                <label>Cognitive Recovery Rate</label>
                <span className="outcome-value">{data.expectedOutcomes.cognitiveRecoveryRate}</span>
              </div>
              <div className="outcome-item">
                <label>Timeline</label>
                <span className="outcome-value timeline">{data.expectedOutcomes.timelineExpectation}</span>
              </div>
            </div>
          </div>
        )}

        {data.alternatives && data.alternatives.length > 0 && (
          <div className="alternatives">
            <h3>Alternative Treatment Options</h3>
            <div className="alternatives-grid">
              {data.alternatives.map((alt, idx) => (
                <div key={idx} className="alternative-card">
                  <h4>{alt.drug}</h4>
                  <p><strong>Dosage:</strong> {alt.dosage}</p>
                  <p><strong>Efficacy:</strong> {alt.efficacy}</p>
                  <p><strong>Indication:</strong> {alt.indication}</p>
                  {alt.advantages && (
                    <div className="alt-advantages">
                      <strong>✓ Advantages:</strong>
                      <p>{alt.advantages}</p>
                    </div>
                  )}
                  {alt.disadvantages && (
                    <div className="alt-disadvantages">
                      <strong>✗ Disadvantages:</strong>
                      <p>{alt.disadvantages}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {data.monitoring && (
          <div className="monitoring-plan">
            <h3>Monitoring Plan</h3>
            <div className="monitoring-grid">
              {data.monitoring.clinical && (
                <div className="monitor-section">
                  <h4>Clinical Assessment</h4>
                  <p><strong>Frequency:</strong> {data.monitoring.clinical.frequency}</p>
                  <p><strong>Assessment:</strong> {data.monitoring.clinical.assessment.join(', ')}</p>
                </div>
              )}
              {data.monitoring.eeg && (
                <div className="monitor-section">
                  <h4>EEG Monitoring</h4>
                  <p><strong>Frequency:</strong> {data.monitoring.eeg.frequency}</p>
                  <p><strong>Goal:</strong> {data.monitoring.eeg.goal}</p>
                </div>
              )}
              {data.monitoring.laboratory && (
                <div className="monitor-section">
                  <h4>Laboratory Tests</h4>
                  <p><strong>Baseline:</strong> {data.monitoring.laboratory.baseline.join(', ')}</p>
                  <p><strong>Follow-up:</strong> {data.monitoring.laboratory.followUp}</p>
                </div>
              )}
            </div>
          </div>
        )}

        {data.escalationCriteria && (
          <div className="escalation-criteria">
            <h3>Escalation Criteria</h3>
            <div className="escalation-items">
              <div className="escalation-item">
                <strong>No Response:</strong>
                <p>{data.escalationCriteria.noResponse}</p>
              </div>
              <div className="escalation-item">
                <strong>Partial Response:</strong>
                <p>{data.escalationCriteria.partialResponse}</p>
              </div>
              <div className="escalation-item">
                <strong>Intolerance:</strong>
                <p>{data.escalationCriteria.intolerability}</p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Data Visualizations */}
      <DataVisualizationDashboard patient={patient} prediction={data} />
    </div>
  );
}
