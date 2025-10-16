# Backend Setup Guide

## Prerequisites

- Python 3.9 or higher
- pip (Python package manager)

## Installation Steps

### 1. Create Virtual Environment

#### Windows (PowerShell):

```powershell
python -m venv venv
.\venv\Scripts\Activate.ps1
```

#### macOS/Linux:

```bash
python3 -m venv venv
source venv/bin/activate
```

### 2. Install Dependencies

```bash
pip install -r requirements.txt
```

### 3. Configure Environment Variables

Create a `.env` file in the backend directory:

```bash
# Copy the example file
cp .env.example .env
```

Edit `.env` with your API keys:

```env
# For OpenAI (recommended)
OPENAI_API_KEY=sk-your-openai-api-key-here
AI_PROVIDER=openai
MODEL_NAME=gpt-4

# OR for Google Gemini
# GEMINI_API_KEY=your-gemini-api-key-here
# AI_PROVIDER=gemini
# MODEL_NAME=gemini-pro

# CORS Settings (default is fine for local development)
CORS_ORIGINS=http://localhost:3000,http://localhost:5173

# Database (default is fine)
DATABASE_URL=sqlite:///./autism_assessment.db
```

### 4. Get API Keys

#### OpenAI API Key:

1. Go to https://platform.openai.com/
2. Sign up or log in
3. Navigate to API Keys section
4. Create a new API key
5. Copy and paste into `.env` file

#### Google Gemini API Key (Alternative):

1. Go to https://ai.google.dev/
2. Sign up or log in
3. Get API key from Google AI Studio
4. Copy and paste into `.env` file

### 5. Run the Backend Server

```bash
uvicorn main:app --reload
```

The backend will start at: `http://localhost:8000`

### 6. Test the API

Open your browser and visit:

- http://localhost:8000 - Root endpoint
- http://localhost:8000/docs - Interactive API documentation (Swagger UI)
- http://localhost:8000/redoc - Alternative API documentation

## API Endpoints

### Health Check

```
GET /api/health
```

### Analyze Assessment

```
POST /api/analyze
Content-Type: application/json

{
  "age": 5,
  "eyeContact": 3,
  "speechLevel": 2,
  "socialResponse": 3,
  "sensoryReactions": 4,
  "childName": "Optional",
  "parentName": "Optional",
  "additionalNotes": "Optional"
}
```

### Get Assessment by ID

```
GET /api/assessments/{assessment_id}
```

### List All Assessments

```
GET /api/assessments?skip=0&limit=10
```

## Testing Without API Key

The backend includes mock AI responses, so you can test the application even without an OpenAI or Gemini API key. The mock responses are generated based on the assessment scores.

## Troubleshooting

### Issue: Module not found error

**Solution**: Make sure you've activated the virtual environment and installed all requirements.

### Issue: Database errors

**Solution**: Delete the `autism_assessment.db` file and restart the server. It will recreate the database.

### Issue: CORS errors

**Solution**: Make sure the frontend URL is included in `CORS_ORIGINS` in your `.env` file.

### Issue: API key errors

**Solution**: Verify your API key is correct and has sufficient credits/quota.

## Development Tips

1. Use `--reload` flag with uvicorn for auto-reload during development
2. Check the terminal for detailed error messages
3. Use the Swagger UI at `/docs` for interactive API testing
4. All assessment data is stored in SQLite database (`autism_assessment.db`)

## Production Deployment

For production deployment, consider:

1. Use PostgreSQL instead of SQLite
2. Set proper CORS origins
3. Use environment-specific configuration
4. Enable HTTPS
5. Set up proper logging
6. Use production ASGI server (e.g., Gunicorn with Uvicorn workers)
