@echo off
echo ==================================================
echo AI Autism Screening Tool - Backend Server
echo ==================================================
echo.

cd backend
call venv\Scripts\activate.bat

echo Starting FastAPI server...
echo Backend will be available at: http://localhost:8000
echo API Documentation: http://localhost:8000/docs
echo.
echo Press Ctrl+C to stop the server
echo.

uvicorn main:app --reload
