# CSWS Decision Support Tool - Quick Start Guide

## 🚀 Para Empezar Rápidamente

### 1. Instalación (5 minutos)

```bash
# Clonar/navegar a proyecto
cd ~/workspace/csws-decision-tool

# Instalar dependencias (backend ya hecho)
cd frontend && npm install && cd ..

# Copiar archivo de ambiente
cp .env.example .env
```

### 2. Configurar MongoDB

**Opción A: Docker (recomendado)**
```bash
docker run -d -p 27017:27017 --name mongodb mongo:latest
```

**Opción B: MongoDB Atlas (nube)**
- Crear cuenta en https://www.mongodb.com/cloud/atlas
- Copiar connection string a `.env`

**Opción C: Local MongoDB**
```bash
# macOS
brew services start mongodb-community

# Linux
sudo systemctl start mongod
```

### 3. Iniciar Aplicación

**Terminal 1 - Backend:**
```bash
npm run dev  # Inicia en puerto 5000
```

**Terminal 2 - Frontend:**
```bash
cd frontend && npm start  # Abre http://localhost:3000
```

---

## 💻 Flujo de Uso Principal

### Página 1: Decision Tool (Herramienta de Decisión)

```
Ingresa datos del paciente:
├─ Información Básica
│  ├─ ID Paciente
│  ├─ Edad actual (años)
│  └─ Edad de inicio (años)
├─ Variables EEG
│  ├─ Porcentaje descargas (0-100)
│  ├─ ¿Bilateral?
│  ├─ ¿Unilateral?
│  └─ Localización foco
├─ Evaluación Neuropsicológica
│  ├─ ¿Impairment presente?
│  └─ Severidad (mild/moderate/severe)
└─ Espectro Enfermedad
   └─ Clasificación (CSWS/ESES/other)

↓ CLICK: "Analyze and Get Recommendations"

SALIDA:
├─ Risk Score (0-10 con gauge visual)
├─ Recomendación Primaria
│  ├─ Fármaco
│  ├─ Dosis
│  ├─ Confianza
│  └─ Justificación
├─ Opciones Alternativas
├─ Monitoreo (clínico, EEG, laboratorio)
├─ Criterios de Escalada
└─ 7 Gráficos Interactivos
```

### Página 2: Methodology (Metodología Estadística)

```
6 Pestañas con Análisis Detallado:

1. Overview
   └─ Scope, estudios incluidos, preguntas clave

2. Methods
   └─ Criterios inclusión/exclusión, procedimientos estadísticos

3. Descriptive Statistics
   └─ Media, SD, IC 95%, tablas de eficacia

4. Hypothesis Testing
   └─ t-test, Odds Ratio, interpretaciones

5. Heterogeneity & Bias
   └─ Q-test, I², assessment sesgo publicación

6. Clinical Significance
   └─ NNT, tabla eficacia resumen, interpretación
```

---

## 📊 Ejemplo de Caso Clínico

### Entrada (Paciente Típico):
```
Patient ID:       P001-2026
Edad:            7 años
Edad inicio:     4 años

EEG:
  - Descargas:   75%
  - Bilateral:   ✓ Si
  - Unilateral:  ✗ No

Neuropsych:
  - Impairment:  ✓ Si
  - Severidad:   Moderate

Spectrum:        CSWS
```

### Salida Esperada:
```
RISK SCORE:      6.5/10
CATEGORY:        MODERATE-HIGH RISK

PRIMARY REC:     Valproic Acid
  - Dosage:      25-30 mg/kg/day (~280mg)
  - Confidence:  82%
  - Rationale:   Moderate-high risk warrants gold standard first-line agent
  - Escalation:  If <50% improvement at week 3-4, consider combination

EXPECTED:
  - Seizure Control:    78%
  - EEG Normalization:  75%
  - Cognitive Recovery: 50%
  - Timeline:           EEG improvement 4-6 weeks

MONITORING:
  - Clinical:    Weekly for first month
  - EEG:         Baseline and week 4
  - Labs:        LFTs, CBC at baseline + month 1

ALTERNATIVES:
  1. Ethosuximide 15-25mg/kg/day (if VPA intolerant)
  2. Levetiracetam 10-30mg/kg/day (second-line)

ALERTS:
  ⚠️ IMPORTANT: High neuropsych impairment - early aggressive 
     treatment critical for cognitive recovery
```

---

## 🔧 Configuración & Variables

### Backend (.env):
```
MONGODB_URI=mongodb://localhost:27017/csws-decision-tool
PORT=5000
NODE_ENV=development
JWT_SECRET=your_secret_key (optional)
```

### Commands de Desarrollo:
```bash
npm run dev          # Inicia con nodemon (auto-reload)
npm start            # Inicia servidor normal
npm test             # Ejecuta tests (cuando existan)
```

---

## 📚 Recursos Adicionales

- **README.md**: Overview general
- **DEVELOPMENT.md**: Guía de desarrollo detallada
- **VISUALIZATIONS_AND_METHODOLOGY.md**: Detalles técnicos
- **PROJECT_SUMMARY.md**: Resumen ejecutivo
- **Frontend/src/utils/statisticalAnalysis.js**: Funciones estadísticas

---

**¿Problemas?** Revisar `DEVELOPMENT.md` o logs de backend/frontend.

