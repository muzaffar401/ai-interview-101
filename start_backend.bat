@echo off
echo ========================================
echo   Starting AI Interview Backend (FastAPI)
echo ========================================
echo.

REM Check if .env exists
if not exist ".env" (
    echo WARNING: .env file not found!
    echo Please create .env with your API keys:
    echo   MISTRAL_API_KEY=your_key_here
    echo   SPEECHMATICS_API_KEY=your_key_here
    echo.
    pause
    exit /b 1
)

REM Activate virtual environment
call venv\Scripts\activate.bat

REM Check if activation was successful
if errorlevel 1 (
    echo Error: Could not activate virtual environment
    echo Please run: python -m venv venv
    echo Then run: pip install -r backend/requirements.txt
    pause
    exit /b 1
)

echo Virtual environment activated!
echo.
echo Starting FastAPI backend on http://localhost:8000
echo API Documentation: http://localhost:8000/docs
echo.
echo Press Ctrl+C to stop the server
echo ========================================
echo.

REM Run the backend
python -m backend.app.main

pause

