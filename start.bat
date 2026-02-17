@echo off
echo ========================================
echo   IntelliTrust - Quick Start Script
echo ========================================
echo.

echo [1/3] Checking MySQL connection...
mysql -u root -p -e "SELECT 'MySQL Connected!' as Status;"
if errorlevel 1 (
    echo ERROR: MySQL connection failed!
    echo Please ensure MySQL is running and credentials are correct.
    pause
    exit /b 1
)
echo MySQL OK!
echo.

echo [2/3] Starting Backend Server...
cd backend
start "IntelliTrust Backend" cmd /k "mvn spring-boot:run"
echo Backend starting... (This will open in a new window)
echo.

echo Waiting 30 seconds for backend to start...
timeout /t 30 /nobreak
echo.

echo [3/3] Starting Frontend Server...
cd ..\frontend
start "IntelliTrust Frontend" cmd /k "npm run dev"
echo Frontend starting... (This will open in a new window)
echo.

echo ========================================
echo   Setup Complete!
echo ========================================
echo.
echo Backend: http://localhost:8080
echo Frontend: http://localhost:5173
echo.
echo Press any key to open the browser...
pause > nul

start http://localhost:5173

echo.
echo To stop the servers:
echo - Close the backend and frontend command windows
echo - Or press Ctrl+C in each window
echo.
pause
