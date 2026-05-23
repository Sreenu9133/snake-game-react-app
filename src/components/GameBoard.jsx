import React from 'react';

const GameBoard = ({ snake, food, gameOver, gameStarted, onStartGame }) => {
  return (
    <div className="game-board">
      {!gameOver && snake.map((segment, index) => (
        <div
          key={index}
          className={`snake-segment ${index === 0 ? 'snake-head' : ''}`}
          style={{
            left: `${segment.x * 20}px`,
            top: `${segment.y * 20}px`,
          }}
        />
      ))}

      {!gameOver && gameStarted && (
        <div
          className="food-item"
          style={{
            left: `${food.x * 20}px`,
            top: `${food.y * 20}px`,
          }}
        />
      )}

      {gameOver && (
        <div className="game-overlay">
          <div className="overlay-text">🚨 GAME OVER 🚨</div>
          <button className="game-btn" onClick={onStartGame}>
            Try Again
          </button>
        </div>
      )}

    
      {!gameStarted && !gameOver && (
        <div className="game-overlay">
          <button className="game-btn" onClick={onStartGame}>
            Start Game
          </button>
        </div>
      )}
    </div>
  );
};

export default GameBoard;