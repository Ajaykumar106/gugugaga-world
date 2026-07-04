"use client";

import React, { useRef, useEffect, useState, useCallback } from 'react';

const GRAVITY = 0.5;
const JUMP_STRENGTH = -8;
const PIPE_WIDTH = 60;
const PIPE_SPEED = 3;
const PIPE_SPACING = 200;
const BIRD_SIZE = 40;

interface Pipe {
  x: number;
  topHeight: number;
  passed: boolean;
}

interface LeaderboardEntry {
  name: string;
  score: number;
}

const DEFAULT_LEADERBOARD: LeaderboardEntry[] = [
  { name: 'Sarah', score: 42 },
  { name: 'Mike', score: 35 },
  { name: 'GuguFan', score: 28 },
];

export default function FlappyPenguin() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [gameOver, setGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [selectedCharacter, setSelectedCharacter] = useState<string | null>(null);
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>(DEFAULT_LEADERBOARD);
  const [playerName, setPlayerName] = useState('');
  const [isHighScore, setIsHighScore] = useState(false);

  // Game State Refs (to avoid dependency cycles in requestAnimationFrame)
  const birdY = useRef(200);
  const birdVelocity = useRef(0);
  const pipes = useRef<Pipe[]>([]);
  const frameRef = useRef<number>(0);
  const penguinImage = useRef<HTMLImageElement | null>(null);

  const characters = [
    { id: 'sleepy', name: 'Sleepy Gugu', src: '/images/sleeping_penguin_mascot.png' },
    { id: 'hero', name: 'Hero Gugu', src: '/images/cute_penguin_hero.png' },
    { id: 'plush', name: 'Plush Gugu', src: '/images/penguin_premium_plush_hero.png' },
  ];

  // Load Image when character is selected
  useEffect(() => {
    if (!selectedCharacter) return;
    const img = new Image();
    const character = characters.find(c => c.id === selectedCharacter);
    img.src = character?.src || characters[0].src;
    img.onload = () => {
      penguinImage.current = img;
    };
  }, [selectedCharacter]);

  // Load Leaderboard on Mount
  useEffect(() => {
    const saved = localStorage.getItem('gugu_leaderboard');
    if (saved) {
      try {
        setLeaderboard(JSON.parse(saved));
      } catch (e) {}
    }
  }, []);

  // Check for High Score
  useEffect(() => {
    if (gameOver) {
      const lowestScore = leaderboard.length < 5 ? 0 : leaderboard[leaderboard.length - 1].score;
      if (score > lowestScore && score > 0) {
        setIsHighScore(true);
      }
    } else {
      setIsHighScore(false);
    }
  }, [gameOver, score, leaderboard]);

  const submitScore = (e: React.FormEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!playerName.trim()) return;
    const newEntry = { name: playerName.trim(), score };
    const newLeaderboard = [...leaderboard, newEntry]
      .sort((a, b) => b.score - a.score)
      .slice(0, 5); // Keep top 5
    
    setLeaderboard(newLeaderboard);
    localStorage.setItem('gugu_leaderboard', JSON.stringify(newLeaderboard));
    setIsHighScore(false);
    setPlayerName('');
  };

  const jump = useCallback(() => {
    if (!selectedCharacter) return;
    if (!isPlaying && !gameOver) {
      setIsPlaying(true);
      birdVelocity.current = JUMP_STRENGTH;
    } else if (isPlaying) {
      birdVelocity.current = JUMP_STRENGTH;
    } else if (gameOver) {
      // Reset
      setGameOver(false);
      setIsPlaying(false);
      setScore(0);
      birdY.current = 200;
      birdVelocity.current = 0;
      pipes.current = [];
    }
  }, [isPlaying, gameOver]);

  // Handle Keyboard Spacebar
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'Space') {
        e.preventDefault();
        jump();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [jump]);

  // Game Loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const render = () => {
      // Clear Canvas
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw Background
      ctx.fillStyle = '#E5F6F8'; // Light blue sky
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      if (isPlaying) {
        // Physics
        birdVelocity.current += GRAVITY;
        birdY.current += birdVelocity.current;

        // Pipe Generation
        if (pipes.current.length === 0 || pipes.current[pipes.current.length - 1].x < canvas.width - PIPE_SPACING) {
          const minHeight = 50;
          const maxHeight = canvas.height - 200;
          const topHeight = Math.floor(Math.random() * (maxHeight - minHeight + 1)) + minHeight;
          pipes.current.push({ x: canvas.width, topHeight, passed: false });
        }

        // Pipe Movement & Collision
        for (let i = pipes.current.length - 1; i >= 0; i--) {
          const pipe = pipes.current[i];
          pipe.x -= PIPE_SPEED;

          // Collision Detection
          const birdLeft = 50;
          const birdRight = 50 + BIRD_SIZE;
          const birdTop = birdY.current;
          const birdBottom = birdY.current + BIRD_SIZE;

          const pipeLeft = pipe.x;
          const pipeRight = pipe.x + PIPE_WIDTH;
          const gapTop = pipe.topHeight;
          const gapBottom = pipe.topHeight + 150; // Gap size

          if (
            birdRight > pipeLeft &&
            birdLeft < pipeRight &&
            (birdTop < gapTop || birdBottom > gapBottom)
          ) {
            setGameOver(true);
            setIsPlaying(false);
          }

          // Score update
          if (pipe.x + PIPE_WIDTH < birdLeft && !pipe.passed) {
            pipe.passed = true;
            setScore(s => s + 1);
          }

          // Remove off-screen pipes
          if (pipe.x + PIPE_WIDTH < 0) {
            pipes.current.splice(i, 1);
          }
        }

        // Floor/Ceiling Collision
        if (birdY.current + BIRD_SIZE >= canvas.height || birdY.current <= 0) {
          setGameOver(true);
          setIsPlaying(false);
        }
      }

      // Draw Pipes
      ctx.fillStyle = '#00A896';
      pipes.current.forEach(pipe => {
        // Top Pipe
        ctx.fillRect(pipe.x, 0, PIPE_WIDTH, pipe.topHeight);
        // Bottom Pipe
        ctx.fillRect(pipe.x, pipe.topHeight + 150, PIPE_WIDTH, canvas.height - pipe.topHeight - 150);
      });

      // Draw Bird
      if (penguinImage.current) {
        ctx.drawImage(penguinImage.current, 50, birdY.current, BIRD_SIZE, BIRD_SIZE);
      } else {
        ctx.fillStyle = '#F4C430';
        ctx.beginPath();
        ctx.arc(50 + BIRD_SIZE/2, birdY.current + BIRD_SIZE/2, BIRD_SIZE/2, 0, Math.PI * 2);
        ctx.fill();
      }

      frameRef.current = requestAnimationFrame(render);
    };

    frameRef.current = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(frameRef.current);
    };
  }, [isPlaying]);

  return (
    <section className="py-12 md:py-20 bg-[#FFFDF8] relative overflow-hidden">
      <div className="max-w-container-max-width mx-auto px-4 md:px-margin-desktop text-center">
        
        <div className="mb-8">
          <h2 className="font-display-lg text-3xl md:text-5xl text-elegant-charcoal font-black uppercase tracking-wider mb-2">
            PLAY GUGU BIRD
          </h2>
          <p className="text-elegant-charcoal/70 font-body-md text-sm md:text-base">
            Tap or press Spacebar to jump! Beat your high score.
          </p>
        </div>

        <div 
          className="relative inline-block w-full max-w-[600px] aspect-[4/3] rounded-3xl overflow-hidden shadow-lg border-4 border-white cursor-pointer select-none touch-none" 
          onClick={(e) => {
            // Prevent default behavior to stop any weird scrolling/highlighting
            e.preventDefault();
            jump();
          }}
        >
          <canvas
            ref={canvasRef}
            width={600}
            height={450}
            className="w-full h-full block"
          />

          {/* Overlays */}
          {!selectedCharacter && (
            <div className="absolute inset-0 bg-white flex flex-col items-center justify-center p-6 z-40">
              <h3 className="font-display-lg font-bold text-3xl mb-6 text-elegant-charcoal uppercase tracking-wider text-center">CHOOSE YOUR CHARACTER</h3>
              <div className="flex gap-4">
                {characters.map(c => (
                  <button 
                    key={c.id} 
                    onClick={(e) => { e.stopPropagation(); setSelectedCharacter(c.id); }}
                    className="flex flex-col items-center gap-2 p-4 bg-[#FFFDF8] border-2 border-outline-variant/30 rounded-2xl hover:border-[#00A896] hover:bg-[#F0FAFA] transition-all"
                  >
                    <div className="w-20 h-20 relative">
                      <img src={c.src} alt={c.name} className="object-contain w-full h-full pointer-events-none" />
                    </div>
                    <span className="font-bold text-sm text-elegant-charcoal">{c.name}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {selectedCharacter && !isPlaying && !gameOver && (
            <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center text-white p-6 z-30 pointer-events-none">
              <span className="material-symbols-outlined text-6xl mb-4 animate-bounce">touch_app</span>
              <h3 className="font-bold text-2xl uppercase tracking-widest">TAP TO START</h3>
            </div>
          )}

          {gameOver && (
            <div className="absolute inset-0 bg-black/60 flex flex-col items-center justify-center text-white p-6 backdrop-blur-sm z-30 pointer-events-auto cursor-default" onClick={e => e.stopPropagation()}>
              <h3 className="font-display-lg font-bold text-4xl mb-2 text-[#FF6B6B]">GAME OVER</h3>
              <p className="text-2xl mb-6 font-bold">SCORE: {score}</p>
              
              {isHighScore ? (
                <div className="bg-white p-6 rounded-2xl w-full max-w-sm mb-6 text-center shadow-lg">
                  <h4 className="text-[#00A896] font-bold text-xl uppercase mb-2">NEW HIGH SCORE!</h4>
                  <p className="text-elegant-charcoal/80 text-sm mb-4">Enter your name for the leaderboard</p>
                  <form onSubmit={submitScore} className="flex gap-2">
                    <input 
                      type="text" 
                      maxLength={12}
                      placeholder="Your Name"
                      value={playerName}
                      onChange={(e) => setPlayerName(e.target.value)}
                      className="flex-1 px-4 py-2 rounded-xl bg-gray-100 border-2 border-transparent focus:border-[#00A896] focus:outline-none text-elegant-charcoal font-bold"
                      required
                    />
                    <button type="submit" className="bg-[#00A896] hover:bg-[#008f80] text-white px-6 py-2 rounded-xl font-bold transition-colors">
                      SAVE
                    </button>
                  </form>
                </div>
              ) : (
                <button 
                  onClick={(e) => { e.stopPropagation(); jump(); }}
                  className="bg-[#00A896] hover:bg-[#008f80] text-white px-8 py-3 rounded-full font-bold uppercase tracking-wider transition-transform active:scale-95 mb-4"
                >
                  PLAY AGAIN
                </button>
              )}
            </div>
          )}

          {/* Score HUD */}
          {(isPlaying || gameOver) && (
            <div className="absolute top-4 right-6 text-3xl font-bold text-elegant-charcoal font-display-lg pointer-events-none z-20" style={{ WebkitTextStroke: '1px white' }}>
              {score}
            </div>
          )}
        </div>

        {/* Leaderboard UI Below Game */}
        <div className="w-full max-w-[600px] mx-auto mt-12 bg-white rounded-3xl p-6 md:p-8 shadow-sm border border-gray-100">
          <div className="flex flex-col md:flex-row items-center justify-between mb-8 gap-4">
            <h3 className="font-display-lg text-2xl md:text-3xl text-elegant-charcoal font-bold uppercase tracking-wide">
              TOP PLAYERS
            </h3>
            <div className="bg-[#FFF8E9] px-4 py-2 rounded-full border border-[#F4C430]/30 shadow-sm flex items-center gap-2">
              <span className="material-symbols-outlined text-[#F4C430] text-xl">stars</span>
              <span className="text-sm font-bold text-elegant-charcoal uppercase tracking-wider">Top Player Wins a Lucky Draw!</span>
            </div>
          </div>
          
          <div className="flex flex-col gap-3">
            {leaderboard.map((entry, idx) => (
              <div key={idx} className={`flex items-center justify-between p-4 rounded-2xl ${idx === 0 ? 'bg-[#00A896]/10 border-2 border-[#00A896]' : 'bg-gray-50 border border-gray-100'}`}>
                <div className="flex items-center gap-4">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${idx === 0 ? 'bg-[#00A896] text-white' : 'bg-gray-200 text-gray-500'}`}>
                    #{idx + 1}
                  </div>
                  <span className="font-bold text-elegant-charcoal text-lg uppercase">{entry.name}</span>
                </div>
                <div className="font-display-lg text-2xl font-black text-[#00A896]">
                  {entry.score}
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
