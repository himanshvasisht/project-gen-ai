'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { 
  ChatBubbleLeftRightIcon, 
  HeartIcon, 
  PuzzlePieceIcon, 
  UserIcon,
  SparklesIcon,
  SunIcon,
  PlayIcon
} from '@heroicons/react/24/outline';
import Avatar from '@/components/Avatar';
import { fadeIn, slideIn, scaleIn } from '@/utils/animations';

// Navigation component
const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
  const navItems = [
    { href: '/chat', icon: ChatBubbleLeftRightIcon, label: 'Chat', color: 'text-wellness-trust' },
    { href: '/games', icon: PuzzlePieceIcon, label: 'Games', color: 'text-wellness-energy' },
    { href: '/meditation', icon: SunIcon, label: 'Meditation', color: 'text-wellness-calm' },
    { href: '/workouts', icon: PlayIcon, label: 'Workouts', color: 'text-wellness-warmth' },
    { href: '/profile', icon: UserIcon, label: 'Profile', color: 'text-wellness-growth' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-white/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="flex items-center space-x-2">
            <SparklesIcon className="h-8 w-8 text-wellness-trust" />
            <span className="text-xl font-bold text-gray-800">Saathi AI</span>
          </Link>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center space-x-1 px-3 py-2 rounded-lg hover:bg-white/50 transition-colors ${item.color}`}
              >
                <item.icon className="h-5 w-5" />
                <span className="font-medium">{item.label}</span>
              </Link>
            ))}
          </div>
          
          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-white/50 transition-colors"
          >
            <div className="w-6 h-6 flex flex-col justify-center space-y-1">
              <div className={`h-0.5 bg-gray-600 transition-all ${isMenuOpen ? 'rotate-45 translate-y-1' : ''}`} />
              <div className={`h-0.5 bg-gray-600 transition-all ${isMenuOpen ? 'opacity-0' : ''}`} />
              <div className={`h-0.5 bg-gray-600 transition-all ${isMenuOpen ? '-rotate-45 -translate-y-1' : ''}`} />
            </div>
          </button>
        </div>
      </div>
      
      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white/90 backdrop-blur-md border-b border-white/20"
          >
            <div className="px-4 py-2 space-y-1">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsMenuOpen(false)}
                  className={`flex items-center space-x-2 px-3 py-3 rounded-lg hover:bg-white/50 transition-colors ${item.color}`}
                >
                  <item.icon className="h-5 w-5" />
                  <span className="font-medium">{item.label}</span>
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

// Feature Card component
const FeatureCard = ({ icon: Icon, title, description, href, delay = 0 }: {
  icon: any;
  title: string;
  description: string;
  href: string;
  delay?: number;
}) => (
  <motion.div
    {...fadeIn(delay)}
    whileHover={{ scale: 1.05, y: -5 }}
    whileTap={{ scale: 0.95 }}
    className="group"
  >
    <Link href={href}>
      <div className="glass-card p-6 rounded-2xl h-full flex flex-col items-center text-center space-y-4 hover:shadow-lg transition-all duration-300">
        <div className="p-4 rounded-full bg-gradient-to-br from-wellness-trust/20 to-wellness-energy/20 group-hover:from-wellness-trust/30 group-hover:to-wellness-energy/30 transition-colors">
          <Icon className="h-8 w-8 text-wellness-trust" />
        </div>
        <h3 className="text-xl font-semibold text-gray-800">{title}</h3>
        <p className="text-gray-600 leading-relaxed">{description}</p>
        <div className="flex-1" />
        <motion.div
          className="w-8 h-1 bg-gradient-to-r from-wellness-trust to-wellness-energy rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
          layoutId={`card-indicator-${title}`}
        />
      </div>
    </Link>
  </motion.div>
);

// Hero Section component
const HeroSection = () => (
  <section className="relative pt-32 pb-20 px-4 sm:px-6 lg:px-8">
    <div className="max-w-7xl mx-auto">
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        {/* Text Content */}
        <motion.div {...slideIn('left')} className="space-y-8">
          <div className="space-y-4">
            <motion.h1 
              {...fadeIn(0.2)}
              className="text-4xl md:text-6xl font-bold text-gray-800 leading-tight"
            >
              Your Trusted
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-wellness-trust to-wellness-energy">
                Mental Wellness
              </span>
              Companion
            </motion.h1>
            <motion.p 
              {...fadeIn(0.4)}
              className="text-xl text-gray-600 leading-relaxed max-w-lg"
            >
              Saathi AI provides empathetic support, engaging activities, and professional guidance for your mental wellness journey.
            </motion.p>
          </div>
          
          <motion.div {...fadeIn(0.6)} className="flex flex-col sm:flex-row gap-4">
            <Link href="/chat">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-wellness-trust to-wellness-energy text-white font-semibold rounded-2xl shadow-lg hover:shadow-xl transition-all"
              >
                Start Chatting
              </motion.button>
            </Link>
            <Link href="/games">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-full sm:w-auto px-8 py-4 glass-card text-wellness-trust font-semibold rounded-2xl hover:shadow-lg transition-all"
              >
                Explore Games
              </motion.button>
            </Link>
          </motion.div>
        </motion.div>
        
        {/* Avatar */}
        <motion.div {...slideIn('right')} className="flex justify-center">
          <div className="relative">
            <motion.div
              animate={{ 
                rotate: [0, 5, -5, 0],
                scale: [1, 1.02, 1] 
              }}
              transition={{ 
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="w-64 h-64 md:w-80 md:h-80"
            >
              <Avatar 
                mood="happy" 
                size="large"
              />
            </motion.div>
            
            {/* Floating elements */}
            <motion.div
              animate={{ y: [-10, 10, -10] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-4 -left-4 w-8 h-8 bg-wellness-calm/30 rounded-full"
            />
            <motion.div
              animate={{ y: [10, -10, 10] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-4 -right-4 w-6 h-6 bg-wellness-warmth/30 rounded-full"
            />
          </div>
        </motion.div>
      </div>
    </div>
  </section>
);

// Features Section component
const FeaturesSection = () => {
  const features = [
    {
      icon: ChatBubbleLeftRightIcon,
      title: "AI Companion",
      description: "Chat with Saathi, your empathetic AI friend who understands and supports your feelings.",
      href: "/chat"
    },
    {
      icon: PuzzlePieceIcon,
      title: "Wellness Games",
      description: "Play engaging games designed to boost your mood and build resilience.",
      href: "/games"
    },
    {
      icon: SunIcon,
      title: "Guided Meditation",
      description: "Find peace with personalized meditation sessions and breathing exercises.",
      href: "/meditation"
    },
    {
      icon: PlayIcon,
      title: "Active Workouts",
      description: "Stay physically active with fun workout routines for mental wellness.",
      href: "/workouts"
    },
    {
      icon: HeartIcon,
      title: "Mood Tracking",
      description: "Monitor your emotional journey and celebrate your progress.",
      href: "/profile"
    },
    {
      icon: UserIcon,
      title: "Personal Growth",
      description: "Track your wellness journey and unlock achievements.",
      href: "/profile"
    }
  ];

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div {...fadeIn()} className="text-center space-y-4 mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
            Everything You Need for
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-wellness-trust to-wellness-energy">
              Mental Wellness
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Discover a comprehensive platform designed to support your mental health journey with AI-powered tools and activities.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <FeatureCard
              key={feature.title}
              {...feature}
              delay={index * 0.1}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

// Stats Section component
const StatsSection = () => {
  const [counts, setCounts] = useState({ users: 0, sessions: 0, improvement: 0 });
  
  useEffect(() => {
    const targetCounts = { users: 10000, sessions: 50000, improvement: 95 };
    const duration = 2000; // 2 seconds
    const steps = 60;
    const stepDuration = duration / steps;
    
    let currentStep = 0;
    const timer = setInterval(() => {
      currentStep++;
      const progress = currentStep / steps;
      
      setCounts({
        users: Math.floor(targetCounts.users * progress),
        sessions: Math.floor(targetCounts.sessions * progress),
        improvement: Math.floor(targetCounts.improvement * progress)
      });
      
      if (currentStep >= steps) {
        clearInterval(timer);
        setCounts(targetCounts);
      }
    }, stepDuration);
    
    return () => clearInterval(timer);
  }, []);

  const stats = [
    { label: "Happy Users", value: counts.users.toLocaleString() + "+", color: "text-wellness-trust" },
    { label: "Support Sessions", value: counts.sessions.toLocaleString() + "+", color: "text-wellness-energy" },
    { label: "Report Improvement", value: counts.improvement + "%", color: "text-wellness-growth" }
  ];

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-wellness-calm/10 to-wellness-warmth/10">
      <div className="max-w-7xl mx-auto">
        <motion.div {...fadeIn()} className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            Trusted by Youth Across India
          </h2>
          <p className="text-xl text-gray-600">
            Join thousands who have found support and growth with Saathi AI
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              {...scaleIn(index * 0.1)}
              className="text-center space-y-2"
            >
              <div className={`text-4xl md:text-5xl font-bold ${stat.color}`}>
                {stat.value}
              </div>
              <div className="text-lg text-gray-600 font-medium">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// CTA Section component
const CTASection = () => (
  <section className="py-20 px-4 sm:px-6 lg:px-8">
    <div className="max-w-4xl mx-auto text-center">
      <motion.div {...fadeIn()} className="glass-card p-12 rounded-3xl space-y-8">
        <div className="space-y-4">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
            Ready to Start Your
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-wellness-trust to-wellness-energy">
              Wellness Journey?
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Take the first step towards better mental health. Saathi AI is here to support you every step of the way.
          </p>
        </div>
        
        <motion.div {...fadeIn(0.2)} className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/chat">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-wellness-trust to-wellness-energy text-white font-semibold rounded-2xl shadow-lg hover:shadow-xl transition-all"
            >
              Start Your Journey
            </motion.button>
          </Link>
          <Link href="/meditation">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full sm:w-auto px-8 py-4 glass-card text-wellness-trust font-semibold rounded-2xl hover:shadow-lg transition-all"
            >
              Try Meditation
            </motion.button>
          </Link>
        </motion.div>
      </motion.div>
    </div>
  </section>
);

// Main HomePage component
export default function HomePage() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main>
        <HeroSection />
        <FeaturesSection />
        <StatsSection />
        <CTASection />
      </main>
      
      {/* Footer */}
      <footer className="py-12 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto text-center space-y-4">
          <div className="flex items-center justify-center space-x-2">
            <SparklesIcon className="h-6 w-6 text-wellness-trust" />
            <span className="text-lg font-bold text-gray-800">Saathi AI</span>
          </div>
          <p className="text-gray-600">
            Supporting youth mental wellness across India with AI-powered empathy and care.
          </p>
          <div className="text-sm text-gray-500">
            © 2024 Saathi AI. Made with ❤️ for mental wellness.
          </div>
        </div>
      </footer>
    </div>
  );
}