"""
Antenna array API endpoints.
"""
from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.database.database import get_db
from app.models.antenna import AntennaArray
from typing import Dict, Any

router = APIRouter(prefix="/api/antenna", tags=["antenna"])


@router.post("/record")
async def record_antenna_data(data: Dict[str, Any], db: Session = Depends(get_db)):
    """
    Record antenna measurement data.
    """
    antenna_record = AntennaArray(
        antenna_count=data.get("antenna_count", 4),
        antenna_spacing=data.get("antenna_spacing", 0.0625),
        antenna_a_phase=data.get("antenna_a_phase", 0.0),
        antenna_a_signal=data.get("antenna_a_signal", 0.0),
        antenna_a_delay=data.get("antenna_a_delay", 0.0),
        antenna_b_phase=data.get("antenna_b_phase", 0.0),
        antenna_b_signal=data.get("antenna_b_signal", 0.0),
        antenna_b_delay=data.get("antenna_b_delay", 0.0),
        antenna_c_phase=data.get("antenna_c_phase", 0.0),
        antenna_c_signal=data.get("antenna_c_signal", 0.0),
        antenna_c_delay=data.get("antenna_c_delay", 0.0),
        antenna_d_phase=data.get("antenna_d_phase", 0.0),
        antenna_d_signal=data.get("antenna_d_signal", 0.0),
        antenna_d_delay=data.get("antenna_d_delay", 0.0),
        azimuth=data.get("azimuth", 0.0),
        elevation=data.get("elevation", 0.0),
        antenna_data=data.get("antenna_data"),
    )
    
    db.add(antenna_record)
    db.commit()
    
    return {
        "status": "recorded",
        "antenna_id": antenna_record.id,
        "azimuth": antenna_record.azimuth,
        "elevation": antenna_record.elevation,
    }


@router.get("/latest")
async def get_latest_antenna(db: Session = Depends(get_db)):
    """Get latest antenna measurement."""
    latest = db.query(AntennaArray).order_by(AntennaArray.timestamp.desc()).first()
    
    if not latest:
        return {"status": "no_data"}
    
    return {
        "id": latest.id,
        "timestamp": latest.timestamp.isoformat(),
        "antenna_a": {
            "phase": latest.antenna_a_phase,
            "signal": latest.antenna_a_signal,
            "delay": latest.antenna_a_delay,
        },
        "antenna_b": {
            "phase": latest.antenna_b_phase,
            "signal": latest.antenna_b_signal,
            "delay": latest.antenna_b_delay,
        },
        "antenna_c": {
            "phase": latest.antenna_c_phase,
            "signal": latest.antenna_c_signal,
            "delay": latest.antenna_c_delay,
        },
        "antenna_d": {
            "phase": latest.antenna_d_phase,
            "signal": latest.antenna_d_signal,
            "delay": latest.antenna_d_delay,
        },
        "azimuth": latest.azimuth,
        "elevation": latest.elevation,
    }


@router.get("/history")
async def get_antenna_history(limit: int = 100, db: Session = Depends(get_db)):
    """Get antenna measurement history."""
    records = (
        db.query(AntennaArray)
        .order_by(AntennaArray.timestamp.desc())
        .limit(limit)
        .all()
    )
    
    return {
        "count": len(records),
        "records": [
            {
                "timestamp": r.timestamp.isoformat(),
                "azimuth": r.azimuth,
                "elevation": r.elevation,
                "antenna_a_signal": r.antenna_a_signal,
                "antenna_b_signal": r.antenna_b_signal,
                "antenna_c_signal": r.antenna_c_signal,
                "antenna_d_signal": r.antenna_d_signal,
            }
            for r in records
        ]
    }


@router.get("/configuration")
async def get_antenna_configuration():
    """Get antenna array configuration."""
    return {
        "antenna_count": 4,
        "antenna_spacing": 0.0625,  # meters at 2.4 GHz wavelength
        "type": "PHASED_ARRAY",
        "configuration": "SQUARE",
        "positions": [
            {"id": "A", "x": -0.03125, "y": -0.03125, "z": 0},
            {"id": "B", "x": 0.03125, "y": -0.03125, "z": 0},
            {"id": "C", "x": 0.03125, "y": 0.03125, "z": 0},
            {"id": "D", "x": -0.03125, "y": 0.03125, "z": 0},
        ]
    }
