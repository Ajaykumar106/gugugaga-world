'use client';

import { useSound } from './SoundContext';
import './SoundToggle.css';

export default function SoundToggle() {
  const { isMuted, toggleMute, playHoverSound } = useSound();

  return (
    <button
      className={`sound-toggle ${isMuted ? 'muted' : 'playing'}`}
      onClick={toggleMute}
      onMouseEnter={playHoverSound}
      aria-label={isMuted ? 'Enable Sound' : 'Mute Sound'}
    >
      <div className="sound-toggle__inner">
        {isMuted ? (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
            <line x1="23" y1="9" x2="17" y2="15"></line>
            <line x1="17" y1="9" x2="23" y2="15"></line>
          </svg>
        ) : (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
            <path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path>
            <path d="M19.07 4.93a10 10 0 0 1 0 14.14"></path>
          </svg>
        )}
      </div>
      <span className="sound-toggle__tooltip">
        {isMuted ? 'Enable Sound' : 'Sound On'}
      </span>
    </button>
  );
}
