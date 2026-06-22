"""
Detection API endpoints for RF detection and tracking data.
"""
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.database.database import get_db
from app.models.detection import DetectionEvent
from app.services.detection import DetectionService
from typing import List, Dict, Any
from datetime import datetime

router = APIRouter(prefix="/api/detection", tags=["detection"])
detection_service = DetectionService()


@router.post("/report")
async def report_detection(data: Dict[str, Any], db: Session = Depends(get_db)):
    """
    Report a drone detection from MATLAB, GNU Radio, SDR, or Raspberry Pi.
    
    Example data:
    {
        "detected": true,
        "frequency": 2437000000,
        "azimuth": 42,
        "elevation": 18,
        "rssi": -48,
        "confidence": 97,
        "source": "MATLAB"
    }
    """
    try:
        # Create detection event
        detection = DetectionEvent(
            timestamp=datetime.utcnow(),
            detected=data.get("detected", False),
            confidence=data.get("confidence", 0.0),
            drone_id=data.get("drone_id", "UNKNOWN"),
            frequency=data.get("frequency", 0.0),
            bandwidth=data.get("bandwidth", 0.0),
            rssi=data.get("rssi", -100.0),
            snr=data.get("snr", 0.0),
            noise_floor=data.get("noise_floor", -120.0),
            azimuth=data.get("azimuth", 0.0),
            elevation=data.get("elevation", 0.0),
            x_position=data.get("x", 0.0),
            y_position=data.get("y", 0.0),
            z_position=data.get("z", 0.0),
            vx=data.get("vx", 0.0),
            vy=data.get("vy", 0.0),
            vz=data.get("vz", 0.0),
            antenna_phases=data.get("antenna_phases"),
            antenna_signals=data.get("antenna_signals"),
            source=data.get("source", "MATLAB"),
            system_status=data.get("system_status", "ONLINE"),
        )
        
        db.add(detection)
        db.commit()
        db.refresh(detection)
        
        # Process detection
        result = detection_service.process_detection(data)
        
        return {
            "status": "success",
            "detection_id": detection.id,
            "processing_result": result,
        }
    except Exception as e:
        db.rollback()
        raise HTTPException(status_code=500, detail=str(e))


@router.get("/latest")
async def get_latest_detections(limit: int = 10, db: Session = Depends(get_db)):
    """Get the latest detection events."""
    detections = db.query(DetectionEvent).order_by(DetectionEvent.timestamp.desc()).limit(limit).all()
    return {
        "count": len(detections),
        "detections": [
            {
                "id": d.id,
                "timestamp": d.timestamp.isoformat(),
                "drone_id": d.drone_id,
                "azimuth": d.azimuth,
                "elevation": d.elevation,
                "rssi": d.rssi,
                "confidence": d.confidence,
                "frequency": d.frequency,
                "position": {"x": d.x_position, "y": d.y_position, "z": d.z_position},
            }
            for d in detections
        ]
    }


@router.get("/drone/{drone_id}")
async def get_drone_detections(drone_id: str, limit: int = 100, db: Session = Depends(get_db)):
    """Get all detections for a specific drone."""
    detections = (
        db.query(DetectionEvent)
        .filter(DetectionEvent.drone_id == drone_id)
        .order_by(DetectionEvent.timestamp.desc())
        .limit(limit)
        .all()
    )
    
    return {
        "drone_id": drone_id,
        "count": len(detections),
        "detections": [
            {
                "timestamp": d.timestamp.isoformat(),
                "azimuth": d.azimuth,
                "elevation": d.elevation,
                "rssi": d.rssi,
                "confidence": d.confidence,
            }
            for d in detections
        ]
    }


@router.get("/active")
async def get_active_tracks():
    """Get currently tracked drones."""
    tracks = detection_service.get_tracked_drones()
    return {
        "count": len(tracks),
        "tracks": tracks,
    }


@router.get("/stats")
async def get_detection_stats(db: Session = Depends(get_db)):
    """Get detection statistics."""
    total = db.query(DetectionEvent).count()
    recent = (
        db.query(DetectionEvent)
        .order_by(DetectionEvent.timestamp.desc())
        .first()
    )
    
    return {
        "total_detections": total,
        "last_detection": recent.timestamp.isoformat() if recent else None,
        "active_tracks": len(detection_service.get_tracked_drones()),
    }
