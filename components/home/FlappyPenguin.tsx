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

export default function FlappyPenguin() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [gameOver, setGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [selectedCharacter, setSelectedCharacter] = useState<string | null>(null);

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
          className="relative inline-block w-full max-w-[600px] aspect-[4/3] rounded-3xl overflow-hidden shadow-lg border-4 border-white cursor-pointer touch-none" 
          onClick={(e) => { e.preventDefault(); jump(); }}
          onTouchStart={(e) => { e.preventDefault(); jump(); }}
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
                    onClick={(e) => { e.preventDefault(); e.stopPropagation(); setSelectedCharacter(c.id); }}
                    onTouchStart={(e) => { e.stopPropagation(); setSelectedCharacter(c.id); }}
                    className="flex flex-col items-center gap-2 p-4 bg-[#FFFDF8] border-2 border-outline-variant/30 rounded-2xl hover:border-[#00A896] hover:bg-[#F0FAFA] transition-all"
                  >
                    <div className="w-20 h-20 relative">
                      <img src={c.src} alt={c.name} className="object-contain w-full h-full" />
                    </div>
                    <span className="font-bold text-sm text-elegant-charcoal">{c.name}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {selectedCharacter && !isPlaying && !gameOver && (
            <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center text-white p-6 z-30">
              <span className="material-symbols-outlined text-6xl mb-4 animate-bounce">touch_app</span>
              <h3 className="font-bold text-2xl uppercase tracking-widest">TAP TO START</h3>
            </div>
          )}

          {gameOver && (
            <div className="absolute inset-0 bg-black/60 flex flex-col items-center justify-center text-white p-6 backdrop-blur-sm">
              <h3 className="font-display-lg font-bold text-4xl mb-2 text-[#FF6B6B]">GAME OVER</h3>
              <p className="text-2xl mb-6 font-bold">SCORE: {score}</p>
              <button 
                onClick={(e) => { e.preventDefault(); e.stopPropagation(); jump(); }}
                onTouchStart={(e) => { e.stopPropagation(); jump(); }}
                className="bg-[#00A896] hover:bg-[#008f80] text-white px-8 py-3 rounded-full font-bold uppercase tracking-wider transition-transform active:scale-95"
              >
                PLAY AGAIN
              </button>
            </div>
          )}

          {/* Score HUD */}
          {(isPlaying || gameOver) && (
            <div className="absolute top-4 right-6 text-3xl font-bold text-elegant-charcoal font-display-lg" style={{ WebkitTextStroke: '1px white' }}>
              {score}
            </div>
          )}
        </div>

      </div>
    </section>
  );
}
