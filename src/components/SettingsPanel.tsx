'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Settings, Volume2, VolumeX, Palette, RotateCcw } from 'lucide-react';

interface SettingsPanelProps {
  soundEnabled: boolean;
  onSoundToggle: () => void;
  onResetStats: () => void;
  currentTheme: 'badass' | 'cyberpunk' | 'warfare';
  onThemeChange: (theme: 'badass' | 'cyberpunk' | 'warfare') => void;
}

export default function SettingsPanel({ soundEnabled, onSoundToggle, onResetStats, currentTheme, onThemeChange }: SettingsPanelProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative">
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className="p-4 bg-black/80 hover:bg-gray-900 rounded-xl text-orange-400 border border-red-900/50 hover:border-red-600/50 transition-all duration-300 shadow-lg shadow-red-900/20"
      >
        <Settings size={24} />
      </motion.button>

      {isOpen && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: -10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: -10 }}
          className="absolute top-full right-0 mt-2 w-72 bg-black/90 backdrop-blur-sm border border-red-900/50 rounded-xl p-6 shadow-2xl shadow-red-900/30 z-50"
        >
          <h3 className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-red-400 mb-6 uppercase tracking-wider">CONTROL PANEL</h3>
          
          <div className="space-y-4">
            {/* Sound Toggle */}
            <div className="flex items-center justify-between py-3">
              <div className="flex items-center gap-3">
                {soundEnabled ? (
                  <Volume2 size={20} className="text-green-400" />
                ) : (
                  <VolumeX size={20} className="text-red-400" />
                )}
                <span className="text-white font-medium uppercase tracking-wide">AUDIO WARFARE</span>
              </div>
              <motion.button
                whileTap={{ scale: 0.95 }}
                onClick={onSoundToggle}
                className={`w-14 h-7 rounded-full transition-all duration-300 border-2 ${
                  soundEnabled 
                    ? 'bg-green-600 border-green-400 shadow-lg shadow-green-500/30' 
                    : 'bg-gray-800 border-red-600 shadow-lg shadow-red-500/30'
                } relative`}
              >
                <motion.div
                  animate={{ x: soundEnabled ? 28 : 0 }}
                  transition={{ type: "spring", stiffness: 500, damping: 30 }}
                  className={`w-7 h-7 rounded-full absolute top-0 left-0 transition-colors ${
                    soundEnabled ? 'bg-green-300' : 'bg-red-400'
                  }`}
                />
              </motion.button>
            </div>

            {/* Theme Selection */}
            <div className="flex items-center justify-between py-3">
              <div className="flex items-center gap-3">
                <Palette size={20} className="text-purple-400" />
                <span className="text-white font-medium uppercase tracking-wide">VISUAL MODE</span>
              </div>
              <select 
                value={currentTheme}
                onChange={(e) => onThemeChange(e.target.value as 'badass' | 'cyberpunk' | 'warfare')}
                className="bg-gray-900 border border-red-800 rounded-lg px-3 py-2 text-orange-400 text-sm font-medium focus:border-red-500 focus:outline-none transition-colors"
              >
                <option value="badass">BADASS</option>
                <option value="cyberpunk">CYBERPUNK</option>
                <option value="warfare">WARFARE</option>
              </select>
            </div>

            {/* Reset Stats */}
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => {
                onResetStats();
                setIsOpen(false);
              }}
              className="w-full flex items-center justify-center gap-3 py-4 mt-6 bg-gradient-to-r from-red-700 to-red-600 hover:from-red-600 hover:to-red-500 rounded-lg text-white font-bold text-lg uppercase tracking-wider transition-all duration-300 shadow-lg shadow-red-600/30 hover:shadow-red-500/50 border border-red-500/50"
            >
              <RotateCcw size={20} />
              PURGE DATA
            </motion.button>
          </div>
        </motion.div>
      )}
    </div>
  );
}