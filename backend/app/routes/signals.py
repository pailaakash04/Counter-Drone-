"""
Signal analysis API endpoints.
"""
from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.database.database import get_db
from app.models.signal import SignalData
from app.services.signal_analysis import SignalAnalysisService
from typing import Dict, Any

router = APIRouter(prefix="/api/signals", tags=["signals"])
signal_service = SignalAnalysisService()


@router.post("/analyze")
async def analyze_signal(data: Dict[str, Any], db: Session = Depends(get_db)):
    """
    Analyze RF signal and calculate metrics.
    """
    frequency = data.get("frequency", 2.4e9)
    signal_power = data.get("signal_power", -50.0)
    noise_floor = data.get("noise_floor", -120.0)
    bandwidth = data.get("bandwidth", 1e6)
    
    # Calculate metrics
    metrics = signal_service.calculate_signal_metrics(signal_power, noise_floor)
    
    # Store in database
    signal_rec = SignalData(
        frequency=frequency,
        power=signal_power,
        rssi=signal_power,
        snr=metrics["snr"],
        noise_floor=noise_floor,
        bandwidth=bandwidth,
        drone_id=data.get("drone_id", "UNKNOWN"),
    )
    db.add(signal_rec)
    db.commit()
    
    return {
        "status": "analyzed",
        "metrics": metrics,
        "signal_id": signal_rec.id,
    }


@router.get("/fft")
async def get_fft_data(frequency: float = 2.4e9, bandwidth: float = 1e6):
    """
    Get FFT spectrum data for visualization.
    """
    fft_data = signal_service.generate_fft_data(frequency, bandwidth)
    return fft_data


@router.get("/spectrogram")
async def get_spectrogram(frequency: float = 2.4e9, duration: float = 10.0):
    """
    Get spectrogram/waterfall plot data.
    """
    spec_data = signal_service.generate_spectrogram(frequency, duration)
    return spec_data


@router.get("/history")
async def get_signal_history(limit: int = 100, db: Session = Depends(get_db)):
    """
    Get signal analysis history.
    """
    signals = (
        db.query(SignalData)
        .order_by(SignalData.timestamp.desc())
        .limit(limit)
        .all()
    )
    
    return {
        "count": len(signals),
        "signals": [
            {
                "id": s.id,
                "timestamp": s.timestamp.isoformat(),
                "frequency": s.frequency,
                "power": s.power,
                "snr": s.snr,
                "bandwidth": s.bandwidth,
            }
            for s in signals
        ]
    }
