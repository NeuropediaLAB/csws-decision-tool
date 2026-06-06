# CSWS Decision Support Tool

A clinical decision support web application for managing **Continuous Spike-Wave of Sleep (CSWS)** syndrome (also known as Penelope syndrome).

## Overview

This tool helps clinicians make evidence-based decisions about treatment escalation in CSWS by integrating:
- **Patient demographics** (age, age of onset)
- **EEG variables** (discharge percentage, bilateral/unilateral, focus location)
- **Neuropsychological assessment** (presence and severity of impairment)
- **Disease spectrum classification** (CSWS, ESES, other-SEEG)
- **Clinical history** (seizure frequency, behavioral symptoms, treatment response)

## Project Structure

```
csws-decision-tool/
├── backend/
│   ├── models/
│   │   └── Patient.js          # MongoDB schema for patient data
│   ├── routes/
│   │   ├── patients.js         # Patient CRUD operations
│   │   ├── predictions.js      # ML prediction endpoint
│   │   └── literature.js       # Literature/metaanalysis data
│   ├── controllers/            # Business logic (to be developed)
│   ├── ml-models/              # ML model files (to be developed)
│   └── server.js               # Express server setup
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── PatientForm.js       # Input form
│   │   │   └── PredictionResults.js # Results display
│   │   ├── App.js              # Main component
│   │   └── App.css             # Styling
│   └── package.json
├── package.json
└── README.md
```

## Technology Stack

- **Frontend**: React (TypeScript recommended for future)
- **Backend**: Node.js + Express
- **Database**: MongoDB (schema ready, connection needed)
- **ML**: Python-based models (scikit-learn / TensorFlow) via API integration
- **Styling**: CSS3 with responsive design

## Next Steps (Development Roadmap)

### 1. **Literature Review & Evidence Compilation**
   - [ ] Systematic review of CSWS treatment metaanalysis
   - [ ] Extract key efficacy data (drug response rates by patient profile)
   - [ ] Document evidence levels and confidence intervals
   - [ ] Create treatment decision tree based on guidelines

### 2. **ML Model Development**
   - [ ] Collect/prepare training dataset (de-identified patient cases)
   - [ ] Feature engineering from clinical variables
   - [ ] Train predictive models (logistic regression, random forest, or neural network)
   - [ ] Validate model performance (cross-validation, test set)
   - [ ] Integrate model into prediction route

### 3. **Backend Completion**
   - [ ] Connect MongoDB database
   - [ ] Implement prediction controller with ML model loading
   - [ ] Add patient history/timeline tracking
   - [ ] Create API documentation

### 4. **Frontend Enhancement**
   - [ ] Add treatment history editor
   - [ ] Implement result explanations (SHAP values, feature importance)
   - [ ] Add PDF export functionality
   - [ ] Clinical notes/documentation fields
   - [ ] User authentication (for research/hospital use)

### 5. **Clinical Validation**
   - [ ] External validation with real patient data
   - [ ] Clinician feedback loops
   - [ ] Regulatory compliance (if targeting production)

## Installation & Setup

```bash
# Install backend dependencies
cd backend
npm install
npm install mongoose bcryptjs jwt

# Install frontend dependencies
cd ../frontend
npm install

# Create .env file in backend/
MONGODB_URI=mongodb://localhost:27017/csws
PORT=5000
```

## Running the Application

```bash
# Terminal 1 - Backend
cd backend
npm start

# Terminal 2 - Frontend (requires React setup)
cd frontend
npm start
```

## Key Features (Planned)

- ✅ Patient data input form
- ✅ Basic UI structure
- ⏳ ML-based treatment recommendations
- ⏳ Literature database with evidence levels
- ⏳ Treatment outcome tracking
- ⏳ Export reports (PDF, CSV)
- ⏳ Multi-language support
- ⏳ Mobile-responsive design

## Important Notes

- **Clinical Use**: This tool is for research/educational purposes. Always validate with published guidelines and clinical judgment.
- **Data Privacy**: Ensure HIPAA/GDPR compliance if handling real patient data.
- **ML Transparency**: Document model features, training data, and limitations clearly.

## References

Common CSWS treatment literature to review:
- Tassinari et al. (2000, 2009) - Seminal CSWS papers
- Gaspari et al. - Recent metaanalysis
- International League Against Epilepsy (ILAE) guidelines
- Specific focus: valproic acid, ethosuximide, levetiracetam efficacy

## License

[To be determined]
