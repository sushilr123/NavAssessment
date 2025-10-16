# 🐧 UBUNTU SETUP AND RUN GUIDE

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

Before starting, ensure you have the required software installed on Ubuntu.

### Step 1: Update System Packages

```bash
sudo apt update
sudo apt upgrade -y
```

### Step 2: Install Required Software

#### Install Python 3.9+

```bash
# Install Python and pip
sudo apt install python3 python3-pip python3-venv -y

# Verify installation
python3 --version
# Should show: Python 3.9.x or higher

pip3 --version
# Should show: pip 20.x or higher
```

#### Install Node.js 18+

```bash
# Install Node.js from NodeSource repository
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install nodejs -y

# Verify installation
node --version
# Should show: v18.x.x or higher

npm --version
# Should show: 9.x.x or higher
```

#### Install Git (Optional)

```bash
sudo apt install git -y
git --version
```

#### Install Additional Dependencies

```bash
# Install build essentials (required for some Python packages)
sudo apt install build-essential -y

# Install curl (if not already installed)
sudo apt install curl -y
```

### Step 3: Verify Installation

```bash
python3 --version
pip3 --version
node --version
npm --version
```

All commands should return version numbers.

---

## 🛠️ Initial Setup

### Step 1: Navigate to Project Directory

```bash
cd ~/Desktop/assessment
# Or wherever you have the project
```

### Step 2: Verify Project Structure

```bash
ls -la
```

You should see:

- `backend/` folder
- `frontend/` folder
- `README.md`
- Various other files

---

## 🐍 Backend Setup

### Step 1: Navigate to Backend Directory

```bash
cd backend
```

### Step 2: Create Python Virtual Environment

```bash
python3 -m venv venv
```

This creates an isolated Python environment for the project.

### Step 3: Activate Virtual Environment

```bash
source venv/bin/activate
```

**You should see `(venv)` at the beginning of your prompt.**

To deactivate later:

```bash
deactivate
```

### Step 4: Upgrade pip (Recommended)

```bash
pip install --upgrade pip
```

### Step 5: Install Python Dependencies

```bash
pip install -r requirements.txt
```

This installs:

- FastAPI (web framework)
- Uvicorn (ASGI server)
- OpenAI (AI integration)
- Google Generative AI (alternative AI)
- SQLAlchemy (database ORM)
- Pydantic (data validation)
- Python-dotenv (environment variables)

**Wait for installation to complete** (takes 1-2 minutes)

### Step 6: Create Environment File

```bash
cp .env.example .env
```

**Edit the .env file:**

```bash
nano .env
# Or use your preferred text editor (vim, gedit, etc.)
```

Add your API key:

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

**Save and exit:**

- For nano: Press `CTRL+X`, then `Y`, then `Enter`
- For vim: Press `ESC`, type `:wq`, press `Enter`

**Note:** If you don't have an API key, you can skip this. The app will use mock AI responses.

### Step 7: Test Backend

Start the backend server:

```bash
uvicorn main:app --reload
```

**You should see:**

```
INFO:     Uvicorn running on http://127.0.0.1:8000 (Press CTRL+C to quit)
INFO:     Started reloader process
INFO:     Started server process
INFO:     Waiting for application startup.
Database initialized successfully
AI Provider: openai (or mock)
INFO:     Application startup complete.
```

**Test the API:**

Open a new terminal and run:

```bash
curl http://localhost:8000/api/health
```

Should return:

```json
{ "status": "healthy", "message": "API is operational", "timestamp": "..." }
```

**Or open in browser:**

- http://localhost:8000 - API root
- http://localhost:8000/docs - Interactive API documentation

**Press CTRL+C to stop the server for now.**

---

## ⚛️ Frontend Setup

### Step 1: Open a NEW Terminal

**Important:** Keep the backend terminal open or close it. You need a separate terminal for frontend.

Navigate to the frontend directory:

```bash
cd ~/Desktop/assessment/frontend
# Or your project path
```

### Step 2: Install Node Dependencies

```bash
npm install
```

This installs:

- React 18
- Vite (build tool)
- TailwindCSS (styling)
- Framer Motion (animations)
- Axios (HTTP client)
- jsPDF (PDF generation)
- Localforage (local storage)
- Lucide React (icons)

