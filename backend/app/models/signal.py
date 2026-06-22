"""
Signal Data model for RF signal analysis.
"""
from datetime import datetime
from sqlalchemy import Column, Integer, Float, String, DateTime
from sqlalchemy.dialects.sqlite import JSON
from app.database.database import Base


class SignalData(Base):
    """
    Represents RF signal analysis data.
    Stores spectrogram, FFT, and signal quality metrics.
    """
    __tablename__ = "signal_data"

    id = Column(Integer, primary_key=True, index=True)
    timestamp = Column(DateTime, default=datetime.utcnow, index=True)
    
    # Signal identification
    frequency = Column(Float)
    frequency_start = Column(Float)
    frequency_end = Column(Float)
    
    # Signal metrics
    power = Column(Float)  # dBm
    rssi = Column(Float)  # dBm
    snr = Column(Float)  # dB
    noise_floor = Column(Float)  # dBm
    
    # Signal characteristics
    bandwidth = Column(Float)
    modulation = Column(String)  # FSK, PSK, QPSK, etc.
    
    # Spectral data
    fft_bins = Column(JSON)  # FFT magnitude data
    spectrogram_data = Column(JSON)  # Waterfall plot data
    
    # Tracking info
    drone_id = Column(String, index=True)
    
    created_at = Column(DateTime, default=datetime.utcnow)

    class Config:
        orm_mode = True
