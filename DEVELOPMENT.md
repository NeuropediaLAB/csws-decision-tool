# CSWS Decision Support Tool - Development Guide

## Project Overview

**CSWS** (Continuous Spike-Wave of Sleep) is a rare childhood epilepsy syndrome requiring careful, evidence-based treatment decisions. This tool integrates:

- Clinical patient data (age, age of onset)
- EEG metrics (discharge percentage, bilaterality)
- Neuropsychological assessment status
- Evidence-based treatment algorithms
- Machine learning for personalized recommendations

---

## Architecture

### Backend Stack
- **Framework**: Express.js (Node.js)
- **Database**: MongoDB
- **ML Integration**: Python models via REST API or child processes

### Frontend Stack
- **Framework**: React 18+
- **HTTP Client**: Axios
- **Styling**: CSS3 + Responsive Design

### ML Pipeline (To be built)
- **Framework**: scikit-learn or TensorFlow
- **Input**: Normalized patient features
- **Output**: Treatment recommendation + confidence score

---

## Current Status

✅ **Completed:**
- Project structure and scaffolding
- Express server with CORS setup
- MongoDB Patient schema with all required fields
- React UI with form and results display
- Treatment decision configuration file (with evidence-based data)
- Environmental setup files

⏳ **TODO - Phase 1: Literature & Evidence**

1. **Systematic Literature Review**
   - Search PubMed/Google Scholar for CSWS treatment studies
   - Focus on: valproic acid, ethosuximide, levetiracetam efficacy
   - Extract: response rates by patient subgroup
   - Document: evidence levels (RCT, observational, case series)
   - Key papers: Tassinari et al., Gaspari et al., ILAE guidelines

2. **Create Metaanalysis Dataset**
   - Format: JSON/CSV with treatment outcomes by patient profile
   - Variables: age, EEG%, neuropsych impairment, treatment, response
   - Structure in `backend/data/metaanalysis.json`
   - Include confidence intervals and effect sizes

⏳ **TODO - Phase 2: Backend ML Integration**

1. **Database Connection**
   ```javascript
   // In backend/server.js
   const mongoose = require('mongoose');
   mongoose.connect(process.env.MONGODB_URI, {
     useNewUrlParser: true,
     useUnifiedTopology: true
   });
   ```

2. **Prediction Controller**
   - File: `backend/controllers/predictionController.js`
   - Load trained ML model
   - Normalize input features
   - Call model.predict()
   - Return recommendation with explanation

3. **Feature Engineering**
   - Normalize age to 0-1 range
   - Convert EEG% directly
   - Encode neuropsych: none=0, mild=1, moderate=2, severe=3
   - Binary encoding: bilateral=1/0, unilateral=1/0
   - Calculate disease duration (current age - age of onset)

4. **Model Training Script**
   - File: `backend/ml-models/train_model.py`
   - Input: de-identified patient dataset
   - Models to try:
     * Logistic Regression (interpretable baseline)
     * Random Forest (nonlinear, feature importance)
     * Gradient Boosting (high performance)
   - Evaluation: ROC-AUC, precision, recall, F1
   - Save model as pickle file

⏳ **TODO - Phase 3: Frontend Enhancement**

1. **Treatment History Timeline**
   - Component: `components/TreatmentTimeline.js`
   - Display past medications and outcomes
   - Edit/add previous treatments
   - Track efficacy over time

2. **Result Explanations**
   - Show which factors drove recommendation
   - Display similar historical cases (if applicable)
   - Confidence score visualization
   - Alternative options ranked

3. **Data Export**
   - PDF report generation (use jsPDF)
   - CSV export for research
   - Include full reasoning and evidence citations

4. **Authentication** (optional for research version)
   - JWT-based login for clinicians
   - Patient data access logging
   - Role-based permissions

⏳ **TODO - Phase 4: Validation & Testing**

1. **Unit Tests**
   ```bash
   # Backend
   npm install --save-dev jest supertest
   npm test
   
   # Frontend
   npm run test
   ```

2. **Clinical Validation**
   - Retrospective validation: compare recommendations vs. actual treatment given
   - Sensitivity/specificity analysis
   - Clinician feedback surveys

3. **Performance Benchmarks**
   - Response time tracking
   - Model inference speed
   - Database query optimization

---

## Quick Start (Development)

### 1. Install Dependencies

```bash
# Root directory
npm install

# Backend dev tools
npm install --save-dev nodemon

# Frontend (if not yet done)
cd frontend
npm install
cd ..
```

### 2. Set Environment Variables

```bash
cp .env.example .env

# Edit .env:
MONGODB_URI=mongodb://localhost:27017/csws-decision-tool
PORT=5000
NODE_ENV=development
```

### 3. Start MongoDB

```bash
# Option A: Docker
docker run -d -p 27017:27017 --name mongodb mongo:latest

# Option B: Local MongoDB (if installed)
mongod
```

### 4. Run Backend

```bash
npm run dev  # Uses nodemon for auto-reload
# Server starts on http://localhost:5000
```

### 5. Run Frontend (separate terminal)

```bash
cd frontend
npm start
# React dev server on http://localhost:3000
```

### 6. Test API

