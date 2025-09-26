'use client';

import { useCallback, useRef, useEffect } from 'react';

interface SoundEffects {
  playClick: () => void;
  playReveal: () => void;
  playExplosion: () => void;
  playWin: () => void;
  playCashOut: () => void;
}

export const useSoundEffects = (): SoundEffects => {
  const audioContextRef = useRef<AudioContext | null>(null);

  useEffect(() => {
    // Initialize AudioContext on user interaction
    const initAudioContext = () => {
      if (!audioContextRef.current) {
        audioContextRef.current = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
      }
    };

    // Add click listener to initialize audio context
    document.addEventListener('click', initAudioContext, { once: true });
    document.addEventListener('touchstart', initAudioContext, { once: true });

    return () => {
      document.removeEventListener('click', initAudioContext);
      document.removeEventListener('touchstart', initAudioContext);
    };
  }, []);

  const createTone = useCallback((frequency: number, duration: number, type: OscillatorType = 'sine') => {
    if (!audioContextRef.current) return;

    const oscillator = audioContextRef.current.createOscillator();
    const gainNode = audioContextRef.current.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(audioContextRef.current.destination);

    oscillator.frequency.setValueAtTime(frequency, audioContextRef.current.currentTime);
    oscillator.type = type;

    gainNode.gain.setValueAtTime(0, audioContextRef.current.currentTime);
    gainNode.gain.linearRampToValueAtTime(0.1, audioContextRef.current.currentTime + 0.01);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContextRef.current.currentTime + duration);

    oscillator.start(audioContextRef.current.currentTime);
    oscillator.stop(audioContextRef.current.currentTime + duration);
  }, []);

  const playClick = useCallback(() => {
    createTone(800, 0.1, 'square');
  }, [createTone]);

  const playReveal = useCallback(() => {
    // Pleasant reveal sound
    createTone(523, 0.2, 'sine'); // C5
    setTimeout(() => createTone(659, 0.2, 'sine'), 100); // E5
  }, [createTone]);

  const playExplosion = useCallback(() => {
    // Explosion sound effect
    if (!audioContextRef.current) return;

    const duration = 0.5;
    const oscillator = audioContextRef.current.createOscillator();
    const gainNode = audioContextRef.current.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(audioContextRef.current.destination);

    oscillator.type = 'sawtooth';
    oscillator.frequency.setValueAtTime(200, audioContextRef.current.currentTime);
    oscillator.frequency.exponentialRampToValueAtTime(50, audioContextRef.current.currentTime + duration);

    gainNode.gain.setValueAtTime(0, audioContextRef.current.currentTime);
    gainNode.gain.linearRampToValueAtTime(0.3, audioContextRef.current.currentTime + 0.01);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContextRef.current.currentTime + duration);

    oscillator.start(audioContextRef.current.currentTime);
    oscillator.stop(audioContextRef.current.currentTime + duration);
  }, []);

  const playWin = useCallback(() => {
    // Victory fanfare
    const notes = [523, 659, 784, 1047]; // C5, E5, G5, C6
    notes.forEach((note, index) => {
      setTimeout(() => createTone(note, 0.3, 'sine'), index * 150);
    });
  }, [createTone]);

  const playCashOut = useCallback(() => {
    // Cash register sound
    createTone(1000, 0.1, 'square');
    setTimeout(() => createTone(1200, 0.1, 'square'), 100);
    setTimeout(() => createTone(800, 0.2, 'square'), 200);
  }, [createTone]);

  return {
    playClick,
    playReveal,
    playExplosion,
    playWin,
    playCashOut,
  };
};