'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Lottie from 'lottie-react';
import { getMoodLottie, defaultLottieOptions } from '@/utils/lottieHelper';
import { getMoodAnimation, moodColors } from '@/utils/animations';

interface AvatarProps {
  mood: 'happy' | 'sad' | 'neutral' | 'anxious' | 'excited' | 'calm';
  isActive?: boolean;
  isTalking?: boolean;
  isListening?: boolean;
  size?: 'small' | 'medium' | 'large';
  showMoodIndicator?: boolean;
  onAvatarClick?: () => void;
}

const Avatar: React.FC<AvatarProps> = ({
  mood = 'neutral',
  isActive = false,
  isTalking = false,
  isListening = false,
  size = 'medium',
  showMoodIndicator = true,
  onAvatarClick
}) => {
  const [animationData, setAnimationData] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);

  const sizeClasses = {
    small: 'w-24 h-24',
    medium: 'w-48 h-48',
    large: 'w-64 h-64'
  };

  // Simulate loading animation data (in real app, you'd load from public/lottie/)
  useEffect(() => {
    const loadAnimation = async () => {
      setIsLoading(true);
      // Simulate loading time
      await new Promise(resolve => setTimeout(resolve, 500));
      
      // In a real app, you'd load the actual Lottie JSON file
      // For now, we'll use a placeholder
      setAnimationData({
        // Placeholder animation data
        v: "5.5.7",
        fr: 29.9700012207031,
        ip: 0,
        op: 180.000007324219,
        w: 500,
        h: 500,
        nm: "Avatar Animation",
        ddd: 0,
        assets: [],
        layers: [{
          ddd: 0,
          ind: 1,
          ty: 4,
          nm: "Avatar",
          sr: 1,
          ks: {
            o: { a: 0, k: 100 },
            r: { a: 0, k: 0 },
            p: { a: 0, k: [250, 250, 0] },
            a: { a: 0, k: [0, 0, 0] },
            s: { a: 0, k: [100, 100, 100] }
          },
          ao: 0,
          shapes: [{
            ty: "gr",
            it: [{
              ty: "el",
              p: { a: 0, k: [0, 0] },
              s: { a: 0, k: [200, 200] }
            }, {
              ty: "fl",
              c: { a: 0, k: [0.5, 0.7, 1, 1] }
            }]
          }],
          ip: 0,
          op: 180.000007324219,
          st: 0,
          bm: 0
        }]
      });
      setIsLoading(false);
    };

    loadAnimation();
  }, [mood, isTalking, isListening]);

  const currentMoodAnimation = getMoodAnimation(mood);

  return (
    <div className={`avatar-container ${sizeClasses[size]} relative cursor-pointer`} onClick={onAvatarClick}>
      <AnimatePresence>
        {isLoading ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex items-center justify-center w-full h-full"
          >
            <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-primary-500"></div>
          </motion.div>
        ) : (
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{
              scale: 1,
              opacity: 1,
              ...currentMoodAnimation
            }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{
              type: "spring",
              stiffness: 260,
              damping: 20,
              repeat: Infinity,
              repeatType: "reverse",
              duration: 2
            }}
            className="w-full h-full relative"
          >
            {/* Avatar Circle with Gradient */}
            <div 
              className="w-full h-full rounded-full flex items-center justify-center shadow-2xl"
              style={{
                background: `linear-gradient(135deg, ${moodColors[mood]}, ${moodColors[mood]}99)`
              }}
            >
              {/* Simple Avatar Face */}
              <div className="text-6xl">
                {mood === 'happy' && '😊'}
                {mood === 'sad' && '😢'}
                {mood === 'neutral' && '😐'}
                {mood === 'anxious' && '😰'}
                {mood === 'excited' && '🤩'}
                {mood === 'calm' && '😌'}
              </div>
              
              {/* Talking Animation Overlay */}
              {isTalking && (
                <motion.div
                  animate={{
                    scale: [1, 1.1, 1],
                    opacity: [0.5, 1, 0.5]
                  }}
                  transition={{
                    duration: 0.8,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                  className="absolute inset-0 rounded-full border-4 border-white/30"
                />
              )}
              
              {/* Listening Animation */}
              {isListening && (
                <motion.div
                  animate={{
                    scale: [1, 1.2, 1],
                    rotate: [0, 5, -5, 0]
                  }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                  className="absolute inset-0 rounded-full border-2 border-white/50"
                />
              )}
            </div>

            {/* Mood Indicator */}
            {showMoodIndicator && (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className={`mood-indicator`}
                style={{ backgroundColor: moodColors[mood] }}
              />
            )}

            {/* Active Pulse */}
            {isActive && (
              <motion.div
                animate={{
                  scale: [1, 1.3, 1],
                  opacity: [0.3, 0.8, 0.3]
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="absolute inset-0 rounded-full border-4 border-white/40 pointer-events-none"
              />
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Mood Text */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="absolute -bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <span className="text-sm font-medium capitalize text-gray-700 bg-white/80 px-3 py-1 rounded-full shadow-lg">
          {mood}
        </span>
      </motion.div>
    </div>
  );
};

export default Avatar;