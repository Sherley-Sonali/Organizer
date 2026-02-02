"use client";
import React from 'react';
import { useAppData } from '../hooks/useAppData';
import { Card, CardContent } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { CheckCircle, XCircle, Clock } from 'lucide-react';
import Link from 'next/link';

export default function DailyReportPage() {
    const { tasks, overheads } = useAppData();
    const today = new Date().toISOString().split('T')[0];

    const plannedTasks = tasks.filter(t => t.plannedDate === today);
    const completedTasks = plannedTasks.filter(t => t.status === "Done");
    const incompleteTasks = plannedTasks.filter(t => t.status !== "Done");

    const completionRate = plannedTasks.length > 0
        ? Math.round((completedTasks.length / plannedTasks.length) * 100)
        : 0;

    return (
        <div className="pb-32 container mx-auto px-4 py-8">
            <header className="mb-8 text-center">
                <h1 className="text-3xl font-extrabold text-gray-800 mb-2">Daily Summary 📝</h1>
                <p className="text-gray-500">How did you do today?</p>
            </header>

            <div className="grid gap-6">
                {/* Score Card */}
                <Card className="bg-[var(--pastel-lavender)] border-none text-white overflow-hidden relative">
                    <CardContent className="p-8 text-center z-10 relative">
                        <div className="text-6xl font-bold mb-2">{completionRate}%</div>
                        <p className="text-white/80 uppercase font-bold tracking-widest text-xs">Productivity Score</p>
                    </CardContent>
                    <div className="absolute top-0 right-0 p-8 opacity-20 transform translate-x-10 -translate-y-10">
                        <CheckCircle size={120} />
                    </div>
                </Card>

                {/* Task Breakdown */}
                <div className="space-y-4">
                    <h3 className="font-bold text-gray-600 px-2">Completed Tasks</h3>
                    {completedTasks.length > 0 ? (
                        completedTasks.map(task => (
                            <div key={task.id} className="bg-white p-4 rounded-2xl flex items-center justify-between shadow-sm border border-green-100">
                                <span className="font-medium text-gray-700 decoration-green-300 decoration-2">{task.title}</span>
                                <CheckCircle className="text-green-400" size={20} />
                            </div>
                        ))
                    ) : (
                        <p className="text-center text-gray-400 text-sm py-4 italic">No completed tasks yet.</p>
                    )}

                    <h3 className="font-bold text-gray-600 px-2 mt-6">Rollover Tasks</h3>
                    {incompleteTasks.length > 0 ? (
                        incompleteTasks.map(task => (
                            <div key={task.id} className="bg-white p-4 rounded-2xl flex items-center justify-between shadow-sm border border-red-50">
                                <span className="font-medium text-gray-700">{task.title}</span>
                                <div className="flex items-center gap-2 text-red-300 text-xs">
                                    <span>Rollover</span>
                                    <Clock size={16} />
                                </div>
                            </div>
                        ))
                    ) : (
                        <p className="text-center text-gray-400 text-sm py-4 italic">Everything done! You're amazing! 🌟</p>
                    )}
                </div>

                <Link href="/" className="block mt-8">
                    <Button className="w-full bg-gray-800 text-white rounded-xl py-6 text-lg">
                        Back to Dashboard
                    </Button>
                </Link>
            </div>
        </div>
    );
}
