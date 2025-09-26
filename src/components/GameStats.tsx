'use client';

import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, Target } from 'lucide-react';

interface GameStatsProps {
  balance: number;
  totalPlayed: number;
  totalWon: number;
  winRate: number;
  bestMultiplier: number;
  currentTheme?: 'badass' | 'cyberpunk' | 'warfare';
}

export default function GameStats({ 
  balance, 
  totalPlayed, 
  totalWon, 
  winRate, 
  bestMultiplier,
  currentTheme = 'badass'
}: GameStatsProps) {
  // TODO: Implement theme-based styling
  console.log('Current theme:', currentTheme);
  
  return (
    <div className="bg-black/80 backdrop-blur-sm rounded-2xl p-6 border border-red-900/50 shadow-lg shadow-red-900/20">
      <h3 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-red-400 mb-6 flex items-center gap-3">
        <TrendingUp size={24} className="text-orange-400" />
        COMBAT STATS
      </h3>
      
      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <motion.div 
            whileHover={{ scale: 1.05 }}
            className="bg-gray-900/70 rounded-lg p-4 text-center border border-red-800/50 hover:border-red-600/50 transition-all duration-300"
          >
            <div className="flex items-center justify-center mb-2">
              <Target className="text-orange-400 mr-1" size={18} />
            </div>
            <div className="text-3xl font-bold text-white">{totalPlayed}</div>
            <div className="text-xs text-orange-400 uppercase tracking-wider font-medium">BATTLES</div>
          </motion.div>
          
          <motion.div 
            whileHover={{ scale: 1.05 }}
            className="bg-gray-900/70 rounded-lg p-4 text-center border border-green-800/50 hover:border-green-600/50 transition-all duration-300"
          >
            <div className="flex items-center justify-center mb-2">
              <TrendingUp className="text-green-400 mr-1" size={18} />
            </div>
            <div className="text-3xl font-bold text-green-400">{totalWon}</div>
            <div className="text-xs text-green-400 uppercase tracking-wider font-medium">VICTORIES</div>
          </motion.div>
        </div>
        
        <div className="grid grid-cols-2 gap-4">
          <motion.div 
            whileHover={{ scale: 1.05 }}
            className="bg-gray-900/70 rounded-lg p-4 text-center border border-yellow-800/50 hover:border-yellow-600/50 transition-all duration-300"
          >
            <div className="text-3xl font-bold text-yellow-400">{winRate.toFixed(1)}%</div>
            <div className="text-xs text-yellow-400 uppercase tracking-wider font-medium">DOMINANCE</div>
          </motion.div>
          
          <motion.div 
            whileHover={{ scale: 1.05 }}
            className="bg-gray-900/70 rounded-lg p-4 text-center border border-purple-800/50 hover:border-purple-600/50 transition-all duration-300"
          >
            <div className="text-3xl font-bold text-purple-400">{bestMultiplier.toFixed(2)}x</div>
            <div className="text-xs text-purple-400 uppercase tracking-wider font-medium">MAX POWER</div>
          </motion.div>
        </div>
        
        {/* Balance with visual indicator */}
        <motion.div 
          whileHover={{ scale: 1.02 }}
          className="bg-gradient-to-r from-green-900/30 to-emerald-900/30 rounded-lg p-6 border border-green-500/50 shadow-lg shadow-green-500/20"
        >
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm text-green-400 uppercase tracking-wider font-medium">TREASURY</div>
              <div className="text-4xl font-bold text-green-400 drop-shadow-lg">
                ${balance.toFixed(2)}
              </div>
            </div>
            <div className="text-right">
              <div className={`text-sm flex items-center ${balance >= 1000 ? 'text-green-400' : 'text-red-400'}`}>
                {balance >= 1000 ? <TrendingUp size={20} /> : <TrendingDown size={20} />}
                <span className="ml-2 font-bold">
                  {balance >= 1000 ? '+' : ''}
                  {((balance - 1000) / 1000 * 100).toFixed(1)}%
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}