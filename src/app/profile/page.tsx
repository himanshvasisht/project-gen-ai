'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { 
  ArrowLeftIcon,
  UserCircleIcon,
  ChartBarIcon,
  TrophyIcon,
  HeartIcon,
  FireIcon,
  CalendarIcon,
  CogIcon
} from '@heroicons/react/24/outline';
import Avatar from '@/components/Avatar';
import { fadeIn, slideIn } from '@/utils/animations';

interface UserStats {
  chatMessages: number;
  gamesPlayed: number;
  meditationMinutes: number;
  workoutMinutes: number;
  currentMoodStreak: number;
  joinDate: string;
  favoriteActivity: string;
  totalPoints: number;
}

interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlocked: boolean;
  progress: number;
  maxProgress: number;
}

const StatCard = ({ icon: Icon, title, value, subtitle, color }: {
  icon: any;
  title: string;
  value: string | number;
  subtitle: string;
  color: string;
}) => (
  <motion.div {...fadeIn()} className="glass-card rounded-2xl p-6">
    <div className="flex items-center space-x-4">
      <div className={`p-3 rounded-xl ${color}`}>
        <Icon className="h-6 w-6 text-white" />
      </div>
      <div>
        <div className="text-2xl font-bold text-gray-800">{value}</div>
        <div className="text-lg font-medium text-gray-700">{title}</div>
        <div className="text-sm text-gray-500">{subtitle}</div>
      </div>
    </div>
  </motion.div>
);

const AchievementBadge = ({ achievement }: { achievement: Achievement }) => {
  const progressPercentage = (achievement.progress / achievement.maxProgress) * 100;
  
  return (
    <motion.div
      {...fadeIn()}
      className={`glass-card rounded-2xl p-4 ${
        achievement.unlocked ? 'ring-2 ring-wellness-trust' : 'opacity-60'
      }`}
    >
      <div className="text-center space-y-3">
        <div className="text-3xl">{achievement.icon}</div>
        <div>
          <h3 className="font-bold text-gray-800">{achievement.title}</h3>
          <p className="text-sm text-gray-600">{achievement.description}</p>
        </div>
        
        {!achievement.unlocked && (
          <div className="space-y-2">
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-wellness-trust h-2 rounded-full transition-all duration-300"
                style={{ width: `${progressPercentage}%` }}
              />
            </div>
            <div className="text-xs text-gray-500">
              {achievement.progress}/{achievement.maxProgress}
            </div>
          </div>
        )}
        
        {achievement.unlocked && (
          <div className="text-xs font-medium text-wellness-trust">
            ✨ Unlocked!
          </div>
        )}
      </div>
    </motion.div>
  );
};

const MoodJourney = () => {
  const [moodHistory] = useState([
    { date: '2024-01-20', mood: 'happy' },
    { date: '2024-01-19', mood: 'calm' },
    { date: '2024-01-18', mood: 'anxious' },
    { date: '2024-01-17', mood: 'happy' },
    { date: '2024-01-16', mood: 'sad' },
    { date: '2024-01-15', mood: 'happy' },
    { date: '2024-01-14', mood: 'calm' }
  ]);

  const moodColors = {
    happy: 'bg-yellow-400',
    calm: 'bg-blue-400',
    anxious: 'bg-orange-400',
    sad: 'bg-gray-400',
    excited: 'bg-green-400'
  };

  return (
    <motion.div {...fadeIn()} className="glass-card rounded-2xl p-6">
      <h3 className="text-xl font-bold text-gray-800 mb-4">Your Mood Journey</h3>
      <div className="grid grid-cols-7 gap-2">
        {moodHistory.map((entry, index) => (
          <div key={index} className="text-center">
            <div className="text-xs text-gray-500 mb-1">
              {new Date(entry.date).toLocaleDateString('en', { weekday: 'short' })}
            </div>
            <div
              className={`w-8 h-8 rounded-full ${moodColors[entry.mood as keyof typeof moodColors]} mx-auto`}
              title={entry.mood}
            />
          </div>
        ))}
      </div>
      <div className="mt-4 text-sm text-gray-600">
        Your mood has been improving! Keep up the great work! 🌟
      </div>
    </motion.div>
  );
};

