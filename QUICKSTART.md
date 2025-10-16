# Quick Start Guide - AI Autism Screening Tool

## 🚀 Get Started in 5 Minutes

### Step 1: Backend Setup (2 minutes)

```powershell
# Navigate to backend
cd backend

# Create virtual environment
python -m venv venv
.\venv\Scripts\Activate.ps1

# Install dependencies
pip install -r requirements.txt

# Create .env file (copy and edit)
Copy-Item .env.example .env

# Add your OpenAI API key to .env file
# OPENAI_API_KEY=sk-your-key-here

# Start backend server
uvicorn main:app --reload
```

✅ Backend running at: http://localhost:8000

### Step 2: Frontend Setup (2 minutes)

Open a new terminal:

```powershell
# Navigate to frontend
cd frontend

# Install dependencies
npm install

# Start frontend server
npm run dev
```

✅ Frontend running at: http://localhost:3000

### Step 3: Test the Application (1 minute)

1. Open browser to http://localhost:3000
2. Fill in the assessment form
3. Click "Analyze with AI"
4. View AI-generated recommendations
5. Download PDF or save locally

## 🎯 Without API Key?

No problem! The backend includes mock AI responses for testing:

1. Skip the `.env` file creation
2. Backend will automatically use mock data
3. All features work except real AI analysis

## 📝 Example Test Data

Try these values in the form:

- **Age**: 5
- **Eye Contact**: 3
- **Speech Level**: 2
- **Social Response**: 3
- **Sensory Reactions**: 4

## 🔍 Verify Setup

### Check Backend

Visit: http://localhost:8000/docs
You should see the API documentation.

### Check Frontend

Visit: http://localhost:3000
You should see the assessment form.

## ⚠️ Common Issues

### Backend won't start

```powershell
# Make sure virtual environment is activated
.\venv\Scripts\Activate.ps1

# Reinstall dependencies
pip install -r requirements.txt
```

### Frontend won't start

```powershell
# Clear npm cache and reinstall
rm -r node_modules
rm package-lock.json
npm install
```

### API connection error

- Ensure backend is running on port 8000
- Check browser console for errors
- Verify CORS settings in backend/.env

## 📚 Next Steps

1. Read full documentation in README.md
2. Check backend/SETUP.md for detailed backend setup
3. Check frontend/SETUP.md for detailed frontend setup
4. Explore API documentation at http://localhost:8000/docs

## 🎓 For Submission

1. **Code**: Push to GitHub repository
2. **Video**: Record 2-3 min demo showing:
   - Form input
   - AI analysis
   - Results display
   - PDF download
3. **Report**: Create one-page PDF with:
   - System architecture diagram
   - Tech stack overview
   - Key features
   - Screenshots

## 🆘 Need Help?

- Check the detailed setup guides
- Read the troubleshooting sections
- Review API documentation
- Check console logs for errors

---

**Ready to build amazing healthcare solutions! 🚀💙**
