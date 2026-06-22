"""
Simulation control API endpoints.
"""
from fastapi import APIRouter, HTTPException
from app.services.simulation import SimulationService
from typing import Dict, Any
from pydantic import BaseModel

router = APIRouter(prefix="/api/simulation", tags=["simulation"])
simulation_service = SimulationService()


class DroneSpawn(BaseModel):
    drone_id: str
    x: float
    y: float
    z: float
    vx: float = 0.0
    vy: float = 0.0
    vz: float = 0.0
    frequency: float = 2.4e9


class DroneUpdate(BaseModel):
    x: float = None
    y: float = None
    z: float = None
    vx: float = None
    vy: float = None
    vz: float = None
    frequency: float = None


@router.post("/start")
async def start_simulation():
    """Start the drone simulation."""
    result = simulation_service.start_simulation()
    return result


@router.post("/stop")
async def stop_simulation():
    """Stop the drone simulation."""
    result = simulation_service.stop_simulation()
    return result


@router.post("/step")
async def step_simulation():
    """Execute one simulation step and return detection data."""
    result = simulation_service.step_simulation()
    return result


@router.post("/spawn")
async def spawn_drone(drone: DroneSpawn):
    """Spawn a new drone in the simulation."""
    result = simulation_service.spawn_drone(
        drone.drone_id,
        drone.x,
        drone.y,
        drone.z,
        drone.vx,
        drone.vy,
        drone.vz,
        drone.frequency,
    )
    return result


@router.put("/drone/{drone_id}")
async def update_drone(drone_id: str, update: DroneUpdate):
    """Update drone parameters."""
    update_dict = update.dict(exclude_none=True)
    result = simulation_service.update_drone(drone_id, **update_dict)
    return result


@router.get("/drones")
async def get_all_drones():
    """Get all active drones in simulation."""
    result = simulation_service.get_all_drones()
    return result


@router.get("/status")
async def get_simulation_status():
    """Get simulation status."""
    return {
        "running": simulation_service.simulation_running,
        "active_drones": len(simulation_service.drones),
        "time_step": simulation_service.time_step,
    }
