// Game logic helpers - AI favors user for positive mental health impact

// Tic-Tac-Toe - AI makes suboptimal moves to let user win
export const aiMoveTicTacToe = (board: (string | null)[], playerSymbol: string = 'X'): number => {
  const aiSymbol = playerSymbol === 'X' ? 'O' : 'X';
  
  // Find empty positions
  const emptyPositions = board.map((cell, index) => cell === null ? index : null).filter(x => x !== null) as number[];
  
  // AI deliberately avoids winning moves and blocking user wins (70% of the time)
  if (Math.random() < 0.7) {
    // Pick a random empty spot instead of optimal move
    return emptyPositions[Math.floor(Math.random() * emptyPositions.length)];
  }
  
  // Sometimes make a decent move to keep it interesting
  return emptyPositions[0];
};

// Card Game - AI plays lower value cards to help user win
export const aiMoveCardGame = (userHand: any[], aiHand: any[], topCard: any) => {
  // Sort AI hand by value (ascending) to play weakest cards
  const playableCards = aiHand.filter(card => 
    card.color === topCard.color || card.value === topCard.value
  );
  
  if (playableCards.length > 0) {
    // Play the lowest value card
    return playableCards.sort((a, b) => a.value - b.value)[0];
  }
  
  // If no playable cards, draw one
  return null;
};

// Chess - Simplified AI that makes reasonable but not optimal moves
export const aiMoveChess = (boardState: any) => {
  // Simplified chess moves - AI makes decent but not threatening moves
  const easyMoves = [
    { from: 'e7', to: 'e5' },
    { from: 'b8', to: 'c6' },
    { from: 'g8', to: 'f6' },
    { from: 'f8', to: 'e7' }
  ];
  
  return easyMoves[Math.floor(Math.random() * easyMoves.length)];
};

// Ludo - AI makes conservative moves
export const aiMoveLudo = (diceRoll: number, aiTokens: any[], userTokens: any[]) => {
  // AI chooses moves that don't aggressively target user tokens
  const possibleMoves = aiTokens.filter(token => token.canMove);
  
  if (possibleMoves.length > 0) {
    // Choose a random possible move instead of strategic one
    return possibleMoves[Math.floor(Math.random() * possibleMoves.length)];
  }
  
  return null;
};

// Game difficulty adjustment based on user performance
export const adjustDifficulty = (userWins: number, totalGames: number) => {
  const winRate = totalGames > 0 ? userWins / totalGames : 0;
  
  if (winRate < 0.3) {
    return 'easy'; // Make AI even easier
  } else if (winRate > 0.7) {
    return 'medium'; // Slightly more challenging
  }
  
  return 'easy'; // Default to easy for mental wellness
};

// Generate encouraging messages based on game outcome
export const getGameEncouragement = (won: boolean, streak: number) => {
  if (won) {
    const winMessages = [
      "Amazing! You're getting better at this! 🎉",
      "Fantastic move! Your strategy is improving! ⭐",
      "Well played! You're on fire! 🔥",
      `Incredible! That's ${streak} wins in a row! 🏆`
    ];
    return winMessages[Math.floor(Math.random() * winMessages.length)];
  } else {
    const encouragingMessages = [
      "Good try! You're learning fast! 💪",
      "Almost had it! You're getting stronger! 🌟",
      "Great effort! Every game makes you better! 🚀",
      "Don't worry! Champions are made through practice! 💎"
    ];
    return encouragingMessages[Math.floor(Math.random() * encouragingMessages.length)];
  }
};