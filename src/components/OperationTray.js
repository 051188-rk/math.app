import React from 'react';
import { motion } from 'framer-motion';
import OperationToken from './OperationToken.js';
import styles from './OperationTray.module.css';

const OperationTray = ({ availableTokens, disabledTokens = [] }) => {
  return (
    <div className={styles.trayWrapper}>
      <motion.h3
        className={styles.trayTitle}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        Available Operations
      </motion.h3>
      
      <div className={styles.tokenGrid}>
        {availableTokens.map((token, index) => (
          <motion.div
            key={`${token.opType}-${token.operand}`}
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 + index * 0.1, type: "spring" }}
          >
            <OperationToken
              opType={token.opType}
              operand={token.operand}
            />
          </motion.div>
        ))}
      </div>
      
      {availableTokens.length === 0 && (
        <div className={styles.emptyState}>
          No operations available.
        </div>
      )}
    </div>
  );
};

export default OperationTray;