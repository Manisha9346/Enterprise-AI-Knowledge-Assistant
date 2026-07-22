@echo off
echo =========================================================================
echo  AI Knowledge Assistant - Enterprise Intelligent Knowledge Platform
echo =========================================================================
echo.
echo Starting FastAPI Backend Server on http://127.0.0.1:8000 ...
start "FastAPI Backend" cmd /k "cd backend && python -m uvicorn app.main:app --reload --port 8000"

echo Starting Vite React Frontend Server on http://localhost:5173 ...
start "React Frontend" cmd /k "cd frontend && npm run dev"

echo.
echo =========================================================================
echo  Both services launched!
echo  Frontend URL: http://localhost:5173
echo  Backend Docs: http://127.0.0.1:8000/docs
echo =========================================================================
pause
