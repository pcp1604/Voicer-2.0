@echo off
echo 🎵 AI Song Voice Converter - Installation Script
echo ================================================

REM Check if Node.js is installed
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Node.js is not installed. Please install Node.js (v16 or higher) first.
    echo    Visit: https://nodejs.org/
    pause
    exit /b 1
)

echo ✅ Node.js detected

REM Install backend dependencies
echo 📦 Installing backend dependencies...
npm install
if %errorlevel% neq 0 (
    echo ❌ Failed to install backend dependencies
    pause
    exit /b 1
)

REM Install frontend dependencies
echo 📦 Installing frontend dependencies...
cd client
npm install
if %errorlevel% neq 0 (
    echo ❌ Failed to install frontend dependencies
    pause
    exit /b 1
)
cd ..

REM Create necessary directories
echo 📁 Creating necessary directories...
if not exist "uploads\voices" mkdir uploads\voices
if not exist "uploads\songs" mkdir uploads\songs
if not exist "outputs" mkdir outputs

REM Copy environment file
if not exist ".env" (
    echo 📝 Creating environment file...
    copy env.example .env
    echo ⚠️  Please edit .env file with your configuration
)

echo.
echo 🎉 Installation complete!
echo.
echo To start the application:
echo   npm run dev
echo.
echo This will start:
echo   - Backend server on http://localhost:5000
echo   - Frontend app on http://localhost:3000
echo.
echo Happy voice converting! 🎤🎵
pause
