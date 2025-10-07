import React from 'react';
import { GameProvider, useGame } from './context/GameContext.js';
import Home from './components/Home.js';
import Game from './components/Game.js';
import { Home as HomeIcon } from 'lucide-react';

const AppContent = () => {
  const { gameStarted, endGame } = useGame();

  const goHome = () => endGame();

  return (
    <div className="App">
      {!gameStarted ? (
        <Home />
      ) : (
        <div>
          <Game />
          <div className="fixed top-6 left-6 z-50">
            <button onClick={goHome} className="beautiful-button secondary flex items-center gap-2 !p-3">
              <HomeIcon />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

const App = () => {
  return (
    <GameProvider>
      <AppContent />
    </GameProvider>
  );
};

export default App;