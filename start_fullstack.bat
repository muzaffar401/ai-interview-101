@echo off
echo ======================================
echo   AI Interview System - Full Stack
echo ======================================
echo.
echo Starting Backend and Frontend...
echo.

REM Start backend in a new window
echo Starting Backend (FastAPI) on http://localhost:8000...
start "AI Interview Backend" cmd /k "cd /d %~dp0 && .\venv\Scripts\activate && python -m backend.app.main"

REM Wait a bit for backend to start
timeout /t 5 /nobreak >nul

REM Start frontend in a new window
echo Starting Frontend (Next.js) on http://localhost:3000...
start "AI Interview Frontend" cmd /k "cd /d %~dp0hiring-automation-frontend && npm run dev"

echo.
echo ======================================
echo   Both servers are starting!
echo ======================================
echo.
echo Backend:  http://localhost:8000
echo Frontend: http://localhost:3000
echo API Docs: http://localhost:8000/docs
echo.
echo Press any key to exit (servers will keep running)
pause >nul

