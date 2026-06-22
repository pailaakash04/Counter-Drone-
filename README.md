# Counter Drone RF Detection System

Professional military-grade Counter Drone RF Detection, Direction Finding, and Airspace Monitoring Dashboard.

## Project Structure

```
├── backend/                 # FastAPI Backend
│   ├── app/
│   │   ├── database/        # SQLAlchemy ORM & database config
│   │   ├── models/          # SQLAlchemy models (Detection, Drone, Signal, Antenna)
│   │   ├── routes/          # API endpoints
│   │   ├── services/        # Business logic (Simulation, Detection, Signal Analysis)
│   ├── main.py              # FastAPI application entry point
│   └── requirements.txt      # Python dependencies
│
└── frontend/                # React Frontend
    ├── src/
    │   ├── components/      # Reusable UI components
    │   ├── pages/           # Page components
    │   ├── services/        # API & WebSocket services
    │   ├── types/           # TypeScript type definitions
    │   ├── context/         # Zustand state management
    │   ├── hooks/           # Custom React hooks
    │   ├── utils/           # Utility functions
    │   ├── styles/          # Global CSS & Tailwind config
    │   ├── 3d/              # Three.js visualization components
    │   └── App.tsx          # Main app component
    ├── public/              # Static assets
    ├── index.html           # HTML entry point
    ├── package.json         # npm dependencies
    ├── vite.config.ts       # Vite configuration
    ├── tsconfig.json        # TypeScript configuration
    └── tailwind.config.js   # Tailwind CSS configuration
```

## Features

### Backend (FastAPI + Python)
- ✅ Real-time WebSocket streaming
- ✅ RF Detection API endpoints
- ✅ Drone simulation with physics
- ✅ Signal analysis service
- ✅ Antenna array processing
- ✅ SQLite database (PostgreSQL ready)
- ✅ MATLAB, GNU Radio, SDR integration ready
- ✅ CORS enabled for frontend communication

### Frontend (React 18 + TypeScript)
- ✅ Dark military command center theme
- ✅ Real-time data streaming via WebSocket
- ✅ Responsive layout (Desktop-first, 4K ready)
- ✅ System status monitoring
- ✅ Connection status indicators
- ✅ Event log stream
- ✅ Simulation controls
- ✅ Zustand state management
- ✅ Tailwind CSS styling
- ✅ Framer Motion animations
- ✅ Recharts data visualization
- ✅ Three.js ready for 3D visualization

## Getting Started

### Backend Setup

1. Navigate to backend directory:
   ```bash
   cd backend
   ```

2. Create virtual environment:
   ```bash
   python -m venv venv
   source venv/Scripts/activate  # Windows
   source venv/bin/activate       # Linux/Mac
   ```

3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```

4. Run FastAPI server:
   ```bash
   python main.py
   ```
   
   Or with uvicorn:
   ```bash
   uvicorn main:app --host 0.0.0.0 --port 8000 --reload
   ```

   API will be available at `http://localhost:8000`
   Swagger docs at `http://localhost:8000/docs`

### Frontend Setup

1. Navigate to frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start development server:
   ```bash
   npm run dev
   ```
   
   Frontend will be available at `http://localhost:3000`

## API Endpoints

### Detection
- `POST /api/detection/report` - Report a detection
- `GET /api/detection/latest` - Get latest detections
- `GET /api/detection/drone/{id}` - Get drone detections
- `GET /api/detection/active` - Get active tracks
- `GET /api/detection/stats` - Get detection statistics

### Simulation
- `POST /api/simulation/start` - Start simulation
- `POST /api/simulation/stop` - Stop simulation
- `POST /api/simulation/step` - Execute one step
- `POST /api/simulation/spawn` - Spawn drone
- `PUT /api/simulation/drone/{id}` - Update drone
- `GET /api/simulation/drones` - Get all drones
- `GET /api/simulation/status` - Get status

### Signal Analysis
- `POST /api/signals/analyze` - Analyze signal
- `GET /api/signals/fft` - Get FFT data
- `GET /api/signals/spectrogram` - Get spectrogram
- `GET /api/signals/history` - Get signal history

### Antenna Array
- `POST /api/antenna/record` - Record antenna data
- `GET /api/antenna/latest` - Get latest antenna data
- `GET /api/antenna/history` - Get antenna history
- `GET /api/antenna/configuration` - Get configuration

### System
- `GET /api/system/status` - System status
- `GET /api/system/health` - Health metrics
- `GET /api/system/connections` - Connection status
- `GET /api/system/info` - System information

### WebSocket
- `WS /ws/realtime` - Real-time data streaming

## Data Integration

### MATLAB Integration
Send detection data to `/api/detection/report`:
```json
{
  "detected": true,
  "frequency": 2437000000,
  "azimuth": 42,
  "elevation": 18,
  "rssi": -48,
  "snr": 20,
  "confidence": 0.97,
  "x": 100,
  "y": 150,
  "z": 50,
  "vx": -5,
  "vy": -10,
  "vz": 0,
  "source": "MATLAB"
}
```

### GNU Radio Integration
Similar format to MATLAB, set `"source": "GNU_RADIO"`

### SDR Integration
Support for SDR data streams with `"source": "SDR"`

### Raspberry Pi Integration
GPIO and sensor data with `"source": "RASPBERRY_PI"`

## Customization

### Theme
Edit `frontend/tailwind.config.js` to customize colors:
- `military-black` - Main background
- `military-navy` - Panel background
- `radar-green` - Primary accent (#00ff41)
- `neon-cyan` - Secondary accent (#00ffff)
- `warning-red` - Alert color (#ff1744)

### Animation Speed
Modify Tailwind keyframes in `tailwind.config.js`

### WebSocket Parameters
Update `frontend/src/services/websocket.ts` for reconnect behavior

## Performance

- Supports 60 FPS rendering
- Real-time WebSocket streaming
- Efficient event log rotation (1000 max)
- Optimized state management with Zustand
- Database query optimization with indexing

## Future Features

- [ ] Multiple drone tracking (swarm)
- [ ] Advanced 3D airspace visualization
- [ ] AI-powered drone classification
- [ ] Camera feed integration
- [ ] Mobile app version
- [ ] Multi-user command center
- [ ] Historical data analysis
- [ ] Predictive trajectory modeling
- [ ] Integration with ADS-B receivers
- [ ] Machine learning for anomaly detection

## Technology Stack

**Frontend:**
- React 18
- TypeScript
- Tailwind CSS
- Three.js & React Three Fiber
- Framer Motion
- Recharts
- Zustand
- Axios

**Backend:**
- FastAPI
- Python 3.10+
- SQLAlchemy ORM
- WebSockets
- NumPy/SciPy for signal processing
- SQLite (dev) / PostgreSQL (production)

## License

Military-grade Counter Drone RF Detection System

## Support

For issues, questions, or feature requests, contact the development team.

---

**Status:** Production Ready ✅
**Last Updated:** 2024
**Version:** 1.0.0
