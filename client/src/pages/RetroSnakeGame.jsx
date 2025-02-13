import React, { useState, useEffect, useCallback, useRef } from 'react';
// import group74 from "../assets/images/TeamPage/Group 74.png";

const GRID_SIZE = 20;
const CELL_SIZE = 20;
const INITIAL_SPEED = 150;
const INITIAL_SNAKE = [{ x: 8, y: 8 }];

const RetroSnakeGame = () => {
  const [snake, setSnake] = useState(INITIAL_SNAKE);
  const [food, setFood] = useState({ x: 5, y: 5 });
  const [direction, setDirection] = useState('RIGHT');
  const [gameOver, setGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [gameStarted, setGameStarted] = useState(false);
  const gameLoopRef = useRef();
  const touchStartRef = useRef({ x: 0, y: 0 });
  const gameContainerRef = useRef(null);

  const generateFood = useCallback(() => {
    const newFood = {
      x: Math.floor(Math.random() * GRID_SIZE),
      y: Math.floor(Math.random() * GRID_SIZE),
    };
    setFood(newFood);
  }, []);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection('RIGHT');
    setGameOver(false);
    setScore(0);
    generateFood();
    setGameStarted(true);
  };

  const checkCollision = (head) => {
    if (head.x < 0 || head.x >= GRID_SIZE || head.y < 0 || head.y >= GRID_SIZE) {
      return true;
    }
    return snake.some((segment, index) => 
      index !== snake.length - 1 && segment.x === head.x && segment.y === head.y
    );
  };

  const gameLoop = useCallback(() => {
    if (gameOver) return;

    const newSnake = [...snake];
    const head = { ...newSnake[newSnake.length - 1] };

    switch (direction) {
      case 'UP': head.y -= 1; break;
      case 'DOWN': head.y += 1; break;
      case 'LEFT': head.x -= 1; break;
      case 'RIGHT': head.x += 1; break;
      default: break;
    }

    if (checkCollision(head)) {
      setGameOver(true);
      return;
    }

    newSnake.push(head);

    if (head.x === food.x && head.y === food.y) {
      setScore(prev => prev + 1);
      generateFood();
    } else {
      newSnake.shift();
    }

    setSnake(newSnake);
  }, [snake, direction, food, gameOver, generateFood]);

  // Handle keyboard controls with scroll prevention
  useEffect(() => {
    const handleKeyPress = (e) => {
      if (!gameStarted) return;
      
      // Prevent default scroll behavior for arrow keys
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].includes(e.key)) {
        e.preventDefault();
      }
      
      switch (e.key) {
        case 'ArrowUp': if (direction !== 'DOWN') setDirection('UP'); break;
        case 'ArrowDown': if (direction !== 'UP') setDirection('DOWN'); break;
        case 'ArrowLeft': if (direction !== 'RIGHT') setDirection('LEFT'); break;
        case 'ArrowRight': if (direction !== 'LEFT') setDirection('RIGHT'); break;
        default: break;
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [direction, gameStarted]);

  // Enhanced touch controls with scroll prevention
  const handleTouchStart = (e) => {
    // Prevent default touch behavior
    e.preventDefault();
    touchStartRef.current = {
      x: e.touches[0].clientX,
      y: e.touches[0].clientY
    };
  };

  const handleTouchMove = (e) => {
    // Prevent default touch behavior
    e.preventDefault();
    if (!gameStarted) return;

    const touchEnd = {
      x: e.touches[0].clientX,
      y: e.touches[0].clientY
    };

    const dx = touchEnd.x - touchStartRef.current.x;
    const dy = touchEnd.y - touchStartRef.current.y;

    if (Math.abs(dx) > Math.abs(dy)) {
      // Horizontal movement
      if (dx > 0 && direction !== 'LEFT') {
        setDirection('RIGHT');
      } else if (dx < 0 && direction !== 'RIGHT') {
        setDirection('LEFT');
      }
    } else {
      // Vertical movement
      if (dy > 0 && direction !== 'UP') {
        setDirection('DOWN');
      } else if (dy < 0 && direction !== 'DOWN') {
        setDirection('UP');
      }
    }
  };

  // Game loop
  useEffect(() => {
    if (gameStarted && !gameOver) {
      gameLoopRef.current = setInterval(gameLoop, INITIAL_SPEED);
      return () => clearInterval(gameLoopRef.current);
    }
  }, [gameLoop, gameStarted, gameOver]);

  // Mobile controls UI
  const DirectionButton = ({ onClick, children, className }) => (
    <button
      onClick={(e) => {
        e.preventDefault(); // Prevent any default behavior
        onClick();
      }}
      className={`w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center text-2xl ${className} active:bg-gray-300`}
    >
      {children}
    </button>
  );

  return (
    <div className="flex flex-col items-center min-h-screen bg-gray-100 py-8 px-4">
      <div 
        ref={gameContainerRef}
        className="w-full max-w-md bg-white rounded-lg shadow-xl p-6"
      >
        <div className="text-center mb-6">
          <h1 className="text-3xl font-jersey-25 mb-2">Coming Soon! Stay Tuned!</h1>
          <p className="text-gray-600 mb-4">While we prepare something amazing fresh from the code kitchen, enjoy this classic game!</p>
        </div>

        <div 
          className="relative touch-none"
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={(e) => e.preventDefault()}
        >
          <div 
            className="border-4 border-gray-800 bg-black relative mx-auto"
            style={{
              width: '100%',
              height: '100%',
              aspectRatio: '1/1',
            }}
          >
            {snake.map((segment, index) => (
              <div
                key={index}
                className="absolute bg-green-500"
                style={{
                  width: `${100 / GRID_SIZE}%`,
                  height: `${100 / GRID_SIZE}%`,
                  left: `${(segment.x * 100) / GRID_SIZE}%`,
                  top: `${(segment.y * 100) / GRID_SIZE}%`,
                }}
              />
            ))}
            <div
              className="absolute bg-red-500"
              style={{
                width: `${100 / GRID_SIZE}%`,
                height: `${100 / GRID_SIZE}%`,
                left: `${(food.x * 100) / GRID_SIZE}%`,
                top: `${(food.y * 100) / GRID_SIZE}%`,
              }}
            />
          </div>

          {!gameStarted && (
            <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-50">
              <button
                onClick={resetGame}
                className="px-6 py-3 bg-green-500 text-white rounded-lg hover:bg-green-600 font-bold"
              >
                Start Game
              </button>
            </div>
          )}

          {gameOver && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-black bg-opacity-50">
              <div className="text-white text-2xl mb-4">Game Over! Score: {score}</div>
              <button
                onClick={resetGame}
                className="px-6 py-3 bg-red-500 text-white rounded-lg hover:bg-red-600 font-bold"
              >
                Play Again
              </button>
            </div>
          )}
        </div>

        <div className="mt-4 text-center">
          <p className="text-gray-700 font-medium">Score: {score}</p>
          <p className="text-gray-600 text-sm mt-2">
            {window.innerWidth <= 768 ? 'Swipe or use buttons to control the snake' : 'Use arrow keys to control the snake'}
          </p>
        </div>

        {/* Mobile Controls - Only show on touch devices */}
        <div className="mt-8 md:hidden">
          <div className="flex flex-col items-center gap-4">
            <DirectionButton 
              onClick={() => direction !== 'DOWN' && setDirection('UP')}
              className="mb-2"
            >
              ↑
            </DirectionButton>
            <div className="flex gap-4">
              <DirectionButton 
                onClick={() => direction !== 'RIGHT' && setDirection('LEFT')}
              >
                ←
              </DirectionButton>
              <DirectionButton 
                onClick={() => direction !== 'LEFT' && setDirection('RIGHT')}
              >
                →
              </DirectionButton>
            </div>
            <DirectionButton 
              onClick={() => direction !== 'UP' && setDirection('DOWN')}
              className="mt-2"
            >
              ↓
            </DirectionButton>
          </div>
        </div>
      </div>
      {/* <div className="flex justify-center mt-8 w-full">
        <img
          src={group74}
          alt="Above Footer Image"
          className="w-full h-full object-cover mb-[-2%]"
        />
      </div> */}
    </div>
  );
};

export default RetroSnakeGame;