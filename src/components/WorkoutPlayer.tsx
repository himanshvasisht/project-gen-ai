'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { fetchWorkouts } from '@/utils/api';
import { fadeInAnimation, scaleAnimation, slideUpAnimation } from '@/utils/animations';

interface Workout {
  id: string;
  title: string;
  description: string;
  duration: number;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  category: 'desk' | 'cardio' | 'strength' | 'flexibility' | 'mindful';
  exercises: Exercise[];
  benefits: string[];
}

interface Exercise {
  name: string;
  duration: number;
  instructions: string;
  repetitions?: string;
  restTime?: number;
}

const mockWorkouts: Workout[] = [
  {
    id: '1',
    title: 'Desk Warrior',
    description: 'Perfect for study breaks - relieve tension from long sitting sessions',
    duration: 5,
    difficulty: 'beginner',
    category: 'desk',
    benefits: ['Reduces neck tension', 'Improves posture', 'Increases energy'],
    exercises: [
      {
        name: 'Neck Rolls',
        duration: 30,
        instructions: 'Slowly roll your head in a circle, 5 times each direction',
        repetitions: '5 each direction'
      },
      {
        name: 'Shoulder Shrugs',
        duration: 30,
        instructions: 'Lift shoulders to ears, hold for 2 seconds, release',
        repetitions: '10 times'
      },
      {
        name: 'Seated Spinal Twist',
        duration: 60,
        instructions: 'Sit tall, twist gently to each side, hold for 15 seconds',
        repetitions: '2 each side'
      },
      {
        name: 'Wrist Circles',
        duration: 30,
        instructions: 'Extend arms, make circles with wrists',
        repetitions: '10 each direction'
      },
      {
        name: 'Deep Breathing',
        duration: 90,
        instructions: 'Inhale for 4 counts, hold for 4, exhale for 6',
        repetitions: '5 breaths'
      }
    ]
  },
  {
    id: '2',
    title: 'Energy Boost',
    description: 'Quick cardio to energize your mind and body',
    duration: 10,
    difficulty: 'beginner',
    category: 'cardio',
    benefits: ['Increases energy', 'Improves mood', 'Enhances focus'],
    exercises: [
      {
        name: 'Marching in Place',
        duration: 60,
        instructions: 'March with high knees, swing arms naturally',
        repetitions: '60 seconds'
      },
      {
        name: 'Jumping Jacks',
        duration: 30,
        instructions: 'Classic jumping jacks at comfortable pace',
        repetitions: '30 seconds',
        restTime: 15
      },
      {
        name: 'Arm Circles',
        duration: 45,
        instructions: 'Large arm circles forward and backward',
        repetitions: '15 each direction'
      },
      {
        name: 'Step Touch',
        duration: 60,
        instructions: 'Step side to side, add arm movements',
        repetitions: '60 seconds'
      },
      {
        name: 'Cool Down Stretch',
        duration: 90,
        instructions: 'Gentle stretching and deep breathing',
        repetitions: '90 seconds'
      }
    ]
  },
  {
    id: '3',
    title: 'Stress Melter',
    description: 'Gentle movements to release stress and promote calm',
    duration: 8,
    difficulty: 'beginner',
    category: 'mindful',
    benefits: ['Reduces stress', 'Promotes relaxation', 'Improves flexibility'],
    exercises: [
      {
        name: 'Cat-Cow Stretch',
        duration: 60,
        instructions: 'On hands and knees, arch and round your spine slowly',
        repetitions: '8-10 times'
      },
      {
        name: 'Child\'s Pose',
        duration: 90,
        instructions: 'Kneel and sit back, extend arms forward, breathe deeply',
        repetitions: 'Hold and breathe'
      },
      {
        name: 'Gentle Neck Stretch',
        duration: 60,
        instructions: 'Tilt head to each side, hold gently',
        repetitions: '30 seconds each side'
      },
      {
        name: 'Standing Forward Fold',
        duration: 90,
        instructions: 'Bend forward from hips, let arms hang, sway gently',
        repetitions: 'Hold and breathe'
      },
      {
        name: 'Mindful Breathing',
        duration: 120,
        instructions: 'Sit comfortably, focus on natural breath rhythm',
        repetitions: '2 minutes'
      }
    ]
  }
];

interface WorkoutPlayerProps {
  userId?: string;
}

