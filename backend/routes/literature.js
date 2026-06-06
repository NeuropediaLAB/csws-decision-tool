const express = require('express');
const router = express.Router();
const CSWS_LITERATURE = require('../data/literature-2016-2026');
const METAANALYSIS = require('../data/metaanalysis-2016-2026.json');

// Route to fetch complete literature/metaanalysis data
router.get('/', async (req, res) => {
  try {
    res.json({
      literature: CSWS_LITERATURE,
      metaanalysis: METAANALYSIS
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Route to fetch specific section of literature
router.get('/epidemiology', async (req, res) => {
  try {
    res.json(CSWS_LITERATURE.epidemiology);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get('/efficacy', async (req, res) => {
  try {
    res.json(CSWS_LITERATURE.treatmentEfficacy);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get('/prognostic-factors', async (req, res) => {
  try {
    res.json(CSWS_LITERATURE.prognosticFactors);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get('/guidelines', async (req, res) => {
  try {
    res.json(CSWS_LITERATURE.clinicalGuidelines);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get('/metaanalysis', async (req, res) => {
  try {
    res.json(METAANALYSIS);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
