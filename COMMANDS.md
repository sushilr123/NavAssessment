# Useful Commands Reference

## Backend Commands

### Setup

```powershell
# Navigate to backend
cd backend

# Create virtual environment
python -m venv venv

# Activate virtual environment (Windows PowerShell)
.\venv\Scripts\Activate.ps1

# Activate virtual environment (Windows CMD)
venv\Scripts\activate.bat

# Install dependencies
pip install -r requirements.txt

# Create .env file
Copy-Item .env.example .env
```

### Running

```powershell
# Start development server (with auto-reload)
uvicorn main:app --reload

# Start production server
uvicorn main:app --host 0.0.0.0 --port 8000

# Start with custom port
uvicorn main:app --reload --port 8080
```

### Testing

```powershell
# Test API endpoint with curl
curl http://localhost:8000/api/health

# Or with PowerShell
Invoke-WebRequest -Uri http://localhost:8000/api/health
```

### Database

```powershell
# Delete database (to reset)
Remove-Item autism_assessment.db

# View database (install sqlite3 first)
sqlite3 autism_assessment.db
.tables
SELECT * FROM assessments;
.quit
```

## Frontend Commands

### Setup

```powershell
# Navigate to frontend
cd frontend

# Install dependencies
npm install

# Alternative: Clean install
Remove-Item -Recurse -Force node_modules
Remove-Item package-lock.json
npm install
```

### Running

```powershell
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

### Debugging

```powershell
# Clear npm cache
npm cache clean --force

# Update all packages
npm update

# Check for outdated packages
npm outdated

# Install specific package version
npm install react@18.2.0
```

## Git Commands

### Initial Setup

```powershell
# Initialize git repository
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit: Complete autism screening tool"

# Add remote (replace with your repo URL)
git remote add origin https://github.com/yourusername/autism-screening-tool.git

# Push to GitHub
git push -u origin main
```

### Daily Workflow

```powershell
# Check status
git status

# Add changes
git add .

# Commit with message
git commit -m "Your commit message"

# Push to GitHub
git push

# Pull latest changes
git pull

# Create new branch
git checkout -b feature/new-feature

# Switch branch
git checkout main

# Merge branch
git merge feature/new-feature
```

## Project Management

### Quick Start (Everything)

```powershell
# Terminal 1 - Backend
cd backend
.\venv\Scripts\Activate.ps1
uvicorn main:app --reload

# Terminal 2 - Frontend
cd frontend
npm run dev
```

### Stop Everything

```powershell
# In each terminal, press Ctrl+C to stop servers
```

### Check What's Running

```powershell
# Check port 8000 (backend)
netstat -ano | findstr :8000

# Check port 3000 (frontend)
netstat -ano | findstr :3000

# Kill process by PID (if needed)
taskkill /PID <PID> /F
```

## Environment Setup

### Create .env Files

```powershell
# Backend
cd backend
Copy-Item .env.example .env
notepad .env  # Edit with your API key

# Frontend (optional)
cd frontend
New-Item .env
Add-Content .env "VITE_API_URL=http://localhost:8000"
```

## Useful NPM Scripts

```powershell
# Check npm version
npm --version

# Update npm
npm install -g npm@latest

# List installed packages
npm list --depth=0

# Run audit to check for vulnerabilities
npm audit

# Fix vulnerabilities automatically
npm audit fix

# Install a new package
npm install package-name

# Uninstall a package
npm uninstall package-name
```

## Python Virtual Environment

### Windows PowerShell

```powershell
# Create
python -m venv venv

# Activate
.\venv\Scripts\Activate.ps1

# Deactivate
deactivate

# If activation is restricted, run this first:
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

### Windows CMD

```cmd
# Activate
venv\Scripts\activate.bat

# Deactivate
deactivate
```

## Troubleshooting Commands

### Port Already in Use

```powershell
# Find process using port 8000
netstat -ano | findstr :8000

# Kill process (replace PID)
taskkill /PID 12345 /F

# Or kill all Python processes (be careful!)
taskkill /IM python.exe /F
```

### Clear All Caches

```powershell
# NPM cache
npm cache clean --force

# Pip cache
pip cache purge

# Browser cache
# Ctrl+Shift+Delete in browser
```

### Reinstall Everything

```powershell
# Backend
cd backend
Remove-Item -Recurse -Force venv
python -m venv venv
.\venv\Scripts\Activate.ps1
pip install -r requirements.txt

# Frontend
cd frontend
Remove-Item -Recurse -Force node_modules
Remove-Item package-lock.json
npm install
```

## Testing Commands

### Test Backend API

```powershell
# Using curl (if installed)
curl -X POST http://localhost:8000/api/analyze ^
  -H "Content-Type: application/json" ^
  -d "{\"age\":5,\"eyeContact\":3,\"speechLevel\":2,\"socialResponse\":3,\"sensoryReactions\":4}"

# Using Invoke-RestMethod (PowerShell)
$body = @{
    age = 5
    eyeContact = 3
    speechLevel = 2
    socialResponse = 3
    sensoryReactions = 4
} | ConvertTo-Json

Invoke-RestMethod -Uri http://localhost:8000/api/analyze -Method Post -Body $body -ContentType "application/json"
```

### Check API Docs

```powershell
# Open in browser
start http://localhost:8000/docs
start http://localhost:8000/redoc
```

## Production Build

### Build Frontend

```powershell
cd frontend
npm run build

# Output will be in dist/ folder
# Deploy this folder to your hosting service
```

### Test Production Build Locally

```powershell
cd frontend
npm run build
npm run preview
```

## Monitoring & Logs

### View Backend Logs

Backend logs appear in the terminal where uvicorn is running.
Use `--log-level debug` for more details:

```powershell
uvicorn main:app --reload --log-level debug
```

### View Frontend Logs

Frontend logs appear in:

1. Terminal where `npm run dev` is running
2. Browser console (F12 → Console tab)

## Quick Reference

| Task             | Command                                                                  |
| ---------------- | ------------------------------------------------------------------------ |
| Start backend    | `cd backend && .\venv\Scripts\Activate.ps1 && uvicorn main:app --reload` |
| Start frontend   | `cd frontend && npm run dev`                                             |
| API docs         | `http://localhost:8000/docs`                                             |
| Frontend         | `http://localhost:3000`                                                  |
| Install backend  | `cd backend && pip install -r requirements.txt`                          |
| Install frontend | `cd frontend && npm install`                                             |
| Activate venv    | `.\venv\Scripts\Activate.ps1`                                            |
| Deactivate venv  | `deactivate`                                                             |
| Git commit       | `git add . && git commit -m "message" && git push`                       |
| Clear npm cache  | `npm cache clean --force`                                                |
| Kill process     | `taskkill /PID <PID> /F`                                                 |

## Environment Variables Reference

### Backend (.env)

```env
OPENAI_API_KEY=sk-...
AI_PROVIDER=openai
MODEL_NAME=gpt-4
CORS_ORIGINS=http://localhost:3000,http://localhost:5173
DATABASE_URL=sqlite:///./autism_assessment.db
```

### Frontend (.env) - Optional

```env
VITE_API_URL=http://localhost:8000
```

---

**Tip**: Keep this file open in a separate window for quick reference! 🚀
