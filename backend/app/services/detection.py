"""
Detection service for RF signal detection and tracking.
"""
from typing import Dict, Any, List
import numpy as np
import math


class DetectionService:
    """
    Handles RF detection, tracking, and signal processing.
    """
    
    def __init__(self):
        self.tracked_drones = {}
        self.detection_history = {}
        self.detection_threshold = -80  # dBm
    
    def process_detection(self, detection_data: Dict[str, Any]) -> Dict[str, Any]:
        """
        Process incoming detection data from MATLAB, GNU Radio, etc.
        """
        drone_id = detection_data.get("drone_id", f"DRONE_{len(self.tracked_drones)}")
        
        # Update tracking
        if drone_id not in self.tracked_drones:
            self.tracked_drones[drone_id] = {
                "first_detection": detection_data.get("timestamp"),
                "last_detection": detection_data.get("timestamp"),
                "detections_count": 0,
                "last_position": None,
                "prediction": None,
            }
        
        tracker = self.tracked_drones[drone_id]
        tracker["last_detection"] = detection_data.get("timestamp")
        tracker["detections_count"] += 1
        
        # Predict next position (simple linear prediction)
        current_pos = np.array([
            detection_data.get("x", 0),
            detection_data.get("y", 0),
            detection_data.get("z", 0),
        ])
        
        if tracker["last_position"] is not None:
            velocity = current_pos - tracker["last_position"]
            predicted_pos = current_pos + velocity
            tracker["prediction"] = {
                "x": float(predicted_pos[0]),
                "y": float(predicted_pos[1]),
                "z": float(predicted_pos[2]),
            }
        
        tracker["last_position"] = current_pos
        
        return {
            "status": "detection_processed",
            "drone_id": drone_id,
            "tracking_data": tracker,
            "detection_count": tracker["detections_count"],
        }
    
    def get_tracked_drones(self) -> List[Dict[str, Any]]:
        """Get all currently tracked drones."""
        return list(self.tracked_drones.values())
    
    def get_detection_history(self, drone_id: str, limit: int = 100) -> List[Dict[str, Any]]:
        """Get detection history for a drone."""
        if drone_id not in self.detection_history:
            return []
        return self.detection_history[drone_id][-limit:]
    
    def clear_old_detections(self, timeout_seconds: int = 60):
        """Remove old detections to free memory."""
        # Implementation for cleanup
        pass
