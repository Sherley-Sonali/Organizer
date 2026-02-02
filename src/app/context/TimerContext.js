"use client";
import React, { createContext, useContext, useState, useEffect, useRef } from "react";
import { useAppData } from "../hooks/useAppData";

const TimerContext = createContext();

export function TimerProvider({ children }) {
    const { logTime } = useAppData();

    // Timer State
    const [activeTaskId, setActiveTaskId] = useState(null);
    const [isTimerRunning, setIsTimerRunning] = useState(false);
    const [seconds, setSeconds] = useState(0);
    const [mode, setMode] = useState("Focus"); // Focus, Short Break, Long Break

    const startTimeRef = useRef(null);

    useEffect(() => {
        let interval = null;
        if (isTimerRunning) {
            interval = setInterval(() => {
                setSeconds(prev => prev + 1);
            }, 1000);
        } else if (!isTimerRunning && seconds !== 0) {
            clearInterval(interval);
        }
        return () => clearInterval(interval);
    }, [isTimerRunning, seconds]);

    const startTimer = (taskId) => {
        if (activeTaskId && activeTaskId !== taskId) {
            stopTimer(); // Stop previous task
        }
        setActiveTaskId(taskId);
        setIsTimerRunning(true);
        startTimeRef.current = new Date().toISOString();
    };

    const stopTimer = () => {
        if (!activeTaskId) return;

        setIsTimerRunning(false);
        const durationMinutes = Math.floor(seconds / 60);

        // Log if at least 1 minute passed
        if (durationMinutes > 0) {
            logTime(activeTaskId, durationMinutes, startTimeRef.current);
        }

        // Reset
        setSeconds(0);
        setActiveTaskId(null);
        startTimeRef.current = null;
    };

    const toggleTimer = (taskId) => {
        if (activeTaskId === taskId && isTimerRunning) {
            stopTimer();
        } else {
            startTimer(taskId);
        }
    };

    const formatTime = (totalSeconds) => {
        const m = Math.floor(totalSeconds / 60);
        const s = totalSeconds % 60;
        return `${m}:${s < 10 ? '0' : ''}${s}`;
    };

    return (
        <TimerContext.Provider value={{
            activeTaskId,
            isTimerRunning,
            seconds,
            mode,
            setMode,
            startTimer,
            stopTimer,
            toggleTimer,
            formatTime
        }}>
            {children}
        </TimerContext.Provider>
    );
}

export const useTimer = () => useContext(TimerContext);
