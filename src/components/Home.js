import React from 'react';
import { motion } from 'framer-motion';
import { useGame } from '../context/GameContext.js';
import { Target, MousePointerClick, CheckSquare, Trophy, Play } from 'lucide-react';
import styles from './Home.module.css';

const Home = () => {
  const { totalLevels, startGame } = useGame();

  const steps = [
    { text: 'Drag operation tokens to the equation beam.', icon: MousePointerClick, color: '#3B82F6' },
    { text: 'Watch the balance beam tilt as you apply operations.', icon: Target, color: '#10B981' },
    { text: 'Solve for x by isolating it on one side.', icon: CheckSquare, color: '#8B5CF6' },
    { text: `Complete all ${totalLevels} levels to master algebra!`, icon: Trophy, color: '#F59E0B' },
  ];

  return (
    <div className={styles.homeContainer}>
      <div className={styles.mainContent}>
        <motion.h1 className={styles.title}>
          EquationBuilder Visual
        </motion.h1>
        
        <motion.p className={styles.subtitle}>
          Master algebra by visually solving equations with drag-and-drop operations. A fun and interactive way to learn!
        </motion.p>
        
        <div className={styles.howToPlayCard}>
          <h2 className={styles.howToPlayTitle}>How to Play</h2>
          <div className="space-y-4">
            {steps.map((step, index) => (
              <div key={index} className={styles.step}>
                <span className={styles.stepNumber} style={{ backgroundColor: step.color }}>
                  <step.icon size={20} />
                </span>
                <span>{step.text}</span>
              </div>
            ))}
          </div>
        </div>

        <motion.div
          className={styles.footerText}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          Perfect for grades 4-7 • Interactive • Visual • Fun!
        </motion.div>

        <motion.div
          className={styles.buttonContainer}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2 }}
        >
          <button onClick={startGame} className="beautiful-button flex items-center gap-2">
            <Play />
            Start Learning!
          </button>
        </motion.div>
      </div>
    </div>
  );
};

export default Home;