'use client';

import { useState, useCallback, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Bomb, Gem, RotateCcw } from 'lucide-react';
import GameGrid from './GameGrid';
import BettingPanel from './BettingPanel';
import GameStats from './GameStats';
import SettingsPanel from './SettingsPanel';
import { useSoundEffects } from '@/hooks/useSoundEffects';