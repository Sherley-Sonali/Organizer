"use client";
import React from 'react';
import { Clock, CheckCircle } from 'lucide-react';
import Link from 'next/link';

export default function OverheadCard({ overhead, tasks }) {
    // Filter tasks belonging to this overhead
    const categoryTasks = tasks.filter(t => t.overheadId === overhead.id);
    const totalTasks = categoryTasks.length;
    const completedTasks = categoryTasks.filter(t => t.status === "Done").length;
    const progress = totalTasks === 0 ? 0 : Math.round((completedTasks / totalTasks) * 100);

    return (
        <Link href={`/category/${overhead.id}`} className="block">
            <div
                className="relative overflow-hidden rounded-3xl p-6 transition-all duration-300 hover:scale-[1.02] hover:shadow-card group cursor-pointer"
                style={{
                    backgroundColor: overhead.color,
                    boxShadow: `0 10px 30px -10px ${overhead.color}`
                }}
            >
                {/* Glass Overlay */}
                <div className="absolute inset-0 bg-white/30 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

                <div className="relative z-10">
                    <div className="flex justify-between items-start mb-4">
                        <h3 className="text-xl font-bold text-gray-800 tracking-tight">{overhead.name}</h3>
                        <div className="bg-white/40 p-2 rounded-full">
                            <CheckCircle size={20} className="text-gray-700 opacity-60" />
                        </div>
                    </div>

                    <div className="space-y-3">
                        <div className="flex justify-between text-sm font-medium text-gray-800/80">
                            <span>{progress}% Complete</span>
                            <span>{completedTasks}/{totalTasks} Tasks</span>
                        </div>

                        {/* Progress Bar */}
                        <div className="h-3 w-full bg-white/40 rounded-full overflow-hidden">
                            <div
                                className="h-full bg-white/80 rounded-full transition-all duration-1000 ease-out"
                                style={{ width: `${progress}%` }}
                            />
                        </div>

                        <div className="pt-2 flex items-center gap-1 text-xs text-gray-800/60 font-semibold">
                            <Clock size={12} />
                            <span>Tap to view details</span>
                        </div>
                    </div>
                </div>
            </div>
        </Link>
    );
}
