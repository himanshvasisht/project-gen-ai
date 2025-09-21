// Lottie animation helpers for mood-responsive interactions

export const lottieAnimations = {
  avatar: {
    happy: '/lottie/happy-avatar.json',
    sad: '/lottie/sad-avatar.json',
    neutral: '/lottie/neutral-avatar.json',
    anxious: '/lottie/anxious-avatar.json',
    excited: '/lottie/excited-avatar.json',
    talking: '/lottie/talking-avatar.json',
    listening: '/lottie/listening-avatar.json'
  },
  backgrounds: {
    calm: '/lottie/calm-bg.json',
    energetic: '/lottie/energetic-bg.json',
    peaceful: '/lottie/peaceful-bg.json'
  },
  reactions: {
    celebrate: '/lottie/celebrate.json',
    thinking: '/lottie/thinking.json',
    loading: '/lottie/loading.json',
    success: '/lottie/success.json'
  }
};

export const defaultLottieOptions = {
  loop: true,
  autoplay: true,
  rendererSettings: {
    preserveAspectRatio: 'xMidYMid slice'
  }
};

export const getMoodLottie = (mood: string, isActive: boolean = false) => {
  if (isActive && mood !== 'neutral') {
    return lottieAnimations.avatar.talking;
  }
  
  return lottieAnimations.avatar[mood as keyof typeof lottieAnimations.avatar] || 
         lottieAnimations.avatar.neutral;
};

// Particle configurations for different moods
export const particleConfigs = {
  happy: {
    particles: {
      number: { value: 50 },
      color: { value: ['#FFD700', '#FFA500', '#FF69B4'] },
      shape: { type: 'star' },
      size: { value: { min: 3, max: 8 } },
      move: {
        enable: true,
        speed: 2,
        direction: 'none',
        random: true,
        straight: false,
        outModes: { default: 'bounce' }
      }
    }
  },
  sad: {
    particles: {
      number: { value: 30 },
      color: { value: ['#4682B4', '#87CEEB'] },
      shape: { type: 'circle' },
      size: { value: { min: 2, max: 5 } },
      move: {
        enable: true,
        speed: 1,
        direction: 'bottom',
        random: false,
        straight: true,
        outModes: { default: 'out' }
      }
    }
  },
  anxious: {
    particles: {
      number: { value: 40 },
      color: { value: ['#FF6B6B', '#FFA07A'] },
      shape: { type: 'triangle' },
      size: { value: { min: 2, max: 6 } },
      move: {
        enable: true,
        speed: 3,
        direction: 'none',
        random: true,
        straight: false,
        outModes: { default: 'bounce' }
      }
    }
  },
  calm: {
    particles: {
      number: { value: 25 },
      color: { value: ['#98FB98', '#90EE90', '#00FF7F'] },
      shape: { type: 'circle' },
      size: { value: { min: 3, max: 7 } },
      move: {
        enable: true,
        speed: 1.5,
        direction: 'none',
        random: true,
        straight: false,
        outModes: { default: 'bounce' }
      }
    }
  }
};