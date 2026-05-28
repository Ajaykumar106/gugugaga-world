'use client';

import React, { createContext, useContext, useEffect, useRef, useState, useCallback } from 'react';

interface SoundContextType {
  isMuted: boolean;
  toggleMute: () => void;
  playMascotSound: () => void;
  playHoverSound: () => void;
  playClickSound: () => void;
}

const SoundContext = createContext<SoundContextType>({
  isMuted: true,
  toggleMute: () => {},
  playMascotSound: () => {},
  playHoverSound: () => {},
  playClickSound: () => {},
});

export const useSound = () => useContext(SoundContext);

export function SoundProvider({ children }: { children: React.ReactNode }) {
  const [isMuted, setIsMuted] = useState(true);
  const [hasInteracted, setHasInteracted] = useState(false);

  const ambientRef = useRef<HTMLAudioElement | null>(null);
  const mascotRef = useRef<HTMLAudioElement | null>(null);
  const hoverRef = useRef<HTMLAudioElement | null>(null);
  const clickRef = useRef<HTMLAudioElement | null>(null);

  // Initialize audio elements
  useEffect(() => {
    ambientRef.current = new Audio('/sounds/ambient.mp3');
    ambientRef.current.loop = true;
    ambientRef.current.volume = 0.3; // soft volume

    mascotRef.current = new Audio('/sounds/mascot-click.mp3');
    mascotRef.current.volume = 0.5;

    hoverRef.current = new Audio('/sounds/ui-hover.mp3');
    hoverRef.current.volume = 0.15;

    clickRef.current = new Audio('/sounds/ui-click.mp3');
    clickRef.current.volume = 0.25;

    // We don't play immediately due to browser policy. Wait for toggleMute.
  }, []);

  const toggleMute = useCallback(() => {
    setIsMuted((prev) => {
      const nextMuted = !prev;
      setHasInteracted(true);

      if (ambientRef.current) {
        if (nextMuted) {
          ambientRef.current.pause();
        } else {
          // Play ambient gracefully on unmute
          ambientRef.current.play().catch(() => {
            console.log("Audio play blocked by browser");
          });
        }
      }
      return nextMuted;
    });
  }, []);

  const playMascotSound = useCallback(() => {
    if (isMuted) return;
    if (mascotRef.current) {
      mascotRef.current.currentTime = 0;
      mascotRef.current.play().catch(() => {});
    }
  }, [isMuted]);

  const playHoverSound = useCallback(() => {
    if (isMuted) return;
    if (hoverRef.current) {
      hoverRef.current.currentTime = 0;
      hoverRef.current.play().catch(() => {});
    }
  }, [isMuted]);

  const playClickSound = useCallback(() => {
    if (isMuted) return;
    if (clickRef.current) {
      clickRef.current.currentTime = 0;
      clickRef.current.play().catch(() => {});
    }
  }, [isMuted]);

  // Optional: Listen for first interaction to allow audio context unlock
  useEffect(() => {
    const handleFirstInteraction = () => {
      setHasInteracted(true);
      window.removeEventListener('click', handleFirstInteraction);
      window.removeEventListener('keydown', handleFirstInteraction);
    };

    window.addEventListener('click', handleFirstInteraction, { once: true });
    window.addEventListener('keydown', handleFirstInteraction, { once: true });

    return () => {
      window.removeEventListener('click', handleFirstInteraction);
      window.removeEventListener('keydown', handleFirstInteraction);
    };
  }, []);

  return (
    <SoundContext.Provider value={{ isMuted, toggleMute, playMascotSound, playHoverSound, playClickSound }}>
      {children}
    </SoundContext.Provider>
  );
}