export default function ProfilePage() {
  const [activeTab, setActiveTab] = useState<'stats' | 'achievements' | 'settings'>('stats');
  const [userStats, setUserStats] = useState<UserStats>({
    chatMessages: 247,
    gamesPlayed: 18,
    meditationMinutes: 125,
    workoutMinutes: 89,
    currentMoodStreak: 5,
    joinDate: '2024-01-01',
    favoriteActivity: 'Meditation',
    totalPoints: 1250
  });

  const [achievements] = useState<Achievement[]>([
    {
      id: 'first-chat',
      title: 'First Conversation',
      description: 'Had your first chat with Saathi',
      icon: '💬',
      unlocked: true,
      progress: 1,
      maxProgress: 1
    },
    {
      id: 'meditation-master',
      title: 'Meditation Master',
      description: 'Complete 100 minutes of meditation',
      icon: '🧘‍♀️',
      unlocked: true,
      progress: 125,
      maxProgress: 100
    },
    {
      id: 'game-enthusiast',
      title: 'Game Enthusiast',
      description: 'Play 20 wellness games',
      icon: '🎮',
      unlocked: false,
      progress: 18,
      maxProgress: 20
    },
    {
      id: 'mood-tracker',
      title: 'Mood Tracker',
      description: 'Track your mood for 7 consecutive days',
      icon: '📊',
      unlocked: true,
      progress: 7,
      maxProgress: 7
    },
    {
      id: 'wellness-warrior',
      title: 'Wellness Warrior',
      description: 'Complete 50 workout sessions',
      icon: '💪',
      unlocked: false,
      progress: 12,
      maxProgress: 50
    },
    {
      id: 'mindful-listener',
      title: 'Mindful Listener',
      description: 'Send 100 voice messages',
      icon: '🎤',
      unlocked: false,
      progress: 23,
      maxProgress: 100
    }
  ]);

  const [currentMood, setCurrentMood] = useState<'happy' | 'sad' | 'anxious' | 'calm' | 'excited'>('happy');

  useEffect(() => {
    // Load user data from localStorage or API
    const savedStats = localStorage.getItem('userStats');
    if (savedStats) {
      setUserStats(JSON.parse(savedStats));
    }
  }, []);

  const tabs = [
    { id: 'stats', label: 'Stats', icon: ChartBarIcon },
    { id: 'achievements', label: 'Achievements', icon: TrophyIcon },
    { id: 'settings', label: 'Settings', icon: CogIcon }
  ] as const;

  const handleMoodUpdate = (mood: typeof currentMood) => {
    setCurrentMood(mood);
    // Save mood to backend/localStorage
    localStorage.setItem('currentMood', mood);
  };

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
              <h1 className="text-xl font-bold text-gray-800">Your Profile</h1>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Profile Header */}
        <motion.div {...fadeIn()} className="glass-card rounded-2xl p-8 mb-8">
          <div className="flex flex-col md:flex-row items-center space-y-6 md:space-y-0 md:space-x-8">
            <div className="relative">
              <Avatar mood={currentMood} size="large" />
              <motion.div
                className="absolute -bottom-2 -right-2 px-3 py-1 bg-white rounded-full shadow-lg border border-gray-200"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2 }}
              >
                <span className="text-sm font-medium text-gray-700 capitalize">
                  Feeling {currentMood}
                </span>
              </motion.div>
            </div>
            
            <div className="text-center md:text-left space-y-2">
              <h2 className="text-3xl font-bold text-gray-800">Welcome back!</h2>
              <p className="text-gray-600">
                You've been on your wellness journey for{' '}
                {Math.floor((new Date().getTime() - new Date(userStats.joinDate).getTime()) / (1000 * 60 * 60 * 24))} days
              </p>
              <div className="flex items-center justify-center md:justify-start space-x-2 text-wellness-trust">
                <TrophyIcon className="h-5 w-5" />
                <span className="font-medium">{userStats.totalPoints} Wellness Points</span>
              </div>
            </div>
            
            <div className="flex-1" />
            
            {/* Mood Selector */}
            <div className="space-y-3">
              <div className="text-sm font-medium text-gray-700">How are you feeling?</div>
              <div className="grid grid-cols-5 gap-2">
                {(['happy', 'sad', 'anxious', 'calm', 'excited'] as const).map((mood) => (
                  <button
                    key={mood}
                    onClick={() => handleMoodUpdate(mood)}
                    className={`w-12 h-12 rounded-full text-lg transition-all ${
                      currentMood === mood
                        ? 'bg-wellness-trust text-white scale-110'
                        : 'bg-gray-100 hover:bg-gray-200'
                    }`}
                    title={mood}
                  >
                    {mood === 'happy' && '😊'}
                    {mood === 'sad' && '😢'}
                    {mood === 'anxious' && '😰'}
                    {mood === 'calm' && '😌'}
                    {mood === 'excited' && '🤗'}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Navigation Tabs */}
        <motion.div {...fadeIn(0.1)} className="flex space-x-1 bg-white/50 rounded-2xl p-1 mb-8">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 flex items-center justify-center space-x-2 py-3 px-4 rounded-xl font-medium transition-all ${
                activeTab === tab.id
                  ? 'bg-white text-wellness-trust shadow-md'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              <tab.icon className="h-5 w-5" />
              <span>{tab.label}</span>
            </button>
          ))}
        </motion.div>

        {/* Tab Content */}
        <AnimatePresence mode="wait">
          {activeTab === 'stats' && (
            <motion.div
              key="stats"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-8"
            >
              {/* Quick Stats */}
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard
                  icon={HeartIcon}
                  title="Messages"
                  value={userStats.chatMessages}
                  subtitle="conversations with Saathi"
                  color="bg-wellness-trust"
                />
                <StatCard
                  icon={TrophyIcon}
                  title="Games"
                  value={userStats.gamesPlayed}
                  subtitle="wellness games played"
                  color="bg-wellness-energy"
                />
                <StatCard
                  icon={CalendarIcon}
                  title="Meditation"
                  value={`${userStats.meditationMinutes}m`}
                  subtitle="minutes of mindfulness"
                  color="bg-wellness-calm"
                />
                <StatCard
                  icon={FireIcon}
                  title="Workouts"
                  value={`${userStats.workoutMinutes}m`}
                  subtitle="active minutes"
                  color="bg-wellness-warmth"
                />
              </div>

              {/* Mood Journey */}
              <MoodJourney />

              {/* Weekly Progress */}
              <motion.div {...fadeIn(0.2)} className="glass-card rounded-2xl p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-4">This Week's Progress</h3>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-sm font-medium mb-1">
                      <span>Wellness Goals</span>
                      <span>75%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-wellness-trust h-2 rounded-full" style={{ width: '75%' }} />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-sm font-medium mb-1">
                      <span>Activity Streak</span>
                      <span>{userStats.currentMoodStreak} days</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-wellness-energy h-2 rounded-full" style={{ width: `${Math.min(userStats.currentMoodStreak * 14.3, 100)}%` }} />
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}

          {activeTab === 'achievements' && (
            <motion.div
              key="achievements"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-8"
            >
              <div className="text-center">
                <h2 className="text-2xl font-bold text-gray-800 mb-2">Your Achievements</h2>
                <p className="text-gray-600">
                  Celebrate your wellness journey milestones
                </p>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {achievements.map((achievement, index) => (
                  <motion.div
                    key={achievement.id}
                    {...slideIn('up', index * 0.1)}
                  >
                    <AchievementBadge achievement={achievement} />
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'settings' && (
            <motion.div
              key="settings"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              <div className="glass-card rounded-2xl p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-4">Preferences</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-700">Daily mood reminders</span>
                    <button className="bg-wellness-trust w-12 h-6 rounded-full relative">
                      <div className="bg-white w-5 h-5 rounded-full absolute right-0.5 top-0.5 transition-transform" />
                    </button>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-700">Meditation notifications</span>
                    <button className="bg-gray-300 w-12 h-6 rounded-full relative">
                      <div className="bg-white w-5 h-5 rounded-full absolute left-0.5 top-0.5 transition-transform" />
                    </button>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-700">Workout reminders</span>
                    <button className="bg-wellness-trust w-12 h-6 rounded-full relative">
                      <div className="bg-white w-5 h-5 rounded-full absolute right-0.5 top-0.5 transition-transform" />
                    </button>
                  </div>
                </div>
              </div>

              <div className="glass-card rounded-2xl p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-4">Data & Privacy</h3>
                <div className="space-y-3 text-gray-600">
                  <p>Your privacy is important to us. All conversations with Saathi are confidential.</p>
                  <p>Your wellness data helps us provide better support.</p>
                  <button className="text-wellness-trust hover:underline">
                    Learn more about our privacy policy
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}