```bash
# Create test patient
curl -X POST http://localhost:5000/api/patients \
  -H "Content-Type: application/json" \
  -d '{
    "patientId": "P001",
    "age": 7,
    "ageOfOnset": 4,
    "eeg": {
      "dischargePercentage": 75,
      "bilateral": true,
      "unilateral": false,
      "focusLocation": "bilateral frontal"
    },
    "neuropsych": {
      "hasImpairment": true,
      "severity": "moderate"
    },
    "diseaseSpectrum": "CSWS"
  }'

# Get prediction
curl -X POST http://localhost:5000/api/predictions \
  -H "Content-Type: application/json" \
  -d '{ ... same patient data ... }'
```

---

## File Organization Best Practices

### Backend
```
backend/
├── server.js              # Express setup
├── models/
│   ├── Patient.js        # Mongoose schema
│   └── TreatmentOutcome.js  # (to be created)
├── routes/
│   ├── patients.js       # CRUD operations
│   ├── predictions.js    # ML predictions
│   └── literature.js     # Reference data
├── controllers/
│   ├── patientController.js     # (to be created)
│   └── predictionController.js  # (to be created - core ML logic)
├── config/
│   ├── csws-decision-tree.js   # Evidence-based rules
│   └── database.js             # (to be created)
├── ml-models/
│   ├── train_model.py          # (to be created)
│   └── csws-model.pkl          # (generated after training)
└── middleware/
    └── errorHandler.js         # (to be created)
```

### Frontend
```
frontend/src/
├── App.js                          # Root component
├── pages/
│   ├── PatientInputPage.js        # Main form
│   └── ResultsPage.js             # Results display
├── components/
│   ├── PatientForm.js             # ✓ Created
│   ├── PredictionResults.js       # ✓ Created
│   ├── TreatmentTimeline.js       # (to be created)
│   ├── ResultExplanation.js       # (to be created)
│   └── LiteratureReference.js     # (to be created)
├── services/
│   └── api.js                     # (to be created - axios wrapper)
├── hooks/
│   └── usePatient.js              # (to be created - custom hook)
└── styles/
    └── variables.css              # (to be created - CSS variables)
```

---

## Key Clinical Decision Logic

### Decision Tree Algorithm

```
IF age_of_onset < 3 years AND discharge% > 85% AND neuropsych_impairment = severe
  → PRIORITY: Start Valproate immediately
  → Escalation: Consider combination therapy if no response in 2 weeks
ELSE IF age_of_onset 3-6 years AND discharge% 50-85% AND neuropsych_impairment = moderate
  → OPTION 1: Valproate (preferred)
  → OPTION 2: Ethosuximide (if VPA contraindicated)
ELSE IF age_of_onset > 6 years AND discharge% < 50% AND neuropsych_impairment = none
  → Conservative: Trial of first-line agent with close monitoring
  → Consider seizure outcomes as primary endpoint

ALWAYS:
- Monitor for adverse effects (weekly for first month)
- Assess response at 4 weeks
- Document decision rationale in chart
```

---

## Integration with ML Model

### Feature Vector Example

```javascript
// Input to ML model
{
  age: 0.58,                    // normalized 0-1
  ageOfOnset: 0.33,             // (4 years / 12) normalized
  diseaseDuration: 0.25,        // (3 years / 12) normalized
  dischargePercentage: 0.75,    // 75 / 100
  bilateral: 1,                 // binary
  unilateral: 0,                // binary
  neuropsychSeverity: 2,        // 0-3 scale
  hasNeuropsychImpairment: 1    // binary
}

// Model output
{
  recommendedDrug: "Valproic Acid",
  probability: 0.82,
  confidence: 0.85,
  alternatives: [
    { drug: "Ethosuximide", probability: 0.15 },
    { drug: "Levetiracetam", probability: 0.03 }
  ]
}
```

---

## Research & Validation

### Recommended Literature
- **Seminal Works**: Tassinari et al. (Epilepsia 2000, 2009)
- **Recent Reviews**: Gaspari et al. (Seizure 2018)
- **Guidelines**: ILAE Commission Reports
- **Metaanalysis**: Search PubMed for "CSWS treatment efficacy"

### Data Requirements for ML Training
- Minimum 100-200 patient cases (de-identified)
- Variables: demographics, EEG metrics, treatment given, outcome (success/failure)
- Outcome definition: ≥50% seizure reduction or EEG normalization at 3-6 months

---

## Deployment Checklist

- [ ] Integrate MongoDB Atlas (cloud database)
- [ ] Add environment-based configuration (dev/staging/prod)
- [ ] Implement API rate limiting
- [ ] Add request validation (joi/express-validator)
- [ ] Set up logging (Winston)
- [ ] Create API documentation (Swagger)
- [ ] Add unit + integration tests
- [ ] Set up CI/CD pipeline (GitHub Actions)
- [ ] Deploy frontend (Vercel/Netlify)
- [ ] Deploy backend (Heroku/AWS)
- [ ] Configure HTTPS/SSL
- [ ] Set up monitoring (Sentry, DataDog)

---

## Troubleshooting

**Issue**: MongoDB connection fails
```bash
# Check MongoDB is running
mongosh
# Or check logs
tail -f ~/.local/share/mongodb/mongod.log
```

**Issue**: CORS errors in frontend
```javascript
// Verify proxy in frontend/package.json points to backend URL
"proxy": "http://localhost:5000"
```

**Issue**: Port 5000 already in use
```bash
lsof -i :5000
kill -9 <PID>
```

---

## Contact & Notes

For questions about CSWS syndrome:
- Consult ILAE epilepsy database
- Reference pediatric neurology specialists
- Validate all recommendations with domain experts before clinical deployment

