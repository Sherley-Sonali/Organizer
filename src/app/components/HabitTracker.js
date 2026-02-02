"use client";
import React, { useState } from "react";
import { Check, ChevronLeft, ChevronRight, Star, Plus, X } from "lucide-react";
import { useAppData } from "../hooks/useAppData";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "./ui/Button";
import { Card, CardContent } from "./ui/Card";
import { cn } from "@/lib/utils";

export default function HabitTracker() {
    const { habitDefinitions, habits, toggleHabit, addCustomHabit } = useAppData();
    const [selectedDate, setSelectedDate] = useState(new Date());
    const [isAdding, setIsAdding] = useState(false);
    const [newHabitName, setNewHabitName] = useState("");
    const [newHabitIcon, setNewHabitIcon] = useState("✨");

    // Format date key for storage: YYYY-MM-DD
    const getDateKey = (date) => date.toISOString().split("T")[0];
    const dateKey = getDateKey(selectedDate);

    const changeDate = (days) => {
        const newDate = new Date(selectedDate);
        newDate.setDate(newDate.getDate() + days);
        setSelectedDate(newDate);
    };

    const handleAddHabit = (e) => {
        e.preventDefault();
        if (!newHabitName.trim()) return;
        addCustomHabit({
            name: newHabitName,
            icon: newHabitIcon,
            category: "Personal"
        });
        setNewHabitName("");
        setIsAdding(false);
    };

    const isToday = getDateKey(new Date()) === dateKey;

    const currentHabits = habits[dateKey] || {};
    const completedCount = Object.values(currentHabits).filter(Boolean).length;
    const totalHabits = habitDefinitions.length;
    const progress = totalHabits === 0 ? 0 : Math.round((completedCount / totalHabits) * 100);
    const allDone = progress === 100 && totalHabits > 0;

    return (
        <Card className="border-none shadow-lg bg-white/80 backdrop-blur-md">
            <CardContent className="p-6">
                <div className="flex items-center justify-between mb-8">
                    <h2 className="text-xl font-bold text-gray-800">Daily Habits</h2>
                    <div className="flex items-center gap-2 bg-gray-50 rounded-full p-1 border border-gray-100">
                        <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => changeDate(-1)}
                            className="h-8 w-8 hover:bg-white hover:text-primary rounded-full"
                        >
                            <ChevronLeft size={16} />
                        </Button>
                        <span className="text-sm font-semibold w-24 text-center text-gray-600">
                            {isToday ? "Today" : selectedDate.toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
                        </span>
                        <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => changeDate(1)}
                            disabled={isToday}
                            className={cn("h-8 w-8 hover:bg-white hover:text-primary rounded-full", isToday && "opacity-30 cursor-not-allowed")}
                        >
                            <ChevronRight size={16} />
                        </Button>
                    </div>
                </div>

                {/* Progress Bar */}
                <div className="mb-8 p-1">
                    <div className="flex justify-between text-xs font-bold text-gray-400 mb-2 uppercase tracking-wider">
                        <span>Your Progress</span>
                        <span>{progress}%</span>
                    </div>
                    <div className="h-4 w-full bg-gray-100 rounded-full overflow-hidden p-[2px]">
                        <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${progress}%` }}
                            transition={{ type: "spring", stiffness: 50, damping: 15 }}
                            className={cn(
                                "h-full rounded-full transition-all duration-500 relative overflow-hidden",
                                allDone ? "bg-gradient-to-r from-[var(--pastel-green)] to-[var(--pastel-mint)]" : "bg-[var(--pastel-blue)]"
                            )}
                        >
                            {allDone && <motion.div className="absolute inset-0 bg-white/30 animate-pulse" />}
                        </motion.div>
                    </div>
                    {allDone && (
                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-center mt-2 text-xs font-bold text-[var(--pastel-green)] flex items-center justify-center gap-1"
                        >
                            <Star size={12} fill="currentColor" /> All habits completed!
                        </motion.div>
                    )}
                </div>

                <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
                    {habitDefinitions.map((habit, index) => {
                        const isCompleted = !!currentHabits[habit.id];
                        return (
                            <motion.button
                                key={habit.id}
                                whileTap={{ scale: 0.95 }}
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: index * 0.05 }}
                                onClick={() => toggleHabit(dateKey, habit.id)}
                                className={cn(
                                    "relative flex flex-col items-center justify-center p-5 rounded-3xl border-2 transition-all duration-300 min-h-[120px] shadow-sm",
                                    isCompleted
                                        ? "border-[var(--pastel-green)] bg-green-50/50 text-gray-800 shadow-md"
                                        : "border-transparent bg-gray-50 text-gray-400 hover:bg-gray-100 hover:border-gray-200"
                                )}
                            >
                                <motion.span
                                    className="text-4xl mb-3 filter drop-shadow-sm"
                                    animate={isCompleted ? { scale: [1, 1.2, 1], rotate: [0, 10, -10, 0] } : {}}
                                >
                                    {habit.icon}
                                </motion.span>
                                <span className="text-sm font-bold tracking-wide">{habit.name}</span>

                                <AnimatePresence>
                                    {isCompleted && (
                                        <motion.div
                                            initial={{ scale: 0 }}
                                            animate={{ scale: 1 }}
                                            exit={{ scale: 0 }}
                                            className="absolute top-3 right-3 text-[var(--pastel-green)] bg-white rounded-full p-1 shadow-sm"
                                        >
                                            <Check size={14} strokeWidth={4} />
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </motion.button>
                        );
                    })}

                    {/* Add New Habit Button */}
                    <motion.button
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setIsAdding(true)}
                        className="flex flex-col items-center justify-center p-5 rounded-3xl border-2 border-dashed border-gray-200 text-gray-400 hover:bg-gray-50 hover:border-gray-300 transition-all min-h-[120px]"
                    >
                        <Plus size={32} className="mb-2 opacity-50" />
                        <span className="text-xs font-bold uppercase tracking-wider">New</span>
                    </motion.button>
                </div>
            </CardContent>

            {/* Add Habit Modal Overlay */}
            <AnimatePresence>
                {isAdding && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/20 backdrop-blur-sm p-4">
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            className="bg-white rounded-3xl shadow-xl p-6 w-full max-w-sm"
                        >
                            <div className="flex justify-between items-center mb-4">
                                <h3 className="font-bold text-lg">Create New Habit</h3>
                                <button onClick={() => setIsAdding(false)}><X size={20} className="text-gray-400" /></button>
                            </div>
                            <form onSubmit={handleAddHabit} className="space-y-4">
                                <div>
                                    <label className="text-xs font-bold text-gray-400 uppercase">Habit Name</label>
                                    <input
                                        type="text"
                                        value={newHabitName}
                                        onChange={(e) => setNewHabitName(e.target.value)}
                                        className="w-full mt-1 p-3 rounded-xl bg-gray-50 border-transparent focus:bg-white focus:border-[var(--pastel-pink)] outline-none transition-all"
                                        placeholder="e.g., Read Book"
                                        autoFocus
                                    />
                                </div>
                                <div className="flex gap-2 justify-end">
                                    <Button type="button" variant="ghost" onClick={() => setIsAdding(false)}>Cancel</Button>
                                    <Button type="submit" className="bg-[var(--pastel-pink)] hover:opacity-90 text-white">Create</Button>
                                </div>
                            </form>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </Card>
    );
}
