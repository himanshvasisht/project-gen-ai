// Animation utility functions for enhanced UI
export const fadeInAnimation = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -20 },
  transition: { duration: 0.3 }
};

// Fade in animation
export const fadeIn = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  animate: { 
    opacity: 1, 
    y: 0,
    transition: { 
      duration: 0.6, 
      delay,
      ease: "easeOut"
    }
  }
});

// Slide in animation
export const slideIn = (direction: 'left' | 'right' | 'up' | 'down' = 'up', delay = 0) => {
  const directions = {
    left: { x: -100, y: 0 },
    right: { x: 100, y: 0 },
    up: { x: 0, y: 50 },
    down: { x: 0, y: -50 }
  };

  return {
    initial: { 
      opacity: 0, 
      ...directions[direction]
    },
    animate: { 
      opacity: 1, 
      x: 0, 
      y: 0,
      transition: { 
        duration: 0.8, 
        delay,
        ease: "easeOut"
      }
    }
  };
};

// Scale in animation
export const scaleIn = (delay = 0) => ({
  initial: { opacity: 0, scale: 0.8 },
  animate: { 
    opacity: 1, 
    scale: 1,
    transition: { 
      duration: 0.5, 
      delay,
      ease: "easeOut"
    }
  }
});

export const scaleAnimation = {
  initial: { scale: 0.8, opacity: 0 },
  animate: { scale: 1, opacity: 1 },
  exit: { scale: 0.8, opacity: 0 },
  transition: { duration: 0.2 }
};

export const slideUpAnimation = {
  initial: { y: 50, opacity: 0 },
  animate: { y: 0, opacity: 1 },
  exit: { y: -50, opacity: 0 },
  transition: { duration: 0.4, ease: "easeOut" }
};

export const staggerContainer = {
  initial: {},
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

export const moodColors = {
  happy: '#fbbf24',
  sad: '#60a5fa', 
  neutral: '#94a3b8',
  anxious: '#f87171',
  stressed: '#fb7185',
  calm: '#34d399',
  excited: '#a78bfa'
};

export const getMoodAnimation = (mood: string) => {
  const animations = {
    happy: { rotate: [0, 5, -5, 0], scale: [1, 1.1, 1] },
    sad: { y: [0, 10, 0], opacity: [1, 0.8, 1] },
    anxious: { x: [-2, 2, -2, 0], scale: [1, 0.98, 1] },
    excited: { rotate: [0, 10, -10, 0], scale: [1, 1.2, 1] },
    default: { scale: [1, 1.05, 1] }
  };
  
  return animations[mood as keyof typeof animations] || animations.default;
};