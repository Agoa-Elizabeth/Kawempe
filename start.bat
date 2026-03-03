@echo off
echo ========================================
echo   Community Hub - Quick Start
echo ========================================
echo.

REM Check if backend is set up
if not exist "backend\venv" (
    echo Backend not set up. Running setup...
    cd backend
    call setup.bat
    cd ..
    echo.
)

REM Check if frontend dependencies are installed
if not exist "frontend\node_modules" (
    echo Installing frontend dependencies...
    cd frontend
    call npm install
    cd ..
    echo.
)

echo Starting Backend Server...
start cmd /k "cd backend && venv\Scripts\activate && python manage.py runserver"

timeout /t 3 /nobreak > nul

echo Starting Frontend Server...
start cmd /k "cd frontend && npm run dev"

echo.
echo ========================================
echo   Servers Starting...
echo ========================================
echo   Backend:  http://localhost:8000
echo   Frontend: http://localhost:3000
echo   Swagger:  http://localhost:8000/swagger/
echo ========================================
echo.
echo Press any key to exit...
pause > nul
