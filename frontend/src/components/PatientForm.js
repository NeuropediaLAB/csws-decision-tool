import React, { useState } from 'react';

export default function PatientForm({ onSubmit, loading }) {
  const [formData, setFormData] = useState({
    patientId: '',
    age: '',
    ageOfOnset: '',
    eeg: {
      dischargePercentage: '',
      bilateral: false,
      unilateral: false,
      focusLocation: '',
    },
    neuropsych: {
      hasImpairment: false,
      severity: 'mild',
      domains: [],
    },
    diseaseSpectrum: 'CSWS',
    seizureFrequency: '',
    behavioralSymptoms: [],
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    
    if (name.includes('.')) {
      const [parent, child] = name.split('.');
      setFormData(prev => ({
        ...prev,
        [parent]: {
          ...prev[parent],
          [child]: type === 'checkbox' ? checked : value
        }
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: type === 'checkbox' ? checked : value
      }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="patient-form">
      <section className="form-section">
        <h2>Patient Information</h2>
        <div className="form-group">
          <label>Patient ID:</label>
          <input
            type="text"
            name="patientId"
            value={formData.patientId}
            onChange={handleChange}
            required
          />
        </div>
        <div className="form-group">
          <label>Age (years):</label>
          <input
            type="number"
            name="age"
            value={formData.age}
            onChange={handleChange}
            required
          />
        </div>
        <div className="form-group">
          <label>Age of Onset (years):</label>
          <input
            type="number"
            name="ageOfOnset"
            value={formData.ageOfOnset}
            onChange={handleChange}
            required
          />
        </div>
      </section>

      <section className="form-section">
        <h2>EEG Variables</h2>
        <div className="form-group">
          <label>Discharge Percentage (%):</label>
          <input
            type="number"
            name="eeg.dischargePercentage"
            value={formData.eeg.dischargePercentage}
            onChange={handleChange}
            min="0"
            max="100"
            required
          />
        </div>
        <div className="checkbox-group">
          <label>
            <input
              type="checkbox"
              name="eeg.bilateral"
              checked={formData.eeg.bilateral}
              onChange={handleChange}
            />
            Bilateral discharges
          </label>
          <label>
            <input
              type="checkbox"
              name="eeg.unilateral"
              checked={formData.eeg.unilateral}
              onChange={handleChange}
            />
            Unilateral discharges
          </label>
        </div>
        <div className="form-group">
          <label>Focus Location:</label>
          <input
            type="text"
            name="eeg.focusLocation"
            value={formData.eeg.focusLocation}
            onChange={handleChange}
            placeholder="e.g., left temporal"
          />
        </div>
      </section>

      <section className="form-section">
        <h2>Neuropsychological Assessment</h2>
        <div className="checkbox-group">
          <label>
            <input
              type="checkbox"
              name="neuropsych.hasImpairment"
              checked={formData.neuropsych.hasImpairment}
              onChange={handleChange}
            />
            Present neuropsychological impairment
          </label>
        </div>
        {formData.neuropsych.hasImpairment && (
          <div className="form-group">
            <label>Severity:</label>
            <select
              name="neuropsych.severity"
              value={formData.neuropsych.severity}
              onChange={handleChange}
            >
              <option value="mild">Mild</option>
              <option value="moderate">Moderate</option>
              <option value="severe">Severe</option>
            </select>
          </div>
        )}
      </section>

      <section className="form-section">
        <h2>Disease Spectrum</h2>
        <div className="form-group">
          <label>Classification:</label>
          <select
            name="diseaseSpectrum"
            value={formData.diseaseSpectrum}
            onChange={handleChange}
          >
            <option value="CSWS">CSWS</option>
            <option value="ESES">ESES</option>
            <option value="other-SEEG">Other SEEG</option>
          </select>
        </div>
      </section>

      <button type="submit" disabled={loading} className="submit-btn">
        {loading ? 'Processing...' : 'Analyze and Get Recommendations'}
      </button>
    </form>
  );
}
