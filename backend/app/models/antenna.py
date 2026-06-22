"""
Antenna Array model for multi-antenna RF system.
"""
from datetime import datetime
from sqlalchemy import Column, Integer, Float, String, DateTime
from sqlalchemy.dialects.sqlite import JSON
from app.database.database import Base


class AntennaArray(Base):
    """
    Represents antenna array configuration and measurement data.
    Supports 4-element phased array for direction finding.
    """
    __tablename__ = "antenna_array"

    id = Column(Integer, primary_key=True, index=True)
    timestamp = Column(DateTime, default=datetime.utcnow, index=True)
    
    # Antenna configuration
    antenna_count = Column(Integer, default=4)
    antenna_spacing = Column(Float, default=0.0625)  # meters (wavelength at 2.4GHz)
    
    # Antenna A (Reference)
    antenna_a_phase = Column(Float, default=0.0)
    antenna_a_signal = Column(Float, default=0.0)
    antenna_a_delay = Column(Float, default=0.0)
    
    # Antenna B
    antenna_b_phase = Column(Float, default=0.0)
    antenna_b_signal = Column(Float, default=0.0)
    antenna_b_delay = Column(Float, default=0.0)
    
    # Antenna C
    antenna_c_phase = Column(Float, default=0.0)
    antenna_c_signal = Column(Float, default=0.0)
    antenna_c_delay = Column(Float, default=0.0)
    
    # Antenna D
    antenna_d_phase = Column(Float, default=0.0)
    antenna_d_signal = Column(Float, default=0.0)
    antenna_d_delay = Column(Float, default=0.0)
    
    # Direction Finding results
    azimuth = Column(Float, default=0.0)
    elevation = Column(Float, default=0.0)
    
    # All antenna data in JSON for flexibility
    antenna_data = Column(JSON)

    class Config:
        orm_mode = True
