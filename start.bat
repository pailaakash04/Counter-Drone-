@echo off
REM Counter Drone RF Detection System - Startup Script for Windows

echo.
echo ==========================================
echo Counter Drone RF Detection System
echo ==========================================
echo.

REM Check if Python is installed
python --version >nul 2>&1
if errorlevel 1 (
    echo ERROR: Python is not installed or not in PATH
    echo Please install Python 3.10+ from https://www.python.org/
    pause
    exit /b 1
)

REM Check if Node.js is installed
node --version >nul 2>&1
if errorlevel 1 (
    echo ERROR: Node.js is not installed or not in PATH
    echo Please install Node.js from https://nodejs.org/
    pause
    exit /b 1
)

echo.
echo [1/4] Setting up Backend...
echo.

cd backend

REM Create virtual environment if it doesn't exist
if not exist venv (
    echo Creating virtual environment...
    python -m venv venv
)

REM Activate virtual environment
call venv\Scripts\activate.bat

REM Install dependencies
if not exist venv\Lib\site-packages\fastapi (
    echo Installing Python dependencies...
    pip install -r requirements.txt
)

REM Start backend
echo.
echo [2/4] Starting FastAPI Backend on http://localhost:8000
echo.
start "Counter Drone - Backend" cmd /k "python main.py"

cd ..

REM Give backend time to start
timeout /t 3 /nobreak

echo.
echo [3/4] Setting up Frontend...
echo.

cd frontend

REM Install npm dependencies if not present
if not exist node_modules (
    echo Installing npm dependencies...
    call npm install
)

REM Start frontend
echo.
echo [4/4] Starting React Frontend on http://localhost:3000
echo.
start "Counter Drone - Frontend" cmd /k "npm run dev"

cd ..

echo.
echo ==========================================
echo Startup Complete!
echo ==========================================
echo.
echo Frontend:  http://localhost:3000
echo Backend:   http://localhost:8000
echo API Docs:  http://localhost:8000/docs
echo WebSocket: ws://localhost:8000/ws/realtime
echo.
echo Press any key to close this window...
echo.
pause
