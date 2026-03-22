import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Point, Direction } from '../types';

const GRID_SIZE = 20;
const INITIAL_SNAKE: Point[] = [
  { x: 10, y: 10 },
  { x: 10, y: 11 },
  { x: 10, y: 12 },
];
const INITIAL_DIRECTION: Direction = 'UP';
const INITIAL_SPEED = 150;

export const SnakeGame: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [snake, setSnake] = useState<Point[]>(INITIAL_SNAKE);
  const [food, setFood] = useState<Point>({ x: 5, y: 5 });
  const [direction, setDirection] = useState<Direction>(INITIAL_DIRECTION);
  const [isGameOver, setIsGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [isPaused, setIsPaused] = useState(true);
  const headImageRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    const img = new Image();
    img.src = 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/85/Narendra_Modi_2021_%28cropped%29.jpg/220px-Narendra_Modi_2021_%28cropped%29.jpg';
    img.onload = () => {
      headImageRef.current = img;
    };
  }, []);

  const generateFood = useCallback((currentSnake: Point[]) => {
    let newFood: Point;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      const isOnSnake = currentSnake.some(
        (segment) => segment.x === newFood.x && segment.y === newFood.y
      );
      if (!isOnSnake) break;
    }
    return newFood;
  }, []);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    setFood(generateFood(INITIAL_SNAKE));
    setScore(0);
    setIsGameOver(false);
    setIsPaused(false);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp':
        case 'w':
          if (direction !== 'DOWN') setDirection('UP');
          break;
        case 'ArrowDown':
        case 's':
          if (direction !== 'UP') setDirection('DOWN');
          break;
        case 'ArrowLeft':
        case 'a':
          if (direction !== 'RIGHT') setDirection('LEFT');
          break;
        case 'ArrowRight':
        case 'd':
          if (direction !== 'LEFT') setDirection('RIGHT');
          break;
        case ' ':
          setIsPaused((prev) => !prev);
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [direction]);

  useEffect(() => {
    if (isGameOver || isPaused) return;

    const moveSnake = () => {
      setSnake((prevSnake) => {
        const head = prevSnake[0];
        const newHead = { ...head };

        switch (direction) {
          case 'UP': newHead.y -= 1; break;
          case 'DOWN': newHead.y += 1; break;
          case 'LEFT': newHead.x -= 1; break;
          case 'RIGHT': newHead.x += 1; break;
        }

        // Check collisions
        if (
          newHead.x < 0 ||
          newHead.x >= GRID_SIZE ||
          newHead.y < 0 ||
          newHead.y >= GRID_SIZE ||
          prevSnake.some((segment) => segment.x === newHead.x && segment.y === newHead.y)
        ) {
          setIsGameOver(true);
          return prevSnake;
        }

        const newSnake = [newHead, ...prevSnake];

        // Check if ate food
        if (newHead.x === food.x && newHead.y === food.y) {
          setScore((s) => s + 10);
          setFood(generateFood(newSnake));
        } else {
          newSnake.pop();
        }

        return newSnake;
      });
    };

    const interval = setInterval(moveSnake, INITIAL_SPEED);
    return () => clearInterval(interval);
  }, [direction, food, isGameOver, isPaused, generateFood]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const cellSize = canvas.width / GRID_SIZE;

    // Clear canvas
    ctx.fillStyle = '#0a0a0a';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw grid lines (subtle)
    ctx.strokeStyle = '#1a1a1a';
    ctx.lineWidth = 0.5;
    for (let i = 0; i <= GRID_SIZE; i++) {
      ctx.beginPath();
      ctx.moveTo(i * cellSize, 0);
      ctx.lineTo(i * cellSize, canvas.height);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, i * cellSize);
      ctx.lineTo(canvas.width, i * cellSize);
      ctx.stroke();
    }

    // Draw food
    ctx.fillStyle = '#00ffff';
    ctx.shadowBlur = 15;
    ctx.shadowColor = '#00ffff';
    ctx.beginPath();
    ctx.rect(
      food.x * cellSize + 4,
      food.y * cellSize + 4,
      cellSize - 8,
      cellSize - 8
    );
    ctx.fill();
    ctx.shadowBlur = 0;

    // Draw snake
    snake.forEach((segment, index) => {
      const x = segment.x * cellSize + 2;
      const y = segment.y * cellSize + 2;
      const size = cellSize - 4;

      if (index === 0 && headImageRef.current) {
        // Draw glitched head image
        ctx.save();
        ctx.filter = 'grayscale(100%) contrast(200%) brightness(150%)';
        ctx.beginPath();
        ctx.rect(x, y, size, size);
        ctx.clip();
        
        // Random glitch offset
        const glitchX = Math.random() > 0.9 ? (Math.random() - 0.5) * 10 : 0;
        ctx.drawImage(headImageRef.current, x + glitchX, y, size, size);
        
        // Add color fringe
        if (Math.random() > 0.95) {
          ctx.globalAlpha = 0.5;
          ctx.fillStyle = '#ff00ff';
          ctx.fillRect(x + 2, y, size, size);
          ctx.globalAlpha = 1.0;
        }
        
        ctx.restore();
        
        // Add a small glow to the head
        ctx.strokeStyle = '#00ffff';
        ctx.lineWidth = 2;
        ctx.strokeRect(x, y, size, size);
      } else {
        ctx.fillStyle = index === 0 ? '#00ffff' : '#ff00ff';
        ctx.shadowBlur = index === 0 ? 15 : 5;
        ctx.shadowColor = index === 0 ? '#00ffff' : '#ff00ff';
        
        ctx.beginPath();
        ctx.rect(x, y, size, size);
        ctx.fill();
        
        // Occasional segment glitch
        if (Math.random() > 0.99) {
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(x - 5, y, size + 10, 2);
        }
      }
    });

    // Global noise effect
    if (Math.random() > 0.98) {
      ctx.fillStyle = 'rgba(255, 255, 255, 0.05)';
      for (let i = 0; i < 10; i++) {
        ctx.fillRect(Math.random() * canvas.width, Math.random() * canvas.height, 50, 1);
      }
    }

    ctx.shadowBlur = 0;

  }, [snake, food]);

  return (
    <div className="flex flex-col items-center gap-8">
      <div className="flex justify-between w-full max-w-[400px] px-4 items-start font-display">
        <div className="text-3xl neon-text-blue glitch-text" data-text={`SCORE:${score}`}>SCORE:{score}</div>
        <div className="flex flex-col items-end gap-2">
          <div className="text-[10px] opacity-70 flex items-center gap-2">
            {isPaused ? 'HALTED' : 'EXECUTING'}
            <div className={`w-3 h-3 ${isPaused ? 'bg-yellow-500' : 'bg-neon-blue animate-pulse shadow-[0_0_10px_#00ffff]'}`} />
          </div>
          <div className="text-xs text-neon-pink/80 leading-tight text-right uppercase tracking-tighter">
            &gt; SECTOR_7_BREACH<br />
            &gt; SYSTEM_OVERRIDE
          </div>
        </div>
      </div>

      <div className="relative group p-1 bg-neon-blue/20">
        <canvas
          ref={canvasRef}
          width={400}
          height={400}
          className="border-2 border-neon-blue cursor-none shadow-[0_0_30px_rgba(0,255,255,0.2)]"
        />
        
        {(isGameOver || isPaused) && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/90 backdrop-blur-md">
            {isGameOver ? (
              <>
                <h2 className="text-5xl font-display neon-text-pink mb-6 glitch-text" data-text="FATAL_ERROR">FATAL_ERROR</h2>
                <p className="text-lg font-display mb-10 text-neon-blue">RECOVERY_DATA: {score}</p>
                <button
                  onClick={resetGame}
                  className="px-10 py-4 bg-neon-pink text-black font-display font-bold hover:scale-110 transition-transform shadow-[0_0_20px_#ff00ff]"
                >
                  REBOOT_SYSTEM
                </button>
              </>
            ) : (
              <>
                <h2 className="text-6xl font-display neon-text-blue mb-12 glitch-text" data-text="SUSPENDED">SUSPENDED</h2>
                <button
                  onClick={() => setIsPaused(false)}
                  className="px-12 py-5 border-4 border-neon-blue text-neon-blue font-display font-bold hover:bg-neon-blue hover:text-black transition-all text-2xl shadow-[0_0_30px_rgba(0,255,255,0.4)]"
                >
                  RESUME_PROCESS
                </button>
                <p className="mt-8 text-xs text-neon-pink font-display animate-pulse tracking-[0.4em]">PRESS_SPACE_TO_TOGGLE</p>
              </>
            )}
          </div>
        )}
      </div>

      <div className="text-[10px] text-neon-blue/60 font-display tracking-[0.3em] uppercase">
        WASD_OR_ARROWS_TO_NAVIGATE • SPACE_TO_INTERRUPT
      </div>
    </div>
  );
};
