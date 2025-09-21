@echo off
echo 🚀 Starting Saathi AI Deployment...

REM Build the application
echo 📦 Building Next.js application...
call npm run build

if %errorlevel% equ 0 (
    echo ✅ Build successful!
    
    REM Create deployment package
    echo 📁 Creating deployment package...
    
    REM Create deployment folder
    if not exist deployment mkdir deployment
    
    REM Copy built files
    xcopy /E /I .next deployment\.next
    xcopy /E /I public deployment\public
    copy package.json deployment\
    copy package-lock.json deployment\
    copy next.config.js deployment\
    copy .env.example deployment\
    
    REM Create README for deployment
    echo # Saathi AI - Mental Wellness Platform > deployment\DEPLOYMENT.md
    echo. >> deployment\DEPLOYMENT.md
    echo ## Quick Start >> deployment\DEPLOYMENT.md
    echo 1. Install dependencies: `npm install` >> deployment\DEPLOYMENT.md
    echo 2. Copy `.env.example` to `.env.local` and configure >> deployment\DEPLOYMENT.md
    echo 3. Start the application: `npm start` >> deployment\DEPLOYMENT.md
    echo. >> deployment\DEPLOYMENT.md
    echo ## Features >> deployment\DEPLOYMENT.md
    echo - 🤖 AI Chat Companion with mood detection >> deployment\DEPLOYMENT.md
    echo - 🎮 Wellness Games (Tic-Tac-Toe, Ludo, Quiz) >> deployment\DEPLOYMENT.md
    echo - 🧘 Guided Meditation Sessions >> deployment\DEPLOYMENT.md
    echo - 💪 Interactive Workouts >> deployment\DEPLOYMENT.md
    echo - 📊 Progress Tracking & Achievements >> deployment\DEPLOYMENT.md
    echo - 🔔 Gentle Wellness Reminders >> deployment\DEPLOYMENT.md
    echo. >> deployment\DEPLOYMENT.md
    echo Built for Google Cloud AI Hackathon 2024 >> deployment\DEPLOYMENT.md
    
    echo ✅ Deployment package created in 'deployment' folder
    echo 🎯 Ready for submission!
    
) else (
    echo ❌ Build failed! Check errors above.
    exit /b 1
)

pause