const WorkoutPlayer: React.FC<WorkoutPlayerProps> = ({ userId }) => {
  const [workouts, setWorkouts] = useState<Workout[]>(mockWorkouts);
  const [selectedWorkout, setSelectedWorkout] = useState<Workout | null>(null);
  const [isActive, setIsActive] = useState(false);
  const [currentExercise, setCurrentExercise] = useState(0);
  const [timeRemaining, setTimeRemaining] = useState(0);
  const [isResting, setIsResting] = useState(false);
  const [workoutComplete, setWorkoutComplete] = useState(false);

  useEffect(() => {
    fetchWorkouts()
      .then(data => {
        if (data && data.length > 0) {
          setWorkouts(data);
        }
      })
      .catch(() => {
        console.log('Using mock workout data');
      });
  }, []);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    
    if (isActive && timeRemaining > 0) {
      interval = setInterval(() => {
        setTimeRemaining(time => time - 1);
      }, 1000);
    } else if (isActive && timeRemaining === 0) {
      handleExerciseComplete();
    }

    return () => clearInterval(interval);
  }, [isActive, timeRemaining]);

  const startWorkout = (workout: Workout) => {
    setSelectedWorkout(workout);
    setCurrentExercise(0);
    setTimeRemaining(workout.exercises[0].duration);
    setIsActive(true);
    setIsResting(false);
    setWorkoutComplete(false);
  };

  const handleExerciseComplete = () => {
    if (!selectedWorkout) return;

    const exercise = selectedWorkout.exercises[currentExercise];
    
    if (isResting) {
      // Rest period complete, move to next exercise
      if (currentExercise < selectedWorkout.exercises.length - 1) {
        setCurrentExercise(prev => prev + 1);
        setTimeRemaining(selectedWorkout.exercises[currentExercise + 1].duration);
        setIsResting(false);
      } else {
        // Workout complete
        setIsActive(false);
        setWorkoutComplete(true);
      }
    } else {
      // Exercise complete, check if rest needed
      if (exercise.restTime && currentExercise < selectedWorkout.exercises.length - 1) {
        setTimeRemaining(exercise.restTime);
        setIsResting(true);
      } else if (currentExercise < selectedWorkout.exercises.length - 1) {
        // No rest needed, go to next exercise
        setCurrentExercise(prev => prev + 1);
        setTimeRemaining(selectedWorkout.exercises[currentExercise + 1].duration);
      } else {
        // Last exercise complete
        setIsActive(false);
        setWorkoutComplete(true);
      }
    }
  };

  const pauseWorkout = () => {
    setIsActive(!isActive);
  };

  const resetWorkout = () => {
    setSelectedWorkout(null);
    setIsActive(false);
    setCurrentExercise(0);
    setTimeRemaining(0);
    setIsResting(false);
    setWorkoutComplete(false);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const getDifficultyColor = (difficulty: string) => {
    const colors = {
      beginner: 'bg-green-100 text-green-800',
      intermediate: 'bg-yellow-100 text-yellow-800',
      advanced: 'bg-red-100 text-red-800'
    };
    return colors[difficulty as keyof typeof colors] || 'bg-gray-100 text-gray-800';
  };

  const getCategoryIcon = (category: string) => {
    const icons = {
      desk: '💺',
      cardio: '❤️',
      strength: '💪',
      flexibility: '🤸‍♀️',
      mindful: '🧘‍♀️'
    };
    return icons[category as keyof typeof icons] || '🏃‍♀️';
  };

  if (selectedWorkout && isActive) {
    const exercise = selectedWorkout.exercises[currentExercise];
    
    return (
      <div className="glass-card p-6 max-w-lg mx-auto">
        <motion.div {...fadeInAnimation}>
          {/* Header */}
          <div className="text-center mb-6">
            <h3 className="text-2xl font-bold text-gray-800 mb-2">{selectedWorkout.title}</h3>
            <div className="text-4xl mb-2">
              {getCategoryIcon(selectedWorkout.category)}
            </div>
            <div className="text-sm text-gray-600">
              Exercise {currentExercise + 1} of {selectedWorkout.exercises.length}
            </div>
          </div>

          {/* Timer */}
          <div className="text-center mb-8">
            <motion.div
              animate={{ scale: timeRemaining <= 3 ? [1, 1.1, 1] : 1 }}
              transition={{ duration: 0.5, repeat: timeRemaining <= 3 ? Infinity : 0 }}
              className={`text-6xl font-bold mb-4 ${
                isResting ? 'text-orange-500' : 'text-primary-600'
              }`}
            >
              {formatTime(timeRemaining)}
            </motion.div>
            
            <div className="w-full bg-gray-200 rounded-full h-3 mb-2">
              <div 
                className={`h-3 rounded-full transition-all duration-1000 ${
                  isResting ? 'bg-orange-500' : 'bg-primary-500'
                }`}
                style={{ 
                  width: `${100 - (timeRemaining / (isResting ? exercise.restTime || 30 : exercise.duration)) * 100}%` 
                }}
              />
            </div>
            
            <div className={`text-lg font-medium ${
              isResting ? 'text-orange-600' : 'text-gray-800'
            }`}>
              {isResting ? 'Rest Time' : exercise.name}
            </div>
          </div>

          {/* Exercise Instructions */}
          {!isResting && (
            <motion.div
              key={currentExercise}
              {...scaleAnimation}
              className="bg-white/50 backdrop-blur-sm p-6 rounded-2xl mb-6 text-center"
            >
              <p className="text-lg font-medium text-gray-800 mb-2">
                {exercise.instructions}
              </p>
              {exercise.repetitions && (
                <p className="text-sm text-gray-600">
                  {exercise.repetitions}
                </p>
              )}
            </motion.div>
          )}

          {/* Rest Message */}
          {isResting && (
            <motion.div
              {...scaleAnimation}
              className="bg-orange-50 p-6 rounded-2xl mb-6 text-center"
            >
              <div className="text-3xl mb-2">😌</div>
              <p className="text-lg font-medium text-orange-800">
                Take a breather! Get ready for the next exercise.
              </p>
            </motion.div>
          )}

          {/* Controls */}
          <div className="flex justify-center gap-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={pauseWorkout}
              className={`px-6 py-3 rounded-full font-medium transition-colors ${
                isActive ? 'bg-yellow-500 hover:bg-yellow-600' : 'bg-green-500 hover:bg-green-600'
              } text-white`}
            >
              {isActive ? 'Pause' : 'Resume'}
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={resetWorkout}
              className="px-6 py-3 bg-gray-500 text-white rounded-full font-medium hover:bg-gray-600 transition-colors"
            >
              Exit
            </motion.button>
          </div>
        </motion.div>
      </div>
    );
  }

  if (workoutComplete) {
    return (
      <div className="glass-card p-6 max-w-lg mx-auto">
        <motion.div {...fadeInAnimation} className="text-center">
          <div className="text-6xl mb-4">🎉</div>
          <h3 className="text-2xl font-bold text-gray-800 mb-4">Workout Complete!</h3>
          <p className="text-lg text-gray-700 mb-6">
            Amazing job! You've completed your {selectedWorkout?.title} workout.
          </p>
          
          {selectedWorkout?.benefits && (
            <div className="bg-gradient-to-r from-green-100 to-blue-100 p-4 rounded-lg mb-6">
              <h4 className="font-semibold text-gray-800 mb-2">Benefits you just gained:</h4>
              <ul className="text-sm text-gray-700 space-y-1">
                {selectedWorkout.benefits.map((benefit, index) => (
                  <li key={index} className="flex items-center gap-2">
                    <span className="text-green-500">✓</span>
                    {benefit}
                  </li>
                ))}
              </ul>
            </div>
          )}
          
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={resetWorkout}
            className="btn-primary"
          >
            Back to Workouts
          </motion.button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      <motion.div {...fadeInAnimation}>
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">Quick Workouts</h2>
          <p className="text-gray-600">
            Short, effective exercises to energize your body and mind
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {workouts.map((workout) => (
            <motion.div
              key={workout.id}
              whileHover={{ scale: 1.02 }}
              className="glass-card p-6 cursor-pointer"
              onClick={() => startWorkout(workout)}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="text-3xl">
                    {getCategoryIcon(workout.category)}
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-800 mb-1">
                      {workout.title}
                    </h3>
                    <span className={`text-xs px-2 py-1 rounded-full ${getDifficultyColor(workout.difficulty)}`}>
                      {workout.difficulty}
                    </span>
                  </div>
                </div>
                <div className="text-sm text-gray-600 font-medium">
                  {workout.duration} min
                </div>
              </div>

              <p className="text-gray-700 text-sm mb-4">
                {workout.description}
              </p>

              <div className="mb-4">
                <h4 className="text-sm font-medium text-gray-800 mb-2">Benefits:</h4>
                <div className="flex flex-wrap gap-1">
                  {workout.benefits.slice(0, 2).map((benefit, index) => (
                    <span key={index} className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded">
                      {benefit}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="text-xs text-gray-500">
                  {workout.exercises.length} exercises
                </div>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-4 py-2 bg-primary-500 text-white rounded-full text-sm font-medium hover:bg-primary-600 transition-colors"
                >
                  Start Workout
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Tips Section */}
        <motion.div
          {...slideUpAnimation}
          className="mt-12 glass-card p-6"
        >
          <h3 className="text-xl font-semibold text-gray-800 mb-4">💡 Workout Tips</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-700">
            <div className="flex gap-3">
              <span className="text-green-500">✓</span>
              <span>Listen to your body and don't push through pain</span>
            </div>
            <div className="flex gap-3">
              <span className="text-green-500">✓</span>
              <span>Stay hydrated before, during, and after exercise</span>
            </div>
            <div className="flex gap-3">
              <span className="text-green-500">✓</span>
              <span>Focus on proper form over speed</span>
            </div>
            <div className="flex gap-3">
              <span className="text-green-500">✓</span>
              <span>Even 5 minutes of movement can boost your mood</span>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default WorkoutPlayer;