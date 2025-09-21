'use client';

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { sendChat } from '@/utils/api';
import Avatar from './Avatar';
import { fadeInAnimation, slideUpAnimation } from '@/utils/animations';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  mood?: string;
  timestamp: Date;
}

interface ChatBoxProps {
  userId: string;
  sessionId: string;
  onMoodChange?: (mood: string) => void;
}

const ChatBox: React.FC<ChatBoxProps> = ({ userId, sessionId, onMoodChange }) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'assistant',
      content: "Hi there! I'm Saathi, your AI companion. How are you feeling today? 😊",
      mood: 'happy',
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [currentMood, setCurrentMood] = useState<'happy' | 'sad' | 'neutral' | 'anxious' | 'excited' | 'calm'>('neutral');
  const [isLoading, setIsLoading] = useState(false);
  
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input.trim(),
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);
    setIsTyping(true);

    try {
      const response = await sendChat(userId, sessionId, userMessage.content);
      
      // Simulate AI thinking time for better UX
      setTimeout(() => {
        const aiMessage: Message = {
          id: (Date.now() + 1).toString(),
          role: 'assistant',
          content: response.reply || response.response || "I'm here to listen and support you.",
          mood: response.mood || 'neutral',
          timestamp: new Date()
        };

        setMessages(prev => [...prev, aiMessage]);
        setCurrentMood(response.mood || 'neutral');
        onMoodChange?.(response.mood || 'neutral');
        setIsTyping(false);
        setIsLoading(false);
      }, 1000 + Math.random() * 2000); // 1-3 seconds delay
      
    } catch (error) {
      console.error('Chat error:', error);
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: "I'm having trouble connecting right now, but I'm still here for you. Try telling me how you're feeling!",
        mood: 'calm',
        timestamp: new Date()
      };
      
      setMessages(prev => [...prev, errorMessage]);
      setIsTyping(false);
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="glass-card p-6 max-w-2xl mx-auto h-[600px] flex flex-col">
      {/* Chat Header with Avatar */}
      <motion.div
        {...fadeInAnimation}
        className="flex items-center justify-center mb-6"
      >
        <Avatar 
          mood={currentMood} 
          isActive={isTyping}
          isTalking={isTyping}
          size="medium"
          onAvatarClick={() => inputRef.current?.focus()}
        />
      </motion.div>

      {/* Messages Container */}
      <div className="flex-1 overflow-y-auto mb-4 space-y-4 px-2 scrollbar-thin scrollbar-thumb-primary-300">
        <AnimatePresence>
          {messages.map((message) => (
            <motion.div
              key={message.id}
              {...slideUpAnimation}
              className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div className={`max-w-xs lg:max-w-md ${
                message.role === 'user' ? 'chat-bubble-user' : 'chat-bubble-ai'
              }`}>
                <p className="text-sm leading-relaxed">{message.content}</p>
                <span className="text-xs opacity-70 mt-1 block">
                  {formatTime(message.timestamp)}
                </span>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {/* Typing Indicator */}
        {isTyping && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="flex justify-start"
          >
            <div className="bg-white/90 rounded-2xl rounded-tl-sm px-4 py-3 max-w-xs">
              <div className="flex space-x-1">
                <div className="w-2 h-2 bg-primary-500 rounded-full animate-bounce"></div>
                <div className="w-2 h-2 bg-primary-500 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                <div className="w-2 h-2 bg-primary-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
              </div>
            </div>
          </motion.div>
        )}
        
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <motion.div
        {...fadeInAnimation}
        className="flex items-center space-x-3 bg-white/20 rounded-full p-2"
      >
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Share what's on your mind..."
          className="flex-1 bg-transparent border-none outline-none px-4 py-2 text-gray-800 placeholder-gray-600"
          disabled={isLoading}
          maxLength={500}
        />
        
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleSend}
          disabled={!input.trim() || isLoading}
          className={`p-3 rounded-full transition-all duration-200 ${
            input.trim() && !isLoading
              ? 'bg-primary-500 text-white shadow-lg'
              : 'bg-gray-300 text-gray-500 cursor-not-allowed'
          }`}
        >
          {isLoading ? (
            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
          ) : (
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
            </svg>
          )}
        </motion.button>
      </motion.div>

      {/* Character Count */}
      <div className="text-xs text-gray-500 text-right mt-1">
        {input.length}/500
      </div>
    </div>
  );
};

export default ChatBox;