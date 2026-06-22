"""
Signal analysis service for RF signal processing.
Handles FFT, spectral analysis, and signal quality metrics.
"""
from typing import Dict, Any, List
import numpy as np


class SignalAnalysisService:
    """
    Performs RF signal analysis including spectral analysis and metrics calculation.
    """
    
    def __init__(self):
        self.sample_rate = 1e6  # 1 MHz
        self.fft_size = 1024
    
    def calculate_signal_metrics(self, signal_power: float, noise_floor: float) -> Dict[str, Any]:
        """
        Calculate signal quality metrics.
        """
        snr = signal_power - noise_floor
        
        return {
            "rssi": signal_power,
            "snr": snr,
            "noise_floor": noise_floor,
            "signal_quality": self._assess_signal_quality(snr),
        }
    
    def generate_fft_data(self, frequency: float, bandwidth: float = 1e6) -> Dict[str, Any]:
        """
        Generate synthetic FFT data for visualization.
        """
        # Generate frequency bins
        frequencies = np.linspace(frequency - bandwidth/2, frequency + bandwidth/2, self.fft_size)
        
        # Generate magnitude spectrum (Gaussian-like signal)
        magnitude = np.zeros(self.fft_size)
        center_bin = self.fft_size // 2
        std_dev = self.fft_size // 10
        
        for i in range(self.fft_size):
            magnitude[i] = np.exp(-((i - center_bin) ** 2) / (2 * std_dev ** 2))
        
        # Add noise
        noise = np.random.normal(0, 0.1, self.fft_size)
        magnitude = magnitude + noise
        magnitude = np.maximum(magnitude, 0)
        
        return {
            "frequencies": frequencies.tolist(),
            "magnitude": magnitude.tolist(),
            "bins": self.fft_size,
        }
    
    def generate_spectrogram(self, frequency: float, duration: float = 10.0) -> Dict[str, Any]:
        """
        Generate synthetic spectrogram data for waterfall plot.
        """
        time_bins = int(duration * 100)  # 100 Hz update rate
        freq_bins = 256
        
        spectrogram = np.zeros((time_bins, freq_bins))
        
        for t in range(time_bins):
            # Generate time-varying spectrum
            for f in range(freq_bins):
                # Gaussian signal that drifts slightly
                freq_offset = f - freq_bins // 2 + np.sin(t * 0.01) * 10
                spectrogram[t, f] = np.exp(-(freq_offset ** 2) / 100) * (1 + 0.1 * np.random.randn())
        
        return {
            "spectrogram": spectrogram.tolist(),
            "time_bins": time_bins,
            "freq_bins": freq_bins,
            "duration": duration,
        }
    
    def _assess_signal_quality(self, snr: float) -> str:
        """
        Assess signal quality based on SNR.
        """
        if snr > 20:
            return "EXCELLENT"
        elif snr > 10:
            return "GOOD"
        elif snr > 0:
            return "FAIR"
        else:
            return "POOR"
