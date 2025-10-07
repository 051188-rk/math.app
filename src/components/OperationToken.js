import React from 'react';
import { motion } from 'framer-motion';
import { useDraggable } from '@dnd-kit/core';
import { createOperationToken } from '../utils/gameState.js';

const OperationToken = ({ opType, operand, disabled = false }) => {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: `${opType}-${operand}`,
    data: {
      operation: createOperationToken(opType, operand)
    },
    disabled
  });

  const style = transform ? {
    transform: `translate3d(${transform.x}px, ${transform.y}px, 0)`,
  } : undefined;

  const getTokenColor = () => {
    switch (opType) {
      case 'add': return 'from-green-400 to-green-600';
      case 'sub': return 'from-red-400 to-red-600';
      case 'mul': return 'from-blue-400 to-blue-600';
      case 'div': return 'from-purple-400 to-purple-600';
      default: return 'from-gray-400 to-gray-600';
    }
  };

  const getTokenSymbol = () => {
    switch (opType) {
      case 'add': return '+';
      case 'sub': return '−';
      case 'mul': return '×';
      case 'div': return '÷';
      default: return '?';
    }
  };

  return (
    <motion.div
      ref={setNodeRef}
      style={style}
      {...listeners}
      {...attributes}
      className={`
        relative w-16 h-16 rounded-full cursor-grab active:cursor-grabbing
        bg-gradient-to-br ${getTokenColor()}
        shadow-lg hover:shadow-xl
        flex items-center justify-center
        text-white font-bold text-lg
        select-none
        ${disabled ? 'opacity-50 cursor-not-allowed' : ''}
        ${isDragging ? 'z-50 scale-110' : ''}
      `}
      whileHover={!disabled ? { scale: 1.1 } : {}}
      whileTap={!disabled ? { scale: 0.95 } : {}}
      animate={isDragging ? { rotate: 5 } : { rotate: 0 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
    >
      <div className="flex flex-col items-center">
        <span className="text-xl">{getTokenSymbol()}</span>
        <span className="text-sm">{operand}</span>
      </div>
      
      {/* Glow effect when dragging */}
      {isDragging && (
        <motion.div
          className="absolute inset-0 rounded-full bg-white opacity-20"
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 0.6, repeat: Infinity }}
        />
      )}
    </motion.div>
  );
};

export default OperationToken;
