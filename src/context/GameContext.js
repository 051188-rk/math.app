import React, { createContext, useContext, useReducer, useState } from 'react';
import { gameStateReducer, createInitialGameState } from '../utils/gameState.js';
import { getLevel, getNextLevel, getTotalLevels } from '../utils/levels.js';

const GameContext = createContext();

export const useGame = () => {
  const context = useContext(GameContext);
  if (!context) {
    throw new Error('useGame must be used within a GameProvider');
  }
  return context;
};

export const GameProvider = ({ children }) => {
  const [currentLevel, setCurrentLevel] = useState(1);
  const [gameStarted, setGameStarted] = useState(false);
  const [gameState, dispatch] = useReducer(
    gameStateReducer,
    createInitialGameState(getLevel(1).left, getLevel(1).right)
  );
  const [showCelebration, setShowCelebration] = useState(false);
  const [showHint, setShowHint] = useState(false);

  const level = getLevel(currentLevel);
  const isLastLevel = currentLevel >= getTotalLevels();

  const startGame = () => setGameStarted(true);
  const endGame = () => setGameStarted(false);

  const applyOperation = (operation) => {
    dispatch({ type: 'APPLY_OPERATION', operation });
  };

  const resetLevel = () => {
    dispatch({ 
      type: 'RESET_LEVEL', 
      left: level.left, 
      right: level.right 
    });
    setShowHint(false);
  };

  const nextLevel = () => {
    const next = getNextLevel(currentLevel);
    if (next) {
      setCurrentLevel(currentLevel + 1);
      dispatch({ 
        type: 'RESET_LEVEL', 
        left: next.left, 
        right: next.right 
      });
      setShowHint(false);
    }
  };

  const previousLevel = () => {
    if (currentLevel > 1) {
      const prev = getLevel(currentLevel - 1);
      setCurrentLevel(currentLevel - 1);
      dispatch({ 
        type: 'RESET_LEVEL', 
        left: prev.left, 
        right: prev.right 
      });
      setShowHint(false);
    }
  };

  const clearError = () => {
    dispatch({ type: 'CLEAR_ERROR' });
  };

  const toggleHint = () => {
    setShowHint(!showHint);
  };

  const triggerCelebration = () => {
    setShowCelebration(true);
    setTimeout(() => setShowCelebration(false), 3000);
  };

  const value = {
    // State
    currentLevel,
    level,
    gameState,
    showCelebration,
    showHint,
    isLastLevel,
    gameStarted,
    totalLevels: getTotalLevels(),
    
    // Actions
    startGame,
    endGame,
    applyOperation,
    resetLevel,
    nextLevel,
    previousLevel,
    clearError,
    toggleHint,
    triggerCelebration
  };

  return (
    <GameContext.Provider value={value}>
      {children}
    </GameContext.Provider>
  );
};