**Wait for installation to complete** (takes 2-3 minutes)

If you encounter permission errors:

```bash
npm install --no-optional
# or
sudo npm install --unsafe-perm
```

### Step 3: Test Frontend

Start the development server:

```bash
npm run dev
```

**You should see:**

```
  VITE v5.x.x  ready in xxx ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
  ➜  press h + enter to show help
```

**Open your browser to:**

- http://localhost:5173 or http://localhost:3000

**Press CTRL+C to stop the server for now.**

---

## 🚀 Running the Project

Now that setup is complete, here's how to run the project on Ubuntu:

### Method 1: Using Shell Scripts (Recommended)

#### Create Backend Startup Script

```bash
cd ~/Desktop/assessment
nano start-backend.sh
```

Add this content:

```bash
#!/bin/bash
echo "=================================================="
echo "Starting Backend Server..."
echo "=================================================="

cd "$(dirname "$0")/backend"
source venv/bin/activate

echo "Backend will be available at: http://localhost:8000"
echo "API Documentation: http://localhost:8000/docs"
echo ""
echo "Press Ctrl+C to stop the server"
echo ""

uvicorn main:app --reload
```

Save and make it executable:

```bash
chmod +x start-backend.sh
```

#### Create Frontend Startup Script

```bash
nano start-frontend.sh
```

Add this content:

```bash
#!/bin/bash
echo "=================================================="
echo "Starting Frontend Server..."
echo "=================================================="

cd "$(dirname "$0")/frontend"

echo "Frontend will be available at: http://localhost:5173"
echo ""
echo "Press Ctrl+C to stop the server"
echo ""

npm run dev
```

Save and make it executable:

```bash
chmod +x start-frontend.sh
```

#### Start the Servers

**Terminal 1 - Start Backend:**

```bash
cd ~/Desktop/assessment
./start-backend.sh
```

**Terminal 2 - Start Frontend:**

```bash
cd ~/Desktop/assessment
./start-frontend.sh
```

---

### Method 2: Manual Startup

**Terminal 1 - Backend:**

```bash
cd ~/Desktop/assessment/backend
source venv/bin/activate
uvicorn main:app --reload
```

**Terminal 2 - Frontend:**

```bash
cd ~/Desktop/assessment/frontend
npm run dev
```

---

### Method 3: Using tmux (Advanced)

tmux allows you to run both servers in one terminal window.

```bash
# Install tmux if not installed
sudo apt install tmux -y

# Start tmux session
tmux new -s autism-app

# Start backend
cd ~/Desktop/assessment/backend
source venv/bin/activate
uvicorn main:app --reload

# Split terminal (Ctrl+B then ")
# In new pane, start frontend
cd ~/Desktop/assessment/frontend
npm run dev

# To detach: Ctrl+B then D
# To reattach: tmux attach -t autism-app
```

---

### Method 4: Using Screen (Alternative)

```bash
# Install screen if not installed
sudo apt install screen -y

# Start backend in screen
screen -S backend
cd ~/Desktop/assessment/backend
source venv/bin/activate
uvicorn main:app --reload
# Detach: Ctrl+A then D

# Start frontend in screen
screen -S frontend
cd ~/Desktop/assessment/frontend
npm run dev
# Detach: Ctrl+A then D

# List screens: screen -ls
# Reattach: screen -r backend
```

---

## 🧪 Testing the Application

### Step 1: Access the Application

Open Firefox, Chrome, or any browser to:

- **http://localhost:5173** or **http://localhost:3000**

You should see:

- Header: "AI Autism Screening Tool"
- Assessment form with input fields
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

1. Click **"Analyze with AI"** button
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

1. **Download PDF** - Should download assessment report
2. **Save Locally** - Should save to browser storage
3. **New Assessment** - Should return to empty form

### Step 5: Verify API Documentation

Visit: **http://localhost:8000/docs**

You should see interactive Swagger UI with all endpoints.

### Step 6: Test API with curl

```bash
# Health check
curl http://localhost:8000/api/health

# Analyze assessment (POST request)
curl -X POST http://localhost:8000/api/analyze \
  -H "Content-Type: application/json" \
  -d '{
    "age": 5,
    "eyeContact": 3,
    "speechLevel": 2,
    "socialResponse": 3,
    "sensoryReactions": 4
  }'
```

