'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { 
  ArrowLeftIcon,
  PlayIcon,
  PauseIcon,
  TrophyIcon,
  UserGroupIcon
} from '@heroicons/react/24/outline';
import TicTacToeGame from '@/components/TicTacToeGame';
import LudoBoard from '@/components/LudoBoard';
import MentalWellnessQuiz from '@/components/MentalWellnessQuiz';
import { fadeIn, slideIn } from '@/utils/animations';

interface GameCardProps {
  title: string;
  description: string;
  icon: any;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  players: string;
  onPlay: () => void;
  isActive: boolean;
}

const GameCard = ({ title, description, icon: Icon, difficulty, players, onPlay, isActive }: GameCardProps) => (
  <motion.div
    {...fadeIn()}
    whileHover={{ y: -4, scale: 1.02 }}
    whileTap={{ scale: 0.98 }}
    className={`glass-card rounded-2xl p-6 cursor-pointer transition-all duration-300 ${
      isActive ? 'ring-2 ring-wellness-trust shadow-lg' : 'hover:shadow-md'
    }`}
    onClick={onPlay}
  >
    <div className="flex items-start justify-between mb-4">
      <div className="p-3 rounded-xl bg-gradient-to-br from-wellness-trust/10 to-wellness-energy/10">
        <Icon className="h-6 w-6 text-wellness-trust" />
      </div>
      <div className="flex items-center space-x-2">
        <span className={`px-2 py-1 rounded-lg text-xs font-medium ${
          difficulty === 'Easy' ? 'bg-green-100 text-green-700' :
          difficulty === 'Medium' ? 'bg-yellow-100 text-yellow-700' :
          'bg-red-100 text-red-700'
        }`}>
          {difficulty}
        </span>
      </div>
    </div>
    
    <h3 className="text-xl font-bold text-gray-800 mb-2">{title}</h3>
    <p className="text-gray-600 text-sm mb-4 leading-relaxed">{description}</p>
    
    <div className="flex items-center justify-between">
      <div className="flex items-center space-x-1 text-gray-500">
        <UserGroupIcon className="h-4 w-4" />
        <span className="text-sm">{players}</span>
      </div>
      <motion.div
        whileHover={{ scale: 1.1 }}
        className="flex items-center space-x-1 text-wellness-trust font-medium"
      >
        <PlayIcon className="h-4 w-4" />
        <span className="text-sm">Play</span>
      </motion.div>
    </div>
  </motion.div>
);

