# AI-Assisted Autism Screening & Therapy Recommendation Tool

## 🎯 Project Overview

A web-based AI tool that helps therapists and parents assess children's behavioral patterns and receive AI-generated therapy recommendations for early autism intervention.

## 🏗️ System Architecture

```
┌─────────────────┐         ┌──────────────────┐         ┌─────────────┐
│  React Frontend │────────▶│  FastAPI Backend │────────▶│  OpenAI API │
│   (Port 3000)   │◀────────│   (Port 8000)    │◀────────│   /Gemini   │
└─────────────────┘         └──────────────────┘         └─────────────┘
        │                            │
        │                            │
        ▼                            ▼
  ┌──────────┐              ┌──────────────┐
  │IndexedDB │              │   SQLite DB  │
  │ (Local)  │              │  (Sessions)  │
  └──────────┘              └──────────────┘
```

## 🚀 Features

### Core Features

- ✅ Behavioral assessment form (age, eye contact, speech, social response, sensory reactions)
- ✅ AI-powered analysis using OpenAI/Gemini API
- ✅ Structured therapy goals and activity recommendations
- ✅ Clean, responsive UI/UX

### Bonus Features

- 📄 PDF report generation
- 💾 Local data storage (IndexedDB)
- 🎨 Modern, empathy-driven design
- 📊 Assessment history tracking

## 🛠️ Tech Stack

- **Frontend**: React.js with Vite, TailwindCSS
- **Backend**: Python FastAPI
- **AI Integration**: OpenAI API (GPT-4) / Google Gemini
- **Database**: SQLite (backend), IndexedDB (frontend)
- **PDF Generation**: jsPDF (frontend)
- **Styling**: TailwindCSS, Framer Motion

## 📦 Installation & Setup

### Prerequisites

- Node.js 18+ and npm
- Python 3.9+
- OpenAI API Key or Google Gemini API Key

### Backend Setup

1. Navigate to backend directory:

```bash
cd backend
```

2. Create virtual environment:

```bash
python -m venv venv
venv\Scripts\activate  # Windows
```

3. Install dependencies:

```bash
pip install -r requirements.txt
```

4. Create `.env` file:

```bash
OPENAI_API_KEY=your_openai_api_key_here
# OR
GEMINI_API_KEY=your_gemini_api_key_here
```

5. Run backend server:

```bash
uvicorn main:app --reload
```

Backend will run on `http://localhost:8000`

### Frontend Setup

1. Navigate to frontend directory:

```bash
cd frontend
```

2. Install dependencies:

```bash
npm install
```

3. Run development server:

```bash
npm run dev
```

Frontend will run on `http://localhost:3000`

## 🎮 Usage

1. Open browser and navigate to `http://localhost:3000`
2. Fill in the child's behavioral information:
   - Age (1-18 years)
   - Eye contact level (1-5)
   - Speech level (1-5)
   - Social response (1-5)
   - Sensory reactions (1-5)
3. Click "Analyze with AI" button
4. View AI-generated insights including:
   - Focus areas
   - 3 therapy goals
   - 2 suggested activities
5. Download PDF report or save to local storage

## 📁 Project Structure

```
assessment/
├── backend/
│   ├── main.py              # FastAPI application
│   ├── models.py            # Data models
│   ├── ai_service.py        # AI integration logic
│   ├── database.py          # Database configuration
│   ├── requirements.txt     # Python dependencies
│   └── .env                 # Environment variables
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── AssessmentForm.jsx
│   │   │   ├── ResultsDisplay.jsx
│   │   │   └── PDFGenerator.jsx
│   │   ├── services/
│   │   │   ├── api.js
│   │   │   └── storage.js
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
└── README.md
```

## 🧪 API Endpoints

### POST `/api/analyze`

Analyzes child's behavioral data and returns AI recommendations.

**Request Body:**

```json
{
  "age": 5,
  "eyeContact": 3,
  "speechLevel": 2,
  "socialResponse": 3,
  "sensoryReactions": 4,
  "childName": "Optional"
}
```

**Response:**

```json
{
  "id": "uuid",
  "timestamp": "2025-10-15T10:30:00",
  "focusAreas": ["Speech Development", "Sensory Processing"],
  "therapyGoals": [
    "Improve verbal communication skills",
    "Enhance sensory integration",
    "Develop social interaction abilities"
  ],
  "activities": [
    "Daily 15-minute speech practice with visual aids",
    "Sensory play with different textures"
  ]
}
```

## 🎓 Learning Outcomes

- ✅ Integrated AI APIs into functional web application
- ✅ Implemented healthcare data flow with privacy considerations
- ✅ Built empathy-driven UI for autism assessment
- ✅ Demonstrated full-stack development (React → FastAPI → AI)
- ✅ Applied best practices for code structure and documentation

## 📝 License

This is a college project for educational purposes.

## 👥 Contributors

Built as part of Arvit HealthTech AI Autism System prototype.

## 🔗 Resources

- [OpenAI API Documentation](https://platform.openai.com/docs)
- [Google Gemini API](https://ai.google.dev/)
- [FastAPI Documentation](https://fastapi.tiangolo.com/)
- [React Documentation](https://react.dev/)
