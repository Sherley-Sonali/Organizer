"use client";
import React from 'react';
import { useTimer } from '../context/TimerContext';
import { Play, Pause, Square, Coffee } from 'lucide-react';
import { Button } from './ui/Button';
import { cn } from '@/lib/utils';
import { motion, AnimatePresence } from 'framer-motion';

export default function GlobalTimer() {
    const { isTimerRunning, seconds, mode, activeTaskId, toggleTimer, stopTimer, formatTime } = useTimer();

    if (!activeTaskId && !isTimerRunning) return null;

    return (
        <AnimatePresence>
            <motion.div
                initial={{ y: 100, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: 100, opacity: 0 }}
                className="fixed bottom-24 left-4 right-4 md:left-auto md:right-8 md:bottom-8 z-50 bg-white/90 backdrop-blur-xl border border-[var(--pastel-pink)] shadow-2xl rounded-3xl p-4 flex items-center justify-between pointer-events-auto max-w-sm"
            >
                <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-[var(--pastel-pink)] rounded-full flex items-center justify-center text-xl animate-pulse">
                        {mode === "Focus" ? "🔥" : "☕"}
                    </div>
                    <div>
                        <p className="text-xs font-bold text-[var(--pastel-pink)] uppercase tracking-wider">{mode} Mode</p>
                        <h2 className="text-2xl font-mono font-bold text-gray-800 tabular-nums">
                            {formatTime(seconds)}
                        </h2>
                    </div>
                </div>

                <div className="flex items-center gap-2">
                    <Button
                        size="icon"
                        onClick={() => toggleTimer(activeTaskId)}
                        className={cn("rounded-full h-12 w-12", isTimerRunning ? "bg-amber-400 hover:bg-amber-500" : "bg-green-400 hover:bg-green-500")}
                    >
                        {isTimerRunning ? <Pause fill="white" /> : <Play fill="white" className="ml-1" />}
                    </Button>
                    <Button
                        size="icon"
                        variant="ghost"
                        onClick={stopTimer}
                        className="rounded-full h-10 w-10 text-gray-400 hover:text-red-400"
                    >
                        <Square size={16} fill="currentColor" />
                    </Button>
                </div>
            </motion.div>
        </AnimatePresence>
    );
}
