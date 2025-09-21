'use client';

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { sendVoice } from '@/utils/api';
import { fadeInAnimation, scaleAnimation } from '@/utils/animations';

interface VoiceRecorderProps {
  userId: string;
  sessionId: string;
  onTranscriptReceived?: (transcript: string) => void;
  onResponseReceived?: (response: string, mood: string) => void;
}

const VoiceRecorder: React.FC<VoiceRecorderProps> = ({
  userId,
  sessionId,
  onTranscriptReceived,
  onResponseReceived
}) => {
  const [isRecording, setIsRecording] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [response, setResponse] = useState('');
  const [audioLevel, setAudioLevel] = useState(0);
  
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const audioContextRef = useRef<AudioContext | null>(null);
  const analyzerRef = useRef<AnalyserNode | null>(null);
  const animationFrameRef = useRef<number>();

  // Audio visualization
  const updateAudioLevel = () => {
    if (!analyzerRef.current) return;
    
    const dataArray = new Uint8Array(analyzerRef.current.frequencyBinCount);
    analyzerRef.current.getByteFrequencyData(dataArray);
    
    const average = dataArray.reduce((a, b) => a + b) / dataArray.length;
    setAudioLevel(average / 255);
    
    if (isRecording) {
      animationFrameRef.current = requestAnimationFrame(updateAudioLevel);
    }
  };

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      
      // Setup audio context for visualization
      audioContextRef.current = new AudioContext();
      analyzerRef.current = audioContextRef.current.createAnalyser();
      const source = audioContextRef.current.createMediaStreamSource(stream);
      source.connect(analyzerRef.current);
      
      // Setup media recorder
      mediaRecorderRef.current = new MediaRecorder(stream);
      audioChunksRef.current = [];
      
      mediaRecorderRef.current.ondataavailable = (event) => {
        audioChunksRef.current.push(event.data);
      };
      
      mediaRecorderRef.current.onstop = async () => {
        setIsProcessing(true);
        const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
        const audioFile = new File([audioBlob], 'voice.webm', { type: 'audio/webm' });
        
        try {
          const result = await sendVoice(userId, sessionId, audioFile);
          setTranscript(result.transcript || '');
          setResponse(result.reply || '');
          
          onTranscriptReceived?.(result.transcript || '');
          onResponseReceived?.(result.reply || '', result.mood || 'neutral');
          
          // Play AI response audio if available
          if (result.reply_audio_b64) {
            const audioData = `data:audio/mp3;base64,${result.reply_audio_b64}`;
            const audio = new Audio(audioData);
            audio.play().catch(console.error);
          }
        } catch (error) {
          console.error('Voice processing error:', error);
          setResponse('Sorry, I had trouble processing your voice. Could you try again?');
        } finally {
          setIsProcessing(false);
        }
        
        // Cleanup
        stream.getTracks().forEach(track => track.stop());
        audioContextRef.current?.close();
      };
      
      mediaRecorderRef.current.start();
      setIsRecording(true);
      updateAudioLevel();
      
    } catch (error) {
      console.error('Microphone access denied:', error);
      alert('Please allow microphone access to use voice features');
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    }
  };

  const toggleRecording = () => {
    if (isRecording) {
      stopRecording();
    } else {
      startRecording();
    }
  };

  useEffect(() => {
    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
      audioContextRef.current?.close();
    };
  }, []);

  return (
    <div className="glass-card p-6 max-w-md mx-auto">
      <motion.div
        {...fadeInAnimation}
        className="text-center"
      >
        <h3 className="text-xl font-semibold mb-6 text-gray-800">Voice Journaling</h3>
        
        {/* Recording Button with Visualization */}
        <div className="relative mb-6">
          <motion.button
            onClick={toggleRecording}
            disabled={isProcessing}
            className={`relative w-24 h-24 rounded-full flex items-center justify-center text-white font-semibold transition-all duration-300 ${
              isRecording 
                ? 'bg-red-500 shadow-lg' 
                : isProcessing 
                ? 'bg-gray-400 cursor-not-allowed' 
                : 'bg-primary-500 hover:bg-primary-600 shadow-md hover:shadow-lg'
            }`}
            whileHover={!isProcessing ? { scale: 1.05 } : {}}
            whileTap={!isProcessing ? { scale: 0.95 } : {}}
            animate={isRecording ? {
              boxShadow: `0 0 0 ${10 + audioLevel * 20}px rgba(239, 68, 68, 0.2)`
            } : {}}
          >
            {isProcessing ? (
              <div className="w-8 h-8 border-3 border-white border-t-transparent rounded-full animate-spin" />
            ) : isRecording ? (
              <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8 7a2 2 0 114 0v4a2 2 0 11-4 0V7z" clipRule="evenodd" />
              </svg>
            ) : (
              <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M7 4a3 3 0 016 0v4a3 3 0 11-6 0V4zm4 10.93A7.001 7.001 0 0017 8a1 1 0 10-2 0A5 5 0 015 8a1 1 0 00-2 0 7.001 7.001 0 006 6.93V17H6a1 1 0 100 2h8a1 1 0 100-2h-3v-2.07z" clipRule="evenodd" />
              </svg>
            )}
          </motion.button>
          
          {/* Audio Level Indicator */}
          {isRecording && (
            <motion.div
              className="absolute inset-0 rounded-full border-4 border-red-400"
              animate={{
                scale: 1 + audioLevel * 0.3,
                opacity: 0.7 - audioLevel * 0.2
              }}
              transition={{ duration: 0.1 }}
            />
          )}
        </div>

        {/* Status Text */}
        <div className="mb-4">
          {isRecording && (
            <motion.p
              {...scaleAnimation}
              className="text-red-600 font-medium flex items-center justify-center gap-2"
            >
              <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse" />
              Recording... Tap to stop
            </motion.p>
          )}
          
          {isProcessing && (
            <motion.p
              {...scaleAnimation}
              className="text-primary-600 font-medium"
            >
              Processing your voice...
            </motion.p>
          )}
          
          {!isRecording && !isProcessing && (
            <p className="text-gray-600">
              Tap to start voice journaling
            </p>
          )}
        </div>

        {/* Transcript */}
        <AnimatePresence>
          {transcript && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="mb-4 p-4 bg-blue-50 rounded-lg"
            >
              <h4 className="font-medium text-blue-800 mb-2">You said:</h4>
              <p className="text-blue-700 text-sm italic">"{transcript}"</p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* AI Response */}
        <AnimatePresence>
          {response && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="p-4 bg-wellness-happy/20 rounded-lg"
            >
              <h4 className="font-medium text-gray-800 mb-2">Saathi's response:</h4>
              <p className="text-gray-700 text-sm">{response}</p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Instructions */}
        <div className="mt-6 text-xs text-gray-500 space-y-1">
          <p>🎤 Speak naturally about your feelings</p>
          <p>🔒 Your voice is processed securely</p>
          <p>🤖 Saathi will respond with empathy</p>
        </div>
      </motion.div>
    </div>
  );
};

export default VoiceRecorder;