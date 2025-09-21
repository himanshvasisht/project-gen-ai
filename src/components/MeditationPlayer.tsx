'use client';

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { fetchMeditations } from '@/utils/api';
import { fadeInAnimation, scaleAnimation } from '@/utils/animations';

interface Meditation {
  id: string;
  title: string;
  description: string;
  duration: number;
  category: 'breathing' | 'mindfulness' | 'sleep' | 'stress';
  audioUrl?: string;
  instructions: string[];
}

const mockMeditations: Meditation[] = [
  {
    id: '1',
    title: '4-7-8 Breathing',
    description: 'A powerful technique to calm anxiety and promote relaxation',
    duration: 5,
    category: 'breathing',
    instructions: [
      'Sit comfortably with your back straight',
      'Place the tip of your tongue against your upper teeth',
      'Exhale completely through your mouth',
      'Inhale through your nose for 4 counts',
      'Hold your breath for 7 counts',
      'Exhale through your mouth for 8 counts',
      'Repeat this cycle 3-4 times'
    ]
  },
  {
    id: '2',
    title: 'Body Scan Relaxation',
    description: 'Release tension and connect with your body mindfully',
    duration: 10,
    category: 'mindfulness',
    instructions: [
      'Lie down comfortably or sit in a chair',
      'Close your eyes and take three deep breaths',
      'Start by focusing on your toes',
      'Notice any sensations without judgment',
      'Slowly move your attention up through your body',
      'Spend 30 seconds on each body part',
      'End at the top of your head'
    ]
  },
  {
    id: '3',
    title: 'Gratitude Meditation',
    description: 'Cultivate positive emotions and appreciation',
    duration: 7,
    category: 'mindfulness',
    instructions: [
      'Sit quietly and close your eyes',
      'Take several deep breaths to center yourself',
      'Think of three things you\'re grateful for',
      'Feel the warmth of appreciation in your heart',
      'Visualize each thing clearly',
      'Notice how gratitude feels in your body',
      'End with a smile and deep breath'
    ]
  },
  {
    id: '4',
    title: 'Quick Stress Relief',
    description: 'Rapid technique for overwhelming moments',
    duration: 3,
    category: 'stress',
    instructions: [
      'Find a quiet space where you can sit',
      'Place one hand on your chest, one on your belly',
      'Breathe slowly, feeling your belly rise',
      'Count: In for 4, hold for 4, out for 6',
      'Repeat 5 times',
      'Notice the calm spreading through your body'
    ]
  }
];

interface MeditationPlayerProps {
  userId?: string;
}

