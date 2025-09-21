#!/bin/bash

# Saathi AI - Quick Deployment Script
echo "🚀 Starting Saathi AI Deployment..."

# Build the application
echo "📦 Building Next.js application..."
npm run build

if [ $? -eq 0 ]; then
    echo "✅ Build successful!"
    
    # Create deployment package
    echo "📁 Creating deployment package..."
    
    # Create deployment folder
    mkdir -p deployment
    
    # Copy built files
    cp -r .next deployment/
    cp -r public deployment/
    cp package.json deployment/
    cp package-lock.json deployment/
    cp next.config.js deployment/
    cp .env.example deployment/
    
    # Create README for deployment
    cat > deployment/DEPLOYMENT.md << EOF
# Saathi AI - Mental Wellness Platform

## Quick Start
1. Install dependencies: \`npm install\`
2. Copy \`.env.example\` to \`.env.local\` and configure
3. Start the application: \`npm start\`

## Features
- 🤖 AI Chat Companion with mood detection
- 🎮 Wellness Games (Tic-Tac-Toe, Ludo, Quiz)
- 🧘 Guided Meditation Sessions
- 💪 Interactive Workouts
- 📊 Progress Tracking & Achievements
- 🔔 Gentle Wellness Reminders

## Backend Integration
- Configure NEXT_PUBLIC_API_BASE_URL in .env.local
- Backend should be running on configured URL
- Falls back to mock data when backend unavailable

## Tech Stack
- Next.js 15 with TypeScript
- Tailwind CSS for styling
- Framer Motion for animations
- Axios for API calls
- Lottie for avatars
- React Konva for games

Built for Google Cloud AI Hackathon 2024
EOF

    echo "✅ Deployment package created in 'deployment' folder"
    echo "🎯 Ready for submission!"
    
else
    echo "❌ Build failed! Check errors above."
    exit 1
fi