'use client';

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { 
  ArrowLeftIcon,
  PlayIcon,
  PauseIcon,
  SpeakerWaveIcon,
  HeartIcon,
  ClockIcon
} from '@heroicons/react/24/outline';
import MeditationPlayer from '@/components/MeditationPlayer';
import { fadeIn, slideIn } from '@/utils/animations';

interface MeditationSessionProps {
  id: string;
  title: string;
  description: string;
  duration: number;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  type: 'breathing' | 'mindfulness' | 'gratitude' | 'sleep';
  audioUrl?: string;
  benefits: string[];
}

const MeditationCard = ({ session, onStart, isActive }: {
  session: MeditationSessionProps;
  onStart: () => void;
  isActive: boolean;
}) => {
  const typeColors = {
    breathing: 'from-blue-100 to-blue-200 text-blue-700',
    mindfulness: 'from-green-100 to-green-200 text-green-700',
    gratitude: 'from-yellow-100 to-yellow-200 text-yellow-700',
    sleep: 'from-purple-100 to-purple-200 text-purple-700'
  };

  const difficultyColors = {
    Beginner: 'bg-green-100 text-green-700',
    Intermediate: 'bg-yellow-100 text-yellow-700',
    Advanced: 'bg-red-100 text-red-700'
  };

  return (
    <motion.div
      {...fadeIn()}
      whileHover={{ y: -4, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={`glass-card rounded-2xl p-6 cursor-pointer transition-all duration-300 ${
        isActive ? 'ring-2 ring-wellness-trust shadow-lg' : 'hover:shadow-md'
      }`}
      onClick={onStart}
    >
      <div className="flex items-start justify-between mb-4">
        <div className={`px-3 py-1 rounded-full text-sm font-medium bg-gradient-to-r ${typeColors[session.type]}`}>
          {session.type.charAt(0).toUpperCase() + session.type.slice(1)}
        </div>
        <div className="flex items-center space-x-2">
          <span className={`px-2 py-1 rounded-lg text-xs font-medium ${difficultyColors[session.difficulty]}`}>
            {session.difficulty}
          </span>
        </div>
      </div>
      
      <h3 className="text-xl font-bold text-gray-800 mb-2">{session.title}</h3>
      <p className="text-gray-600 text-sm mb-4 leading-relaxed">{session.description}</p>
      
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-1 text-gray-500">
          <ClockIcon className="h-4 w-4" />
          <span className="text-sm">{session.duration} min</span>
        </div>
        <div className="flex items-center space-x-1 text-gray-500">
          <SpeakerWaveIcon className="h-4 w-4" />
          <span className="text-sm">Guided</span>
        </div>
      </div>

      <div className="mb-4">
        <div className="text-sm font-medium text-gray-700 mb-2">Benefits:</div>
        <div className="flex flex-wrap gap-1">
          {session.benefits.slice(0, 3).map((benefit, index) => (
            <span
              key={index}
              className="px-2 py-1 bg-wellness-calm/20 text-wellness-trust text-xs rounded-lg"
            >
              {benefit}
            </span>
          ))}
        </div>
      </div>
      
      <motion.div
        whileHover={{ scale: 1.05 }}
        className="flex items-center justify-center space-x-2 text-wellness-trust font-medium py-2"
      >
        <PlayIcon className="h-5 w-5" />
        <span>Start Session</span>
      </motion.div>
    </motion.div>
  );
};

const QuickBreathingExercise = () => {
  const [isActive, setIsActive] = useState(false);
  const [phase, setPhase] = useState<'inhale' | 'hold' | 'exhale'>('inhale');
  const [count, setCount] = useState(4);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const startExercise = () => {
    setIsActive(true);
    setPhase('inhale');
    setCount(4);
    
    const phases = ['inhale', 'hold', 'exhale'] as const;
    let currentPhaseIndex = 0;
    let currentCount = 4;
    
    intervalRef.current = setInterval(() => {
      currentCount--;
      setCount(currentCount);
      
      if (currentCount === 0) {
        currentPhaseIndex = (currentPhaseIndex + 1) % phases.length;
        setPhase(phases[currentPhaseIndex]);
        currentCount = 4;
        setCount(4);
      }
    }, 1000);
  };

  const stopExercise = () => {
    setIsActive(false);
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  };

  useEffect(() => {
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, []);

  const phaseInstructions = {
    inhale: 'Breathe In',
    hold: 'Hold',
    exhale: 'Breathe Out'
  };

  return (
    <motion.div {...fadeIn()} className="glass-card rounded-2xl p-6 text-center">
      <h3 className="text-xl font-bold text-gray-800 mb-4">Quick Breathing Exercise</h3>
      
      <div className="relative w-32 h-32 mx-auto mb-6">
        <motion.div
          className="w-32 h-32 rounded-full bg-gradient-to-br from-wellness-calm to-wellness-trust"
          animate={{
            scale: isActive ? 
              (phase === 'inhale' ? [1, 1.3] : 
               phase === 'hold' ? 1.3 : 
               [1.3, 1]) : 1
          }}
          transition={{
            duration: isActive ? 4 : 0,
            ease: "easeInOut",
            repeat: isActive ? Infinity : 0
          }}
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-white font-bold">
            <div className="text-2xl">{count}</div>
            <div className="text-sm">{isActive ? phaseInstructions[phase] : 'Ready'}</div>
          </div>
        </div>
      </div>
      
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={isActive ? stopExercise : startExercise}
        className={`px-6 py-3 rounded-xl font-medium transition-colors ${
          isActive 
            ? 'bg-red-500 hover:bg-red-600 text-white' 
            : 'bg-wellness-trust hover:bg-wellness-trust/90 text-white'
        }`}
      >
        {isActive ? 'Stop' : 'Start'} Exercise
      </motion.button>
    </motion.div>
  );
};

export default function MeditationPage() {
  const [activeSession, setActiveSession] = useState<string | null>(null);
  const [meditationStats, setMeditationStats] = useState({
    totalMinutes: 0,
    sessionsCompleted: 0,
    currentStreak: 0
  });

  const meditationSessions: MeditationSessionProps[] = [
    {
      id: 'basic-breathing',
      title: 'Basic Breathing',
      description: 'Learn fundamental breathing techniques to center yourself and find calm.',
      duration: 5,
      difficulty: 'Beginner',
      type: 'breathing',
      benefits: ['Reduce anxiety', 'Improve focus', 'Lower stress']
    },
    {
      id: 'mindful-awareness',
      title: 'Mindful Awareness',
      description: 'Develop present-moment awareness and mindful observation skills.',
      duration: 10,
      difficulty: 'Beginner',
      type: 'mindfulness',
      benefits: ['Increase awareness', 'Reduce rumination', 'Build presence']
    },
    {
      id: 'gratitude-practice',
      title: 'Gratitude Practice',
      description: 'Cultivate appreciation and positive emotions through guided gratitude.',
      duration: 7,
      difficulty: 'Beginner',
      type: 'gratitude',
      benefits: ['Boost mood', 'Increase positivity', 'Build resilience']
    },
    {
      id: 'body-scan',
      title: 'Body Scan Relaxation',
      description: 'Progressive relaxation technique to release tension and stress.',
      duration: 15,
      difficulty: 'Intermediate',
      type: 'mindfulness',
      benefits: ['Release tension', 'Improve sleep', 'Body awareness']
    },
    {
      id: 'sleep-preparation',
      title: 'Sleep Preparation',
      description: 'Gentle meditation to prepare your mind and body for restful sleep.',
      duration: 12,
      difficulty: 'Beginner',
      type: 'sleep',
      benefits: ['Better sleep', 'Calm mind', 'Peaceful rest']
    },
    {
      id: 'advanced-mindfulness',
      title: 'Advanced Mindfulness',
      description: 'Deep mindfulness practice for experienced meditators.',
      duration: 20,
      difficulty: 'Advanced',
      type: 'mindfulness',
      benefits: ['Deep awareness', 'Mental clarity', 'Emotional balance']
    }
  ];

  useEffect(() => {
    // Load meditation stats from localStorage
    const savedStats = localStorage.getItem('meditationStats');
    if (savedStats) {
      setMeditationStats(JSON.parse(savedStats));
    }
  }, []);

  const handleSessionStart = (sessionId: string) => {
    setActiveSession(sessionId);
  };

  const handleSessionComplete = (duration: number) => {
    const newStats = {
      totalMinutes: meditationStats.totalMinutes + duration,
      sessionsCompleted: meditationStats.sessionsCompleted + 1,
      currentStreak: meditationStats.currentStreak + 1
    };
    setMeditationStats(newStats);
    localStorage.setItem('meditationStats', JSON.stringify(newStats));
    setActiveSession(null);
  };

  const selectedSession = meditationSessions.find(s => s.id === activeSession);

  return (
    <div className="min-h-screen bg-gradient-to-br from-wellness-calm to-wellness-energy">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-white/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <Link 
                href="/"
                className="p-2 rounded-lg hover:bg-white/50 transition-colors"
              >
                <ArrowLeftIcon className="h-6 w-6 text-gray-600" />
              </Link>
              <h1 className="text-xl font-bold text-gray-800">Meditation & Mindfulness</h1>
            </div>
            
            {activeSession && (
              <motion.button
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                onClick={() => setActiveSession(null)}
                className="px-4 py-2 bg-wellness-trust text-white rounded-lg hover:bg-wellness-trust/90 transition-colors"
              >
                Back to Sessions
              </motion.button>
            )}
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <AnimatePresence mode="wait">
          {!activeSession ? (
            <motion.div
              key="sessions-list"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-8"
            >
              {/* Stats Section */}
              <motion.div {...fadeIn()} className="grid md:grid-cols-3 gap-6 mb-8">
                <div className="glass-card rounded-2xl p-6 text-center">
                  <div className="text-3xl font-bold text-wellness-trust mb-2">
                    {meditationStats.totalMinutes}
                  </div>
                  <div className="text-gray-600">Minutes Meditated</div>
                </div>
                <div className="glass-card rounded-2xl p-6 text-center">
                  <div className="text-3xl font-bold text-wellness-energy mb-2">
                    {meditationStats.sessionsCompleted}
                  </div>
                  <div className="text-gray-600">Sessions Completed</div>
                </div>
                <div className="glass-card rounded-2xl p-6 text-center">
                  <div className="flex items-center justify-center space-x-2">
                    <HeartIcon className="h-8 w-8 text-wellness-warmth" />
                    <div className="text-3xl font-bold text-wellness-warmth">
                      {meditationStats.currentStreak}
                    </div>
                  </div>
                  <div className="text-gray-600">Day Streak</div>
                </div>
              </motion.div>

              {/* Quick Breathing Exercise */}
              <QuickBreathingExercise />

              {/* Sessions Grid */}
              <div>
                <motion.div {...fadeIn()} className="text-center mb-8">
                  <h2 className="text-3xl font-bold text-gray-800 mb-4">
                    Choose Your Meditation Journey
                  </h2>
                  <p className="text-gray-600 max-w-2xl mx-auto">
                    Discover peace, reduce stress, and build mindfulness with our guided meditation sessions designed for your wellness.
                  </p>
                </motion.div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {meditationSessions.map((session, index) => (
                    <motion.div
                      key={session.id}
                      {...slideIn('up', index * 0.1)}
                    >
                      <MeditationCard
                        session={session}
                        onStart={() => handleSessionStart(session.id)}
                        isActive={activeSession === session.id}
                      />
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Encouragement */}
              <motion.div 
                {...fadeIn(0.3)}
                className="glass-card rounded-2xl p-8 text-center"
              >
                <h3 className="text-2xl font-bold text-gray-800 mb-4">
                  Every Breath is a Step Towards Peace 🧘‍♀️
                </h3>
                <p className="text-gray-600 max-w-2xl mx-auto leading-relaxed">
                  Regular meditation practice can reduce stress, improve focus, and enhance emotional well-being. 
                  Start with just 5 minutes a day and gradually build your practice.
                </p>
              </motion.div>
            </motion.div>
          ) : (
            <motion.div
              key="active-session"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="min-h-[600px] flex items-center justify-center"
            >
              {selectedSession && (
                <MeditationPlayer userId="demo-user" />
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Quick Navigation */}
      <div className="fixed bottom-6 right-6 flex flex-col space-y-3">
        <Link href="/workouts">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="p-4 bg-wellness-energy text-white rounded-full shadow-lg hover:shadow-xl transition-all"
            title="Try workouts"
          >
            <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </motion.button>
        </Link>
      </div>
    </div>
  );
}