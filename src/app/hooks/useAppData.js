"use client";
import { useLocalStorage } from "./useLocalStorage";
import { useState, useEffect } from "react";

const INITIAL_OVERHEADS = [
    { id: "coursework", name: "Coursework", color: "var(--pastel-pink)" },
    { id: "honors", name: "Honors", color: "var(--pastel-blue)" },
    { id: "interview", name: "Interview Prep", color: "var(--pastel-green)" },
    { id: "dsa", name: "DSA", color: "var(--pastel-lavender)" },
    { id: "opensource", name: "Open Source", color: "var(--pastel-peach)" },
];

const INITIAL_HABIT_DEFINITIONS = [
    { id: "supplements", name: "Supplements", icon: "💊", category: "Health" },
    { id: "haircare", name: "Hair Care", icon: "💇‍♀️", category: "Self-care" },
    { id: "skincare", name: "Skin Care", icon: "✨", category: "Self-care" },
    { id: "exercise", name: "Exercise", icon: "🏃‍♀️", category: "Health" },
    { id: "water", name: "Water Intake", icon: "💧", category: "Health" },
    { id: "sleep", name: "Sleep", icon: "😴", category: "Health" },
    { id: "read", name: "Read Pages", icon: "📖", category: "Study" },
];

const INITIAL_USER_STATS = {
    xp: 0,
    level: 1,
    streak: 0,
    lastActive: null,
    badges: [],
};

export function useAppData() {
    const [tasks, setTasks] = useLocalStorage("cute_tasks", []);
    const [history, setHistory] = useLocalStorage("cute_history", {}); // Date mapped to stats
    const [habits, setHabits] = useLocalStorage("cute_habits_v2", {}); // Date mapped to { habitId: boolean }
    const [userStats, setUserStats] = useLocalStorage("cute_user_stats", INITIAL_USER_STATS);

    // Manage custom definitions (advanced habits)
    const [customHabits, setCustomHabits] = useLocalStorage("cute_habit_defs", INITIAL_HABIT_DEFINITIONS);

    const overheads = INITIAL_OVERHEADS;

    // Gamification Logic
    const addXP = (amount) => {
        setUserStats(prev => {
            const newXP = prev.xp + amount;
            // Simple levelling: Level up every 100 XP * Level
            const nextLevelXP = prev.level * 100;
            const leveledUp = newXP >= nextLevelXP;

            return {
                ...prev,
                xp: leveledUp ? newXP - nextLevelXP : newXP,
                level: leveledUp ? prev.level + 1 : prev.level,
                lastActive: new Date().toISOString()
            };
        });
    };

    const addTask = (task) => {
        const newTask = {
            id: crypto.randomUUID(),
            createdAt: new Date().toISOString(),
            status: "Not Started", // Not Started, In Progress, Done
            priority: "Medium", // High, Medium, Low
            plannedDate: null, // YYYY-MM-DD (For planner)
            deadline: null,
            timeEstimated: 30, // minutes
            timeSpent: 0, // minutes
            timeLogs: [], // Array of { start: ISO, end: ISO, duration: minutes }
            tags: [],
            subtasks: [], // Array of { id: string, title: string, completed: boolean }
            notes: "",
            recurring: null, // null or { frequency: 'daily' | 'weekly', nextDue: ISO }
            ...task,
        };
        setTasks((prev) => [...prev, newTask]);
    };

    const updateTask = (id, updates) => {
        setTasks((prev) =>
            prev.map((t) => {
                if (t.id !== id) return t;

                // Check if completing
                if (updates.status === "Done" && t.status !== "Done") {
                    addXP(20); // XP for task completion
                }
                return { ...t, ...updates };
            })
        );
    };

    const deleteTask = (id) => {
        setTasks((prev) => prev.filter((t) => t.id !== id));
    };

    // Habits Logic
    const toggleHabit = (dateKey, habitId) => {
        setHabits((prev) => {
            const dayHabits = prev[dateKey] || {};
            const isCompleting = !dayHabits[habitId];

            if (isCompleting) addXP(5); // XP for small habit

            return {
                ...prev,
                [dateKey]: {
                    ...dayHabits,
                    [habitId]: isCompleting
                }
            };
        });
    };

    const addCustomHabit = (habit) => {
        setCustomHabits(prev => [...prev, { ...habit, id: crypto.randomUUID() }]);
    };

    // Log time for charts
    const logTime = (taskId, minutes, startTimeStr) => {
        updateTask(taskId, {
            timeSpent: (tasks.find(t => t.id === taskId)?.timeSpent || 0) + minutes,
            timeLogs: [
                ...(tasks.find(t => t.id === taskId)?.timeLogs || []),
                { start: startTimeStr, end: new Date().toISOString(), duration: minutes }
            ]
        });
    };

    const reorderTasks = (newTasks) => {
        setTasks(newTasks);
    };

    return {
        tasks,
        overheads,
        habitDefinitions: customHabits,
        habits,
        history,
        userStats,
        addTask,
        updateTask,
        deleteTask,
        reorderTasks,
        toggleHabit,
        addCustomHabit,
        logTime,
        addXP,
    };
}
