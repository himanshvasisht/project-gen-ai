# 🤖 Saathi AI - Mental Wellness Companion

**Built for Google Cloud AI Hackathon 2024**

A comprehensive mental wellness platform designed specifically for Indian youth, featuring an empathetic AI companion, interactive games, meditation sessions, and professional support pathways.

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm or yarn
- (Optional) Backend API running

### Installation
```bash
# Clone and install
cd saathi-frontend
npm install

# Configure environment
cp .env.example .env.local
# Edit .env.local with your backend URL

# Start development server
npm run dev
# Open http://localhost:3000
```

### Production Build
```bash
npm run build
npm start
```

## ✨ Features

### 🤖 AI Companion Chat
- **Empathetic Conversations**: Culturally sensitive AI trained for Indian youth
- **Mood Detection**: Real-time emotion analysis from text and voice
- **Voice Support**: Speech-to-text and text-to-speech capabilities
- **Context Awareness**: Remembers conversation history and user preferences

### 🎮 Wellness Games
- **Tic-Tac-Toe**: User-favoring AI that builds confidence
- **Ludo Board**: Strategic thinking with gentle gameplay
- **Mental Health Quiz**: Educational content with positive reinforcement
- **Progress Tracking**: Gamified achievements and streaks

### 🧘 Guided Meditation
- **Breathing Exercises**: 4-7-8 technique with visual guidance
- **Mindfulness Sessions**: 5-20 minute guided practices
- **Sleep Preparation**: Evening wind-down routines
- **Progress Tracking**: Minutes meditated and streak counters

### 💪 Interactive Workouts
- **Morning Energy**: Gentle wake-up movements
- **Stress Relief**: Tension-releasing stretches
- **Confidence Building**: Empowering physical exercises
- **Quick Boosters**: 2-minute energy breaks

### 📊 Personal Dashboard
- **Mood Journey**: Visual mood tracking over time
- **Wellness Metrics**: Holistic progress overview
- **Achievement System**: Milestone celebrations
- **Personalized Insights**: AI-generated wellness tips

### 🔔 Smart Notifications
- **Gentle Reminders**: Non-intrusive wellness nudges
- **Cultural Sensitivity**: Hindi-English context awareness
- **Adaptive Timing**: Learns user preferences
- **Encouraging Messages**: Positive reinforcement system

## 🛠 Tech Stack

### Frontend
- **Next.js 15**: React framework with App Router
- **TypeScript**: Type-safe development
- **Tailwind CSS**: Utility-first styling
- **Framer Motion**: Smooth animations
- **Lottie React**: 2D avatar animations
- **React Konva**: Canvas-based game rendering

### Backend Integration
- **Axios**: HTTP client with error handling
- **Real-time APIs**: Chat, voice, games, meditation
- **Fallback System**: Mock data when backend unavailable
- **Error Recovery**: Graceful degradation

### UI/UX Design
- **Glass Morphism**: Modern elevated UI
- **Anime Aesthetics**: Clean 2D design language
- **Responsive Design**: Mobile-first approach
- **Accessibility**: WCAG 2.1 compliant
- **Cultural Design**: Indian color palettes and typography

## 🏗 Architecture

### Component Structure
```
src/
├── app/                    # Next.js 13+ App Router
│   ├── page.tsx           # Landing page
│   ├── chat/              # AI chat interface
│   ├── games/             # Wellness games
│   ├── meditation/        # Guided sessions
│   ├── workouts/          # Exercise routines
│   └── profile/           # User dashboard
├── components/            # Reusable UI components
│   ├── Avatar.tsx         # Mood-responsive avatar
│   ├── ChatBox.tsx        # Chat interface
│   ├── VoiceRecorder.tsx  # Audio capture
│   ├── TicTacToeGame.tsx  # Game logic
│   ├── LudoBoard.tsx      # Board game
│   ├── MeditationPlayer.tsx # Guided sessions
│   ├── WorkoutPlayer.tsx  # Exercise routines
│   └── NotificationSystem.tsx # Wellness reminders
└── utils/
    ├── api.ts             # Backend integration
    ├── animations.ts      # Motion utilities
    ├── gameLogic.ts       # Game algorithms
    └── lottieHelper.ts    # Avatar animations
```

