'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { startGame, gameAction } from '@/utils/api';
import { getGameEncouragement } from '@/utils/gameLogic';
import { fadeInAnimation, scaleAnimation } from '@/utils/animations';

interface TicTacToeProps {
  userId: string;
}

const TicTacToeGame: React.FC<TicTacToeProps> = ({ userId }) => {
  const [board, setBoard] = useState<(string | null)[]>(Array(9).fill(null));
  const [sessionId, setSessionId] = useState<string>('');
  const [gameStatus, setGameStatus] = useState<'waiting' | 'playing' | 'won' | 'lost' | 'draw'>('waiting');
  const [message, setMessage] = useState('Ready to play? Click Start Game!');
  const [playerSymbol] = useState('X');
  const [currentTurn, setCurrentTurn] = useState<'player' | 'ai'>('player');
  const [winStreak, setWinStreak] = useState(0);

  const winningCombinations = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
    [0, 3, 6], [1, 4, 7], [2, 5, 8], // columns
    [0, 4, 8], [2, 4, 6] // diagonals
  ];

  const checkWinner = (board: (string | null)[]) => {
    for (const combo of winningCombinations) {
      const [a, b, c] = combo;
      if (board[a] && board[a] === board[b] && board[a] === board[c]) {
        return { winner: board[a], combination: combo };
      }
    }
    if (board.every(cell => cell !== null)) {
      return { winner: 'draw', combination: [] };
    }
    return null;
  };

  const startNewGame = async () => {
    try {
      const response = await startGame(userId, 'tic-tac-toe');
      setSessionId(response.session_id);
      setBoard(Array(9).fill(null));
      setGameStatus('playing');
      setCurrentTurn('player');
      setMessage('Your turn! Click any empty square.');
    } catch (error) {
      console.error('Failed to start game:', error);
      setMessage('Could not start game. Playing offline mode!');
      setBoard(Array(9).fill(null));
      setGameStatus('playing');
      setCurrentTurn('player');
    }
  };

  const makeMove = async (index: number) => {
    if (board[index] || gameStatus !== 'playing' || currentTurn !== 'player') return;

    const newBoard = [...board];
    newBoard[index] = playerSymbol;
    setBoard(newBoard);
    setCurrentTurn('ai');
    setMessage('AI is thinking...');

    // Check if player won
    const result = checkWinner(newBoard);
    if (result) {
      handleGameEnd(result, newBoard);
      return;
    }

    // AI move (favoring user)
    setTimeout(async () => {
      try {
        if (sessionId) {
          const response = await gameAction(userId, sessionId, 'tic-tac-toe', { move: index });
          if (response.board) {
            setBoard(response.board);
            const aiResult = checkWinner(response.board);
            if (aiResult) {
              handleGameEnd(aiResult, response.board);
            } else {
              setCurrentTurn('player');
              setMessage('Your turn!');
            }
            return;
          }
        }

        // Offline AI logic (user-favoring)
        const emptySpots = newBoard.map((cell, idx) => cell === null ? idx : null).filter(x => x !== null) as number[];
        if (emptySpots.length > 0) {
          // AI deliberately makes suboptimal moves 70% of the time
          let aiMove;
          if (Math.random() < 0.7) {
            aiMove = emptySpots[Math.floor(Math.random() * emptySpots.length)];
          } else {
            // Occasionally make a decent move
            aiMove = emptySpots[0];
          }
          
          newBoard[aiMove] = 'O';
          setBoard(newBoard);
          
          const aiResult = checkWinner(newBoard);
          if (aiResult) {
            handleGameEnd(aiResult, newBoard);
          } else {
            setCurrentTurn('player');
            setMessage('Your turn!');
          }
        }
      } catch (error) {
        console.error('AI move error:', error);
        setCurrentTurn('player');
        setMessage('Your turn!');
      }
    }, 1000 + Math.random() * 1500); // 1-2.5 second delay
  };

  const handleGameEnd = (result: any, finalBoard: (string | null)[]) => {
    if (result.winner === playerSymbol) {
      setGameStatus('won');
      const newStreak = winStreak + 1;
      setWinStreak(newStreak);
      setMessage(getGameEncouragement(true, newStreak));
    } else if (result.winner === 'O') {
      setGameStatus('lost');
      setWinStreak(0);
      setMessage(getGameEncouragement(false, 0));
    } else {
      setGameStatus('draw');
      setMessage("It's a draw! Great strategic thinking! 🤝");
    }
  };

  const getCellColor = (index: number) => {
    const result = checkWinner(board);
    if (result?.combination.includes(index)) {
      return result.winner === playerSymbol ? 'bg-green-200' : 'bg-red-200';
    }
    return 'bg-white hover:bg-gray-50';
  };

  return (
    <div className="glass-card p-6 max-w-md mx-auto">
      <motion.div {...fadeInAnimation}>
        <div className="text-center mb-6">
          <h3 className="text-2xl font-bold text-gray-800 mb-2">Tic-Tac-Toe</h3>
          <div className="flex justify-center items-center gap-4 mb-4">
            <span className="text-sm text-gray-600">Win Streak: {winStreak}</span>
            <span className="text-xs bg-yellow-100 text-yellow-800 px-2 py-1 rounded-full">
              AI plays easy! 😊
            </span>
          </div>
        </div>

        {/* Game Board */}
        <div className="grid grid-cols-3 gap-2 mb-6 aspect-square">
          {board.map((cell, index) => (
            <motion.button
              key={index}
              whileHover={!cell && gameStatus === 'playing' && currentTurn === 'player' ? { scale: 1.05 } : {}}
              whileTap={!cell && gameStatus === 'playing' && currentTurn === 'player' ? { scale: 0.95 } : {}}
              onClick={() => makeMove(index)}
              disabled={!!cell || gameStatus !== 'playing' || currentTurn !== 'player'}
              className={`
                aspect-square flex items-center justify-center text-3xl font-bold border-2 border-gray-300 rounded-lg transition-all duration-200
                ${getCellColor(index)}
                ${!cell && gameStatus === 'playing' && currentTurn === 'player' ? 'cursor-pointer' : 'cursor-not-allowed'}
              `}
            >
              <AnimatePresence>
                {cell && (
                  <motion.span
                    {...scaleAnimation}
                    className={cell === playerSymbol ? 'text-blue-600' : 'text-red-500'}
                  >
                    {cell}
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>
          ))}
        </div>

        {/* Game Status */}
        <motion.div
          key={message}
          {...fadeInAnimation}
          className="text-center mb-4"
        >
          <p className={`text-lg font-medium ${
            gameStatus === 'won' ? 'text-green-600' : 
            gameStatus === 'lost' ? 'text-red-600' : 
            'text-gray-700'
          }`}>
            {message}
          </p>
        </motion.div>

        {/* Game Controls */}
        <div className="flex justify-center">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={startNewGame}
            className="btn-primary"
          >
            {gameStatus === 'waiting' ? 'Start Game' : 'New Game'}
          </motion.button>
        </div>

        {/* Game Instructions */}
        <div className="mt-6 text-xs text-gray-500 space-y-1 text-center">
          <p>🎯 Get three in a row to win!</p>
          <p>💝 Saathi AI plays gently to help you succeed</p>
          <p>🏆 Build your winning streak!</p>
        </div>
      </motion.div>
    </div>
  );
};

export default TicTacToeGame;