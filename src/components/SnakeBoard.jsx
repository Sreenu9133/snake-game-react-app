import React, { useState, useEffect, useCallback } from 'react';
import GameBoard from './GameBoard.jsx';
import './SnakeGame.css';

const GRID_SIZE = 20;

const SnakeGame = () => {
    const [snake, setSnake] = useState([{ x: 10, y: 10 }]);
    const [food, setFood] = useState({ x: 5, y: 5 });
    const [direction, setDirection] = useState({ x: 0, y: 0 });
    const [score, setScore] = useState(0);
    const [highScore, setHighScore] = useState(0);
    const [gameOver, setGameOver] = useState(false);
    const [gameStarted, setGameStarted] = useState(false);

    const generateFood = useCallback(() => {
        const x = Math.floor(Math.random() * GRID_SIZE);
        const y = Math.floor(Math.random() * GRID_SIZE);
        return { x, y };
    }, []);

    const startGame = () => {
        setSnake([{ x: 10, y: 10 }]);
        setFood(generateFood());
        setDirection({ x: 1, y: 0 });
        setScore(0);
        setGameOver(false);
        setGameStarted(true);
    };

    useEffect(() => {
        const handleKeyDown = (e) => {
            if (!gameStarted || gameOver) return;

            switch (e.key) {
                case 'ArrowUp':
                    if (direction.y !== 1) setDirection({ x: 0, y: -1 });
                    break;
                case 'ArrowDown':
                    if (direction.y !== -1) setDirection({ x: 0, y: 1 });
                    break;
                case 'ArrowLeft':
                    if (direction.x !== 1) setDirection({ x: -1, y: 0 });
                    break;
                case 'ArrowRight':
                    if (direction.x !== -1) setDirection({ x: 1, y: 0 });
                    break;
                default:
                    break;
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [direction, gameStarted, gameOver]);

    useEffect(() => {
        if (!gameStarted || gameOver) return;

        const gameLoop = setInterval(() => {
            setSnake((prevSnake) => {
                const head = prevSnake[0];
                const newHead = {
                    x: head.x + direction.x,
                    y: head.y + direction.y,
                };

                if (
                    newHead.x < 0 ||
                    newHead.x >= GRID_SIZE ||
                    newHead.y < 0 ||
                    newHead.y >= GRID_SIZE
                ) {
                    setGameOver(true);
                    return prevSnake;
                }

                for (const segment of prevSnake) {
                    if (newHead.x === segment.x && newHead.y === segment.y) {
                        setGameOver(true);
                        return prevSnake;
                    }
                }

                const updatedSnake = [newHead, ...prevSnake];
                if (newHead.x === food.x && newHead.y === food.y) {
                    setScore((prev) => {
                        const newScore = prev + 10;
                        if (newScore > highScore) setHighScore(newScore);
                        return newScore;
                    });
                    setFood(generateFood());
                } else {
                    updatedSnake.pop();
                }

                return updatedSnake;
            });
        }, 120);

        return () => clearInterval(gameLoop);
    }, [direction, food, gameStarted, gameOver, highScore, generateFood]);

    return (
        <div className="game-container">
            <h1 className="game-title">🐍 Cyber Snake Matrix</h1>

            <div className="score-board">
                <div>Score: <span className="score-value">{score}</span></div>
                <div>High Score: <span className="score-value">{highScore}</span></div>
            </div>

            <GameBoard
                snake={snake}
                food={food}
                gameOver={gameOver}
                gameStarted={gameStarted}
                onStartGame={startGame}
            />

            <div className="game-controls-hint">
                Use Arrow Keys ⬆️ ⬇️ ⬅️ ➡️ to Navigate
            </div>
        </div>
    );
};

export default SnakeGame;