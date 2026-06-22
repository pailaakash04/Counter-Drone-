# API Documentation

## Base URL
```
http://localhost:8000/api
```

## Authentication
Currently no authentication required. Add JWT/API key as needed.

---

## Detection Endpoints

### Report Detection
**POST** `/detection/report`

Report a drone detection event from MATLAB, GNU Radio, SDR, etc.

**Request Body:**
```json
{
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
  "source": "MATLAB",
  "system_status": "ONLINE"
}
```

**Response:**
```json
{
  "status": "success",
  "detection_id": 1,
  "processing_result": {}
}
```

### Get Latest Detections
**GET** `/detection/latest?limit=10`

Get the most recent detection events.

**Response:**
```json
{
  "count": 5,
  "detections": [
    {
      "id": 5,
      "timestamp": "2024-01-15T10:30:45",
      "drone_id": "DRONE_001",
      "azimuth": 42.5,
      "elevation": 18.3,
      "rssi": -48.2,
      "confidence": 0.97,
      "frequency": 2437000000,
      "position": {"x": 100, "y": 150, "z": 50}
    }
  ]
}
```

### Get Drone Detections
**GET** `/detection/drone/{drone_id}?limit=100`

Get all detections for a specific drone.

**Response:**
```json
{
  "drone_id": "DRONE_001",
  "count": 50,
  "detections": [
    {
      "timestamp": "2024-01-15T10:30:45",
      "azimuth": 42.5,
      "elevation": 18.3,
      "rssi": -48.2,
      "confidence": 0.97
    }
  ]
}
```

### Get Active Tracks
**GET** `/detection/active`

Get currently tracked drones.

**Response:**
```json
{
  "count": 3,
  "tracks": [
    {
      "drone_id": "DRONE_001",
      "first_detection": "2024-01-15T10:30:45",
      "last_detection": "2024-01-15T10:35:20",
      "detections_count": 50,
      "last_position": {"x": 120, "y": 180, "z": 55},
      "prediction": {"x": 125, "y": 185, "z": 55}
    }
  ]
}
```

### Get Detection Statistics
**GET** `/detection/stats`

Get detection statistics.

**Response:**
```json
{
  "total_detections": 150,
  "last_detection": "2024-01-15T10:35:20",
  "active_tracks": 3
}
```

---

## Simulation Endpoints

### Start Simulation
**POST** `/simulation/start`

Start the drone simulation.

**Response:**
```json
{
  "status": "simulation_started"
}
```

### Stop Simulation
**POST** `/simulation/stop`

Stop the drone simulation.

**Response:**
```json
{
  "status": "simulation_stopped"
}
```

### Step Simulation
**POST** `/simulation/step`

Execute one simulation step.

**Response:**
```json
{
  "status": "simulation_stepped",
  "detections": [
    {
      "drone_id": "DRONE_001",
      "detected": true,
      "confidence": 0.95,
      "frequency": 2400000000,
      "azimuth": 45.2,
      "elevation": 20.1,
      "distance": 150.5,
      "x": 100, "y": 100, "z": 50,
      "vx": -5, "vy": -5, "vz": 0,
      "rssi": -60.1,
      "snr": 25.3,
      "antenna_phases": [0, 0.5, 1.0, 1.5]
    }
  ],
  "timestamp": "2024-01-15T10:30:45"
}
```

### Spawn Drone
**POST** `/simulation/spawn`

Spawn a new drone in the simulation.

**Request Body:**
```json
{
  "drone_id": "DRONE_002",
  "x": 150,
  "y": 200,
  "z": 75,
  "vx": -8,
  "vy": -6,
  "vz": 0,
  "frequency": 2437000000
}
```

**Response:**
```json
{
  "status": "drone_spawned",
  "drone_id": "DRONE_002",
  "position": {"x": 150, "y": 200, "z": 75}
}
```

### Update Drone
**PUT** `/simulation/drone/{drone_id}`

Update drone parameters.

