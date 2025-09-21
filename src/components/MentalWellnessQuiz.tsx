'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { fadeInAnimation, scaleAnimation } from '@/utils/animations';

interface MentalWellnessQuizProps {
  userId: string;
}

interface Question {
  id: number;
  question: string;
  options: string[];
  correct: number;
  explanation: string;
  encouragement: string;
}

const wellnessQuestions: Question[] = [
  {
    id: 1,
    question: "What's a healthy way to manage stress?",
    options: ["Ignore it completely", "Practice deep breathing", "Work harder", "Avoid all challenges"],
    correct: 1,
    explanation: "Deep breathing activates your body's relaxation response!",
    encouragement: "Great choice! You understand healthy coping strategies! 🌟"
  },
  {
    id: 2,
    question: "How much sleep should young adults get per night?",
    options: ["4-5 hours", "6-7 hours", "7-9 hours", "10+ hours"],
    correct: 2,
    explanation: "7-9 hours is optimal for cognitive function and emotional wellbeing.",
    encouragement: "Perfect! You know the importance of good sleep! 😴"
  },
  {
    id: 3,
    question: "What's the best response when feeling overwhelmed?",
    options: ["Push through it alone", "Take a break and ask for help", "Give up completely", "Pretend everything is fine"],
    correct: 1,
    explanation: "Taking breaks and seeking support shows wisdom and self-care!",
    encouragement: "Excellent! Asking for help is a sign of strength! 💪"
  },
  {
    id: 4,
    question: "Which activity is great for mental wellness?",
    options: ["Social media scrolling", "Regular exercise", "Staying indoors all day", "Comparing yourself to others"],
    correct: 1,
    explanation: "Exercise releases endorphins - natural mood boosters!",
    encouragement: "Amazing! You understand how movement helps mental health! 🏃‍♀️"
  },
  {
    id: 5,
    question: "When facing a difficult emotion, it's best to:",
    options: ["Suppress it immediately", "Acknowledge and process it", "Distract yourself constantly", "Judge yourself for feeling it"],
    correct: 1,
    explanation: "Acknowledging emotions helps you process them healthily.",
    encouragement: "Wonderful! Emotional awareness is key to wellbeing! 🎭"
  }
];