---

## 🔑 API Key Setup (Optional)

### Why You Need an API Key

The app uses AI (OpenAI GPT-4 or Google Gemini) for analysis. Without an API key, it uses **intelligent mock responses** which work great for testing.

### Getting OpenAI API Key (Recommended)

1. Visit: https://platform.openai.com/
2. Sign up/login
3. Navigate to API Keys
4. Create new secret key
5. Copy the key (starts with `sk-`)
6. Add to `backend/.env`:

```bash
cd ~/Desktop/assessment/backend
nano .env
```

Add:

```env
OPENAI_API_KEY=sk-your-actual-key-here
AI_PROVIDER=openai
MODEL_NAME=gpt-4
```

### OR Getting Google Gemini API Key

1. Visit: https://ai.google.dev/
2. Get API key from Google AI Studio
3. Add to `backend/.env`:

```env
GEMINI_API_KEY=your-gemini-key-here
AI_PROVIDER=gemini
MODEL_NAME=gemini-pro
```

### Restart After Adding API Key

```bash
# Stop backend (CTRL+C)
# Restart backend
cd ~/Desktop/assessment/backend
source venv/bin/activate
uvicorn main:app --reload
```

---

## 🔧 Troubleshooting

### Backend Issues

#### Issue: "python3: command not found"

**Solution:**

```bash
sudo apt update
sudo apt install python3 python3-pip python3-venv -y
```

#### Issue: "pip: command not found"

**Solution:**

```bash
sudo apt install python3-pip -y
```

#### Issue: "uvicorn: command not found"

**Solution:**

```bash
# Make sure virtual environment is activated
source venv/bin/activate

# Reinstall dependencies
pip install -r requirements.txt
```

#### Issue: "ModuleNotFoundError"

**Solution:**

```bash
# Activate venv
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt
```

#### Issue: "Permission denied"

**Solution:**

```bash
# Don't use sudo with pip in virtual environment
# Make sure venv is activated first
source venv/bin/activate
pip install -r requirements.txt
```

#### Issue: "Port 8000 already in use"

**Solution:**

```bash
# Find process using port 8000
sudo lsof -i :8000

# Kill the process (replace PID)
kill -9 PID

# Or use a different port
uvicorn main:app --reload --port 8001
```

#### Issue: "Database locked"

**Solution:**

```bash
# Stop all backend instances
pkill -f uvicorn

# Delete database and restart
rm autism_assessment.db
uvicorn main:app --reload
```

---

### Frontend Issues

#### Issue: "npm: command not found"

**Solution:**

```bash
# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install nodejs -y
```

#### Issue: "npm install fails with permission errors"

**Solution:**

```bash
# Fix npm permissions
sudo chown -R $USER:$(id -gn $USER) ~/.config
sudo chown -R $USER:$(id -gn $USER) ~/.npm

# Retry installation
npm install
```

#### Issue: "ENOSPC: System limit for number of file watchers reached"

**Solution:**

```bash
# Increase file watcher limit
echo fs.inotify.max_user_watches=524288 | sudo tee -a /etc/sysctl.conf
sudo sysctl -p
```

#### Issue: "Port 5173 already in use"

**Solution:**

```bash
# Find and kill process
sudo lsof -i :5173
kill -9 PID

# Or Vite will automatically use next available port
```

#### Issue: "Cannot find module 'react'"

**Solution:**

```bash
# Delete and reinstall
rm -rf node_modules package-lock.json
npm install
```

---

### Common Issues & Solutions

#### Issue: "Browser shows blank page"

**Solution:**

1. Check browser console (F12 → Console)
2. Ensure backend is running
3. Clear browser cache (CTRL+SHIFT+DELETE)
4. Try private/incognito window

#### Issue: "API connection error"

**Solution:**

1. Verify backend is running on port 8000
2. Check terminal for error messages
3. Test with: `curl http://localhost:8000/api/health`
4. Check CORS settings in backend/.env

#### Issue: "PDF download not working"

**Solution:**

1. Try different browser (Chrome/Firefox recommended)
2. Check browser download settings
3. Allow pop-ups for localhost
4. Check browser console for errors