**Request Body:**
```json
{
  "x": 160,
  "y": 210,
  "z": 80,
  "vx": -9,
  "vy": -7,
  "vz": 1,
  "frequency": 2500000000
}
```

**Response:**
```json
{
  "status": "drone_updated",
  "drone_id": "DRONE_002"
}
```

### Get All Drones
**GET** `/simulation/drones`

Get all active drones in simulation.

**Response:**
```json
{
  "drones": [
    {
      "drone_id": "DRONE_001",
      "position": {"x": 100, "y": 100, "z": 50},
      "velocity": {"x": -5, "y": -5, "z": 0},
      "frequency": 2400000000,
      "active": true
    }
  ]
}
```

### Get Simulation Status
**GET** `/simulation/status`

Get current simulation status.

**Response:**
```json
{
  "running": true,
  "active_drones": 2,
  "time_step": 0.1
}
```

---

## Signal Analysis Endpoints

### Analyze Signal
**POST** `/signals/analyze`

Analyze RF signal and calculate metrics.

**Request Body:**
```json
{
  "frequency": 2437000000,
  "signal_power": -50,
  "noise_floor": -120,
  "bandwidth": 1000000,
  "drone_id": "DRONE_001"
}
```

**Response:**
```json
{
  "status": "analyzed",
  "metrics": {
    "rssi": -50,
    "snr": 40,
    "noise_floor": -120,
    "signal_quality": "EXCELLENT"
  },
  "signal_id": 1
}
```

### Get FFT Data
**GET** `/signals/fft?frequency=2437000000&bandwidth=1000000`

Get FFT spectrum data.

**Response:**
```json
{
  "frequencies": [2436500000, 2436510000, ...],
  "magnitude": [0.1, 0.2, ...],
  "bins": 1024
}
```

### Get Spectrogram
**GET** `/signals/spectrogram?frequency=2437000000&duration=10`

Get spectrogram/waterfall data.

**Response:**
```json
{
  "spectrogram": [[0.1, 0.2, ...], [0.15, 0.25, ...]],
  "time_bins": 1000,
  "freq_bins": 256,
  "duration": 10
}
```

### Get Signal History
**GET** `/signals/history?limit=100`

Get signal analysis history.

**Response:**
```json
{
  "count": 50,
  "signals": [
    {
      "id": 1,
      "timestamp": "2024-01-15T10:30:45",
      "frequency": 2437000000,
      "power": -50,
      "snr": 40,
      "bandwidth": 1000000
    }
  ]
}
```

---

## Antenna Array Endpoints

### Record Antenna Data
**POST** `/antenna/record`

Record antenna array measurement data.

**Request Body:**
```json
{
  "antenna_count": 4,
  "antenna_spacing": 0.0625,
  "antenna_a_phase": 0,
  "antenna_a_signal": 0.9,
  "antenna_a_delay": 0,
  "antenna_b_phase": 0.5,
  "antenna_b_signal": 0.85,
  "antenna_b_delay": 0.1,
  "antenna_c_phase": 1.0,
  "antenna_c_signal": 0.88,
  "antenna_c_delay": 0.2,
  "antenna_d_phase": 1.5,
  "antenna_d_signal": 0.80,
  "antenna_d_delay": 0.15,
  "azimuth": 42.5,
  "elevation": 18.3
}
```

**Response:**
```json
{
  "status": "recorded",
  "antenna_id": 1,
  "azimuth": 42.5,
  "elevation": 18.3
}
```

### Get Latest Antenna Data
**GET** `/antenna/latest`

Get latest antenna measurements.

**Response:**
```json
{
  "id": 1,
  "timestamp": "2024-01-15T10:30:45",
  "antenna_a": {"phase": 0, "signal": 0.9, "delay": 0},
  "antenna_b": {"phase": 0.5, "signal": 0.85, "delay": 0.1},
  "antenna_c": {"phase": 1.0, "signal": 0.88, "delay": 0.2},
  "antenna_d": {"phase": 1.5, "signal": 0.80, "delay": 0.15},
  "azimuth": 42.5,
  "elevation": 18.3
}
```

