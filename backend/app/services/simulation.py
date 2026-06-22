"""
Simulation service for generating synthetic RF detection data.
Simulates drone movement and RF signal characteristics.
"""
import numpy as np
from datetime import datetime
from typing import Dict, Any, List
import math
import random


class SimulationService:
    """
    Generates realistic drone movement and RF signal simulation.
    """
    
    def __init__(self):
        self.simulation_running = False
        self.drones = {}
        self.time_step = 0.1  # seconds
        self.ground_station = np.array([0.0, 0.0, 0.0])  # meters
        
        # Antenna array position (4 elements in a square)
        self.antenna_spacing = 0.0625  # wavelength at 2.4GHz
        self.antenna_positions = np.array([
            [-self.antenna_spacing/2, -self.antenna_spacing/2, 0],
            [self.antenna_spacing/2, -self.antenna_spacing/2, 0],
            [self.antenna_spacing/2, self.antenna_spacing/2, 0],
            [-self.antenna_spacing/2, self.antenna_spacing/2, 0],
        ])
    
    def start_simulation(self):
        """Start the simulation."""
        self.simulation_running = True
        return {"status": "simulation_started"}
    
    def stop_simulation(self):
        """Stop the simulation."""
        self.simulation_running = False
        return {"status": "simulation_stopped"}
    
    def spawn_drone(self, drone_id: str, x: float, y: float, z: float, 
                   vx: float, vy: float, vz: float, frequency: float) -> Dict[str, Any]:
        """Spawn a new simulated drone."""
        self.drones[drone_id] = {
            "position": np.array([x, y, z], dtype=float),
            "velocity": np.array([vx, vy, vz], dtype=float),
            "frequency": frequency,
            "power": -20.0,  # dBm
            "active": True,
        }
        return {
            "status": "drone_spawned",
            "drone_id": drone_id,
            "position": {"x": x, "y": y, "z": z}
        }
    
    def update_drone(self, drone_id: str, **kwargs) -> Dict[str, Any]:
        """Update drone parameters."""
        if drone_id not in self.drones:
            return {"status": "drone_not_found"}
        
        drone = self.drones[drone_id]
        if "x" in kwargs and "y" in kwargs and "z" in kwargs:
            drone["position"] = np.array([kwargs["x"], kwargs["y"], kwargs["z"]], dtype=float)
        if "vx" in kwargs and "vy" in kwargs and "vz" in kwargs:
            drone["velocity"] = np.array([kwargs["vx"], kwargs["vy"], kwargs["vz"]], dtype=float)
        if "frequency" in kwargs:
            drone["frequency"] = kwargs["frequency"]
        
        return {"status": "drone_updated", "drone_id": drone_id}
    
    def step_simulation(self) -> Dict[str, Any]:
        """
        Execute one simulation step.
        Returns updated drone positions and RF detection data.
        """
        if not self.simulation_running:
            return {"status": "simulation_not_running"}
        
        detection_data = []
        
        for drone_id, drone in self.drones.items():
            # Update position
            drone["position"] += drone["velocity"] * self.time_step
            
            # Calculate distance to ground station
            distance = np.linalg.norm(drone["position"] - self.ground_station)
            
            # Calculate azimuth and elevation
            rel_pos = drone["position"] - self.ground_station
            azimuth = math.degrees(math.atan2(rel_pos[0], rel_pos[1])) % 360
            elevation = math.degrees(math.atan2(rel_pos[2], math.sqrt(rel_pos[0]**2 + rel_pos[1]**2)))
            
            # Calculate RSSI (simplified path loss model)
            # RSSI = TX_Power - Path_Loss
            path_loss = 20 * math.log10(distance) + 20 * math.log10(drone["frequency"] / 1e9) + 32.45
            rssi = drone["power"] - path_loss
            
            # Calculate SNR
            snr = rssi + 90  # Simplified SNR calculation
            
            # Calculate antenna phase differences
            phase_diffs = self._calculate_antenna_phases(rel_pos, drone["frequency"])
            
            detection_data.append({
                "drone_id": drone_id,
                "detected": True,
                "confidence": 0.95 + random.uniform(-0.05, 0.05),
                "frequency": drone["frequency"],
                "azimuth": azimuth,
                "elevation": elevation,
                "distance": distance,
                "x": float(drone["position"][0]),
                "y": float(drone["position"][1]),
                "z": float(drone["position"][2]),
                "vx": float(drone["velocity"][0]),
                "vy": float(drone["velocity"][1]),
                "vz": float(drone["velocity"][2]),
                "rssi": rssi,
                "snr": snr,
                "antenna_phases": phase_diffs,
            })
        
        return {
            "status": "simulation_stepped",
            "detections": detection_data,
            "timestamp": datetime.utcnow().isoformat(),
        }
    
    def _calculate_antenna_phases(self, relative_position: np.ndarray, frequency: float) -> List[float]:
        """
        Calculate phase differences at each antenna.
        Used for direction finding.
        """
        wavelength = 3e8 / frequency
        phases = []
        
        for antenna_pos in self.antenna_positions:
            # Calculate delay to this antenna
            signal_dir = relative_position / np.linalg.norm(relative_position)
            delay = -np.dot(antenna_pos, signal_dir) / 3e8
            
            # Convert delay to phase
            phase = (delay * frequency * 2 * math.pi) % (2 * math.pi)
            phases.append(phase)
        
        return phases
    
    def get_all_drones(self) -> Dict[str, Any]:
        """Get all active drones."""
        drones_info = []
        for drone_id, drone in self.drones.items():
            drones_info.append({
                "drone_id": drone_id,
                "position": {
                    "x": float(drone["position"][0]),
                    "y": float(drone["position"][1]),
                    "z": float(drone["position"][2]),
                },
                "velocity": {
                    "x": float(drone["velocity"][0]),
                    "y": float(drone["velocity"][1]),
                    "z": float(drone["velocity"][2]),
                },
                "frequency": drone["frequency"],
                "active": drone["active"],
            })
        return {"drones": drones_info}