const MeditationPlayer: React.FC<MeditationPlayerProps> = ({ userId }) => {
  const [meditations, setMeditations] = useState<Meditation[]>(mockMeditations);
  const [selectedMeditation, setSelectedMeditation] = useState<Meditation | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [timeRemaining, setTimeRemaining] = useState(0);
  const [sessionComplete, setSessionComplete] = useState(false);

  const timerRef = useRef<NodeJS.Timeout>();
  const stepTimerRef = useRef<NodeJS.Timeout>();

  useEffect(() => {
    // Try to fetch meditations from API, fallback to mock data
    fetchMeditations()
      .then(data => {
        if (data && data.length > 0) {
          setMeditations(data);
        }
      })
      .catch(() => {
        // Use mock data as fallback
        console.log('Using mock meditation data');
      });
  }, []);

  const startMeditation = (meditation: Meditation) => {
    setSelectedMeditation(meditation);
    setIsPlaying(true);
    setCurrentStep(0);
    setTimeRemaining(meditation.duration * 60); // Convert to seconds
    setSessionComplete(false);

    // Start main timer
    timerRef.current = setInterval(() => {
      setTimeRemaining(prev => {
        if (prev <= 1) {
          stopMeditation();
          setSessionComplete(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    // Start step progression
    const stepDuration = (meditation.duration * 60) / meditation.instructions.length;
    stepTimerRef.current = setInterval(() => {
      setCurrentStep(prev => {
        if (prev < meditation.instructions.length - 1) {
          return prev + 1;
        }
        return prev;
      });
    }, stepDuration * 1000);
  };

  const stopMeditation = () => {
    setIsPlaying(false);
    if (timerRef.current) clearInterval(timerRef.current);
    if (stepTimerRef.current) clearInterval(stepTimerRef.current);
  };

  const resetMeditation = () => {
    stopMeditation();
    setSelectedMeditation(null);
    setCurrentStep(0);
    setTimeRemaining(0);
    setSessionComplete(false);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const getCategoryColor = (category: string) => {
    const colors = {
      breathing: 'bg-blue-100 text-blue-800',
      mindfulness: 'bg-green-100 text-green-800',
      sleep: 'bg-purple-100 text-purple-800',
      stress: 'bg-orange-100 text-orange-800'
    };
    return colors[category as keyof typeof colors] || 'bg-gray-100 text-gray-800';
  };

  const getCategoryIcon = (category: string) => {
    const icons = {
      breathing: '🫁',
      mindfulness: '🧘‍♀️',
      sleep: '😴',
      stress: '🌊'
    };
    return icons[category as keyof typeof icons] || '✨';
  };

  if (selectedMeditation && isPlaying) {
    return (
      <div className="glass-card p-6 max-w-lg mx-auto">
        <motion.div {...fadeInAnimation}>
          {/* Header */}
          <div className="text-center mb-6">
            <h3 className="text-2xl font-bold text-gray-800 mb-2">{selectedMeditation.title}</h3>
            <div className="text-4xl mb-4">
              {getCategoryIcon(selectedMeditation.category)}
            </div>
          </div>

          {/* Timer Display */}
          <div className="text-center mb-8">
            <motion.div
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="text-6xl font-bold text-primary-600 mb-2"
            >
              {formatTime(timeRemaining)}
            </motion.div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-gradient-to-r from-primary-500 to-secondary-500 h-2 rounded-full transition-all duration-1000"
                style={{ 
                  width: `${100 - (timeRemaining / (selectedMeditation.duration * 60)) * 100}%` 
                }}
              />
            </div>
          </div>

          {/* Current Instruction */}
          <motion.div
            key={currentStep}
            {...scaleAnimation}
            className="bg-white/50 backdrop-blur-sm p-6 rounded-2xl mb-6 text-center"
          >
            <div className="text-sm text-gray-600 mb-2">
              Step {currentStep + 1} of {selectedMeditation.instructions.length}
            </div>
            <p className="text-lg font-medium text-gray-800">
              {selectedMeditation.instructions[currentStep]}
            </p>
          </motion.div>

          {/* Breathing Animation */}
          <div className="flex justify-center mb-6">
            <motion.div
              animate={{
                scale: [1, 1.3, 1],
                opacity: [0.6, 1, 0.6]
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="w-24 h-24 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full flex items-center justify-center"
            >
              <motion.div
                animate={{
                  scale: [0.8, 1.2, 0.8]
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="w-16 h-16 bg-white/30 rounded-full"
              />
            </motion.div>
          </div>

          {/* Controls */}
          <div className="flex justify-center gap-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={stopMeditation}
              className="px-6 py-3 bg-red-500 text-white rounded-full font-medium hover:bg-red-600 transition-colors"
            >
              Stop
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={resetMeditation}
              className="px-6 py-3 bg-gray-500 text-white rounded-full font-medium hover:bg-gray-600 transition-colors"
            >
              Exit
            </motion.button>
          </div>
        </motion.div>
      </div>
    );
  }

  if (sessionComplete) {
    return (
      <div className="glass-card p-6 max-w-lg mx-auto">
        <motion.div {...fadeInAnimation} className="text-center">
          <div className="text-6xl mb-4">🌟</div>
          <h3 className="text-2xl font-bold text-gray-800 mb-4">Session Complete!</h3>
          <p className="text-lg text-gray-700 mb-6">
            Wonderful job completing your meditation session. How do you feel?
          </p>
          <div className="bg-gradient-to-r from-green-100 to-blue-100 p-4 rounded-lg mb-6">
            <p className="text-sm text-gray-700">
              Regular meditation practice can reduce stress, improve focus, and enhance overall wellbeing. 
              Keep up the great work! 💚
            </p>
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={resetMeditation}
            className="btn-primary"
          >
            Back to Meditations
          </motion.button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      <motion.div {...fadeInAnimation}>
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">Guided Meditations</h2>
          <p className="text-gray-600">
            Take a moment to center yourself with our collection of guided meditations
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {meditations.map((meditation) => (
            <motion.div
              key={meditation.id}
              whileHover={{ scale: 1.02 }}
              className="glass-card p-6 cursor-pointer"
              onClick={() => startMeditation(meditation)}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="text-3xl">
                    {getCategoryIcon(meditation.category)}
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-800 mb-1">
                      {meditation.title}
                    </h3>
                    <span className={`text-xs px-2 py-1 rounded-full ${getCategoryColor(meditation.category)}`}>
                      {meditation.category}
                    </span>
                  </div>
                </div>
                <div className="text-sm text-gray-600 font-medium">
                  {meditation.duration} min
                </div>
              </div>

              <p className="text-gray-700 text-sm mb-4">
                {meditation.description}
              </p>

              <div className="flex items-center justify-between">
                <div className="text-xs text-gray-500">
                  {meditation.instructions.length} steps
                </div>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-4 py-2 bg-primary-500 text-white rounded-full text-sm font-medium hover:bg-primary-600 transition-colors"
                >
                  Start Session
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Tips Section */}
        <motion.div
          {...fadeInAnimation}
          className="mt-12 glass-card p-6"
        >
          <h3 className="text-xl font-semibold text-gray-800 mb-4">💡 Meditation Tips</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-700">
            <div className="flex gap-3">
              <span className="text-green-500">✓</span>
              <span>Find a quiet, comfortable space</span>
            </div>
            <div className="flex gap-3">
              <span className="text-green-500">✓</span>
              <span>Start with shorter sessions (5-10 minutes)</span>
            </div>
            <div className="flex gap-3">
              <span className="text-green-500">✓</span>
              <span>Be patient and kind with yourself</span>
            </div>
            <div className="flex gap-3">
              <span className="text-green-500">✓</span>
              <span>Practice regularly for best results</span>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default MeditationPlayer;