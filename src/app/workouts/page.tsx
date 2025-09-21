'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { 
  ArrowLeftIcon,
  PlayIcon,
  FireIcon,
  ClockIcon,
  BoltIcon
} from '@heroicons/react/24/outline';
import WorkoutPlayer from '@/components/WorkoutPlayer';
import { fadeIn, slideIn } from '@/utils/animations';

interface WorkoutSessionProps {
  id: string;
  title: string;
  description: string;
  duration: number;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  type: 'cardio' | 'strength' | 'flexibility' | 'mindful';
  calories: number;
  exercises: string[];
}

const WorkoutCard = ({ workout, onStart, isActive }: {
  workout: WorkoutSessionProps;
  onStart: () => void;
  isActive: boolean;
}) => {
  const typeColors = {
    cardio: 'from-red-100 to-red-200 text-red-700',
    strength: 'from-blue-100 to-blue-200 text-blue-700',
    flexibility: 'from-green-100 to-green-200 text-green-700',
    mindful: 'from-purple-100 to-purple-200 text-purple-700'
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
        isActive ? 'ring-2 ring-wellness-energy shadow-lg' : 'hover:shadow-md'
      }`}
      onClick={onStart}
    >
      <div className="flex items-start justify-between mb-4">
        <div className={`px-3 py-1 rounded-full text-sm font-medium bg-gradient-to-r ${typeColors[workout.type]}`}>
          {workout.type.charAt(0).toUpperCase() + workout.type.slice(1)}
        </div>
        <span className={`px-2 py-1 rounded-lg text-xs font-medium ${difficultyColors[workout.difficulty]}`}>
          {workout.difficulty}
        </span>
      </div>
      
      <h3 className="text-xl font-bold text-gray-800 mb-2">{workout.title}</h3>
      <p className="text-gray-600 text-sm mb-4 leading-relaxed">{workout.description}</p>
      
      <div className="grid grid-cols-2 gap-4 mb-4">
        <div className="flex items-center space-x-1 text-gray-500">
          <ClockIcon className="h-4 w-4" />
          <span className="text-sm">{workout.duration} min</span>
        </div>
        <div className="flex items-center space-x-1 text-gray-500">
          <FireIcon className="h-4 w-4" />
          <span className="text-sm">{workout.calories} cal</span>
        </div>
      </div>

      <div className="mb-4">
        <div className="text-sm font-medium text-gray-700 mb-2">Exercises:</div>
        <div className="text-sm text-gray-600">
          {workout.exercises.slice(0, 3).join(', ')}
          {workout.exercises.length > 3 && '...'}
        </div>
      </div>
      
      <motion.div
        whileHover={{ scale: 1.05 }}
        className="flex items-center justify-center space-x-2 text-wellness-energy font-medium py-2"
      >
        <PlayIcon className="h-5 w-5" />
        <span>Start Workout</span>
      </motion.div>
    </motion.div>
  );
};

const QuickEnergyBooster = () => {
  const [isActive, setIsActive] = useState(false);
  const [currentExercise, setCurrentExercise] = useState(0);
  const [timeLeft, setTimeLeft] = useState(30);

  const exercises = [
    'Jumping Jacks',
    'High Knees', 
    'Arm Circles',
    'Deep Breaths'
  ];

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    
    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft(timeLeft - 1);
      }, 1000);
    } else if (timeLeft === 0 && currentExercise < exercises.length - 1) {
      setCurrentExercise(currentExercise + 1);
      setTimeLeft(30);
    } else if (timeLeft === 0 && currentExercise === exercises.length - 1) {
      setIsActive(false);
      setCurrentExercise(0);
      setTimeLeft(30);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isActive, timeLeft, currentExercise, exercises.length]);

  return (
    <motion.div {...fadeIn()} className="glass-card rounded-2xl p-6 text-center">
      <h3 className="text-xl font-bold text-gray-800 mb-4">Quick Energy Booster</h3>
      
      <div className="relative w-32 h-32 mx-auto mb-6">
        <motion.div
          className="w-32 h-32 rounded-full bg-gradient-to-br from-wellness-energy to-wellness-warmth flex items-center justify-center"
          animate={{
            scale: isActive ? [1, 1.1, 1] : 1
          }}
          transition={{
            duration: 1,
            repeat: isActive ? Infinity : 0,
            ease: "easeInOut"
          }}
        >
          <div className="text-white font-bold text-center">
            <div className="text-2xl">{timeLeft}</div>
            <div className="text-sm">seconds</div>
          </div>
        </motion.div>
      </div>

      <div className="mb-4">
        <h4 className="text-lg font-semibold text-gray-800 mb-2">
          {isActive ? exercises[currentExercise] : 'Ready to Energize?'}
        </h4>
        <p className="text-sm text-gray-600">
          {isActive 
            ? `Exercise ${currentExercise + 1} of ${exercises.length}`
            : '4 quick exercises, 30 seconds each'
          }
        </p>
      </div>
      
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => {
          if (isActive) {
            setIsActive(false);
            setCurrentExercise(0);
            setTimeLeft(30);
          } else {
            setIsActive(true);
          }
        }}
        className={`px-6 py-3 rounded-xl font-medium transition-colors ${
          isActive 
            ? 'bg-red-500 hover:bg-red-600 text-white' 
            : 'bg-wellness-energy hover:bg-wellness-energy/90 text-white'
        }`}
      >
        {isActive ? 'Stop' : 'Start'} Workout
      </motion.button>
    </motion.div>
  );
};

export default function WorkoutsPage() {
  const [activeWorkout, setActiveWorkout] = useState<string | null>(null);
  const [workoutStats, setWorkoutStats] = useState({
    totalCalories: 0,
    workoutsCompleted: 0,
    totalMinutes: 0
  });

  const workoutSessions: WorkoutSessionProps[] = [
    {
      id: 'morning-energy',
      title: 'Morning Energy Boost',
      description: 'Start your day with gentle movements to energize your body and mind.',
      duration: 10,
      difficulty: 'Beginner',
      type: 'cardio',
      calories: 80,
      exercises: ['Jumping Jacks', 'Arm Circles', 'Leg Swings', 'Deep Breathing']
    },
    {
      id: 'stress-relief',
      title: 'Stress Relief Stretches',
      description: 'Gentle stretches to release tension and promote relaxation.',
      duration: 15,
      difficulty: 'Beginner',
      type: 'flexibility',
      calories: 60,
      exercises: ['Neck Rolls', 'Shoulder Shrugs', 'Cat-Cow Pose', 'Child\'s Pose']
    },
    {
      id: 'confidence-builder',
      title: 'Confidence Building',
      description: 'Empowering exercises to boost self-esteem and inner strength.',
      duration: 12,
      difficulty: 'Intermediate',
      type: 'strength',
      calories: 100,
      exercises: ['Power Poses', 'Wall Push-ups', 'Squats', 'Planks']
    },
    {
      id: 'mindful-movement',
      title: 'Mindful Movement',
      description: 'Slow, deliberate movements combined with mindfulness.',
      duration: 20,
      difficulty: 'Beginner',
      type: 'mindful',
      calories: 90,
      exercises: ['Tai Chi Movements', 'Gentle Yoga', 'Balance Poses', 'Meditation']
    },
    {
      id: 'quick-cardio',
      title: 'Quick Cardio Burst',
      description: 'High-energy cardio to boost mood and release endorphins.',
      duration: 8,
      difficulty: 'Intermediate',
      type: 'cardio',
      calories: 120,
      exercises: ['High Knees', 'Burpees', 'Mountain Climbers', 'Jump Rope']
    },
    {
      id: 'evening-wind-down',
      title: 'Evening Wind Down',
      description: 'Gentle movements to prepare your body for restful sleep.',
      duration: 15,
      difficulty: 'Beginner',
      type: 'flexibility',
      calories: 50,
      exercises: ['Gentle Twists', 'Leg Raises', 'Breathing Exercises', 'Relaxation']
    }
  ];

  useEffect(() => {
    // Load workout stats from localStorage
    const savedStats = localStorage.getItem('workoutStats');
    if (savedStats) {
      setWorkoutStats(JSON.parse(savedStats));
    }
  }, []);

  const handleWorkoutStart = (workoutId: string) => {
    setActiveWorkout(workoutId);
  };

  const handleWorkoutComplete = (duration: number, calories: number) => {
    const newStats = {
      totalCalories: workoutStats.totalCalories + calories,
      workoutsCompleted: workoutStats.workoutsCompleted + 1,
      totalMinutes: workoutStats.totalMinutes + duration
    };
    setWorkoutStats(newStats);
    localStorage.setItem('workoutStats', JSON.stringify(newStats));
    setActiveWorkout(null);
  };

  const selectedWorkout = workoutSessions.find(w => w.id === activeWorkout);

  return (
    <div className="min-h-screen bg-gradient-to-br from-wellness-energy/20 to-wellness-warmth/20">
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
              <h1 className="text-xl font-bold text-gray-800">Wellness Workouts</h1>
            </div>
            
            {activeWorkout && (
              <motion.button
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                onClick={() => setActiveWorkout(null)}
                className="px-4 py-2 bg-wellness-energy text-white rounded-lg hover:bg-wellness-energy/90 transition-colors"
              >
                Back to Workouts
              </motion.button>
            )}
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <AnimatePresence mode="wait">
          {!activeWorkout ? (
            <motion.div
              key="workouts-list"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-8"
            >
              {/* Stats Section */}
              <motion.div {...fadeIn()} className="grid md:grid-cols-3 gap-6 mb-8">
                <div className="glass-card rounded-2xl p-6 text-center">
                  <div className="flex items-center justify-center space-x-2 mb-2">
                    <FireIcon className="h-8 w-8 text-orange-500" />
                    <div className="text-3xl font-bold text-orange-500">
                      {workoutStats.totalCalories}
                    </div>
                  </div>
                  <div className="text-gray-600">Calories Burned</div>
                </div>
                <div className="glass-card rounded-2xl p-6 text-center">
                  <div className="text-3xl font-bold text-wellness-energy mb-2">
                    {workoutStats.workoutsCompleted}
                  </div>
                  <div className="text-gray-600">Workouts Completed</div>
                </div>
                <div className="glass-card rounded-2xl p-6 text-center">
                  <div className="flex items-center justify-center space-x-2 mb-2">
                    <BoltIcon className="h-8 w-8 text-wellness-trust" />
                    <div className="text-3xl font-bold text-wellness-trust">
                      {workoutStats.totalMinutes}
                    </div>
                  </div>
                  <div className="text-gray-600">Active Minutes</div>
                </div>
              </motion.div>

              {/* Quick Energy Booster */}
              <QuickEnergyBooster />

              {/* Workouts Grid */}
              <div>
                <motion.div {...fadeIn()} className="text-center mb-8">
                  <h2 className="text-3xl font-bold text-gray-800 mb-4">
                    Move Your Body, Lift Your Spirit
                  </h2>
                  <p className="text-gray-600 max-w-2xl mx-auto">
                    Physical activity is a powerful tool for mental wellness. Choose from gentle movements to energizing workouts.
                  </p>
                </motion.div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {workoutSessions.map((workout, index) => (
                    <motion.div
                      key={workout.id}
                      {...slideIn('up', index * 0.1)}
                    >
                      <WorkoutCard
                        workout={workout}
                        onStart={() => handleWorkoutStart(workout.id)}
                        isActive={activeWorkout === workout.id}
                      />
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Motivation */}
              <motion.div 
                {...fadeIn(0.3)}
                className="glass-card rounded-2xl p-8 text-center"
              >
                <h3 className="text-2xl font-bold text-gray-800 mb-4">
                  Movement is Medicine 💪
                </h3>
                <p className="text-gray-600 max-w-2xl mx-auto leading-relaxed">
                  Even 10 minutes of movement can boost your mood, reduce stress, and improve mental clarity. 
                  Listen to your body and choose what feels good today.
                </p>
              </motion.div>
            </motion.div>
          ) : (
            <motion.div
              key="active-workout"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="min-h-[600px] flex items-center justify-center"
            >
              {selectedWorkout && (
                <WorkoutPlayer userId="demo-user" />
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Quick Navigation */}
      <div className="fixed bottom-6 right-6 flex flex-col space-y-3">
        <Link href="/meditation">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="p-4 bg-wellness-calm text-white rounded-full shadow-lg hover:shadow-xl transition-all"
            title="Try meditation"
          >
            <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
          </motion.button>
        </Link>
      </div>
    </div>
  );
}