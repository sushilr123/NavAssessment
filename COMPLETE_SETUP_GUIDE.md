# 🚀 COMPLETE SETUP AND RUN GUIDE

## AI-Assisted Autism Screening & Therapy Recommendation Tool

---

## 📋 Table of Contents

1. [Prerequisites](#prerequisites)
2. [Initial Setup](#initial-setup)
3. [Backend Setup](#backend-setup)
4. [Frontend Setup](#frontend-setup)
5. [Running the Project](#running-the-project)
6. [Testing the Application](#testing-the-application)
7. [Troubleshooting](#troubleshooting)
8. [API Key Setup (Optional)](#api-key-setup-optional)
9. [Common Issues & Solutions](#common-issues--solutions)

---

## ✅ Prerequisites

Before starting, ensure you have installed:

### Required Software

- **Python 3.9 or higher** - [Download from python.org](https://www.python.org/downloads/)

  - During installation, check "Add Python to PATH"
  - Verify: `python --version`

- **Node.js 18 or higher** - [Download from nodejs.org](https://nodejs.org/)

  - This includes npm (Node Package Manager)
  - Verify: `node --version` and `npm --version`

- **Git** (Optional, for version control) - [Download from git-scm.com](https://git-scm.com/)

### Check Your Installation

Open PowerShell or Command Prompt and run:

```powershell
# Check Python
python --version
# Should show: Python 3.9.x or higher

# Check Node.js
node --version
# Should show: v18.x.x or higher

# Check npm
npm --version
# Should show: 9.x.x or higher
```

---

## 🛠️ Initial Setup

### Step 1: Navigate to Project Directory

Open PowerShell or Command Prompt and navigate to your project:

```powershell
cd C:\Users\Hp\OneDrive\Desktop\assessment
```

### Step 2: Verify Project Structure

Run this command to see your project files:

```powershell
dir
# or
ls
```

You should see:

- `backend/` folder
- `frontend/` folder
- `README.md`
- `install.ps1`
- `start-backend.bat`
- `start-frontend.bat`

---

## 🐍 Backend Setup

### Step 1: Navigate to Backend Directory

```powershell
cd backend
```

### Step 2: Create Python Virtual Environment

**For PowerShell:**

```powershell
python -m venv venv
```

**If you get an error about execution policy, run this first:**

```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

### Step 3: Activate Virtual Environment

**For PowerShell:**

```powershell
.\venv\Scripts\Activate.ps1
```

**For Command Prompt (CMD):**

```cmd
venv\Scripts\activate.bat
```

**You should see `(venv)` at the beginning of your command line.**

### Step 4: Install Python Dependencies

```powershell
pip install -r requirements.txt
```

This will install:

- FastAPI (web framework)
- Uvicorn (server)
- OpenAI (AI integration)
- SQLAlchemy (database)
- And other required packages

**Wait for installation to complete** (takes 1-2 minutes)

### Step 5: Create Environment File

```powershell
# Copy the example file
Copy-Item .env.example .env
```

**Edit the .env file:**

Open `backend\.env` in a text editor and add your API key:

```env
# For OpenAI (recommended)
OPENAI_API_KEY=sk-your-actual-api-key-here
AI_PROVIDER=openai
MODEL_NAME=gpt-4

# OR for Google Gemini
# GEMINI_API_KEY=your-gemini-api-key-here
# AI_PROVIDER=gemini
# MODEL_NAME=gemini-pro

# CORS Settings (keep as is)
CORS_ORIGINS=http://localhost:3000,http://localhost:5173

# Database (keep as is)
DATABASE_URL=sqlite:///./autism_assessment.db
```

**Note:** If you don't have an API key yet, you can skip this. The app will use mock AI responses.

### Step 6: Test Backend

Start the backend server:

```powershell
uvicorn main:app --reload
```

**You should see:**

```
INFO:     Uvicorn running on http://127.0.0.1:8000 (Press CTRL+C to quit)
INFO:     Started reloader process
INFO:     Started server process
INFO:     Waiting for application startup.
INFO:     Application startup complete.
```

**Open your browser and visit:**

- http://localhost:8000 - Should show: `{"status":"healthy","message":"AI Autism Screening API is running"}`
- http://localhost:8000/docs - Should show interactive API documentation

**Press CTRL+C to stop the server for now.**

---

## ⚛️ Frontend Setup

### Step 1: Open a NEW Terminal

**Important:** Keep the backend terminal open or close it. You need a separate terminal for frontend.

Navigate to the frontend directory:

```powershell
cd C:\Users\Hp\OneDrive\Desktop\assessment\frontend
```

### Step 2: Install Node Dependencies

```powershell
npm install
```

This will install:

- React
- Vite
- TailwindCSS
- Framer Motion
- Axios
- jsPDF
- Localforage
- And other required packages

**Wait for installation to complete** (takes 2-3 minutes)

### Step 3: Test Frontend

Start the development server:

```powershell
npm run dev
```

**You should see:**

```
  VITE v5.x.x  ready in xxx ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
  ➜  press h + enter to show help
```

**Open your browser to the URL shown** (usually http://localhost:5173)

**Press CTRL+C to stop the server for now.**

---

## 🚀 Running the Project

Now that setup is complete, here's how to run the project:

### Method 1: Using Batch Files (Easiest)

**Step 1: Start Backend**

Open PowerShell/CMD in the project root:

```powershell
cd C:\Users\Hp\OneDrive\Desktop\assessment
.\start-backend.bat
```

**Leave this terminal open** - Backend is now running on http://localhost:8000

**Step 2: Start Frontend**

Open a **NEW** PowerShell/CMD window in the project root:

```powershell
cd C:\Users\Hp\OneDrive\Desktop\assessment
.\start-frontend.bat
```

**Leave this terminal open** - Frontend is now running on http://localhost:5173 or http://localhost:3000

**Step 3: Open Application**

Your browser should automatically open, or manually visit:

- http://localhost:5173 or http://localhost:3000

---

### Method 2: Manual Startup

**Terminal 1 - Backend:**

```powershell
cd C:\Users\Hp\OneDrive\Desktop\assessment\backend
.\venv\Scripts\Activate.ps1
uvicorn main:app --reload
```

**Terminal 2 - Frontend:**

```powershell
cd C:\Users\Hp\OneDrive\Desktop\assessment\frontend
npm run dev
```

---

### Method 3: Using Install Script (First Time Only)

```powershell
cd C:\Users\Hp\OneDrive\Desktop\assessment
.\install.ps1
```

This automates the entire setup process.

---

## 🧪 Testing the Application

### Step 1: Access the Application

Open your browser to: **http://localhost:5173** or **http://localhost:3000**

You should see:

- A header: "AI Autism Screening Tool"
- An assessment form with input fields
- Sliders for behavioral metrics

### Step 2: Fill Out the Form

**Sample Test Data:**

1. **Child's Name:** John Doe (optional)
2. **Parent/Guardian Name:** Jane Doe (optional)
3. **Age:** 5
4. **Eye Contact Level:** 3 (use slider)
5. **Speech Development:** 2 (use slider)
6. **Social Response:** 3 (use slider)
7. **Sensory Processing:** 4 (use slider)
8. **Additional Notes:** "Child shows interest in music" (optional)

### Step 3: Submit for Analysis

1. Click the **"Analyze with AI"** button
2. Wait for processing (5-15 seconds)
3. View the results page

### Step 4: Test Features

**Results Page Should Show:**

- ✅ Key Focus Areas (2-3 areas)
- ✅ Therapy Goals (3 goals)
- ✅ Suggested Activities (2 activities)
- ✅ Additional Recommendations
- ✅ Assessment Summary with scores

**Test These Features:**

1. **Download PDF** - Click "Download PDF Report" button
   - PDF should download with all assessment data
2. **Save Locally** - Click "Save Locally" button
   - Success notification should appear
3. **New Assessment** - Click "New Assessment" button
   - Should return to form with cleared data

### Step 5: Verify API Documentation

Visit: **http://localhost:8000/docs**

You should see:

- Interactive Swagger UI
- All API endpoints listed
- Ability to test endpoints directly

---

## 🔑 API Key Setup (Optional)

### Why You Need an API Key

The app uses AI (OpenAI GPT-4 or Google Gemini) to analyze assessments. Without an API key, it uses **mock responses** which work great for testing but aren't real AI.

### Getting OpenAI API Key (Recommended)

1. **Visit:** https://platform.openai.com/
2. **Sign Up/Login** with your account
3. **Navigate to:** API Keys section
4. **Click:** "Create new secret key"
5. **Copy** the key (starts with `sk-`)
6. **Add to backend\.env:**
   ```env
   OPENAI_API_KEY=sk-your-actual-key-here
   AI_PROVIDER=openai
   MODEL_NAME=gpt-4
   ```

### OR Getting Google Gemini API Key

1. **Visit:** https://ai.google.dev/
2. **Get API Key** from Google AI Studio
3. **Add to backend\.env:**
   ```env
   GEMINI_API_KEY=your-gemini-key-here
   AI_PROVIDER=gemini
   MODEL_NAME=gemini-pro
   ```

### Using Mock AI (No API Key)

**Don't have an API key?** No problem!

- Just skip the .env configuration
- The app automatically uses **intelligent mock responses**
- Mock responses are based on the assessment scores
- Perfect for testing and demonstration

### Restart After Adding API Key

If you add an API key while servers are running:

1. **Stop backend** (CTRL+C in backend terminal)
2. **Restart backend** (`uvicorn main:app --reload`)
3. Frontend doesn't need restart

---

## 🔧 Troubleshooting

### Backend Issues

#### Issue: "python: command not found"

**Solution:**

- Install Python from python.org
- During installation, check "Add Python to PATH"
- Restart your terminal

#### Issue: "cannot be loaded because running scripts is disabled"

**Solution:**

```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

#### Issue: "uvicorn: command not found"

**Solution:**

```powershell
# Make sure virtual environment is activated
.\venv\Scripts\Activate.ps1

# Reinstall dependencies
pip install -r requirements.txt
```

#### Issue: "ModuleNotFoundError"

**Solution:**

```powershell
# Activate venv
.\venv\Scripts\Activate.ps1

# Install dependencies
pip install -r requirements.txt
```

#### Issue: "Port 8000 already in use"

**Solution:**

```powershell
# Find process using port 8000
netstat -ano | findstr :8000

# Kill the process (replace PID with actual number)
taskkill /PID 12345 /F

# Or use a different port
uvicorn main:app --reload --port 8001
```

---

### Frontend Issues

#### Issue: "npm: command not found"

**Solution:**

- Install Node.js from nodejs.org
- Restart your terminal

#### Issue: "npm install fails"

**Solution:**

```powershell
# Clear npm cache
npm cache clean --force

# Delete node_modules and package-lock.json
Remove-Item -Recurse -Force node_modules
Remove-Item package-lock.json

# Reinstall
npm install
```

#### Issue: "Port 5173 already in use"

**Solution:**

- Vite will automatically use the next available port
- Or kill the process:

```powershell
netstat -ano | findstr :5173
taskkill /PID 12345 /F
```

#### Issue: "Cannot find module 'react'"

**Solution:**

```powershell
# Reinstall dependencies
npm install
```

#### Issue: "API connection error in browser"

**Solution:**

1. Make sure backend is running on port 8000
2. Check browser console (F12) for detailed error
3. Verify CORS settings in backend/.env
4. Try refreshing the page

---

### Common Issues & Solutions

#### Issue: "Blank page after starting frontend"

**Solution:**

1. Check browser console (F12 → Console tab)
2. Make sure backend is running
3. Clear browser cache (CTRL+SHIFT+DELETE)
4. Try incognito/private window

#### Issue: "AI analysis not working"

**Solution:**

1. Check if backend is running
2. Check backend terminal for error messages
3. If using API key, verify it's correct in .env
4. Try without API key (mock mode)

#### Issue: "PDF download not working"

**Solution:**

1. Try a different browser (Chrome recommended)
2. Check browser's download settings
3. Allow pop-ups for localhost
4. Check browser console for errors

#### Issue: "Local storage not saving"

**Solution:**

1. Check browser privacy settings
2. Allow cookies and site data for localhost
3. Try a different browser
4. Check browser console for errors

---

## 📝 Quick Reference Commands

### Start Backend

```powershell
cd backend
.\venv\Scripts\Activate.ps1
uvicorn main:app --reload
```

### Start Frontend

```powershell
cd frontend
npm run dev
```

### Stop Servers

Press **CTRL+C** in the respective terminal

### Check Running Processes

```powershell
# Check what's on port 8000 (backend)
netstat -ano | findstr :8000

# Check what's on port 5173 (frontend)
netstat -ano | findstr :5173
```

### Reset Everything

```powershell
# Backend reset
cd backend
Remove-Item -Recurse -Force venv
Remove-Item autism_assessment.db
python -m venv venv
.\venv\Scripts\Activate.ps1
pip install -r requirements.txt

# Frontend reset
cd frontend
Remove-Item -Recurse -Force node_modules
Remove-Item package-lock.json
npm install
```

---

## 🎯 Expected Behavior

### When Backend Starts Successfully

```
INFO:     Uvicorn running on http://127.0.0.1:8000
INFO:     Started server process
Database initialized successfully
AI Provider: openai (or 'mock' if no API key)
```

### When Frontend Starts Successfully

```
  VITE v5.x.x  ready in 500 ms

  ➜  Local:   http://localhost:5173/
```

### When Submitting an Assessment

1. Click "Analyze with AI"
2. Button shows "Analyzing..." with spinner
3. Wait 5-15 seconds
4. Results page appears with animations
5. All sections populated with data

---

## 🌐 URLs to Remember

| Service          | URL                              | Purpose                       |
| ---------------- | -------------------------------- | ----------------------------- |
| Frontend         | http://localhost:5173            | Main application              |
| Backend API      | http://localhost:8000            | API endpoints                 |
| API Docs         | http://localhost:8000/docs       | Interactive API documentation |
| Alternative Docs | http://localhost:8000/redoc      | Alternative API docs          |
| Health Check     | http://localhost:8000/api/health | Verify backend is running     |

---

## 💡 Pro Tips

1. **Keep Both Terminals Open** - You need both backend and frontend running simultaneously

2. **Use Two Browser Windows** - One for the app, one for API docs

3. **Check Terminals for Errors** - If something isn't working, check both terminal windows for error messages

4. **API Key Not Required** - The app works perfectly without API keys using intelligent mock responses

5. **Use Incognito for Testing** - Fresh browser state for clean testing

6. **Save Your Work** - Click "Save Locally" to keep assessments in browser storage

7. **Download PDFs** - Professional PDF reports for documentation

8. **API Documentation** - Visit /docs to test API endpoints directly

---

## 🎓 For First-Time Users

### Your First Run (Step by Step)

1. **Open Two Terminal Windows**

   - Terminal 1: For backend
   - Terminal 2: For frontend

2. **Terminal 1 Commands:**

   ```powershell
   cd C:\Users\Hp\OneDrive\Desktop\assessment
   .\start-backend.bat
   ```

   Wait until you see "Uvicorn running"

3. **Terminal 2 Commands:**

   ```powershell
   cd C:\Users\Hp\OneDrive\Desktop\assessment
   .\start-frontend.bat
   ```

   Wait until you see "Local: http://localhost:5173"

4. **Open Browser:**

   - Go to http://localhost:5173
   - You should see the assessment form

5. **Test It Out:**
   - Fill in age: 5
   - Move all sliders to middle (3)
   - Click "Analyze with AI"
   - Wait for results
   - Try downloading PDF
   - Try saving locally

**That's it! You're running a full-stack AI healthcare application!** 🎉

---

## 📞 Need More Help?

- **README.md** - Complete project documentation
- **QUICKSTART.md** - 5-minute setup guide
- **COMMANDS.md** - Useful commands reference
- **PROJECT_REPORT.md** - Detailed project report
- **FINAL_SUMMARY.md** - Project completion summary

---

## ✅ Success Checklist

Before considering setup complete, verify:

- [ ] Python 3.9+ installed and working
- [ ] Node.js 18+ installed and working
- [ ] Backend virtual environment created
- [ ] Backend dependencies installed
- [ ] Backend starts without errors
- [ ] Backend accessible at http://localhost:8000
- [ ] Frontend dependencies installed
- [ ] Frontend starts without errors
- [ ] Frontend accessible at http://localhost:5173
- [ ] Can submit assessment form
- [ ] Results display correctly
- [ ] PDF download works
- [ ] Local storage works
- [ ] API documentation accessible

---

## 🎉 Congratulations!

You now have a fully functional AI-powered autism screening application running on your machine!

**What you can do now:**

- Test the assessment workflow
- Generate PDF reports
- Save assessments locally
- Explore the API documentation
- Customize the application
- Deploy to production

**Remember:** This is a professional-grade healthcare application with:

- AI integration (OpenAI/Gemini)
- Modern React frontend
- FastAPI Python backend
- PDF generation
- Local data storage
- Complete documentation

**Happy coding! 🚀💙**

---

_Last Updated: October 16, 2025_
_Project: AI-Assisted Autism Screening & Therapy Recommendation Tool_
