'use client';

import { useState, useCallback, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Bomb, Gem, Play, RotateCcw, Settings } from 'lucide-react';
import GameGrid from './GameGrid';
import BettingPanel from './BettingPanel';
import GameStats from './GameStats';
import SettingsPanel from './SettingsPanel';
import { useSoundEffects } from '@/hooks/useSoundEffects';

export interface Cell {
  id: number;
  isMine: boolean;
  isRevealed: boolean;
  isFlagged: boolean;
}

export interface GameState {
  grid: Cell[];
  gameStatus: 'idle' | 'playing' | 'won' | 'lost';
  revealedCount: number;
  mineCount: number;
  balance: number;
  currentBet: number;
  currentMultiplier: number;
  // Statistics
  totalPlayed: number;
  totalWon: number;
  bestMultiplier: number;
}

const GRID_SIZE = 25; // 5x5 grid
const DEFAULT_MINES = 5;
const INITIAL_BALANCE = 1000;

const themes = {
  badass: {
    background: 'from-black via-gray-900 to-black',
    orbs: 'bg-gradient-to-r from-red-600/20 to-orange-500/20',
    title: 'from-orange-400 to-red-400',
    subtitle: 'text-red-400',
    accent: 'text-orange-400'
  },
  cyberpunk: {
    background: 'from-black via-purple-900/20 to-black',
    orbs: 'bg-gradient-to-r from-cyan-500/30 to-purple-500/30',
    title: 'from-cyan-400 to-purple-400',
    subtitle: 'text-cyan-400',
    accent: 'text-purple-400'
  },
  warfare: {
    background: 'from-black via-green-900/20 to-black',
    orbs: 'bg-gradient-to-r from-green-600/30 to-yellow-500/30',
    title: 'from-green-400 to-yellow-400',
    subtitle: 'text-green-400',
    accent: 'text-yellow-400'
  }
};

