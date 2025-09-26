'use client';

import { motion } from 'framer-motion';
import { Bomb, Gem } from 'lucide-react';
import { Cell } from './MinesGame';

interface GameGridProps {
  grid: Cell[];
  onCellClick: (cellId: number) => void;
  gameStatus: 'idle' | 'playing' | 'won' | 'lost';
}

export default function GameGrid({ grid, onCellClick, gameStatus }: GameGridProps) {
  const getCellContent = (cell: Cell) => {
    if (!cell.isRevealed) {
      return null;
    }

    if (cell.isMine) {
      return (
        <motion.div
          initial={{ scale: 0, rotate: 0 }}
          animate={{ 
            scale: [0, 1.5, 1.2], 
            rotate: [0, -15, 15, -10, 0],
          }}
          transition={{ 
            duration: 0.6,
            times: [0, 0.7, 1],
            type: "tween", 
            ease: "backOut"
          }}
          className="glitch"
        >
          <Bomb className="text-red-500 drop-shadow-2xl neon-text" size={32} />
        </motion.div>
      );
    }

    return (
      <motion.div
        initial={{ scale: 0, rotate: -180, opacity: 0 }}
        animate={{ 
          scale: [0, 1.3, 1.1], 
          rotate: [-180, 15, 0], 
          opacity: [0, 0.9, 1] 
        }}
        transition={{ 
          duration: 0.5,
          times: [0, 0.7, 1],
          type: "tween", 
          ease: "backOut"
        }}
      >
        <Gem className="text-green-400 drop-shadow-2xl neon-text" size={32} />
      </motion.div>
    );
  };

  const getCellClassName = (cell: Cell) => {
    const baseClasses = "relative w-20 h-20 border-2 rounded-xl flex items-center justify-center cursor-pointer transition-all duration-300 overflow-hidden font-black ";
    
    if (cell.isRevealed) {
      if (cell.isMine) {
        return baseClasses + "bg-black border-red-500 shadow-2xl shadow-red-500/80 glow-red danger-pulse";
      } else {
        return baseClasses + "bg-black border-green-400 shadow-2xl shadow-green-400/80 glow-green";
      }
    }

    if (gameStatus === 'idle') {
      return baseClasses + "bg-gray-800 border-gray-600 hover:border-orange-500 hover:shadow-lg hover:shadow-orange-500/30";
    }

    return baseClasses + "bg-black border-gray-500 hover:border-red-500 hover:shadow-lg hover:shadow-red-500/50 hover:glow-red";
  };

  return (
    <div className="grid grid-cols-5 gap-4 max-w-md mx-auto p-4 bg-black/50 rounded-2xl border-2 border-red-600/30">
      {grid.map((cell, index) => (
        <motion.div
          key={cell.id}
          initial={{ opacity: 0, y: 30, rotateX: -90 }}
          animate={{ opacity: 1, y: 0, rotateX: 0 }}
          transition={{ 
            delay: index * 0.03,
            duration: 0.6,
            type: "tween",
            ease: "backOut"
          }}
          whileHover={
            gameStatus === 'playing' && !cell.isRevealed 
              ? { 
                  scale: 1.15, 
                  rotateY: 5,
                  boxShadow: "0 10px 30px rgba(255, 0, 0, 0.6)",
                  borderColor: "#ff0000"
                } 
              : {}
          }
          whileTap={gameStatus === 'playing' && !cell.isRevealed ? { scale: 0.9, rotateY: -5 } : {}}
          className={getCellClassName(cell)}
          onClick={() => onCellClick(cell.id)}
        >
          {!cell.isRevealed && gameStatus === 'playing' && (
            <motion.div
              animate={{ 
                scale: [1, 1.1, 1],
                opacity: [0.2, 0.8, 0.2]
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="absolute inset-0 bg-gradient-to-br from-red-500/20 to-orange-500/20 rounded-xl"
            />
          )}
          {getCellContent(cell)}
        </motion.div>
      ))}
    </div>
  );
}