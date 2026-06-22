# Development Guide

## Project Architecture

### Backend Architecture

```
FastAPI Application
├── Database Layer (SQLAlchemy ORM)
│   ├── Detection Events
│   ├── Drone Tracking
│   ├── Signal Data
│   └── Antenna Measurements
├── Service Layer
│   ├── Simulation Service (Physics & RF modeling)
│   ├── Detection Service (Tracking & filtering)
│   └── Signal Analysis Service (FFT, metrics)
├── Route Layer (RESTful API)
│   ├── /api/detection - Detection endpoints
│   ├── /api/simulation - Simulation control
│   ├── /api/signals - Signal analysis
│   ├── /api/antenna - Antenna array
│   └── /api/system - System status
└── WebSocket Server
    └── Real-time data streaming
```

### Frontend Architecture

```
React Application
├── Pages (Main components for each section)
│   ├── Dashboard
│   ├── RFDetection
│   ├── DirectionFinding
│   ├── AirspaceVisualization
│   ├── Tracking
│   ├── SignalAnalysis
│   ├── AntennaArray
│   ├── Telemetry
│   ├── SystemHealth
│   └── EventLogs
├── Components (Reusable UI)
│   ├── Header
│   ├── Sidebar
│   ├── DirectionFindingPanel
│   ├── AntennaArrayPanel
│   └── EventLog
├── Services
│   ├── API Service (REST calls)
│   └── WebSocket Service (Real-time)
├── State Management (Zustand)
│   └── Dashboard Store
├── Utilities
│   ├── Formatting functions
│   ├── Calculation functions
│   └── Color/status helpers
└── Styles
    ├── Global CSS
    ├── Tailwind config
    └── Theme colors
```

## Development Workflow

### Backend Development

1. **Adding a new endpoint:**
   - Create model in `app/models/`
   - Add route in `app/routes/`
   - Add service logic in `app/services/`
   - Test with curl or Postman

2. **Database changes:**
   - Update models in `app/models/`
   - Delete `drone_system.db` to reset
   - Restart backend (tables auto-created)

3. **WebSocket development:**
   - Add message handler in `main.py`
   - Test with browser DevTools WebSocket

### Frontend Development

1. **Adding a new page:**
   - Create component in `src/pages/`
   - Add nav item in `Sidebar.tsx`
   - Map panel to page in `App.tsx`

2. **Adding a new component:**
   - Create in `src/components/`
   - Export from component index if needed
   - Use in pages

3. **State management:**
   - Add state to `src/context/store.ts`
   - Use `useDashboardStore()` hook

4. **API calls:**
   - Add method to `src/services/api.ts`
   - Use in components with try-catch
   - Update store with results

## Testing

### Backend Testing

```bash
# Test detection endpoint
curl -X POST http://localhost:8000/api/detection/report \
  -H "Content-Type: application/json" \
  -d '{
    "detected": true,
    "drone_id": "TEST",
    "frequency": 2.4e9,
    "azimuth": 45,
    "elevation": 30,
    "rssi": -50,
    "confidence": 0.95
  }'

# Test simulation
curl -X POST http://localhost:8000/api/simulation/start

# Check API docs
curl http://localhost:8000/docs
```

### Frontend Testing

```bash
# Run dev server with debug logging
VITE_LOG_LEVEL=debug npm run dev

# Browser DevTools
F12 -> Console (check for errors)
F12 -> Network (check API calls)
F12 -> Application -> WebSocket (check real-time)
```

## Debugging

### Backend Debug

```python
# Add logging
import logging
logger = logging.getLogger(__name__)
logger.info("Debug message")

# Print statements
print("Debug:", variable)

# Python debugger
import pdb; pdb.set_trace()
```

### Frontend Debug

```javascript
// Console logging
console.log('Debug:', data);
console.error('Error:', error);

// Browser breakpoints
// F12 -> Sources -> set breakpoint -> trigger action

// React DevTools
// Install React DevTools extension
```

## Performance Optimization

### Backend

- Use database indexing (already done on `drone_id`, `timestamp`)
- Limit query results
- Use connection pooling
- Optimize simulation physics calculations

### Frontend

- Memoize components with `React.memo()`
- Use `useCallback` for event handlers
- Implement virtual scrolling for long lists
- Optimize re-renders with Zustand selectors

## Code Style

### Python
- Follow PEP 8
- Use type hints
- Docstrings for functions
- 4-space indentation

### TypeScript
- Use strict mode (enabled)
- Type everything
- Use interfaces over types
- 2-space indentation

### CSS/Tailwind
- Use Tailwind utilities
- Custom CSS in globals.css
- Consistent naming convention
- Mobile-first responsive design

## Adding Features

### Example: New Signal Detection Mode

1. **Backend:**
   - Add model field if needed
   - Create detection logic in `DetectionService`
   - Add API endpoint in `routes/detection.py`

2. **Frontend:**
   - Create new page in `pages/`
   - Add visualization component
   - Update store if needed
   - Add navigation item

3. **WebSocket:**
   - If real-time needed, broadcast from backend
   - Subscribe in frontend component

## Common Issues & Solutions

### Issue: WebSocket connection fails
**Solution:**
- Check backend is running
- Verify firewall allows port 8000
- Check browser console for URL

### Issue: Frontend can't find API
**Solution:**
- Ensure backend running on 8000
- Check CORS configuration
- Update .env with correct API URL

### Issue: Database locked
**Solution:**
- Close all backend instances
- Delete drone_system.db
- Restart backend

### Issue: Port already in use
**Solution:**
- Kill process: `lsof -ti:8000 | xargs kill -9`
- Or change port in config

## Deployment

### Docker

Create `Dockerfile` for backend:
```dockerfile
FROM python:3.10-slim
WORKDIR /app
COPY backend /app
RUN pip install -r requirements.txt
CMD ["python", "main.py"]
```

Create `Dockerfile` for frontend:
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY frontend /app
RUN npm install && npm run build
CMD ["npm", "run", "preview"]
```

### Docker Compose

Create `docker-compose.yml`:
```yaml
version: '3'
services:
  backend:
    build: ./backend
    ports:
      - "8000:8000"
  frontend:
    build: ./frontend
    ports:
      - "3000:3000"
```

Run: `docker-compose up`

## Resources

- FastAPI: https://fastapi.tiangolo.com/
- React: https://react.dev/
- Three.js: https://threejs.org/
- Tailwind CSS: https://tailwindcss.com/
- TypeScript: https://www.typescriptlang.org/
- Zustand: https://github.com/pmndrs/zustand

## Contact & Support

For questions or issues, refer to the README and API documentation.

---

**Happy Coding!** 🚀
