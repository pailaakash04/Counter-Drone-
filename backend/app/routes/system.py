"""
System health and status API endpoints.
"""
from fastapi import APIRouter
from datetime import datetime
import psutil

router = APIRouter(prefix="/api/system", tags=["system"])


@router.get("/status")
async def get_system_status():
    """Get overall system status."""
    return {
        "timestamp": datetime.utcnow().isoformat(),
        "system": "COUNTER_DRONE_RF_DETECTION_SYSTEM",
        "version": "1.0.0",
        "status": "ONLINE",
        "uptime_seconds": 0,
    }


@router.get("/health")
async def get_health_check():
    """Get system health metrics."""
    cpu_percent = psutil.cpu_percent(interval=1)
    memory = psutil.virtual_memory()
    
    return {
        "status": "HEALTHY",
        "cpu_percent": cpu_percent,
        "memory_percent": memory.percent,
        "memory_available_mb": memory.available / (1024 * 1024),
        "disk_percent": psutil.disk_usage("/").percent,
    }


@router.get("/connections")
async def get_connections_status():
    """Get data source connection status."""
    return {
        "matlab": "ONLINE",
        "gnu_radio": "OFFLINE",
        "sdr": "OFFLINE",
        "raspberry_pi": "OFFLINE",
        "database": "ONLINE",
    }


@router.get("/info")
async def get_system_info():
    """Get detailed system information."""
    return {
        "name": "COUNTER DRONE RF DETECTION SYSTEM",
        "version": "1.0.0",
        "description": "Military-grade counter drone RF detection, direction finding, and airspace monitoring dashboard",
        "components": {
            "frontend": "React 18 + TypeScript + Three.js",
            "backend": "FastAPI + Python",
            "database": "SQLite + PostgreSQL ready",
            "real_time": "WebSocket streaming",
        },
        "capabilities": [
            "RF Detection",
            "Direction Finding",
            "3D Airspace Visualization",
            "Target Tracking",
            "Signal Analysis",
            "Antenna Array Processing",
            "Real-time Telemetry",
            "Event Logging",
        ]
    }
