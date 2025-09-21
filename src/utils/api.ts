import axios from 'axios';

const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8000/api';
const DEBUG = process.env.NEXT_PUBLIC_DEBUG === 'true';

// Configure axios defaults
axios.defaults.timeout = 10000; // 10 seconds
axios.interceptors.response.use(
  (response) => response,
  (error) => {
    if (DEBUG) {
      console.error('API Error:', error.response?.data || error.message);
    }
    
    // Return mock data when backend is unavailable in development
    if (DEBUG && error.code === 'ECONNREFUSED' || error.response?.status >= 500) {
      return { data: getMockData(error.config.url, error.config.method) };
    }
    
    return Promise.reject(error);
  }
);

// Mock data for development when backend is unavailable
const getMockData = (url: string, method: string) => {
  if (url?.includes('/chat') && method === 'post') {
    return {
      message: "I'm here to support you! How are you feeling today? (Mock response - backend unavailable)",
      mood: 'happy',
      suggestions: ['Tell me more', 'How can I help?', 'What would you like to do?']
    };
  }
  
  if (url?.includes('/voice/process')) {
    return {
      transcript: "Voice processing unavailable - backend not connected",
      response: "I heard you! Unfortunately, voice processing requires the backend to be running.",
      mood: 'calm'
    };
  }
  
  return { message: 'Service temporarily unavailable' };
};

// User Management
export const createUser = async (userData: any) => {
  const response = await axios.post(`${API_BASE}/users`, userData);
  return response.data;
};

// Chat API
export const sendChat = async (userId: string, sessionId: string, message: string, consent = false) => {
  const response = await axios.post(`${API_BASE}/chat`, {
    user_id: userId,
    session_id: sessionId,
    message,
    consent_share_location: consent
  });
  return response.data;
};

// Voice API
export const sendVoice = async (userId: string, sessionId: string, file: File, consent = false) => {
  const formData = new FormData();
  formData.append('file', file);
  formData.append('user_id', userId);
  formData.append('session_id', sessionId || '');
  formData.append('consent_share_location', consent.toString());

  const response = await axios.post(`${API_BASE}/voice`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  });
  return response.data;
};

// Games API
export const startGame = async (userId: string, game: string) => {
  const response = await axios.post(`${API_BASE}/game/start`, { user_id: userId, game });
  return response.data;
};

export const gameAction = async (userId: string, sessionId: string, game: string, action: any) => {
  const response = await axios.post(`${API_BASE}/game/action`, { 
    user_id: userId, 
    session_id: sessionId, 
    game, 
    action 
  });
  return response.data;
};

// Meditation & Workouts
export const fetchMeditations = async () => {
  const response = await axios.get(`${API_BASE}/meditations`);
  return response.data;
};

export const fetchWorkouts = async () => {
  const response = await axios.get(`${API_BASE}/workouts`);
  return response.data;
};

// Mood & Analytics
export const getMoodTrends = async (userId: string) => {
  const response = await axios.get(`${API_BASE}/user/${userId}/mood-trends`);
  return response.data;
};

// Notifications
export const getNotifications = async (userId: string) => {
  const response = await axios.get(`${API_BASE}/notifications/${userId}`);
  return response.data;
};

export const markNotificationRead = async (notificationId: string) => {
  const response = await axios.post(`${API_BASE}/notifications/${notificationId}/read`);
  return response.data;
};