#### Issue: "Firewall blocking connections"

**Solution:**

```bash
# Allow ports through firewall
sudo ufw allow 8000
sudo ufw allow 5173
sudo ufw status
```

---

## 📝 Quick Reference Commands

### Start Backend

```bash
cd ~/Desktop/assessment/backend
source venv/bin/activate
uvicorn main:app --reload
```

### Start Frontend

```bash
cd ~/Desktop/assessment/frontend
npm run dev
```

### Stop Servers

Press **CTRL+C** in the respective terminal

### Check Running Processes

```bash
# Check what's on port 8000
sudo lsof -i :8000

# Check what's on port 5173
sudo lsof -i :5173

# Check all Python processes
ps aux | grep python

# Check all Node processes
ps aux | grep node
```

### Kill Processes

```bash
# Kill specific process
kill -9 PID

# Kill all uvicorn processes
pkill -f uvicorn

# Kill all node processes
pkill -f node
```

### Reset Everything

```bash
# Backend reset
cd ~/Desktop/assessment/backend
rm -rf venv
rm autism_assessment.db
python3 -m venv venv
source venv/bin/activate
pip install --upgrade pip
pip install -r requirements.txt

# Frontend reset
cd ~/Desktop/assessment/frontend
rm -rf node_modules package-lock.json
npm install
```

### Check Logs

```bash
# View backend logs (if running in background)
tail -f nohup.out

# View system logs
journalctl -xe
```

---

## 🎯 Expected Behavior

### When Backend Starts Successfully

```
INFO:     Uvicorn running on http://127.0.0.1:8000
INFO:     Started server process [12345]
Database initialized successfully
AI Provider: openai (or 'mock' if no API key)
INFO:     Application startup complete.
```

### When Frontend Starts Successfully

```
  VITE v5.x.x  ready in 500 ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: http://192.168.x.x:5173/
```

### System Resource Usage

```bash
# Monitor resource usage
htop

# Check memory usage
free -h

# Check disk space
df -h
```

---

## 🌐 URLs to Remember

| Service          | URL                              | Purpose                   |
| ---------------- | -------------------------------- | ------------------------- |
| Frontend         | http://localhost:5173            | Main application          |
| Backend API      | http://localhost:8000            | API endpoints             |
| API Docs         | http://localhost:8000/docs       | Interactive documentation |
| Alternative Docs | http://localhost:8000/redoc      | Alternative API docs      |
| Health Check     | http://localhost:8000/api/health | Verify backend status     |

---

## 💡 Ubuntu-Specific Tips

### 1. Using Systemd Services (Optional)

Create systemd services for automatic startup:

**Backend Service:**

```bash
sudo nano /etc/systemd/system/autism-backend.service
```

Add:

```ini
[Unit]
Description=Autism Screening Backend
After=network.target

[Service]
Type=simple
User=yourusername
WorkingDirectory=/home/yourusername/Desktop/assessment/backend
Environment="PATH=/home/yourusername/Desktop/assessment/backend/venv/bin"
ExecStart=/home/yourusername/Desktop/assessment/backend/venv/bin/uvicorn main:app --host 0.0.0.0 --port 8000
Restart=always

[Install]
WantedBy=multi-user.target
```

Enable and start:

```bash
sudo systemctl enable autism-backend
sudo systemctl start autism-backend
sudo systemctl status autism-backend
```

### 2. Using Nginx as Reverse Proxy (Optional)

```bash
# Install nginx
sudo apt install nginx -y

# Create configuration
sudo nano /etc/nginx/sites-available/autism-app

# Add configuration for reverse proxy
# Enable site and reload nginx
```

### 3. Setting Up Firewall

```bash
# Enable UFW
sudo ufw enable

# Allow SSH (important!)
sudo ufw allow ssh

# Allow HTTP and HTTPS
sudo ufw allow 80
sudo ufw allow 443

# Allow application ports
sudo ufw allow 8000
sudo ufw allow 5173

# Check status
sudo ufw status
```

### 4. Environment Variables in Shell Profile

Add to `~/.bashrc` or `~/.zshrc`:

