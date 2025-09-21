'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { getNotifications, markNotificationRead } from '@/utils/api';
import { fadeInAnimation, slideUpAnimation } from '@/utils/animations';

interface Notification {
  id: string;
  type: 'encouragement' | 'reminder' | 'milestone' | 'wellness_tip' | 'check_in';
  title: string;
  message: string;
  icon: string;
  timestamp: Date;
  read: boolean;
  action?: {
    text: string;
    url: string;
  };
}

const mockNotifications: Notification[] = [
  {
    id: '1',
    type: 'encouragement',
    title: 'You\'re doing great!',
    message: 'Remember, every small step counts. You\'ve been making progress! 🌟',
    icon: '🌟',
    timestamp: new Date(Date.now() - 5 * 60 * 1000), // 5 minutes ago
    read: false
  },
  {
    id: '2',
    type: 'reminder',
    title: 'Hydration reminder',
    message: 'Have you had some water recently? Your brain needs hydration to function best! 💧',
    icon: '💧',
    timestamp: new Date(Date.now() - 30 * 60 * 1000), // 30 minutes ago
    read: false,
    action: {
      text: 'Set water reminder',
      url: '/wellness'
    }
  },
  {
    id: '3',
    type: 'wellness_tip',
    title: 'Quick stress relief',
    message: 'Try the 4-7-8 breathing technique: inhale for 4, hold for 7, exhale for 8. 🧘‍♀️',
    icon: '🧘‍♀️',
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
    read: true,
    action: {
      text: 'Try meditation',
      url: '/meditation'
    }
  },
  {
    id: '4',
    type: 'check_in',
    title: 'How are you feeling?',
    message: 'It\'s been a while since we checked in. Would you like to share how you\'re doing? 😊',
    icon: '😊',
    timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000), // 4 hours ago
    read: false,
    action: {
      text: 'Start chat',
      url: '/chat'
    }
  }
];

const wellnessTips = [
  "Take 3 deep breaths when you feel overwhelmed 🌬️",
  "A 5-minute walk can boost your mood instantly 🚶‍♀️",
  "Drink water - dehydration affects your mental clarity 💧",
  "Practice gratitude: think of 3 things you're thankful for 🙏",
  "Stretch your shoulders and neck if you've been studying 🤸‍♀️",
  "It's okay to take breaks - rest is productive too 😌",
  "Connect with a friend or family member today 💖",
  "Your feelings are valid - acknowledge them without judgment 🤗",
  "Progress isn't always linear - be patient with yourself 🌱",
  "You don't have to be perfect to be wonderful ✨"
];

const encouragements = [
  "You're stronger than you know! 💪",
  "Every challenge is a chance to grow 🌱",
  "You've overcome difficult things before - you can do this too! 🏆",
  "Your mental health matters - you matter! 💝",
  "Small steps forward are still progress 👣",
  "You're not alone in this journey 🤝",
  "Be proud of how far you've come 🌟",
  "Your feelings are temporary, but your strength is permanent 💎",
  "You deserve kindness, especially from yourself 🌸",
  "Tomorrow is a new opportunity to shine ☀️"
];

interface NotificationSystemProps {
  userId?: string;
  position?: 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left';
}

