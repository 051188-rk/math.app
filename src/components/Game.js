import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { DndContext, closestCenter } from '@dnd-kit/core';
import { useGame } from '../context/GameContext.js';
import EquationBeam from './EquationBeam.js';
import OperationTray from './OperationTray.js';
import FeedbackOverlay from './FeedbackOverlay.js';
import { isEquationSolved, getSolution } from '../utils/gameState.js';
import styles from './Game.module.css';

const Game = () => {
  const {
    level, gameState, showCelebration, isLastLevel, currentLevel, totalLevels,
    applyOperation, nextLevel, previousLevel, resetLevel, clearError, triggerCelebration
  } = useGame();

  const isSolved = isEquationSolved(gameState.left, gameState.right);
  const solution = isSolved ? getSolution(gameState.right) : null;

  useEffect(() => {
    if (isSolved && !showCelebration) {
      triggerCelebration();
    }
  }, [isSolved, showCelebration, triggerCelebration]);

  const handleDragEnd = (event) => {
    if (event.over && event.over.id === 'equation-beam' && event.active.data.current) {
      applyOperation(event.active.data.current.operation);
    }
  };

  return (
    <DndContext collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
      <div className={styles.gameScreen}>
        <div className="container">
          {/* Header */}
          <motion.header 
            className={styles.header}
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className={styles.headerTitle}>EquationBuilder Visual</h1>
            <p className={styles.levelInfo}>Level {currentLevel} of {totalLevels}: {level.name}</p>
            <p className={styles.levelDescription}>{level.description}</p>
          </motion.header>

          {/* Progress Bar */}
          <div className={styles.progressBarContainer}>
            <motion.div
              className={styles.progressBarFill}
              animate={{ width: `${(currentLevel / totalLevels) * 100}%` }}
            />
          </div>

          {/* Main Game Area */}
          <div className={styles.mainGameArea}>
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0, transition: { delay: 0.2 } }}
            >
              <EquationBeam
                leftExpr={gameState.left}
                rightExpr={gameState.right}
                error={gameState.error}
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0, transition: { delay: 0.4 } }}
            >
              <OperationTray availableTokens={level.availableTokens} />
            </motion.div>
          </div>

          {/* Controls */}
          <motion.div 
            className={styles.controls}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0, transition: { delay: 0.6 } }}
          >
            <button onClick={previousLevel} disabled={currentLevel <= 1} className={`beautiful-button secondary ${styles.controlButton}`}>Previous</button>
            <button onClick={resetLevel} className={`beautiful-button secondary ${styles.controlButton}`}>Reset</button>
            <button onClick={nextLevel} disabled={!isSolved || isLastLevel} className={`beautiful-button ${styles.controlButton}`}>
              {isLastLevel ? 'Complete!' : 'Next Level'}
            </button>
          </motion.div>

          {isLastLevel && isSolved && (
            <motion.div 
              className={styles.completionMessage}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1, transition: { delay: 0.5 } }}
            >
              <h2 className={styles.completionTitle}>Congratulations!</h2>
              <p>You've completed all levels and mastered the equations!</p>
            </motion.div>
          )}
        </div>

        <FeedbackOverlay
          showCelebration={showCelebration}
          error={gameState.error}
          onClearError={clearError}
          isSolved={isSolved}
          solution={solution}
        />
      </div>
    </DndContext>
  );
};

export default Game;