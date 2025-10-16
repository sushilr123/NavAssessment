# Installation Script for Windows PowerShell
# Run this script to set up the entire project

Write-Host "==================================================" -ForegroundColor Cyan
Write-Host "AI Autism Screening Tool - Automated Setup" -ForegroundColor Cyan
Write-Host "==================================================" -ForegroundColor Cyan
Write-Host ""

# Get current directory
$projectRoot = Get-Location

# Step 1: Backend Setup
Write-Host "[1/6] Setting up Python Backend..." -ForegroundColor Yellow
Write-Host ""

Set-Location "$projectRoot\backend"

# Check if Python is installed
Write-Host "Checking Python installation..." -ForegroundColor Gray
try {
    $pythonVersion = python --version
    Write-Host "✓ $pythonVersion found" -ForegroundColor Green
}
catch {
    Write-Host "✗ Python not found! Please install Python 3.9+ from python.org" -ForegroundColor Red
    exit 1
}

# Create virtual environment
Write-Host "Creating virtual environment..." -ForegroundColor Gray
if (Test-Path "venv") {
    Write-Host "✓ Virtual environment already exists" -ForegroundColor Green
}
else {
    python -m venv venv
    Write-Host "✓ Virtual environment created" -ForegroundColor Green
}

# Activate virtual environment
Write-Host "Activating virtual environment..." -ForegroundColor Gray
& ".\venv\Scripts\Activate.ps1"
Write-Host "✓ Virtual environment activated" -ForegroundColor Green

# Install dependencies
Write-Host "Installing Python dependencies..." -ForegroundColor Gray
pip install -r requirements.txt --quiet
Write-Host "✓ Python dependencies installed" -ForegroundColor Green

# Create .env file
Write-Host "Setting up environment variables..." -ForegroundColor Gray
if (Test-Path ".env") {
    Write-Host "✓ .env file already exists" -ForegroundColor Green
}
else {
    Copy-Item ".env.example" ".env"
    Write-Host "✓ .env file created (please add your API key)" -ForegroundColor Yellow
}

Write-Host ""
Write-Host "Backend setup complete! ✓" -ForegroundColor Green
Write-Host ""

# Step 2: Frontend Setup
Write-Host "[2/6] Setting up React Frontend..." -ForegroundColor Yellow
Write-Host ""

Set-Location "$projectRoot\frontend"

# Check if Node.js is installed
Write-Host "Checking Node.js installation..." -ForegroundColor Gray
try {
    $nodeVersion = node --version
    Write-Host "✓ Node.js $nodeVersion found" -ForegroundColor Green
}
catch {
    Write-Host "✗ Node.js not found! Please install Node.js 18+ from nodejs.org" -ForegroundColor Red
    exit 1
}

# Install dependencies
Write-Host "Installing npm dependencies (this may take a few minutes)..." -ForegroundColor Gray
npm install --silent
Write-Host "✓ npm dependencies installed" -ForegroundColor Green

Write-Host ""
Write-Host "Frontend setup complete! ✓" -ForegroundColor Green
Write-Host ""

# Step 3: Verification
Write-Host "[3/6] Verifying installation..." -ForegroundColor Yellow
Write-Host ""

Set-Location $projectRoot

$backendFiles = @("backend\main.py", "backend\models.py", "backend\ai_service.py", "backend\database.py")
$frontendFiles = @("frontend\src\App.jsx", "frontend\src\main.jsx", "frontend\package.json")

Write-Host "Checking backend files..." -ForegroundColor Gray
foreach ($file in $backendFiles) {
    if (Test-Path $file) {
        Write-Host "  ✓ $file" -ForegroundColor Green
    }
    else {
        Write-Host "  ✗ $file missing" -ForegroundColor Red
    }
}

Write-Host "Checking frontend files..." -ForegroundColor Gray
foreach ($file in $frontendFiles) {
    if (Test-Path $file) {
        Write-Host "  ✓ $file" -ForegroundColor Green
    }
    else {
        Write-Host "  ✗ $file missing" -ForegroundColor Red
    }
}

Write-Host ""
Write-Host "Verification complete! ✓" -ForegroundColor Green
Write-Host ""

