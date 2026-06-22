#!/bin/bash

# Counter Drone RF Detection System - Startup Script for Linux/Mac

echo ""
echo "=========================================="
echo "Counter Drone RF Detection System"
echo "=========================================="
echo ""

# Check if Python is installed
if ! command -v python3 &> /dev/null; then
    echo "ERROR: Python 3 is not installed"
    echo "Please install Python 3.10+ from https://www.python.org/"
    exit 1
fi

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "ERROR: Node.js is not installed"
    echo "Please install Node.js from https://nodejs.org/"
    exit 1
fi

echo ""
echo "[1/4] Setting up Backend..."
echo ""

cd backend

# Create virtual environment if it doesn't exist
if [ ! -d "venv" ]; then
    echo "Creating virtual environment..."
    python3 -m venv venv
fi

# Activate virtual environment
source venv/bin/activate

# Install dependencies
if ! python -c "import fastapi" 2>/dev/null; then
    echo "Installing Python dependencies..."
    pip install -r requirements.txt
fi

# Start backend in background
echo ""
echo "[2/4] Starting FastAPI Backend on http://localhost:8000"
echo ""
python main.py &
BACKEND_PID=$!

cd ..

# Give backend time to start
sleep 3

echo ""
echo "[3/4] Setting up Frontend..."
echo ""

cd frontend

# Install npm dependencies if not present
if [ ! -d "node_modules" ]; then
    echo "Installing npm dependencies..."
    npm install
fi

# Start frontend
echo ""
echo "[4/4] Starting React Frontend on http://localhost:3000"
echo ""
npm run dev &
FRONTEND_PID=$!

cd ..

echo ""
echo "=========================================="
echo "Startup Complete!"
echo "=========================================="
echo ""
echo "Frontend:  http://localhost:3000"
echo "Backend:   http://localhost:8000"
echo "API Docs:  http://localhost:8000/docs"
echo "WebSocket: ws://localhost:8000/ws/realtime"
echo ""
echo "Press Ctrl+C to stop all services"
echo ""

# Wait for both processes
wait $BACKEND_PID $FRONTEND_PID
