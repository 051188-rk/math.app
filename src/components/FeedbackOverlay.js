import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertTriangle, X, CheckCircle } from 'lucide-react';
import styles from './FeedbackOverlay.module.css';

// Using a library like canvas-confetti would be better for performance,
// but for a simple effect, this is fine.
const Confetti = () => [...Array(50)].map((_, i) => (
    <motion.div
        key={i}
        className="absolute w-3 h-3 rounded-full"
        style={{
            left: `${Math.random() * 100}%`,
            top: '-20px',
            background: ['#EC4899', '#F9A8D4', '#8B5CF6', '#A78BFA'][i % 4]
        }}
        animate={{
            y: window.innerHeight + 20,
            x: (Math.random() - 0.5) * window.innerWidth / 2,
            rotate: Math.random() * 360,
            scale: [0, 1, 0]
        }}
        transition={{
            duration: 3 + Math.random() * 2,
            delay: Math.random(),
            ease: "linear"
        }}
    />
));

const FeedbackOverlay = ({ showCelebration, error, onClearError, solution }) => {
  return (
    <>
      <AnimatePresence>
        {error && (
          <motion.div
            className={styles.errorToast}
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 100, transition: { duration: 0.2 } }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
          >
            <AlertTriangle size={24} />
            <span className={styles.errorText}>{error}</span>
            <button onClick={onClearError} className={styles.closeButton}><X size={20}/></button>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showCelebration && (
          <div className={styles.celebrationOverlay}>
            <Confetti />
            <motion.div
              initial={{ scale: 0.7, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.7, opacity: 0 }}
              transition={{ type: "spring", stiffness: 200, damping: 15 }}
            >
              <div className={styles.successMessage}>
                <CheckCircle className="mx-auto h-16 w-16 text-green-500 mb-4" strokeWidth={1.5} />
                <h2 className={styles.successTitle}>Excellent!</h2>
                <p className={styles.successSubtitle}>Equation Solved!</p>
                {solution !== null && (
                  <p className={styles.successSolution}>x = {solution}</p>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};

export default FeedbackOverlay;