### API Integration
```typescript
// Real backend endpoints
const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL;

// Chat API
POST /api/chat/send
GET  /api/chat/history
POST /api/chat/analyze-mood

// Voice API  
POST /api/voice/process
POST /api/voice/tts

// Games API
POST /api/games/start
POST /api/games/move
GET  /api/games/{id}/state

// User API
GET  /api/users/{id}/profile
POST /api/users/{id}/mood
GET  /api/users/{id}/stats
```

## 🎨 Design Philosophy

### Mental Wellness First
- **Non-judgmental**: No negative feedback or criticism
- **Encouraging**: Positive reinforcement throughout
- **Culturally Aware**: Indian context and sensitivities
- **Privacy Focused**: Confidential and secure interactions

### User Experience
- **Intuitive Navigation**: Clear, simple interface
- **Gentle Interactions**: Smooth animations and transitions
- **Immediate Feedback**: Real-time responses and acknowledgments
- **Progressive Disclosure**: Information revealed gradually

### Accessibility
- **Screen Reader Support**: Semantic HTML and ARIA labels
- **Keyboard Navigation**: Full keyboard accessibility
- **High Contrast**: Readable color combinations
- **Responsive Text**: Scalable font sizes

## 🚀 Deployment

### Environment Variables
```bash
# Required
NEXT_PUBLIC_API_BASE_URL=https://your-backend.com/api

# Optional
NEXT_PUBLIC_VERTEX_AI_PROJECT_ID=your-project-id
NEXT_PUBLIC_AUTH_ENABLED=false
NEXT_PUBLIC_VOICE_ENABLED=true
```

### Build Commands
```bash
# Development
npm run dev

# Production build
npm run build
npm start

# Static export
npm run build
npm run export
```

### Deployment Options
- **Vercel**: Recommended for Next.js
- **Google Cloud Run**: Containerized deployment
- **Firebase Hosting**: Static hosting option
- **Netlify**: JAMstack deployment

## 🔒 Privacy & Security

### Data Protection
- **End-to-end Encryption**: Secure communication
- **Local Storage**: Minimal data persistence
- **Anonymized Analytics**: Privacy-preserving metrics
- **GDPR Compliant**: European privacy standards

### Mental Health Ethics
- **Professional Referrals**: Clear escalation pathways
- **Crisis Detection**: Identification of urgent needs
- **Confidentiality**: Safe space for expression
- **Cultural Sensitivity**: Respectful of Indian values

## 🤝 Contributing

### Development Setup
```bash
git clone <repository>
cd saathi-frontend
npm install
npm run dev
```

### Code Standards
- **TypeScript**: Strict type checking
- **ESLint**: Code quality enforcement
- **Prettier**: Consistent formatting
- **Husky**: Pre-commit hooks

## 📈 Future Roadmap

### Immediate (Phase 1)
- [ ] Real-time notifications
- [ ] Advanced mood analytics
- [ ] Group meditation sessions
- [ ] Professional therapist chat

### Medium-term (Phase 2)
- [ ] Mobile app (React Native)
- [ ] Offline mode support
- [ ] Multi-language support
- [ ] AI-generated content

### Long-term (Phase 3)
- [ ] Community features
- [ ] Peer support groups
- [ ] Integration with wearables
- [ ] Advanced AI models

## 📞 Support

### Technical Issues
- Check console for error messages
- Verify backend API connectivity
- Review environment configuration
- Test with mock data mode

### Mental Health Resources
- **National Helpline**: 1800-599-0019
- **Crisis Support**: Emergency services
- **Professional Help**: Qualified therapists
- **Community**: Peer support groups

---

**Built with ❤️ for mental wellness**

*This project aims to support youth mental health through technology while maintaining cultural sensitivity and professional ethical standards.*