### Get Antenna Configuration
**GET** `/antenna/configuration`

Get antenna array configuration.

**Response:**
```json
{
  "antenna_count": 4,
  "antenna_spacing": 0.0625,
  "type": "PHASED_ARRAY",
  "configuration": "SQUARE",
  "positions": [
    {"id": "A", "x": -0.03125, "y": -0.03125, "z": 0},
    {"id": "B", "x": 0.03125, "y": -0.03125, "z": 0},
    {"id": "C", "x": 0.03125, "y": 0.03125, "z": 0},
    {"id": "D", "x": -0.03125, "y": 0.03125, "z": 0}
  ]
}
```

---

## System Endpoints

### Get System Status
**GET** `/system/status`

Get overall system status.

**Response:**
```json
{
  "timestamp": "2024-01-15T10:30:45",
  "system": "COUNTER_DRONE_RF_DETECTION_SYSTEM",
  "version": "1.0.0",
  "status": "ONLINE",
  "uptime_seconds": 3600
}
```

### Get Health Metrics
**GET** `/system/health`

Get system health metrics.

**Response:**
```json
{
  "status": "HEALTHY",
  "cpu_percent": 45.2,
  "memory_percent": 62.8,
  "memory_available_mb": 4096,
  "disk_percent": 75.1
}
```

### Get Connections Status
**GET** `/system/connections`

Get data source connection status.

**Response:**
```json
{
  "matlab": "ONLINE",
  "gnu_radio": "OFFLINE",
  "sdr": "OFFLINE",
  "raspberry_pi": "OFFLINE",
  "database": "ONLINE"
}
```

### Get System Information
**GET** `/system/info`

Get detailed system information.

**Response:**
```json
{
  "name": "COUNTER DRONE RF DETECTION SYSTEM",
  "version": "1.0.0",
  "description": "Military-grade counter drone RF detection...",
  "components": {
    "frontend": "React 18 + TypeScript + Three.js",
    "backend": "FastAPI + Python",
    "database": "SQLite + PostgreSQL ready",
    "real_time": "WebSocket streaming"
  },
  "capabilities": [
    "RF Detection",
    "Direction Finding",
    "3D Airspace Visualization",
    ...
  ]
}
```

---

## WebSocket Endpoint

**URL:** `ws://localhost:8000/ws/realtime`

### Sending Messages

```javascript
// Start simulation
ws.send(JSON.stringify({
  action: 'start_simulation'
}));

// Stop simulation
ws.send(JSON.stringify({
  action: 'stop_simulation'
}));

// Spawn drone
ws.send(JSON.stringify({
  action: 'spawn_drone',
  drone_id: 'DRONE_003',
  x: 200, y: 250, z: 100,
  vx: -10, vy: -8, vz: 1,
  frequency: 2.4e9
}));
```

### Receiving Messages

```javascript
ws.onmessage = (event) => {
  const message = JSON.parse(event.data);
  
  if (message.type === 'detection') {
    // Handle detection
    console.log('Detection:', message.data);
  } else if (message.type === 'simulation_status') {
    // Handle simulation status
    console.log('Status:', message.status);
  } else if (message.type === 'drone_spawned') {
    // Handle drone spawn
    console.log('Drone spawned:', message.data);
  } else if (message.type === 'simulation_step') {
    // Handle simulation step
    console.log('Step:', message.step);
  }
};
```

---

## Error Handling

All endpoints return appropriate HTTP status codes:

- **200 OK** - Successful request
- **400 Bad Request** - Invalid parameters
- **404 Not Found** - Resource not found
- **500 Internal Server Error** - Server error

Error Response Example:
```json
{
  "detail": "Error description"
}
```

---

## Rate Limiting

No rate limiting by default. Implement as needed.

## CORS

CORS is enabled for all origins. Configure in `backend/main.py` as needed.

---

**API Documentation** | Version 1.0.0
