"""
Detection Event model for RF detection records.
"""
from datetime import datetime
from sqlalchemy import Column, Integer, Float, String, DateTime, Boolean
from sqlalchemy.dialects.sqlite import JSON
from app.database.database import Base


class DetectionEvent(Base):
    """
    Represents a drone detection event.
    Records RF detection, direction finding, and tracking data.
    """
    __tablename__ = "detection_events"

    id = Column(Integer, primary_key=True, index=True)
    timestamp = Column(DateTime, default=datetime.utcnow, index=True)
    
    # Detection data
    detected = Column(Boolean, default=False)
    confidence = Column(Float, default=0.0)
    drone_id = Column(String, index=True)
    
    # RF Signal data
    frequency = Column(Float)  # Hz
    bandwidth = Column(Float)
    rssi = Column(Float)  # dBm
    snr = Column(Float)  # dB
    noise_floor = Column(Float)  # dBm
    
    # Direction Finding
    azimuth = Column(Float)  # degrees
    elevation = Column(Float)  # degrees
    
    # Position data
    x_position = Column(Float, default=0.0)  # meters
    y_position = Column(Float, default=0.0)  # meters
    z_position = Column(Float, default=0.0)  # meters
    
    # Velocity data
    vx = Column(Float, default=0.0)  # m/s
    vy = Column(Float, default=0.0)  # m/s
    vz = Column(Float, default=0.0)  # m/s
    
    # Antenna data
    antenna_phases = Column(JSON)  # JSON array of phase data per antenna
    antenna_signals = Column(JSON)  # JSON array of signal strength per antenna
    
    # Source data
    source = Column(String, default="MATLAB")  # MATLAB, GNU Radio, SDR, Simulation
    system_status = Column(String, default="ONLINE")  # ONLINE, OFFLINE, WARNING
    
    class Config:
        orm_mode = True
