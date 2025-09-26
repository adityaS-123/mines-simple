'use client';

import { motion } from 'framer-motion';
import { Play, DollarSign, TrendingUp, Settings } from 'lucide-react';
import { GameState } from './MinesGame';

interface BettingPanelProps {
  gameState: GameState;
  onStartGame: () => void;
  onCashOut: () => void;
  onBetChange: (bet: number) => void;
  onMineCountChange: (count: number) => void;
  currentTheme?: 'badass' | 'cyberpunk' | 'warfare';
}

export default function BettingPanel({ 
  gameState, 
  onStartGame, 
  onCashOut, 
  onBetChange, 
  onMineCountChange,
  currentTheme = 'badass'
}: BettingPanelProps) {
  // TODO: Implement theme-based styling
  console.log('Current theme:', currentTheme);
  
  const canCashOut = gameState.gameStatus === 'playing' && gameState.revealedCount > 0;
  const canStartGame = gameState.gameStatus === 'idle' && gameState.currentBet <= gameState.balance;

  const betAmounts = [1, 5, 10, 25, 50, 100];
  const mineCounts = [1, 3, 5, 7, 10, 15, 20];

  return (
    <div className="space-y-6">
      {/* Bet Amount */}
      <div className="bg-black/90 backdrop-blur-sm rounded-2xl p-6 border-2 border-orange-600/50 shadow-2xl shadow-orange-600/20">
        <h3 className="text-2xl font-black text-orange-400 mb-6 flex items-center gap-3 neon-text tracking-wider">
          <DollarSign size={24} className="animate-pulse" />
          BET AMOUNT
        </h3>
        
        <div className="space-y-4">
          <div className="flex items-center space-x-3">
            <span className="text-orange-400 min-w-[30px] text-2xl font-black">$</span>
            <input
              type="number"
              value={gameState.currentBet}
              onChange={(e) => onBetChange(Number(e.target.value))}
              disabled={gameState.gameStatus === 'playing'}
              min="0.01"
              step="0.01"
              className="flex-1 bg-black border-2 border-red-600/50 rounded-xl px-4 py-3 text-white text-xl font-bold focus:outline-none focus:border-red-500 focus:glow-red disabled:opacity-50 tracking-wider"
            />
          </div>
          
          <div className="grid grid-cols-3 gap-3">
            {betAmounts.map((amount) => (
              <motion.button
                key={amount}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => onBetChange(amount)}
                disabled={gameState.gameStatus === 'playing'}
                className="px-4 py-3 bg-black border-2 border-yellow-600/50 hover:border-yellow-500 rounded-xl text-yellow-400 hover:text-yellow-300 text-sm font-black transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed hover:glow-yellow tracking-wider"
              >
                ${amount}
              </motion.button>
            ))}
          </div>
        </div>
      </div>

      {/* Mine Count */}
      <div className="bg-black/90 backdrop-blur-sm rounded-2xl p-6 border-2 border-red-600/50 shadow-2xl shadow-red-600/20">
        <h3 className="text-2xl font-black text-red-400 mb-6 flex items-center gap-3 neon-text tracking-wider">
          <Settings size={24} className="animate-pulse" />
          DANGER LEVEL
        </h3>
        
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-gray-300 font-bold tracking-wider">MINES:</span>
            <span className="text-red-400 font-black text-2xl neon-text">{gameState.mineCount}</span>
          </div>
          
          <input
            type="range"
            min="1"
            max="20"
            value={gameState.mineCount}
            onChange={(e) => onMineCountChange(Number(e.target.value))}
            disabled={gameState.gameStatus === 'playing'}
            className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer disabled:opacity-50"
          />
          
          <div className="grid grid-cols-4 gap-2">
            {mineCounts.slice(0, 4).map((count) => (
              <motion.button
                key={count}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => onMineCountChange(count)}
                disabled={gameState.gameStatus === 'playing'}
                className={`px-2 py-1 rounded-lg text-sm transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${
                  gameState.mineCount === count
                    ? 'bg-yellow-600 text-white'
                    : 'bg-slate-700 hover:bg-slate-600 text-white'
                }`}
              >
                {count}
              </motion.button>
            ))}
          </div>
        </div>
      </div>

      {/* Game Controls */}
      <div className="space-y-4">
        {gameState.gameStatus === 'idle' && (
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onStartGame}
            disabled={!canStartGame}
            className="w-full py-6 bg-gradient-to-r from-green-600 to-green-500 hover:from-green-500 hover:to-green-400 disabled:from-gray-600 disabled:to-gray-700 disabled:cursor-not-allowed rounded-2xl text-white font-black text-xl transition-all duration-300 flex items-center justify-center gap-3 shadow-2xl shadow-green-600/50 hover:shadow-green-400/70 border-2 border-green-400/50 neon-text tracking-widest"
          >
            <Play size={24} />
            ENTER THE BATTLEFIELD
          </motion.button>
        )}

        {gameState.gameStatus === 'playing' && (
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={onCashOut}
            disabled={!canCashOut}
            className="w-full py-6 bg-gradient-to-r from-yellow-600 to-orange-500 hover:from-yellow-500 hover:to-orange-400 disabled:bg-gray-800 disabled:cursor-not-allowed rounded-xl text-white font-bold text-xl transition-all duration-300 flex items-center justify-center gap-2 shadow-lg shadow-orange-500/30 hover:shadow-orange-400/50"
          >
            <TrendingUp size={24} />
            CASH OUT ${(gameState.currentBet * gameState.currentMultiplier).toFixed(2)}
          </motion.button>
        )}

        {(gameState.gameStatus === 'won' || gameState.gameStatus === 'lost') && (
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={onStartGame}
            disabled={gameState.currentBet > gameState.balance}
            className="w-full py-6 bg-gradient-to-r from-red-600 to-orange-500 hover:from-red-500 hover:to-orange-400 disabled:bg-gray-800 disabled:cursor-not-allowed rounded-xl text-white font-bold text-xl transition-all duration-300 flex items-center justify-center gap-2 shadow-lg shadow-red-500/30 hover:shadow-red-400/50"
          >
            <Play size={24} />
            RESTART GAME
          </motion.button>
        )}
      </div>

      {/* Quick Stats */}
      <div className="bg-black/80 backdrop-blur-sm rounded-2xl p-6 border border-red-900/50 shadow-lg shadow-red-900/20">
        <div className="grid grid-cols-2 gap-6 text-sm">
          <div className="text-center">
            <div className="text-orange-400 font-medium uppercase tracking-wider">DANGER LEVEL</div>
            <div className="text-white font-bold text-lg mt-1">
              {gameState.mineCount <= 3 ? (
                <span className="text-green-400">LOW</span>
              ) : gameState.mineCount <= 10 ? (
                <span className="text-yellow-400">MEDIUM</span>
              ) : (
                <span className="text-red-400">EXTREME</span>
              )}
            </div>
          </div>
          <div className="text-center">
            <div className="text-orange-400 font-medium uppercase tracking-wider">SAFE ZONES</div>
            <div className="text-green-400 font-bold text-lg mt-1">
              {25 - gameState.mineCount}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}