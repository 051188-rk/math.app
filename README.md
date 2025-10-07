y# EquationBuilder Visual 🧮

A minimalistic, interactive React application that teaches algebra through visual drag-and-drop equation solving. Perfect for grades 4-7, featuring smooth animations and intuitive gameplay.

## Features ✨

### 🎯 Visual Equation Solving
- **Drag & Drop Operations**: Intuitive token-based equation manipulation
- **Real-time Balance Beam**: Visual feedback showing equation balance
- **Progressive Difficulty**: 10 levels from basic to advanced equations
- **Interactive Feedback**: Immediate visual response to operations

### 🎮 Engaging Gameplay
- **Minimalistic Design**: Clean, uncluttered interface focused on learning
- **Smooth Animations**: Framer Motion powered transitions and effects
- **Visual Balance**: Konva.js powered balance beam with tilt effects
- **Celebration Effects**: Confetti and animations on successful completion

### 📚 Educational Value
- **Step-by-Step Learning**: Progressive complexity from x + 5 = 12 to 8x + 16 = 48
- **Visual Understanding**: See how operations affect both sides of equations
- **Immediate Feedback**: Learn from mistakes with clear error messages
- **Mastery Progression**: Complete all levels to achieve algebra mastery

## Technology Stack 🛠️

- **React 18** with functional components and hooks
- **@dnd-kit** for smooth drag-and-drop interactions
- **Framer Motion** for animations and transitions
- **React Spring** for advanced spring animations
- **Konva.js & React Konva** for 2D canvas visualizations
- **CSS3** with modern gradients and minimalistic design

## Installation & Setup 🚀

1. **Clone or download the project files**
2. **Install dependencies:**
   ```bash
   npm install --legacy-peer-deps
   ```
3. **Start the development server:**
   ```bash
   npm start
   ```
4. **Open your browser to `http://localhost:3000`**

## How to Play 🎮

1. **Start the Game**: Click "Start Learning!" on the home screen
2. **Drag Operations**: Drag operation tokens from the tray to the equation beam
3. **Watch the Balance**: See the beam tilt as you apply operations to both sides
4. **Solve for x**: Isolate x on one side to find the solution
5. **Progress**: Complete all 10 levels to master algebra!

## Game Components 🧩

### EquationBeam
- Visual balance beam showing equation state
- Drop zone for operation tokens
- Real-time tilt animation based on equation balance
- Success/error feedback display

### OperationToken
- Draggable tokens for +, −, ×, ÷ operations
- Visual feedback during drag operations
- Color-coded by operation type
- Disabled state for invalid operations

### OperationTray
- Inventory of available operations for current level
- Dynamic token availability based on equation state
- Visual organization of operation types

### SideDisplay
- Shows current expression state for each side
- Animated updates when operations are applied
- Visual indicators for active/solved states

## Level Progression 📈

1. **Basic Addition**: x + 5 = 12
2. **Basic Subtraction**: x - 3 = 8
3. **Two-Step Addition**: 2x + 4 = 14
4. **Two-Step Subtraction**: 3x - 2 = 13
5. **Complex Two-Step**: 4x + 6 = 22
6. **Negative Coefficients**: -2x + 8 = 4
7. **Larger Numbers**: 5x + 15 = 40
8. **Three-Step Challenge**: 3x + 7 = 19
9. **Advanced Challenge**: 6x + 12 = 36
10. **Master Level**: 8x + 16 = 48

## Data Model 📊

```javascript
// Expression representation
{ coeff: number, constant: number }
// e.g. 2x + 3 → { coeff: 2, constant: 3 }

// Operation token
{ opType: "add"|"sub"|"mul"|"div", operand: number }

// Game state
{
  left: Expression,
  right: Expression,
  history: OperationHistory[],
  status: "unsolved"|"solved"
}
```

## Customization 🎨

The app is highly modular and can be easily customized:

- **Add new levels**: Extend the levels array with new equations
- **Modify operations**: Add new operation types or validation rules
- **Enhance visuals**: Update Konva.js components and animations
- **Customize animations**: Modify Framer Motion transitions
- **Add features**: Extend the game state and context

## Browser Support 🌐

- Chrome (recommended)
- Firefox
- Safari
- Edge

## Performance ⚡

- Optimized for smooth 60fps animations
- Canvas-accelerated 2D rendering with Konva.js
- Efficient drag-and-drop with @dnd-kit
- Minimal bundle size with tree-shaking
- Responsive design for all devices

## Educational Features 📚

### Visual Learning
- **Balance Beam**: Physical representation of equation equality
- **Operation Tokens**: Concrete manipulation of abstract concepts
- **Real-time Feedback**: Immediate understanding of operation effects
- **Progressive Complexity**: Gradual introduction of advanced concepts

### Engagement
- **Drag & Drop**: Intuitive interaction method
- **Visual Feedback**: Clear indication of success and errors
- **Celebration Effects**: Positive reinforcement for correct solutions
- **Level Progression**: Sense of achievement and mastery

## Contributing 🤝

This project is designed to be educational and can be extended with:
- Additional equation types and complexity levels
- More visual feedback and animations
- Advanced analytics and progress tracking
- Multiplayer features and competitions
- Teacher dashboard and classroom management

## License 📄

This project is created for educational purposes. Feel free to use and modify for learning and teaching.

---

**Happy Learning! 🎓✨**

*Perfect for 4th-7th grade students who want to master algebra through visual, interactive learning!*