const mongoose = require('mongoose');

const patientSchema = new mongoose.Schema({
  patientId: { type: String, unique: true, required: true },
  age: { type: Number, required: true },
  ageOfOnset: { type: Number, required: true },
  
  // EEG variables
  eeg: {
    dischargePercentage: { type: Number, required: true }, // % descargas
    bilateral: { type: Boolean, required: true },
    unilateral: { type: Boolean, required: true },
    focusLocation: String,
  },
  
  // Neuropsychological assessment
  neuropsych: {
    hasImpairment: { type: Boolean, required: true },
    domains: [String], // cognitive, behavioral, learning, etc.
    severity: { type: String, enum: ['mild', 'moderate', 'severe'] },
  },
  
  // Disease spectrum classification
  diseaseSpectrum: { type: String, enum: ['CSWS', 'ESES', 'other-SEEG'] },
  
  // Treatment history
  treatmentHistory: [{
    medication: String,
    dosage: String,
    startDate: Date,
    endDate: Date,
    efficacy: { type: String, enum: ['good', 'partial', 'none'] },
  }],
  
  // Clinical assessment
  seizureFrequency: String, // frequency before treatment
  schoolPerformance: String,
  behavioralSymptoms: [String],
  
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Patient', patientSchema);
