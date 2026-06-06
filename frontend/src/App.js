import React, { useState } from 'react';
import axios from 'axios';
import PatientForm from './components/PatientForm';
import PredictionResults from './components/PredictionResults';
import MethodologyPage from './pages/MethodologyPage';
import './App.css';

function App() {
  const [currentPage, setCurrentPage] = useState('home'); // 'home' or 'methodology'
  const [patientData, setPatientData] = useState(null);
  const [prediction, setPrediction] = useState(null);
  const [loading, setLoading] = useState(false);

  const handlePatientSubmit = async (formData) => {
    try {
      setLoading(true);
      const response = await axios.post('/api/patients', formData);
      setPatientData(response.data);
      
      // Get prediction for this patient
      const predictionResponse = await axios.post('/api/predictions', formData);
      setPrediction(predictionResponse.data);
    } catch (error) {
      console.error('Error:', error);
      alert('Error processing patient data');
    } finally {
      setLoading(false);
    }
  };

  if (currentPage === 'methodology') {
    return (
      <div className="App">
        <nav className="app-nav">
          <div className="nav-container">
            <button className="nav-brand" onClick={() => setCurrentPage('home')}>
              CSWS Decision Support Tool
            </button>
            <div className="nav-links">
              <button
                className={`nav-link ${currentPage === 'home' ? 'active' : ''}`}
                onClick={() => setCurrentPage('home')}
              >
                Decision Tool
              </button>
              <button
                className={`nav-link ${currentPage === 'methodology' ? 'active' : ''}`}
                onClick={() => setCurrentPage('methodology')}
              >
                Methodology
              </button>
            </div>
          </div>
        </nav>
        <MethodologyPage />
      </div>
    );
  }

  return (
    <div className="App">
      <nav className="app-nav">
        <div className="nav-container">
          <button className="nav-brand" onClick={() => setCurrentPage('home')}>
            CSWS Decision Support Tool
          </button>
          <div className="nav-links">
            <button
              className={`nav-link ${currentPage === 'home' ? 'active' : ''}`}
              onClick={() => setCurrentPage('home')}
            >
              Decision Tool
            </button>
            <button
              className={`nav-link ${currentPage === 'methodology' ? 'active' : ''}`}
              onClick={() => setCurrentPage('methodology')}
            >
              Methodology
            </button>
          </div>
        </div>
      </nav>

      <header className="header">
        <h1>CSWS Decision Support Tool</h1>
        <p>Clinical Decision Support for Continuous Spike-Wave of Sleep Treatment</p>
      </header>
      
      <main className="container">
        <PatientForm onSubmit={handlePatientSubmit} loading={loading} />
        {prediction && <PredictionResults data={prediction} patient={patientData} />}
      </main>
    </div>
  );
}

export default App;
