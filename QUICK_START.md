# Quick Start Guide

## Prerequisites

- **Python 3.10+** - [Download](https://www.python.org/downloads/)
- **Node.js 18+** - [Download](https://nodejs.org/)
- **Git** (optional) - [Download](https://git-scm.com/)

## Installation & Running

### Windows

**Option 1: Automatic (Recommended)**
```bash
start.bat
```

**Option 2: Manual**

Terminal 1 - Backend:
```bash
cd backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
python main.py
```

Terminal 2 - Frontend:
```bash
cd frontend
npm install
npm run dev
```

### Linux / macOS

**Option 1: Automatic (Recommended)**
```bash
chmod +x start.sh
./start.sh
```

**Option 2: Manual**

Terminal 1 - Backend:
```bash
cd backend
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
python main.py
```

Terminal 2 - Frontend:
```bash
cd frontend
npm install
npm run dev
```

## Access Points

Once running:

- **Dashboard**: http://localhost:3000
- **API Docs**: http://localhost:8000/docs
- **WebSocket**: ws://localhost:8000/ws/realtime

## Basic Usage

### 1. Start Simulation

Click "Start" button in the Dashboard Control Panel

### 2. Spawn Drone

Click "Spawn Drone" to add a test drone to the airspace

### 3. Monitor Detections

- View detections on the dashboard
- Check Direction Finding panel
- Monitor Antenna Array signals
- Review Event Logs in real-time

### 4. Explore Modules

Navigate using the sidebar:
- **Dashboard** - Main overview
- **RF Detection** - Signal detection status
- **Direction Finding** - Azimuth/elevation analysis
- **3D Airspace** - 3D visualization (expandable)
- **Tracking** - Target tracking
- **Signal Analysis** - FFT & spectrogram
- **Antenna Array** - 4-element phased array
- **Telemetry** - Real-time metrics
- **System Health** - System diagnostics
- **Event Logs** - Real-time event stream

## API Integration

### Send Detection Data (from MATLAB, GNU Radio, etc.)

```bash
curl -X POST http://localhost:8000/api/detection/report \
  -H "Content-Type: application/json" \
  -d '{
    "detected": true,
    "drone_id": "DRONE_001",
    "frequency": 2437000000,
    "azimuth": 42.5,
    "elevation": 18.3,
    "rssi": -48.2,
    "snr": 20.1,
    "confidence": 0.97,
    "x": 100,
    "y": 150,
    "z": 50,
    "vx": -5,
    "vy": -10,
    "vz": 0,
    "source": "MATLAB"
  }'
```

### WebSocket Real-Time Control

```javascript
// JavaScript example
const ws = new WebSocket('ws://localhost:8000/ws/realtime');

ws.onmessage = (event) => {
  const message = JSON.parse(event.data);
  console.log('Received:', message);
};

// Spawn drone
ws.send(JSON.stringify({
  action: 'spawn_drone',
  drone_id: 'DRONE_TEST',
  x: 100, y: 100, z: 50,
  vx: -5, vy: -5, vz: 0,
  frequency: 2.4e9
}));

// Start simulation
ws.send(JSON.stringify({
  action: 'start_simulation'
}));
```

## Troubleshooting

### Port Already in Use

If port 3000 or 8000 is already in use:

**Option 1**: Kill the process using the port

Windows:
```bash
netstat -ano | findstr :8000
taskkill /PID <PID> /F
```

Linux/macOS:
```bash
lsof -ti:8000 | xargs kill -9
```

**Option 2**: Change ports in config

Backend: Edit `backend/main.py`
Frontend: Edit `frontend/vite.config.ts`

### Virtual Environment Issues

Delete and recreate:
```bash
cd backend
rmdir /s venv  # Windows: rmdir /s venv | rm -rf venv (Linux/Mac)
python -m venv venv
source venv/bin/activate
pip install -r requirements.txt
```

### Frontend Not Connecting to Backend

1. Ensure backend is running on port 8000
2. Check firewall settings
3. Verify API base URL in `frontend/.env.local`
4. Check browser console for errors (F12)

### WebSocket Connection Failed

1. Backend must be running
2. Check WebSocket URL in browser console
3. Ensure CORS is properly configured

## Building for Production

### Backend

```bash
cd backend
# For production, use Gunicorn instead of Uvicorn
pip install gunicorn
gunicorn main:app --workers 4 --worker-class uvicorn.workers.UvicornWorker
```

### Frontend

```bash
cd frontend
npm run build
# Output will be in dist/
```

## Database

Default: SQLite (`drone_system.db`)

To use PostgreSQL:
1. Install PostgreSQL
2. Update `backend/.env` with PostgreSQL connection string
3. Restart backend

## Support

For issues or questions, refer to the README.md for detailed documentation.

---

**Happy Droning!** 🚁