const MentalWellnessQuiz: React.FC<MentalWellnessQuizProps> = ({ userId }) => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [gameState, setGameState] = useState<'playing' | 'finished' | 'waiting'>('waiting');
  const [answered, setAnswered] = useState(false);

  const startQuiz = () => {
    setGameState('playing');
    setCurrentQuestion(0);
    setScore(0);
    setSelectedAnswer(null);
    setShowResult(false);
    setAnswered(false);
  };

  const selectAnswer = (answerIndex: number) => {
    if (answered) return;
    
    setSelectedAnswer(answerIndex);
    setAnswered(true);
    
    const isCorrect = answerIndex === wellnessQuestions[currentQuestion].correct;
    if (isCorrect) {
      setScore(score + 1);
    }
    
    setShowResult(true);
  };

  const nextQuestion = () => {
    if (currentQuestion < wellnessQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
      setShowResult(false);
      setAnswered(false);
    } else {
      setGameState('finished');
    }
  };

  const resetQuiz = () => {
    setGameState('waiting');
    setCurrentQuestion(0);
    setScore(0);
    setSelectedAnswer(null);
    setShowResult(false);
    setAnswered(false);
  };

  const getScoreMessage = () => {
    const percentage = (score / wellnessQuestions.length) * 100;
    if (percentage >= 80) return "Outstanding! You're a mental wellness champion! 🏆";
    if (percentage >= 60) return "Great job! You have solid wellness knowledge! ⭐";
    if (percentage >= 40) return "Good effort! Keep learning about mental wellness! 💪";
    return "Every step counts! You're on a great learning journey! 🌱";
  };

  const currentQ = wellnessQuestions[currentQuestion];

  if (gameState === 'waiting') {
    return (
      <div className="glass-card p-6 max-w-md mx-auto">
        <motion.div {...fadeInAnimation} className="text-center">
          <h3 className="text-2xl font-bold text-gray-800 mb-4">Mental Wellness Quiz</h3>
          <div className="mb-6">
            <div className="text-6xl mb-4">🧠</div>
            <p className="text-gray-600 mb-4">
              Test your knowledge about mental wellness and learn helpful tips!
            </p>
            <div className="text-xs bg-blue-100 text-blue-800 px-3 py-2 rounded-full inline-block">
              {wellnessQuestions.length} questions • Educational & Fun
            </div>
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={startQuiz}
            className="btn-primary"
          >
            Start Quiz
          </motion.button>
        </motion.div>
      </div>
    );
  }

  if (gameState === 'finished') {
    return (
      <div className="glass-card p-6 max-w-md mx-auto">
        <motion.div {...fadeInAnimation} className="text-center">
          <h3 className="text-2xl font-bold text-gray-800 mb-4">Quiz Complete!</h3>
          <div className="mb-6">
            <div className="text-6xl mb-4">🎉</div>
            <div className="text-3xl font-bold text-primary-600 mb-2">
              {score}/{wellnessQuestions.length}
            </div>
            <p className="text-lg font-medium text-gray-700 mb-4">
              {getScoreMessage()}
            </p>
            <div className="bg-gradient-to-r from-green-100 to-blue-100 p-4 rounded-lg">
              <p className="text-sm text-gray-700">
                Remember: Taking care of your mental health is just as important as physical health. 
                You're already on the right path by learning! 💝
              </p>
            </div>
          </div>
          <div className="flex gap-3 justify-center">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={resetQuiz}
              className="btn-primary"
            >
              Try Again
            </motion.button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="glass-card p-6 max-w-lg mx-auto">
      <motion.div {...fadeInAnimation}>
        {/* Progress Header */}
        <div className="mb-6">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-medium text-gray-600">
              Question {currentQuestion + 1} of {wellnessQuestions.length}
            </span>
            <span className="text-sm font-medium text-primary-600">
              Score: {score}
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className="bg-primary-500 h-2 rounded-full transition-all duration-300"
              style={{ width: `${((currentQuestion + 1) / wellnessQuestions.length) * 100}%` }}
            />
          </div>
        </div>

        {/* Question */}
        <motion.div
          key={currentQuestion}
          {...scaleAnimation}
          className="mb-6"
        >
          <h4 className="text-lg font-semibold text-gray-800 mb-4">
            {currentQ.question}
          </h4>

          {/* Answer Options */}
          <div className="space-y-3">
            {currentQ.options.map((option, index) => (
              <motion.button
                key={index}
                whileHover={!answered ? { scale: 1.02 } : {}}
                whileTap={!answered ? { scale: 0.98 } : {}}
                onClick={() => selectAnswer(index)}
                disabled={answered}
                className={`w-full p-4 text-left rounded-lg border-2 transition-all duration-200 ${
                  answered
                    ? index === currentQ.correct
                      ? 'bg-green-100 border-green-500 text-green-800'
                      : index === selectedAnswer
                      ? 'bg-red-100 border-red-500 text-red-800'
                      : 'bg-gray-100 border-gray-300 text-gray-600'
                    : 'bg-white border-gray-300 hover:border-primary-400 hover:bg-primary-50'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className={`flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center text-sm font-semibold ${
                    answered
                      ? index === currentQ.correct
                        ? 'bg-green-500 border-green-500 text-white'
                        : index === selectedAnswer
                        ? 'bg-red-500 border-red-500 text-white'
                        : 'border-gray-400 text-gray-400'
                      : 'border-gray-400 text-gray-600'
                  }`}>
                    {String.fromCharCode(65 + index)}
                  </span>
                  <span>{option}</span>
                  {answered && index === currentQ.correct && (
                    <span className="ml-auto text-green-600">✓</span>
                  )}
                  {answered && index === selectedAnswer && index !== currentQ.correct && (
                    <span className="ml-auto text-red-600">✗</span>
                  )}
                </div>
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Result and Explanation */}
        <AnimatePresence>
          {showResult && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="mb-6"
            >
              <div className={`p-4 rounded-lg mb-4 ${
                selectedAnswer === currentQ.correct
                  ? 'bg-green-50 border-l-4 border-green-500'
                  : 'bg-orange-50 border-l-4 border-orange-500'
              }`}>
                <p className="font-medium text-gray-800 mb-2">
                  {selectedAnswer === currentQ.correct ? currentQ.encouragement : "Not quite, but great effort!"}
                </p>
                <p className="text-sm text-gray-700">
                  {currentQ.explanation}
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Navigation */}
        <div className="flex justify-center">
          {showResult && (
            <motion.button
              {...scaleAnimation}
              onClick={nextQuestion}
              className="btn-primary"
            >
              {currentQuestion < wellnessQuestions.length - 1 ? 'Next Question' : 'Finish Quiz'}
            </motion.button>
          )}
        </div>
      </motion.div>
    </div>
  );
};

export default MentalWellnessQuiz;