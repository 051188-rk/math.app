import React from 'react';
import { motion } from 'framer-motion';
import { expressionToString } from '../utils/gameState.js';
import styles from './SideDisplay.module.css';

const SideDisplay = ({ expression, side, isSolved = false }) => {
  const expressionText = expressionToString(expression);
  
  return (
    <motion.div
      className={`${styles.displayWrapper} ${isSolved ? styles.solved : ''}`}
      layout
    >
      <motion.div
        className={styles.expressionText}
        key={expressionText} // Re-animate when text changes
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
      >
        {expressionText}
      </motion.div>
      
      <div className={styles.sideLabel}>
        {side}
      </div>
    </motion.div>
  );
};

export default SideDisplay;