export default function MinesGame() {
  const [gameState, setGameState] = useState<GameState>({
    grid: [],
    gameStatus: 'idle',
    revealedCount: 0,
    mineCount: DEFAULT_MINES,
    balance: INITIAL_BALANCE,
    currentBet: 10,
    currentMultiplier: 1.0,
    totalPlayed: 0,
    totalWon: 0,
    bestMultiplier: 1.0,
  });

  const [soundEnabled, setSoundEnabled] = useState(true);
  const [currentTheme, setCurrentTheme] = useState<'badass' | 'cyberpunk' | 'warfare'>('badass');
  const { playClick, playReveal, playExplosion, playWin, playCashOut } = useSoundEffects();

  // Initialize game grid
  const initializeGrid = useCallback((mineCount: number = DEFAULT_MINES) => {
    const grid: Cell[] = Array.from({ length: GRID_SIZE }, (_, index) => ({
      id: index,
      isMine: false,
      isRevealed: false,
      isFlagged: false,
    }));

    // Place mines randomly
    const minePositions = new Set<number>();
    while (minePositions.size < mineCount) {
      const randomPosition = Math.floor(Math.random() * GRID_SIZE);
      minePositions.add(randomPosition);
    }

    minePositions.forEach(position => {
      grid[position].isMine = true;
    });

    return grid;
  }, []);

  // Calculate multiplier based on revealed cells and mine count
  const calculateMultiplier = useCallback((revealedCount: number, mineCount: number) => {
    if (revealedCount === 0) return 1.0;
    
    const totalCells = GRID_SIZE;
    const safeCells = totalCells - mineCount;
    
    // Formula similar to Stake.com mines game
    const baseMultiplier = Math.pow((totalCells / (totalCells - mineCount)), revealedCount);
    return Math.round(baseMultiplier * 100) / 100;
  }, []);

  // Start new game
  const startGame = useCallback(() => {
    if (gameState.currentBet > gameState.balance) {
      alert('Insufficient balance!');
      return;
    }

    if (soundEnabled) playClick();
    const newGrid = initializeGrid(gameState.mineCount);
    setGameState(prev => ({
      ...prev,
      grid: newGrid,
      gameStatus: 'playing',
      revealedCount: 0,
      currentMultiplier: 1.0,
      balance: prev.balance - prev.currentBet,
    }));
  }, [gameState.currentBet, gameState.balance, gameState.mineCount, initializeGrid, playClick, soundEnabled]);

  // Handle cell click
  const handleCellClick = useCallback((cellId: number) => {
    if (gameState.gameStatus !== 'playing') return;

    setGameState(prev => {
      const newGrid = [...prev.grid];
      const cell = newGrid[cellId];

      if (cell.isRevealed || cell.isFlagged) return prev;

      cell.isRevealed = true;

      if (cell.isMine) {
        // Game over - reveal all mines
        newGrid.forEach(c => {
          if (c.isMine) c.isRevealed = true;
        });

        // Play explosion sound
        if (soundEnabled) setTimeout(() => playExplosion(), 100);

        return {
          ...prev,
          grid: newGrid,
          gameStatus: 'lost',
          totalPlayed: prev.totalPlayed + 1,
        };
      } else {
        const newRevealedCount = prev.revealedCount + 1;
        const newMultiplier = calculateMultiplier(newRevealedCount, prev.mineCount);
        
        // Check if player won (revealed all safe cells)
        const safeCellsCount = GRID_SIZE - prev.mineCount;
        const hasWon = newRevealedCount === safeCellsCount;

        // Play appropriate sound
        if (soundEnabled) {
          if (hasWon) {
            setTimeout(() => playWin(), 200);
          } else {
            playReveal();
          }
        }

        return {
          ...prev,
          grid: newGrid,
          revealedCount: newRevealedCount,
          currentMultiplier: newMultiplier,
          gameStatus: hasWon ? 'won' : 'playing',
          totalPlayed: hasWon ? prev.totalPlayed + 1 : prev.totalPlayed,
          totalWon: hasWon ? prev.totalWon + 1 : prev.totalWon,
          bestMultiplier: newMultiplier > prev.bestMultiplier ? newMultiplier : prev.bestMultiplier,
        };
      }
    });
  }, [gameState.gameStatus, calculateMultiplier, playReveal, playExplosion, playWin, soundEnabled]);

  // Cash out
  const cashOut = useCallback(() => {
    if (gameState.gameStatus !== 'playing' || gameState.revealedCount === 0) return;

    const winnings = Math.floor(gameState.currentBet * gameState.currentMultiplier);
    
    if (soundEnabled) playCashOut();
    setGameState(prev => ({
      ...prev,
      gameStatus: 'won',
      balance: prev.balance + winnings,
      totalPlayed: prev.totalPlayed + 1,
      totalWon: prev.totalWon + 1,
      bestMultiplier: prev.currentMultiplier > prev.bestMultiplier ? prev.currentMultiplier : prev.bestMultiplier,
    }));
  }, [gameState.gameStatus, gameState.revealedCount, gameState.currentBet, gameState.currentMultiplier, playCashOut, soundEnabled]);

  // Reset game
  const resetGame = useCallback(() => {
    setGameState(prev => ({
      ...prev,
      grid: initializeGrid(prev.mineCount),
      gameStatus: 'idle',
      revealedCount: 0,
      currentMultiplier: 1.0,
    }));
  }, [initializeGrid]);

  // Reset statistics
  const resetStats = useCallback(() => {
    setGameState(prev => ({
      ...prev,
      totalPlayed: 0,
      totalWon: 0,
      bestMultiplier: 1.0,
    }));
  }, []);

  // Initialize grid on component mount
  useEffect(() => {
    setGameState(prev => ({
      ...prev,
      grid: initializeGrid(prev.mineCount),
    }));
  }, [initializeGrid]);

  return (
    <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Game Board */}
      <div className="lg:col-span-2">
        <div className="bg-black/90 backdrop-blur-sm rounded-2xl p-6 border-2 border-red-600/50 shadow-2xl shadow-red-600/20">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-6">
              <div className={`flex items-center gap-2 ${themes[currentTheme].subtitle} font-black tracking-wider`}>
                <Bomb size={24} className="animate-pulse" />
                <span className="text-xl neon-text">{gameState.mineCount} MINES</span>
              </div>
              <div className="flex items-center gap-2 text-green-400 font-black tracking-wider">
                <Gem size={24} className="animate-pulse" />
                <span className="text-xl neon-text">{gameState.revealedCount} FOUND</span>
              </div>
            </div>
            
            <div className="flex gap-3">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={resetGame}
                className={`p-3 bg-black border-2 border-${currentTheme === 'cyberpunk' ? 'cyan' : currentTheme === 'warfare' ? 'green' : 'orange'}-500 hover:border-${currentTheme === 'cyberpunk' ? 'purple' : currentTheme === 'warfare' ? 'yellow' : 'red'}-500 rounded-xl ${themes[currentTheme].accent} hover:${themes[currentTheme].subtitle} transition-all duration-300 font-bold tracking-wider glow-orange`}
                title="RESET GAME"
              >
                <RotateCcw size={20} />
              </motion.button>
              
              <SettingsPanel
                soundEnabled={soundEnabled}
                onSoundToggle={() => setSoundEnabled(!soundEnabled)}
                onResetStats={resetStats}
                currentTheme={currentTheme}
                onThemeChange={setCurrentTheme}
              />
            </div>
          </div>

          <GameGrid
            grid={gameState.grid}
            onCellClick={handleCellClick}
            gameStatus={gameState.gameStatus}
          />

          {/* Game Status */}
          <div className="mt-8 text-center">
            {gameState.gameStatus === 'playing' && gameState.revealedCount > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-4xl font-black text-green-400 mb-6 neon-text tracking-widest"
              >
                {gameState.currentMultiplier.toFixed(2)}X MULTIPLIER
              </motion.div>
            )}

            {gameState.gameStatus === 'lost' && (
              <motion.div
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-4xl font-black text-red-500 mb-6 neon-text tracking-widest glitch"
              >
                � DEATH! YOU'RE ELIMINATED! 💀
              </motion.div>
            )}

            {gameState.gameStatus === 'won' && (
              <motion.div
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-4xl font-black text-green-400 mb-6 neon-text tracking-widest"
              >
                ⚡ VICTORY! LEGENDARY WARRIOR! ⚡
              </motion.div>
            )}
          </div>
        </div>
      </div>

      {/* Betting Panel */}
      <div className="space-y-6">
        <BettingPanel
          gameState={gameState}
          onStartGame={startGame}
          onCashOut={cashOut}
          onBetChange={(bet: number) => setGameState(prev => ({ ...prev, currentBet: bet }))}
          onMineCountChange={(count: number) => setGameState(prev => ({ ...prev, mineCount: count }))}
          currentTheme={currentTheme}
        />

        {/* Game Stats */}
        <GameStats
          balance={gameState.balance}
          totalPlayed={gameState.totalPlayed}
          totalWon={gameState.totalWon}
          winRate={gameState.totalPlayed > 0 ? (gameState.totalWon / gameState.totalPlayed) * 100 : 0}
          bestMultiplier={gameState.bestMultiplier}
          currentTheme={currentTheme}
        />

        {/* Current Game Info */}
        <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 border border-slate-700">
          <h3 className="text-xl font-bold text-white mb-4">Current Game</h3>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-gray-300">Current Bet:</span>
              <span className="text-blue-400 font-bold">${gameState.currentBet.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-300">Potential Win:</span>
              <span className="text-yellow-400 font-bold">
                ${(gameState.currentBet * gameState.currentMultiplier).toFixed(2)}
              </span>
            </div>
            {gameState.gameStatus === 'playing' && (
              <div className="flex justify-between">
                <span className="text-gray-300">Current Multiplier:</span>
                <span className="text-green-400 font-bold text-lg">
                  {gameState.currentMultiplier.toFixed(2)}x
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}