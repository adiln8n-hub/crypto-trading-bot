@echo off
echo ============================================
echo Crypto Trading Bot - Server Setup
echo ============================================
echo.

echo Installing server dependencies...
cd /d "%~dp0server"
call npm install

if %ERRORLEVEL% NEQ 0 (
    echo.
    echo ERROR: npm install failed!
    echo Make sure Node.js is installed and restart your terminal.
    pause
    exit /b 1
)

echo.
echo ============================================
echo Server dependencies installed successfully!
echo ============================================
echo.

echo Installing client dependencies...
cd /d "%~dp0client"
call npm install

if %ERRORLEVEL% NEQ 0 (
    echo.
    echo ERROR: npm install failed for client!
    pause
    exit /b 1
)

echo.
echo ============================================
echo Setup Complete!
echo ============================================
echo.
echo To start the application:
echo 1. Start MongoDB
echo 2. Run: npm run dev (in server folder)
echo 3. Run: npm run dev (in client folder)
echo.
pause
