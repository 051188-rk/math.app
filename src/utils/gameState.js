// Data model for expressions and game state

// Expression represented as: { coeff: number, constant: number }
// e.g. 2x + 3 → { coeff: 2, constant: 3 }
// e.g. x – 1 → { coeff: 1, constant: -1 }

export const createExpression = (coeff = 0, constant = 0) => ({
  coeff,
  constant
});

export const expressionToString = (expr) => {
  let result = '';
  
  // Handle coefficient
  if (expr.coeff !== 0) {
    if (expr.coeff === 1) {
      result += 'x';
    } else if (expr.coeff === -1) {
      result += '-x';
    } else {
      result += `${expr.coeff}x`;
    }
  }
  
  // Handle constant
  if (expr.constant !== 0) {
    if (expr.constant > 0 && result) {
      result += ` + ${expr.constant}`;
    } else if (expr.constant < 0) {
      result += ` - ${Math.abs(expr.constant)}`;
    } else if (!result) {
      result = expr.constant.toString();
    }
  }
  
  return result || '0';
};

// Operation token representation
export const createOperationToken = (opType, operand) => ({
  id: `${opType}-${operand}-${Date.now()}`,
  opType, // "add", "sub", "mul", "div"
  operand
});

// Apply operation to expression
export const applyOperation = (expr, operation) => {
  const { opType, operand } = operation;
  
  switch (opType) {
    case 'add':
      return createExpression(expr.coeff, expr.constant + operand);
    case 'sub':
      return createExpression(expr.coeff, expr.constant - operand);
    case 'mul':
      return createExpression(expr.coeff * operand, expr.constant * operand);
    case 'div':
      if (operand === 0) throw new Error('Cannot divide by zero');
      return createExpression(expr.coeff / operand, expr.constant / operand);
    default:
      return expr;
  }
};

// Check if equation is solved (left side is x, right side is constant)
export const isEquationSolved = (leftExpr, rightExpr) => {
  return leftExpr.coeff === 1 && leftExpr.constant === 0 && rightExpr.coeff === 0;
};

// Get the solution value
export const getSolution = (rightExpr) => {
  if (rightExpr.coeff === 0) {
    return rightExpr.constant;
  }
  return null;
};

// Validate if operation is valid
export const isValidOperation = (leftExpr, rightExpr, operation) => {
  const { opType, operand } = operation;
  
  // Can't divide by zero
  if (opType === 'div' && operand === 0) {
    return false;
  }
  
  // For division and multiplication, both sides must have same coefficient structure
  if (opType === 'div' || opType === 'mul') {
    // This is a simplified validation - in a real implementation,
    // you might want more sophisticated rules
    return true;
  }
  
  // Addition and subtraction are always valid
  return true;
};

// Game state reducer
export const gameStateReducer = (state, action) => {
  switch (action.type) {
    case 'APPLY_OPERATION':
      const { operation } = action;
      
      if (!isValidOperation(state.left, state.right, operation)) {
        return { ...state, error: 'Invalid operation' };
      }
      
      const newLeft = applyOperation(state.left, operation);
      const newRight = applyOperation(state.right, operation);
      
      return {
        ...state,
        left: newLeft,
        right: newRight,
        history: [...state.history, {
          operation,
          leftBefore: state.left,
          rightBefore: state.right,
          leftAfter: newLeft,
          rightAfter: newRight
        }],
        error: null,
        status: isEquationSolved(newLeft, newRight) ? 'solved' : 'unsolved'
      };
      
    case 'RESET_LEVEL':
      return {
        ...state,
        left: action.left,
        right: action.right,
        history: [],
        error: null,
        status: 'unsolved'
      };
      
    case 'CLEAR_ERROR':
      return {
        ...state,
        error: null
      };
      
    default:
      return state;
  }
};

// Initial game state
export const createInitialGameState = (leftExpr, rightExpr) => ({
  left: leftExpr,
  right: rightExpr,
  history: [],
  error: null,
  status: 'unsolved'
});
