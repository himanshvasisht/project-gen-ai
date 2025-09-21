'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Stage, Layer, Circle, Rect, Text } from 'react-konva';
import { fadeInAnimation, scaleAnimation } from '@/utils/animations';

interface LudoBoardProps {
  userId: string;
}

const LudoBoard: React.FC<LudoBoardProps> = ({ userId }) => {
  const [gameState, setGameState] = useState<'waiting' | 'playing' | 'won'>('waiting');
  const [currentPlayer, setCurrentPlayer] = useState<'user' | 'ai'>('user');
  const [diceValue, setDiceValue] = useState(1);
  const [userPosition, setUserPosition] = useState(0);
  const [aiPosition, setAiPosition] = useState(0);
  const [message, setMessage] = useState('Ready to play Ludo? Roll the dice!');
  const [isRolling, setIsRolling] = useState(false);

  const boardSize = 300;
  const pathPositions = [
    // Simplified Ludo path (just outer track)
    { x: 50, y: 250 }, { x: 100, y: 250 }, { x: 150, y: 250 }, { x: 200, y: 250 }, { x: 250, y: 250 },
    { x: 250, y: 200 }, { x: 250, y: 150 }, { x: 250, y: 100 }, { x: 250, y: 50 },
    { x: 200, y: 50 }, { x: 150, y: 50 }, { x: 100, y: 50 }, { x: 50, y: 50 },
    { x: 50, y: 100 }, { x: 50, y: 150 }, { x: 50, y: 200 }
  ];

  const rollDice = async () => {
    if (isRolling || gameState !== 'playing') return;
    
    setIsRolling(true);
    setMessage('Rolling dice...');
    
    // Animate dice roll
    const rollAnimation = setInterval(() => {
      setDiceValue(Math.floor(Math.random() * 6) + 1);
    }, 100);
    
    setTimeout(() => {
      clearInterval(rollAnimation);
      const finalRoll = Math.floor(Math.random() * 6) + 1;
      setDiceValue(finalRoll);
      setIsRolling(false);
      
      if (currentPlayer === 'user') {
        moveUserToken(finalRoll);
      } else {
        moveAiToken(finalRoll);
      }
    }, 1000);
  };

  const moveUserToken = (steps: number) => {
    const newPosition = Math.min(userPosition + steps, pathPositions.length - 1);
    setUserPosition(newPosition);
    
    if (newPosition >= pathPositions.length - 1) {
      setGameState('won');
      setMessage('🎉 Congratulations! You won! You\'re amazing at this! 🏆');
      return;
    }
    
    setMessage(`Great roll! You moved ${steps} spaces. AI's turn now.`);
    setCurrentPlayer('ai');
    
    // AI turn after delay
    setTimeout(() => {
      aiTurn();
    }, 1500);
  };

  const moveAiToken = (steps: number) => {
    // AI deliberately moves fewer steps to favor user
    const actualSteps = Math.random() < 0.6 ? Math.max(1, steps - 1) : steps;
    const newPosition = Math.min(aiPosition + actualSteps, pathPositions.length - 1);
    setAiPosition(newPosition);
    
    if (newPosition >= pathPositions.length - 1) {
      setGameState('won');
      setMessage('AI won this time! But you played great! 🌟 Try again?');
      return;
    }
    
    setMessage(`AI moved ${actualSteps} spaces. Your turn to roll!`);
    setCurrentPlayer('user');
  };

  const aiTurn = () => {
    const aiRoll = Math.floor(Math.random() * 6) + 1;
    setDiceValue(aiRoll);
    setMessage(`AI rolled a ${aiRoll}...`);
    
    setTimeout(() => {
      moveAiToken(aiRoll);
    }, 1000);
  };

  const startGame = () => {
    setGameState('playing');
    setUserPosition(0);
    setAiPosition(0);
    setCurrentPlayer('user');
    setDiceValue(1);
    setMessage('Game started! Roll the dice to begin.');
  };

  const resetGame = () => {
    setGameState('waiting');
    setUserPosition(0);
    setAiPosition(0);
    setCurrentPlayer('user');
    setDiceValue(1);
    setMessage('Ready to play Ludo? Roll the dice!');
  };

  return (
    <div className="glass-card p-6 max-w-lg mx-auto">
      <motion.div {...fadeInAnimation}>
        <div className="text-center mb-6">
          <h3 className="text-2xl font-bold text-gray-800 mb-2">Ludo Race</h3>
          <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full">
            AI plays gently! 🎯
          </span>
        </div>

        {/* Game Board */}
        <div className="relative mb-6 flex justify-center">
          <Stage width={boardSize} height={boardSize}>
            <Layer>
              {/* Board Background */}
              <Rect
                x={0}
                y={0}
                width={boardSize}
                height={boardSize}
                fill="#f0f8ff"
                stroke="#ddd"
                strokeWidth={2}
                cornerRadius={10}
              />
              
              {/* Path */}
              {pathPositions.map((pos, index) => (
                <Circle
                  key={index}
                  x={pos.x}
                  y={pos.y}
                  radius={12}
                  fill={index === 0 ? "#10b981" : index === pathPositions.length - 1 ? "#f59e0b" : "#e5e7eb"}
                  stroke="#6b7280"
                  strokeWidth={1}
                />
              ))}
              
              {/* User Token */}
              <Circle
                x={pathPositions[userPosition]?.x || 50}
                y={pathPositions[userPosition]?.y || 250}
                radius={15}
                fill="#3b82f6"
                stroke="#1e40af"
                strokeWidth={2}
              />
              
              {/* AI Token */}
              <Circle
                x={pathPositions[aiPosition]?.x || 50}
                y={pathPositions[aiPosition]?.y || 250}
                radius={15}
                fill="#ef4444"
                stroke="#dc2626"
                strokeWidth={2}
              />
              
              {/* Labels */}
              <Text
                x={20}
                y={280}
                text="START"
                fontSize={12}
                fill="#10b981"
                fontStyle="bold"
              />
              
              <Text
                x={220}
                y={20}
                text="FINISH"
                fontSize={12}
                fill="#f59e0b"
                fontStyle="bold"
              />
            </Layer>
          </Stage>
        </div>

        {/* Dice and Controls */}
        <div className="flex justify-center items-center gap-6 mb-6">
          <div className="text-center">
            <motion.div
              animate={isRolling ? { rotate: 360 } : {}}
              transition={isRolling ? { duration: 0.2, repeat: Infinity, ease: "linear" } : {}}
              className="w-16 h-16 bg-white border-2 border-gray-300 rounded-lg flex items-center justify-center text-2xl font-bold shadow-md mb-2"
            >
              {diceValue}
            </motion.div>
            <p className="text-xs text-gray-600">Dice</p>
          </div>
          
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={gameState === 'waiting' ? startGame : gameState === 'playing' && currentPlayer === 'user' ? rollDice : resetGame}
            disabled={isRolling || (gameState === 'playing' && currentPlayer === 'ai')}
            className={`px-6 py-3 rounded-full font-medium transition-all duration-200 ${
              gameState === 'waiting' ? 'bg-green-500 text-white hover:bg-green-600' :
              gameState === 'playing' && currentPlayer === 'user' ? 'bg-blue-500 text-white hover:bg-blue-600' :
              gameState === 'playing' && currentPlayer === 'ai' ? 'bg-gray-400 text-gray-600 cursor-not-allowed' :
              'bg-orange-500 text-white hover:bg-orange-600'
            }`}
          >
            {gameState === 'waiting' ? 'Start Game' :
             gameState === 'playing' && currentPlayer === 'user' ? 'Roll Dice' :
             gameState === 'playing' && currentPlayer === 'ai' ? 'AI Turn' :
             'Play Again'}
          </motion.button>
        </div>

        {/* Game Status */}
        <motion.div
          key={message}
          {...fadeInAnimation}
          className="text-center mb-4"
        >
          <p className="text-lg font-medium text-gray-700">
            {message}
          </p>
        </motion.div>

        {/* Player Positions */}
        <div className="flex justify-between text-sm text-gray-600 mb-4">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-blue-500 rounded-full"></div>
            <span>You: Position {userPosition + 1}</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-red-500 rounded-full"></div>
            <span>AI: Position {aiPosition + 1}</span>
          </div>
        </div>

        {/* Instructions */}
        <div className="text-xs text-gray-500 space-y-1 text-center">
          <p>🎲 Roll the dice to move forward</p>
          <p>🏁 First to reach the finish line wins!</p>
          <p>💝 AI moves strategically but fairly</p>
        </div>
      </motion.div>
    </div>
  );
};

export default LudoBoard;