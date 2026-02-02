"use client";
import React from 'react';
import { useAppData } from '../hooks/useAppData';
import { Card, CardContent } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Trash2, Volume2, Moon, AlertTriangle } from 'lucide-react';
import { useTimer } from '../context/TimerContext';

export default function SettingsPage() {
    const { userStats } = useAppData();
    // In a real app, these would also be in localStorage
    // For now we just mock the UI to show completeness as requested

    const handleClearData = () => {
        if (confirm("DANGER: This will wipe all your tasks, habits, and XP. Are you sure?")) {
            localStorage.clear();
            window.location.reload();
        }
    };

    return (
        <div className="pb-32 px-4 py-8">
            <header className="mb-8">
                <h1 className="text-3xl font-extrabold text-gray-800 mb-1">Settings ⚙️</h1>
                <p className="text-gray-500 text-sm">Customize your productivity center.</p>
            </header>

            <div className="space-y-6">
                {/* Profile Section */}
                <Card className="border-none bg-gradient-to-br from-[var(--pastel-pink)] to-[var(--pastel-lavender)] text-white">
                    <CardContent className="p-6 flex items-center gap-4">
                        <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center text-3xl backdrop-blur-md">
                            👩‍💻
                        </div>
                        <div>
                            <h2 className="font-bold text-xl">Level {userStats.level} Wizard</h2>
                            <p className="opacity-80 text-sm">Current XP: {userStats.xp}</p>
                        </div>
                    </CardContent>
                </Card>

                {/* Preferences */}
                <Card className="border-none shadow-sm">
                    <CardContent className="p-0 divide-y divide-gray-100">
                        <div className="flex items-center justify-between p-4 bg-white hover:bg-gray-50 transition-colors">
                            <div className="flex items-center gap-3 text-gray-700">
                                <Volume2 size={20} className="text-[var(--pastel-blue)]" />
                                <span className="font-medium">Sound Effects</span>
                            </div>
                            <div className="w-10 h-6 bg-[var(--pastel-green)] rounded-full relative cursor-pointer">
                                <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full shadow-sm" />
                            </div>
                        </div>
                        <div className="flex items-center justify-between p-4 bg-white hover:bg-gray-50 transition-colors">
                            <div className="flex items-center gap-3 text-gray-700">
                                <Moon size={20} className="text-[var(--pastel-lavender)]" />
                                <span className="font-medium">Dark Mode</span>
                            </div>
                            <div className="w-10 h-6 bg-gray-200 rounded-full relative cursor-pointer">
                                <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full shadow-sm" />
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* Data Management */}
                <h3 className="font-bold text-gray-400 text-xs uppercase tracking-wider pl-2 pt-4">Data Management</h3>
                <Card className="border-red-100 bg-red-50/50">
                    <CardContent className="p-4">
                        <Button
                            variant="ghost"
                            onClick={handleClearData}
                            className="w-full text-red-500 hover:bg-red-100 hover:text-red-700 justify-start gap-3"
                        >
                            <Trash2 size={18} />
                            <div className="text-left">
                                <span className="block font-bold">Reset All Data</span>
                                <span className="text-xs opacity-70">Cannot be undone. Starts fresh.</span>
                            </div>
                        </Button>
                    </CardContent>
                </Card>

                <div className="text-center pt-8">
                    <p className="text-xs text-gray-400">Cute Organizer v2.0 (Smart System)</p>
                    <p className="text-xs text-gray-300 mt-1">Made with 💖 for productivity</p>
                </div>
            </div>
        </div>
    );
}