const NotificationSystem: React.FC<NotificationSystemProps> = ({ 
  userId, 
  position = 'bottom-right' 
}) => {
  const [notifications, setNotifications] = useState<Notification[]>(mockNotifications);
  const [showPanel, setShowPanel] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);

  useEffect(() => {
    // Count unread notifications
    const unread = notifications.filter(n => !n.read).length;
    setUnreadCount(unread);
  }, [notifications]);

  useEffect(() => {
    // Load notifications from API if available
    if (userId) {
      getNotifications(userId)
        .then(data => {
          if (data && data.length > 0) {
            setNotifications(data);
          }
        })
        .catch(() => {
          console.log('Using mock notification data');
        });
    }
  }, [userId]);

  useEffect(() => {
    // Generate periodic wellness notifications
    const generateWellnessNotification = () => {
      const tips = wellnessTips;
      const encouragementMessages = encouragements;
      
      const notificationTypes = [
        {
          type: 'wellness_tip',
          messages: tips,
          icon: '💡'
        },
        {
          type: 'encouragement',
          messages: encouragementMessages,
          icon: '🌟'
        },
        {
          type: 'reminder',
          messages: [
            'Time for a study break! 📚',
            'Remember to maintain good posture 🧘‍♀️',
            'How about a quick stretch? 🤸‍♀️',
            'Have you moved around in the last hour? 🚶‍♀️'
          ],
          icon: '⏰'
        }
      ];

      const randomType = notificationTypes[Math.floor(Math.random() * notificationTypes.length)];
      const randomMessage = randomType.messages[Math.floor(Math.random() * randomType.messages.length)];

      const newNotification: Notification = {
        id: Date.now().toString(),
        type: randomType.type as any,
        title: randomType.type === 'wellness_tip' ? 'Wellness Tip' :
               randomType.type === 'encouragement' ? 'Encouragement' : 'Gentle Reminder',
        message: randomMessage,
        icon: randomType.icon,
        timestamp: new Date(),
        read: false
      };

      setNotifications(prev => [newNotification, ...prev].slice(0, 10)); // Keep only last 10
    };

    // Generate notifications every 10-15 minutes (for demo purposes, using shorter intervals)
    const interval = setInterval(generateWellnessNotification, 5 * 60 * 1000); // 5 minutes
    
    // Generate one after 30 seconds for demo
    const initialTimeout = setTimeout(generateWellnessNotification, 30000);

    return () => {
      clearInterval(interval);
      clearTimeout(initialTimeout);
    };
  }, []);

  const markAsRead = async (notificationId: string) => {
    try {
      if (userId) {
        await markNotificationRead(notificationId);
      }
      
      setNotifications(prev => 
        prev.map(n => n.id === notificationId ? { ...n, read: true } : n)
      );
    } catch (error) {
      console.error('Failed to mark notification as read:', error);
      // Still update locally
      setNotifications(prev => 
        prev.map(n => n.id === notificationId ? { ...n, read: true } : n)
      );
    }
  };

  const dismissNotification = (notificationId: string) => {
    setNotifications(prev => prev.filter(n => n.id !== notificationId));
  };

  const getPositionClasses = () => {
    const positions = {
      'top-right': 'top-4 right-4',
      'top-left': 'top-4 left-4',
      'bottom-right': 'bottom-4 right-4',
      'bottom-left': 'bottom-4 left-4'
    };
    return positions[position];
  };

  const formatTimeAgo = (timestamp: Date) => {
    const now = new Date();
    const diff = now.getTime() - timestamp.getTime();
    const minutes = Math.floor(diff / 60000);
    
    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes}m ago`;
    
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours}h ago`;
    
    const days = Math.floor(hours / 24);
    return `${days}d ago`;
  };

  return (
    <>
      {/* Floating Notification Button */}
      <div className={`fixed ${getPositionClasses()} z-50`}>
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => setShowPanel(!showPanel)}
          className="relative bg-primary-500 text-white p-3 rounded-full shadow-lg hover:bg-primary-600 transition-colors"
        >
          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
            <path d="M10 2a6 6 0 00-6 6v3.586l-.707.707A1 1 0 004 14h12a1 1 0 00.707-1.707L16 11.586V8a6 6 0 00-6-6zM10 18a3 3 0 01-3-3h6a3 3 0 01-3 3z" />
          </svg>
          
          {/* Unread Badge */}
          {unreadCount > 0 && (
            <motion.span
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-6 h-6 flex items-center justify-center font-semibold"
            >
              {unreadCount > 9 ? '9+' : unreadCount}
            </motion.span>
          )}
        </motion.button>
      </div>

      {/* Notification Panel */}
      <AnimatePresence>
        {showPanel && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className={`fixed ${getPositionClasses()} z-40 w-80 max-h-96 overflow-hidden`}
            style={{ 
              bottom: position.includes('bottom') ? '5rem' : undefined,
              top: position.includes('top') ? '5rem' : undefined 
            }}
          >
            <div className="glass-card p-4">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-800">Notifications</h3>
                <button
                  onClick={() => setShowPanel(false)}
                  className="text-gray-500 hover:text-gray-700"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </button>
              </div>

              <div className="space-y-3 max-h-72 overflow-y-auto">
                {notifications.length === 0 ? (
                  <div className="text-center py-8 text-gray-500">
                    <div className="text-4xl mb-2">🔔</div>
                    <p className="text-sm">No notifications yet</p>
                  </div>
                ) : (
                  notifications.map((notification) => (
                    <motion.div
                      key={notification.id}
                      {...slideUpAnimation}
                      className={`p-3 rounded-lg border transition-all duration-200 cursor-pointer ${
                        notification.read 
                          ? 'bg-gray-50 border-gray-200' 
                          : 'bg-white border-primary-200 shadow-sm'
                      }`}
                      onClick={() => markAsRead(notification.id)}
                    >
                      <div className="flex items-start gap-3">
                        <div className="text-2xl">{notification.icon}</div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between mb-1">
                            <h4 className={`text-sm font-medium ${
                              notification.read ? 'text-gray-700' : 'text-gray-900'
                            }`}>
                              {notification.title}
                            </h4>
                            <span className="text-xs text-gray-500">
                              {formatTimeAgo(notification.timestamp)}
                            </span>
                          </div>
                          <p className={`text-xs ${
                            notification.read ? 'text-gray-600' : 'text-gray-800'
                          }`}>
                            {notification.message}
                          </p>
                          
                          {notification.action && (
                            <motion.button
                              whileHover={{ scale: 1.05 }}
                              whileTap={{ scale: 0.95 }}
                              className="mt-2 text-xs bg-primary-100 text-primary-700 px-2 py-1 rounded hover:bg-primary-200 transition-colors"
                              onClick={(e) => {
                                e.stopPropagation();
                                // Handle action - could navigate to URL
                                console.log('Navigate to:', notification.action?.url);
                              }}
                            >
                              {notification.action.text}
                            </motion.button>
                          )}
                        </div>
                        
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            dismissNotification(notification.id);
                          }}
                          className="text-gray-400 hover:text-gray-600 ml-2"
                        >
                          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                          </svg>
                        </button>
                      </div>
                      
                      {!notification.read && (
                        <div className="w-2 h-2 bg-primary-500 rounded-full absolute top-2 right-2"></div>
                      )}
                    </motion.div>
                  ))
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Toast Notifications for New Messages */}
      <AnimatePresence>
        {notifications
          .filter(n => !n.read)
          .slice(0, 1) // Show only the latest unread notification as toast
          .map((notification) => (
            <motion.div
              key={`toast-${notification.id}`}
              initial={{ opacity: 0, x: 300 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 300 }}
              className="fixed top-4 right-4 z-60 bg-white shadow-xl border border-gray-200 rounded-lg p-4 max-w-sm"
              style={{ marginTop: '4rem' }} // Space below any header
            >
              <div className="flex items-start gap-3">
                <div className="text-2xl">{notification.icon}</div>
                <div className="flex-1">
                  <h4 className="text-sm font-medium text-gray-900 mb-1">
                    {notification.title}
                  </h4>
                  <p className="text-xs text-gray-700">
                    {notification.message}
                  </p>
                </div>
                <button
                  onClick={() => dismissNotification(notification.id)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </button>
              </div>
            </motion.div>
          ))
        }
      </AnimatePresence>
    </>
  );
};

export default NotificationSystem;