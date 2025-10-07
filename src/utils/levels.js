import { createExpression } from './gameState.js';

// Level definitions with progressive difficulty
export const levels = [
  // Level 1: Simple addition
  {
    id: 1,
    name: "Basic Addition",
    left: createExpression(1, 5), // x + 5
    right: createExpression(0, 12), // 12
    availableTokens: [
      { opType: 'sub', operand: 5 }
    ],
    description: "Solve: x + 5 = 12"
  },
  
  // Level 2: Simple subtraction
  {
    id: 2,
    name: "Basic Subtraction", 
    left: createExpression(1, -3), // x - 3
    right: createExpression(0, 8), // 8
    availableTokens: [
      { opType: 'add', operand: 3 }
    ],
    description: "Solve: x - 3 = 8"
  },
  
  // Level 3: Two-step with addition
  {
    id: 3,
    name: "Two-Step Addition",
    left: createExpression(2, 4), // 2x + 4
    right: createExpression(0, 14), // 14
    availableTokens: [
      { opType: 'sub', operand: 4 },
      { opType: 'div', operand: 2 }
    ],
    description: "Solve: 2x + 4 = 14"
  },
  
  // Level 4: Two-step with subtraction
  {
    id: 4,
    name: "Two-Step Subtraction",
    left: createExpression(3, -2), // 3x - 2
    right: createExpression(0, 13), // 13
    availableTokens: [
      { opType: 'add', operand: 2 },
      { opType: 'div', operand: 3 }
    ],
    description: "Solve: 3x - 2 = 13"
  },
  
  // Level 5: More complex
  {
    id: 5,
    name: "Complex Two-Step",
    left: createExpression(4, 6), // 4x + 6
    right: createExpression(0, 22), // 22
    availableTokens: [
      { opType: 'sub', operand: 6 },
      { opType: 'div', operand: 4 }
    ],
    description: "Solve: 4x + 6 = 22"
  },
  
  // Level 6: Negative coefficients
  {
    id: 6,
    name: "Negative Coefficients",
    left: createExpression(-2, 8), // -2x + 8
    right: createExpression(0, 4), // 4
    availableTokens: [
      { opType: 'sub', operand: 8 },
      { opType: 'div', operand: -2 }
    ],
    description: "Solve: -2x + 8 = 4"
  },
  
  // Level 7: Larger numbers
  {
    id: 7,
    name: "Larger Numbers",
    left: createExpression(5, 15), // 5x + 15
    right: createExpression(0, 40), // 40
    availableTokens: [
      { opType: 'sub', operand: 15 },
      { opType: 'div', operand: 5 }
    ],
    description: "Solve: 5x + 15 = 40"
  },
  
  // Level 8: Three-step
  {
    id: 8,
    name: "Three-Step Challenge",
    left: createExpression(3, 7), // 3x + 7
    right: createExpression(0, 19), // 19
    availableTokens: [
      { opType: 'sub', operand: 7 },
      { opType: 'div', operand: 3 }
    ],
    description: "Solve: 3x + 7 = 19"
  },
  
  // Level 9: Advanced
  {
    id: 9,
    name: "Advanced Challenge",
    left: createExpression(6, 12), // 6x + 12
    right: createExpression(0, 36), // 36
    availableTokens: [
      { opType: 'sub', operand: 12 },
      { opType: 'div', operand: 6 }
    ],
    description: "Solve: 6x + 12 = 36"
  },
  
  // Level 10: Master level
  {
    id: 10,
    name: "Master Level",
    left: createExpression(8, 16), // 8x + 16
    right: createExpression(0, 48), // 48
    availableTokens: [
      { opType: 'sub', operand: 16 },
      { opType: 'div', operand: 8 }
    ],
    description: "Solve: 8x + 16 = 48"
  }
];

export const getLevel = (levelId) => {
  return levels.find(level => level.id === levelId) || levels[0];
};

export const getNextLevel = (currentLevelId) => {
  const currentIndex = levels.findIndex(level => level.id === currentLevelId);
  return levels[currentIndex + 1] || null;
};

export const getTotalLevels = () => levels.length;
