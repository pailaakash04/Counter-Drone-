# Routes package
from .detection import router as detection_router
from .simulation import router as simulation_router
from .signals import router as signals_router
from .antenna import router as antenna_router
from .system import router as system_router

__all__ = [
    "detection_router",
    "simulation_router", 
    "signals_router",
    "antenna_router",
    "system_router",
]
