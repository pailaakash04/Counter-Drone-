"""
Drone model for tracking simulated and detected drones.
"""
from datetime import datetime
from sqlalchemy import Column, Integer, Float, String, DateTime, Boolean
from app.database.database import Base


class Drone(Base):
    """
    Represents a drone being tracked.
    Used for simulation and real tracking data.
    """
    __tablename__ = "drones"

    id = Column(Integer, primary_key=True, index=True)
    drone_id = Column(String, unique=True, index=True)
    
    # Current position
    x = Column(Float, default=0.0)
    y = Column(Float, default=0.0)
    z = Column(Float, default=0.0)
    
    # Velocity
    vx = Column(Float, default=0.0)
    vy = Column(Float, default=0.0)
    vz = Column(Float, default=0.0)
    
    # RF characteristics
    frequency = Column(Float)  # Transmission frequency in Hz
    power = Column(Float)  # Transmission power in dBm
    
    # Status
    active = Column(Boolean, default=True)
    last_detected = Column(DateTime, default=datetime.utcnow)
    
    # Type information
    drone_type = Column(String, default="QUADCOPTER")  # QUADCOPTER, UAV, FIXED_WING
    model_name = Column(String, default="DJI Phantom 4")
    
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    class Config:
        orm_mode = True