# Step 4: Instructions
Write-Host "[4/6] Next Steps" -ForegroundColor Yellow
Write-Host ""

Write-Host "1. Configure API Key:" -ForegroundColor Cyan
Write-Host "   - Edit backend\.env file" -ForegroundColor White
Write-Host "   - Add your OpenAI API key: OPENAI_API_KEY=sk-your-key-here" -ForegroundColor White
Write-Host "   - Or use without API key (mock data will be used)" -ForegroundColor Gray
Write-Host ""

Write-Host "2. Start Backend Server:" -ForegroundColor Cyan
Write-Host "   - Open a terminal in the backend folder" -ForegroundColor White
Write-Host "   - Run: .\venv\Scripts\Activate.ps1" -ForegroundColor White
Write-Host "   - Run: uvicorn main:app --reload" -ForegroundColor White
Write-Host "   - Backend will run on http://localhost:8000" -ForegroundColor White
Write-Host ""

Write-Host "3. Start Frontend Server:" -ForegroundColor Cyan
Write-Host "   - Open a NEW terminal in the frontend folder" -ForegroundColor White
Write-Host "   - Run: npm run dev" -ForegroundColor White
Write-Host "   - Frontend will run on http://localhost:3000" -ForegroundColor White
Write-Host ""

Write-Host "4. Access the Application:" -ForegroundColor Cyan
Write-Host "   - Open browser to http://localhost:3000" -ForegroundColor White
Write-Host "   - Fill in the assessment form" -ForegroundColor White
Write-Host "   - Click 'Analyze with AI'" -ForegroundColor White
Write-Host "   - View results and download PDF" -ForegroundColor White
Write-Host ""

# Step 5: Quick Start Scripts
Write-Host "[5/6] Creating quick start scripts..." -ForegroundColor Yellow
Write-Host ""

# Backend start script
$backendScript = @"
Write-Host "Starting Backend Server..." -ForegroundColor Cyan
Set-Location "$projectRoot\backend"
& ".\venv\Scripts\Activate.ps1"
uvicorn main:app --reload
"@

Set-Content -Path "$projectRoot\start-backend.ps1" -Value $backendScript
Write-Host "✓ Created start-backend.ps1" -ForegroundColor Green

# Frontend start script
$frontendScript = @"
Write-Host "Starting Frontend Server..." -ForegroundColor Cyan
Set-Location "$projectRoot\frontend"
npm run dev
"@

Set-Content -Path "$projectRoot\start-frontend.ps1" -Value $frontendScript
Write-Host "✓ Created start-frontend.ps1" -ForegroundColor Green

Write-Host ""

# Step 6: Summary
Write-Host "[6/6] Installation Summary" -ForegroundColor Yellow
Write-Host ""

Write-Host "==================================================" -ForegroundColor Cyan
Write-Host "✓ Installation Complete!" -ForegroundColor Green
Write-Host "==================================================" -ForegroundColor Cyan
Write-Host ""

Write-Host "Quick Start:" -ForegroundColor Yellow
Write-Host "  1. Edit backend\.env with your API key (or skip for mock data)" -ForegroundColor White
Write-Host "  2. Run: .\start-backend.ps1 (in one terminal)" -ForegroundColor White
Write-Host "  3. Run: .\start-frontend.ps1 (in another terminal)" -ForegroundColor White
Write-Host "  4. Open: http://localhost:3000" -ForegroundColor White
Write-Host ""

Write-Host "Documentation:" -ForegroundColor Yellow
Write-Host "  - README.md - Complete project documentation" -ForegroundColor White
Write-Host "  - QUICKSTART.md - 5-minute setup guide" -ForegroundColor White
Write-Host "  - COMMANDS.md - Useful commands reference" -ForegroundColor White
Write-Host "  - PROJECT_REPORT.md - Detailed project report" -ForegroundColor White
Write-Host ""

Write-Host "API Documentation:" -ForegroundColor Yellow
Write-Host "  - http://localhost:8000/docs (after starting backend)" -ForegroundColor White
Write-Host ""

Write-Host "Need help? Check the documentation or read QUICKSTART.md" -ForegroundColor Gray
Write-Host ""

Write-Host "Happy coding! 🚀" -ForegroundColor Cyan