export default function GamesPage() {
  const [activeGame, setActiveGame] = useState<string | null>(null);
  const [gameStats, setGameStats] = useState({
    gamesPlayed: 0,
    winRate: 0,
    streak: 0
  });

  const games = [
    {
      id: 'tic-tac-toe',
      title: 'Tic Tac Toe',
      description: 'Classic strategy game with a gentle AI that helps boost your confidence.',
      icon: ({ className }: { className: string }) => (
        <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3v18h18V3H3zm6 0v18M15 3v18M3 9h18M3 15h18" />
        </svg>
      ),
      difficulty: 'Easy' as const,
      players: '1 vs AI'
    },
    {
      id: 'ludo',
      title: 'Ludo Board',
      description: 'Colorful board game that encourages patience and strategic thinking.',
      icon: ({ className }: { className: string }) => (
        <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      difficulty: 'Medium' as const,
      players: '1-4 Players'
    },
    {
      id: 'quiz',
      title: 'Wellness Quiz',
      description: 'Learn about mental health while having fun with interactive questions.',
      icon: ({ className }: { className: string }) => (
        <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      difficulty: 'Easy' as const,
      players: 'Solo'
    }
  ];

  useEffect(() => {
    // Load game stats from localStorage or API
    const savedStats = localStorage.getItem('gameStats');
    if (savedStats) {
      setGameStats(JSON.parse(savedStats));
    }
  }, []);

  const handleGameSelect = (gameId: string) => {
    setActiveGame(activeGame === gameId ? null : gameId);
  };

  const handleGameComplete = (result: 'win' | 'lose' | 'draw') => {
    const newStats = {
      gamesPlayed: gameStats.gamesPlayed + 1,
      winRate: result === 'win' ? 
        Math.round(((gameStats.winRate * gameStats.gamesPlayed) + 100) / (gameStats.gamesPlayed + 1)) :
        Math.round((gameStats.winRate * gameStats.gamesPlayed) / (gameStats.gamesPlayed + 1)),
      streak: result === 'win' ? gameStats.streak + 1 : 0
    };
    setGameStats(newStats);
    localStorage.setItem('gameStats', JSON.stringify(newStats));
  };

  const renderActiveGame = () => {
    switch (activeGame) {
      case 'tic-tac-toe':
        return <TicTacToeGame userId="demo-user" />;
      case 'ludo':
        return <LudoBoard userId="demo-user" />;
      case 'quiz':
        return <MentalWellnessQuiz userId="demo-user" />;
      default:
        return null;
    }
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
              <h1 className="text-xl font-bold text-gray-800">Wellness Games</h1>
            </div>
            
            {activeGame && (
              <motion.button
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                onClick={() => setActiveGame(null)}
                className="px-4 py-2 bg-wellness-trust text-white rounded-lg hover:bg-wellness-trust/90 transition-colors"
              >
                Back to Games
              </motion.button>
            )}
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <AnimatePresence mode="wait">
          {!activeGame ? (
            <motion.div
              key="games-list"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-8"
            >
              {/* Stats Section */}
              <motion.div {...fadeIn()} className="grid md:grid-cols-3 gap-6 mb-8">
                <div className="glass-card rounded-2xl p-6 text-center">
                  <div className="text-3xl font-bold text-wellness-trust mb-2">
                    {gameStats.gamesPlayed}
                  </div>
                  <div className="text-gray-600">Games Played</div>
                </div>
                <div className="glass-card rounded-2xl p-6 text-center">
                  <div className="text-3xl font-bold text-wellness-energy mb-2">
                    {gameStats.winRate}%
                  </div>
                  <div className="text-gray-600">Win Rate</div>
                </div>
                <div className="glass-card rounded-2xl p-6 text-center">
                  <div className="flex items-center justify-center space-x-2">
                    <TrophyIcon className="h-8 w-8 text-wellness-warmth" />
                    <div className="text-3xl font-bold text-wellness-warmth">
                      {gameStats.streak}
                    </div>
                  </div>
                  <div className="text-gray-600">Win Streak</div>
                </div>
              </motion.div>

              {/* Games Grid */}
              <div>
                <motion.div {...fadeIn()} className="text-center mb-8">
                  <h2 className="text-3xl font-bold text-gray-800 mb-4">
                    Choose Your Wellness Game
                  </h2>
                  <p className="text-gray-600 max-w-2xl mx-auto">
                    Play engaging games designed to boost your mood, build confidence, and support your mental wellness journey.
                  </p>
                </motion.div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {games.map((game, index) => (
                    <motion.div
                      key={game.id}
                      {...slideIn('up', index * 0.1)}
                    >
                      <GameCard
                        {...game}
                        onPlay={() => handleGameSelect(game.id)}
                        isActive={activeGame === game.id}
                      />
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Encouragement Section */}
              <motion.div 
                {...fadeIn(0.3)}
                className="glass-card rounded-2xl p-8 text-center mt-12"
              >
                <h3 className="text-2xl font-bold text-gray-800 mb-4">
                  Remember, Every Game is a Victory! 🎉
                </h3>
                <p className="text-gray-600 max-w-2xl mx-auto leading-relaxed">
                  These games are designed to be enjoyable and confidence-building. Whether you win or learn, 
                  every moment spent playing contributes to your mental wellness journey.
                </p>
              </motion.div>
            </motion.div>
          ) : (
            <motion.div
              key="active-game"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="min-h-[600px]"
            >
              {renderActiveGame()}
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Quick Navigation */}
      <div className="fixed bottom-6 right-6 flex flex-col space-y-3">
        <Link href="/chat">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="p-4 bg-wellness-trust text-white rounded-full shadow-lg hover:shadow-xl transition-all"
            title="Chat with Saathi"
          >
            <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
            </svg>
          </motion.button>
        </Link>
      </div>
    </div>
  );
}