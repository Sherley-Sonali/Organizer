"use client";
import React, { useMemo } from 'react';
import { useAppData } from '../hooks/useAppData';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell, PieChart, Pie } from 'recharts';
import { Flame, Trophy, Activity, Target } from 'lucide-react';
import { subDays, format, isSameDay, parseISO } from 'date-fns';

export default function StatsPage() {
    const { tasks, overheads, userStats } = useAppData();

    // 1. Calculate Activity Data (Last 7 days)
    const activityData = useMemo(() => {
        const last7Days = Array.from({ length: 7 }, (_, i) => {
            const date = subDays(new Date(), 6 - i);
            return {
                date: format(date, 'MMM dd'),
                iso: date.toISOString().split('T')[0],
                minutes: 0
            };
        });

        tasks.forEach(task => {
            if (task.timeLogs) {
                task.timeLogs.forEach(log => {
                    const logDate = log.start.split('T')[0];
                    const day = last7Days.find(d => d.iso === logDate);
                    if (day) {
                        day.minutes += log.duration || 0;
                    }
                });
            }
        });

        // Convert to hours roughly
        return last7Days.map(d => ({ ...d, hours: parseFloat((d.minutes / 60).toFixed(1)) }));
    }, [tasks]);

    // 2. Category Distribution
    const categoryData = useMemo(() => {
        const stats = overheads.map(oh => ({
            name: oh.name,
            color: oh.color,
            value: 0
        }));

        tasks.forEach(task => {
            const category = stats.find(s => {
                const oh = overheads.find(o => o.id === task.overheadId);
                return oh && oh.name === s.name;
            });
            if (category) {
                category.value += task.timeSpent || 0;
            }
        });

        return stats.filter(s => s.value > 0);
    }, [tasks, overheads]);

    // 3. Productivity Score
    const productivityScore = useMemo(() => {
        // Simple mock score based on tasks done vs total
        const done = tasks.filter(t => t.status === "Done").length;
        const total = tasks.length;
        return total === 0 ? 0 : Math.round((done / total) * 100);
    }, [tasks]);

    const exportData = () => {
        const data = {
            userStats,
            tasks,
            habits,
            history
        };
        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `cute-organizer-backup-${new Date().toISOString().split('T')[0]}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    };

    return (
        <div className="pb-32 space-y-6">
            <header className="mb-6 flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-extrabold text-gray-800">Your Stats 📊</h1>
                    <p className="text-gray-500 text-sm">Level {userStats.level} Productivity Wizard</p>
                </div>
                <div className="flex items-center gap-2">
                    <button onClick={exportData} className="text-xs font-bold text-gray-400 hover:text-[var(--pastel-pink)] underline">
                        Export Data
                    </button>
                    <div className="bg-[var(--pastel-pink)]/20 px-4 py-2 rounded-2xl flex items-center gap-2">
                        <Trophy className="text-[var(--pastel-pink)]" size={24} />
                        <span className="font-bold text-[var(--pastel-pink)] text-xl">{userStats.xp} XP</span>
                    </div>
                </div>
            </header>

            {/* Quick Stats Grid */}
            <div className="grid grid-cols-2 gap-4">
                <Card className="bg-orange-50 border-none">
                    <CardContent className="p-4 flex flex-col items-center justify-center text-center">
                        <Flame className="text-orange-400 mb-2" size={32} />
                        <span className="text-2xl font-bold text-gray-800">{userStats.streak} Days</span>
                        <span className="text-xs text-gray-400 uppercase tracking-wider font-bold">Streak</span>
                    </CardContent>
                </Card>
                <Card className="bg-blue-50 border-none">
                    <CardContent className="p-4 flex flex-col items-center justify-center text-center">
                        <Activity className="text-blue-400 mb-2" size={32} />
                        <span className="text-2xl font-bold text-gray-800">{productivityScore}%</span>
                        <span className="text-xs text-gray-400 uppercase tracking-wider font-bold">Completion</span>
                    </CardContent>
                </Card>
            </div>

            {/* Charts */}
            <Card className="border-none shadow-sm">
                <CardHeader>
                    <CardTitle className="text-lg">Weekly Focus (Hours)</CardTitle>
                </CardHeader>
                <CardContent className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={activityData}>
                            <XAxis dataKey="date" fontSize={12} tickLine={false} axisLine={false} />
                            <Tooltip cursor={{ fill: 'transparent' }} />
                            <Bar dataKey="hours" radius={[4, 4, 0, 0]}>
                                {activityData.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill="var(--pastel-blue)" />
                                ))}
                            </Bar>
                        </BarChart>
                    </ResponsiveContainer>
                </CardContent>
            </Card>

            <Card className="border-none shadow-sm">
                <CardHeader>
                    <CardTitle className="text-lg">Category Breakdown</CardTitle>
                </CardHeader>
                <CardContent className="h-64">
                    {categoryData.length > 0 ? (
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={categoryData}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={60}
                                    outerRadius={80}
                                    paddingAngle={5}
                                    dataKey="value"
                                >
                                    {categoryData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.color} />
                                    ))}
                                </Pie>
                                <Tooltip />
                            </PieChart>
                        </ResponsiveContainer>
                    ) : (
                        <div className="h-full flex items-center justify-center text-gray-400 text-sm">
                            No data yet. Start tracking time!
                        </div>
                    )}

                    <div className="flex flex-wrap justify-center gap-3 mt-4">
                        {categoryData.map(cat => (
                            <div key={cat.name} className="flex items-center gap-1 text-xs text-gray-500">
                                <div className="w-2 h-2 rounded-full" style={{ backgroundColor: cat.color }} />
                                {cat.name}
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
