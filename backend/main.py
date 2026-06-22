"""
Counter Drone RF Detection System - FastAPI Backend
Military-grade command center interface with real-time RF detection, direction finding, and airspace monitoring.
"""
import asyncio
from fastapi import FastAPI, WebSocket, Depends
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
import logging
from datetime import datetime
from app.database.database import init_db, engine, get_db, Base
from app.routes import (
    detection_router,
    simulation_router,
    signals_router,
    antenna_router,
    system_router,
)
from app.models.detection import DetectionEvent
from app.services.simulation import SimulationService
from sqlalchemy.orm import Session
import json

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# Initialize FastAPI application
app = FastAPI(
    title="Counter Drone RF Detection System",
    description="Military-grade RF detection, direction finding, and airspace monitoring",
    version="1.0.0",
)

# Initialize database
Base.metadata.create_all(bind=engine)
init_db()

# CORS configuration for frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(detection_router)
app.include_router(simulation_router)
app.include_router(signals_router)
app.include_router(antenna_router)
app.include_router(system_router)

# WebSocket manager for real-time data streaming
class ConnectionManager:
    def __init__(self):
        self.active_connections = []

    async def connect(self, websocket: WebSocket):
        await websocket.accept()
        self.active_connections.append(websocket)
        logger.info(f"Client connected. Total connections: {len(self.active_connections)}")

    def disconnect(self, websocket: WebSocket):
        self.active_connections.remove(websocket)
        logger.info(f"Client disconnected. Total connections: {len(self.active_connections)}")

    async def broadcast(self, message: dict):
        dead_connections = []
        for connection in self.active_connections:
            try:
                await connection.send_json(message)
            except Exception as e:
                logger.error(f"Error sending message: {e}")
                dead_connections.append(connection)
        
        for connection in dead_connections:
            self.disconnect(connection)

manager = ConnectionManager()
simulation_service = SimulationService()


@app.get("/")
async def root():
    """API root endpoint."""
    return {
        "message": "Counter Drone RF Detection System API",
        "version": "1.0.0",
        "status": "ONLINE",
    }


@app.get("/api/info")
async def api_info():
    """Get API information."""
    return {
        "name": "Counter Drone RF Detection System",
        "version": "1.0.0",
        "description": "Military-grade RF detection and airspace monitoring",
        "endpoints": {
            "detection": "/api/detection",
            "simulation": "/api/simulation",
            "signals": "/api/signals",
            "antenna": "/api/antenna",
            "system": "/api/system",
            "realtime": "/ws/realtime",
        },
    }


@app.websocket("/ws/realtime")
async def websocket_endpoint(websocket: WebSocket):
    """
    WebSocket endpoint for real-time data streaming.
    Streams detection events, simulation updates, and system metrics.
    """
    await manager.connect(websocket)
    try:
        db = next(get_db())
        simulation_running = False
        step_count = 0
        
        while True:
            try:
                # Receive client message (e.g., control commands)
                data = await asyncio.wait_for(websocket.receive_text(), timeout=1.0)
                message = json.loads(data)
                
                if message.get("action") == "start_simulation":
                    simulation_running = True
                    simulation_service.start_simulation()
                    await manager.broadcast({
                        "type": "simulation_status",
                        "status": "STARTED",
                        "timestamp": datetime.utcnow().isoformat(),
                    })
                
                elif message.get("action") == "stop_simulation":
                    simulation_running = False
                    simulation_service.stop_simulation()
                    await manager.broadcast({
                        "type": "simulation_status",
                        "status": "STOPPED",
                        "timestamp": datetime.utcnow().isoformat(),
                    })
                
                elif message.get("action") == "spawn_drone":
                    result = simulation_service.spawn_drone(
                        message.get("drone_id"),
                        message.get("x", 100),
                        message.get("y", 100),
                        message.get("z", 50),
                        message.get("vx", -5),
                        message.get("vy", -5),
                        message.get("vz", 0),
                        message.get("frequency", 2.4e9),
                    )
                    await manager.broadcast({
                        "type": "drone_spawned",
                        "data": result,
                        "timestamp": datetime.utcnow().isoformat(),
                    })
            
            except asyncio.TimeoutError:
                pass
            
            # Simulate data if simulation is running
            if simulation_running:
                step_result = simulation_service.step_simulation()
                
                # Broadcast detection data
                for detection in step_result.get("detections", []):
                    # Save to database
                    db_detection = DetectionEvent(
                        timestamp=datetime.utcnow(),
                        detected=detection.get("detected", False),
                        confidence=detection.get("confidence", 0.95),
                        drone_id=detection.get("drone_id"),
                        frequency=detection.get("frequency", 2.4e9),
                        azimuth=detection.get("azimuth", 0),
                        elevation=detection.get("elevation", 0),
                        x_position=detection.get("x", 0),
                        y_position=detection.get("y", 0),
                        z_position=detection.get("z", 0),
                        vx=detection.get("vx", 0),
                        vy=detection.get("vy", 0),
                        vz=detection.get("vz", 0),
                        rssi=detection.get("rssi", -60),
                        snr=detection.get("snr", 20),
                        antenna_phases=detection.get("antenna_phases"),
                    )
                    db.add(db_detection)
                    
                    # Broadcast to connected clients
                    await manager.broadcast({
                        "type": "detection",
                        "data": detection,
                        "timestamp": datetime.utcnow().isoformat(),
                    })
                
                step_count += 1
                
                # Broadcast step count every 10 steps
                if step_count % 10 == 0:
                    await manager.broadcast({
                        "type": "simulation_step",
                        "step": step_count,
                        "timestamp": datetime.utcnow().isoformat(),
                    })
                
                db.commit()
            
            await asyncio.sleep(0.1)
    
    except Exception as e:
        logger.error(f"WebSocket error: {e}")
    finally:
        manager.disconnect(websocket)
        db.close()


# Startup event
@app.on_event("startup")
async def startup_event():
    """Initialize on startup."""
    logger.info("Counter Drone RF Detection System starting up...")
    logger.info("Database initialized")
    logger.info("WebSocket server ready")
    logger.info("System ONLINE")


# Shutdown event
@app.on_event("shutdown")
async def shutdown_event():
    """Cleanup on shutdown."""
    logger.info("System shutting down...")
    simulation_service.stop_simulation()


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(
        "main:app",
        host="0.0.0.0",
        port=8000,
        reload=True,
        log_level="info",
    )