```bash
# Autism Screening App Aliases
alias start-autism-backend='cd ~/Desktop/assessment/backend && source venv/bin/activate && uvicorn main:app --reload'
alias start-autism-frontend='cd ~/Desktop/assessment/frontend && npm run dev'
```

Reload:

```bash
source ~/.bashrc
```

### 5. Using Docker (Advanced)

Create `Dockerfile` in backend:

```dockerfile
FROM python:3.9
WORKDIR /app
COPY requirements.txt .
RUN pip install -r requirements.txt
COPY . .
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]
```

Build and run:

```bash
docker build -t autism-backend .
docker run -p 8000:8000 autism-backend
```

---

## 🎓 For First-Time Ubuntu Users

### Your First Run (Step by Step)

1. **Open Terminal** (CTRL+ALT+T)

2. **Navigate to Project:**

   ```bash
   cd ~/Desktop/assessment
   ```

3. **Start Backend (Terminal 1):**

   ```bash
   cd backend
   source venv/bin/activate
   uvicorn main:app --reload
   ```

   Wait for "Application startup complete"

4. **Open New Terminal Tab** (CTRL+SHIFT+T)

5. **Start Frontend (Terminal 2):**

   ```bash
   cd ~/Desktop/assessment/frontend
   npm run dev
   ```

   Wait for "Local: http://localhost:5173"

6. **Open Firefox or Chrome:**

   ```bash
   firefox http://localhost:5173
   # or
   google-chrome http://localhost:5173
   # or
   xdg-open http://localhost:5173
   ```

7. **Test the Application:**
   - Fill in age: 5
   - Set all sliders to 3
   - Click "Analyze with AI"
   - View results
   - Try PDF download
   - Try save locally

**Success! You're running the app on Ubuntu!** 🎉

---

## 📊 System Requirements

### Minimum Requirements

- Ubuntu 20.04 LTS or higher
- 2 GB RAM
- 2 GB free disk space
- Dual-core processor
- Internet connection (for npm packages and API)

### Recommended

- Ubuntu 22.04 LTS
- 4 GB RAM
- 5 GB free disk space
- Quad-core processor
- Stable internet connection

### Check Your System

```bash
# Ubuntu version
lsb_release -a

# Memory
free -h

# CPU info
lscpu

# Disk space
df -h

# Internet connectivity
ping -c 3 google.com
```

---

## ✅ Success Checklist

Before considering setup complete, verify:

- [ ] Python 3.9+ installed (`python3 --version`)
- [ ] Node.js 18+ installed (`node --version`)
- [ ] Backend virtual environment created
- [ ] Backend dependencies installed
- [ ] Backend starts without errors
- [ ] Backend accessible at http://localhost:8000
- [ ] API documentation loads at http://localhost:8000/docs
- [ ] Frontend dependencies installed
- [ ] Frontend starts without errors
- [ ] Frontend accessible at http://localhost:5173
- [ ] Can submit assessment form
- [ ] Results display correctly
- [ ] PDF download works
- [ ] Local storage works
- [ ] No permission errors

---

## 🔗 Additional Resources

### Ubuntu Help

- https://help.ubuntu.com/
- https://askubuntu.com/

### Python on Ubuntu

- https://docs.python.org/3/using/unix.html
- https://www.python.org/downloads/

### Node.js on Ubuntu

- https://nodejs.org/en/download/package-manager/
- https://github.com/nodesource/distributions

### Project Documentation

- README.md - Project overview
- QUICKSTART.md - Quick setup
- COMMANDS.md - Command reference
- PROJECT_REPORT.md - Detailed report

---

## 🎉 Congratulations!

You now have a fully functional AI-powered autism screening application running on Ubuntu!

**What you can do now:**

- ✅ Test the complete workflow
- ✅ Generate professional PDF reports
- ✅ Save assessments locally
- ✅ Explore API documentation
- ✅ Customize and extend features
- ✅ Deploy to production server

**This is a production-ready application with:**

- Modern React frontend
- FastAPI Python backend
- AI integration (OpenAI/Gemini)
- Professional UI/UX
- Complete documentation

**Happy coding on Ubuntu! 🐧🚀💙**

---

_Last Updated: October 16, 2025_
_Platform: Ubuntu 20.04+ (Linux)_
_Project: AI-Assisted Autism Screening & Therapy Recommendation Tool_
