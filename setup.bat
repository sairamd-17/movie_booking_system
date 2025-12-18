@echo off
echo ========================================
echo MovieBook - Setup Script
echo ========================================
echo.

echo [1/4] Installing Backend Dependencies...
cd backend
call npm install
if %errorlevel% neq 0 (
    echo ERROR: Backend installation failed!
    pause
    exit /b 1
)
echo Backend dependencies installed successfully!
echo.

echo [2/4] Installing Frontend Dependencies...
cd ..\frontend
call npm install
if %errorlevel% neq 0 (
    echo ERROR: Frontend installation failed!
    pause
    exit /b 1
)
echo Frontend dependencies installed successfully!
echo.

echo [3/4] Setup Complete!
echo.
echo ========================================
echo Next Steps:
echo ========================================
echo 1. Configure backend/.env with your MongoDB URI
echo 2. Run 'npm run seed' in backend folder to add sample data
echo 3. Start backend: cd backend && npm run dev
echo 4. Start frontend: cd frontend && npm run dev
echo.
echo For detailed instructions, see QUICKSTART.md
echo ========================================
echo.

cd ..
pause
