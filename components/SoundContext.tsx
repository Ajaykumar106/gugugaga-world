'use client';

import React, { createContext, useContext, useState, useCallback } from 'react';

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

  const toggleMute = useCallback(() => {
    setIsMuted((prev) => !prev);
  }, []);

  const playMascotSound = useCallback(() => {}, []);
  const playHoverSound = useCallback(() => {}, []);
  const playClickSound = useCallback(() => {}, []);

  return (
    <SoundContext.Provider value={{ isMuted, toggleMute, playMascotSound, playHoverSound, playClickSound }}>
      {children}
    </SoundContext.Provider>
  );
}
