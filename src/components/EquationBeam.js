import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useDroppable } from '@dnd-kit/core';
import SideDisplay from './SideDisplay.js';
import { isEquationSolved, getSolution } from '../utils/gameState.js';
import { Stage, Layer, Line, Rect } from 'react-konva';
import styles from './EquationBeam.module.css';

const EquationBeam = ({ leftExpr, rightExpr, error }) => {
  const { isOver, setNodeRef } = useDroppable({ id: 'equation-beam' });

  const isSolved = isEquationSolved(leftExpr, rightExpr);
  const solution = isSolved ? getSolution(rightExpr) : null;

  const getBeamTilt = () => {
    if (isSolved) return 0;
    // A more sensitive tilt calculation for visual appeal
    const leftVal = leftExpr.coeff * 5 + leftExpr.constant;
    const rightVal = rightExpr.coeff * 5 + rightExpr.constant;
    const difference = leftVal - rightVal;
    return Math.max(-12, Math.min(12, difference * 1.5));
  };

  const beamTilt = getBeamTilt();

return (
  <div className={styles.beamContainer}>
    <div className={styles.equationDisplay}>
      <SideDisplay expression={leftExpr} side="Left" isSolved={isSolved} />
      <motion.div
        className={styles.equalsSign}
        animate={{ scale: isOver ? 1.2 : 1 }}
      >
        =
      </motion.div>
      <SideDisplay expression={rightExpr} side="Right" isSolved={isSolved} />
    </div>

    <motion.div
      ref={setNodeRef}
      className={`${styles.visualBeamWrapper} ${isOver ? styles.isOver : ''} ${error ? styles.error : ''}`}
    >
      {/* The Stage width is now calculated dynamically to be responsive */}
      <Stage width={window.innerWidth > 768 ? 768 : window.innerWidth - 60} height={160}>
          <Layer>
              {/* Base and Pivot are centered dynamically */}
              <Rect x={(window.innerWidth > 768 ? 768 : window.innerWidth - 60) / 2 - 20} y={130} width={40} height={30} fill="#CBD5E1" cornerRadius={5} />
              <Line points={[(window.innerWidth > 768 ? 768 : window.innerWidth - 60) / 2, 90, (window.innerWidth > 768 ? 768 : window.innerWidth - 60) / 2, 130]} stroke="#CBD5E1" strokeWidth={10} lineCap="round" />

              {/* Main Beam, centered dynamically */}
              <Line
                  points={[0, 0, 600, 0]} // Width of the beam itself
                  stroke="#6B7280"
                  strokeWidth={12}
                  lineCap="round"
                  x={((window.innerWidth > 768 ? 768 : window.innerWidth - 60) / 2) - 300} // Position the start of the beam
                  y={90}
                  rotation={beamTilt}
                  offsetX={300} // Rotate around the center of the beam
                  offsetY={0}
              />
              
              {/* Corrected Left Pan - Positioned relative to the main beam */}
              <Rect
                  width={120}
                  height={15}
                  fill={isSolved ? '#A7F3D0' : '#FECDD3'}
                  cornerRadius={8}
                  x={((window.innerWidth > 768 ? 768 : window.innerWidth - 60) / 2) - 240} // Positioned left on the beam
                  y={82.5}
                  rotation={beamTilt}
                  offsetX={60} // Rotate around its own center
                  offsetY={7.5}
                  // The main rotation logic is inherited from the parent Line's transform
              />
              
              {/* Corrected Right Pan - Positioned relative to the main beam */}
              <Rect
                  width={120}
                  height={15}
                  fill={isSolved ? '#A7F3D0' : '#FECDD3'}
                  cornerRadius={8}
                  x={((window.innerWidth > 768 ? 768 : window.innerWidth - 60) / 2) + 120} // Positioned right on the beam
                  y={82.5}
                  rotation={beamTilt}
                  offsetX={60} // Rotate around its own center
                  offsetY={7.5}
              />
          </Layer>
      </Stage>

      <AnimatePresence>
        {isOver && (
          <motion.div
            className={styles.dropOverlay}
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.1 }}
          />
        )}
      </AnimatePresence>
    </motion.div>

    <AnimatePresence>
      {isSolved && solution !== null && (
        <motion.div
          className={styles.solutionDisplay}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0, transition: { type: "spring", stiffness: 300 } }}
        >
          <div className={styles.solutionBox}>
            <span className={styles.solutionText}>x = {solution}</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  </div>
  );
};

export default EquationBeam;