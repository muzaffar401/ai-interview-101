@echo off
echo ========================================
echo   Starting Next.js Frontend
echo ========================================
echo.

REM Navigate to frontend directory
cd hiring-automation-frontend

REM Check if .env.local exists
if not exist ".env.local" (
    echo WARNING: .env.local file not found!
    echo Creating .env.local with default settings...
    echo NEXT_PUBLIC_API_URL=http://localhost:8000 > .env.local
    echo.
)

REM Check if node_modules exists
if not exist "node_modules\" (
    echo Node modules not found! Installing dependencies...
    echo.
    call npm install
    if errorlevel 1 (
        echo ERROR: Failed to install dependencies
        cd ..
        pause
        exit /b 1
    )
    echo.
)

echo Starting Next.js development server...
echo Frontend will be available at: http://localhost:3000
echo.
echo Press Ctrl+C to stop the server
echo ========================================
echo.

REM Run Next.js
call npm run dev

cd ..
pause

