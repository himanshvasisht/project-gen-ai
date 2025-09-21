'use client';

import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { 
  ArrowLeftIcon,
  SparklesIcon
} from '@heroicons/react/24/outline';
import ChatBox from '@/components/ChatBox';
import Avatar from '@/components/Avatar';
import VoiceRecorder from '@/components/VoiceRecorder';
import NotificationSystem from '@/components/NotificationSystem';
import { fadeIn } from '@/utils/animations';

export default function ChatPage() {
  const [currentMood, setCurrentMood] = useState<'happy' | 'sad' | 'anxious' | 'calm' | 'excited'>('happy');
  const [showVoiceRecorder, setShowVoiceRecorder] = useState(false);
  const chatBoxRef = useRef<any>(null);

  // Handle voice message
  const handleVoiceMessage = (audioBlob: Blob) => {
    // Convert audio to text and send to chat
    if (chatBoxRef.current) {
      chatBoxRef.current.handleVoiceMessage(audioBlob);
    }
    setShowVoiceRecorder(false);
  };

  // Handle mood change based on conversation
  const handleMoodChange = (mood: string) => {
    const validMoods = ['happy', 'sad', 'anxious', 'calm', 'excited'];
    if (validMoods.includes(mood)) {
      setCurrentMood(mood as 'happy' | 'sad' | 'anxious' | 'calm' | 'excited');
    }
  };

  useEffect(() => {
    // Set page title
    document.title = 'Chat with Saathi AI - Your Mental Wellness Companion';
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-wellness-calm to-wellness-energy">
      <NotificationSystem />
      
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
              <div className="flex items-center space-x-3">
                <SparklesIcon className="h-8 w-8 text-wellness-trust" />
                <div>
                  <h1 className="text-xl font-bold text-gray-800">Saathi AI</h1>
                  <p className="text-sm text-gray-600">Your wellness companion</p>
                </div>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setShowVoiceRecorder(!showVoiceRecorder)}
                className={`p-3 rounded-full transition-colors ${
                  showVoiceRecorder 
                    ? 'bg-wellness-trust text-white' 
                    : 'bg-white/50 text-wellness-trust hover:bg-white/70'
                }`}
              >
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
                </svg>
              </motion.button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-12 gap-8 h-[calc(100vh-12rem)]">
          {/* Avatar Section */}
          <motion.div 
            {...fadeIn()}
            className="lg:col-span-4 xl:col-span-3"
          >
            <div className="glass-card rounded-2xl p-6 h-full flex flex-col items-center justify-center space-y-6">
              <div className="text-center space-y-2">
                <h2 className="text-2xl font-bold text-gray-800">Saathi</h2>
                <p className="text-gray-600">Here to listen and support you</p>
              </div>
              
              <div className="relative">
                <motion.div
                  animate={{ 
                    rotate: [0, 2, -2, 0],
                    scale: [1, 1.02, 1] 
                  }}
                  transition={{ 
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                >
                  <Avatar mood={currentMood} size="large" />
                </motion.div>
                
                {/* Mood indicator */}
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -bottom-2 -right-2 px-3 py-1 bg-white rounded-full shadow-lg border border-gray-200"
                >
                  <span className="text-sm font-medium text-gray-700 capitalize">
                    {currentMood}
                  </span>
                </motion.div>
              </div>
              
              <div className="text-center space-y-2">
                <p className="text-sm text-gray-600">
                  I can sense you're feeling {currentMood} today
                </p>
                <p className="text-xs text-gray-500">
                  Share anything that's on your mind
                </p>
              </div>
            </div>
          </motion.div>

          {/* Chat Section */}
          <motion.div 
            {...fadeIn(0.1)}
            className="lg:col-span-8 xl:col-span-9"
          >
            <div className="h-full">
              <ChatBox 
                userId="demo-user" 
                sessionId="demo-session"
                onMoodChange={handleMoodChange} 
              />
            </div>
          </motion.div>
        </div>

        {/* Voice Recorder Modal */}
        {showVoiceRecorder && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
            onClick={() => setShowVoiceRecorder(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md"
            >
              <VoiceRecorder userId="demo-user" sessionId="demo-session" />
            </motion.div>
          </motion.div>
        )}
      </main>

      {/* Quick Actions */}
      <div className="fixed bottom-6 right-6 flex flex-col space-y-3">
        <Link href="/games">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="p-4 bg-wellness-energy text-white rounded-full shadow-lg hover:shadow-xl transition-all"
            title="Play wellness games"
          >
            <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h1a3 3 0 000-6h-1m0 6V4m0 6h.01M15 10h1a3 3 0 000-6h-1m0 6V4m0 6h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </motion.button>
        </Link>
        
        <Link href="/meditation">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="p-4 bg-wellness-calm text-white rounded-full shadow-lg hover:shadow-xl transition-all"
            title="Start meditation"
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