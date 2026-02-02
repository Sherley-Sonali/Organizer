"use client";
import React from "react";
import { useAppData } from "../hooks/useAppData";
import { Card, CardContent } from "../components/ui/Card";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Button } from "../components/ui/Button";

export default function OverheadsPage() {
    const { overheads, tasks } = useAppData();

    return (
        <div className="animate-in fade-in duration-700 pb-24">
            <header className="mb-8 flex items-center gap-4">
                <Link href="/">
                    <Button variant="ghost" size="icon" className="rounded-full">
                        <ArrowLeft />
                    </Button>
                </Link>
                <div>
                    <h1 className="text-3xl font-extrabold text-gray-800">My Overheads 🎀</h1>
                    <p className="text-gray-500">Manage your key areas of life.</p>
                </div>
            </header>

            <div className="grid grid-cols-1 gap-6">
                {overheads.map((overhead, index) => {
                    const categoryTasks = tasks.filter(t => t.overheadId === overhead.id);
                    const totalTasks = categoryTasks.length;
                    const completedTasks = categoryTasks.filter(t => t.status === "Done").length;
                    const progress = totalTasks === 0 ? 0 : Math.round((completedTasks / totalTasks) * 100);

                    return (
                        <motion.div
                            key={overhead.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 * index }}
                        >
                            <Link href={`/category/${overhead.id}`}>
                                <Card
                                    className="overflow-hidden border-none shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-[1.02]"
                                    style={{ backgroundColor: overhead.color }}
                                >
                                    <div className="absolute inset-0 bg-white/10 opacity-50 pattern-dots" /> {/* Texture placeholder */}
                                    <CardContent className="p-0 relative">
                                        <div className="p-6 text-white min-h-[140px] flex flex-col justify-between">
                                            <div className="flex justify-between items-start">
                                                <h2 className="text-2xl font-bold tracking-tight text-white drop-shadow-sm">{overhead.name}</h2>
                                                <div className="bg-white/20 px-3 py-1 rounded-full text-xs font-bold backdrop-blur-md">
                                                    {progress}%
                                                </div>
                                            </div>

                                            <div className="space-y-2">
                                                <div className="flex justify-between text-xs font-medium opacity-90">
                                                    <span>{completedTasks} completed</span>
                                                    <span>{totalTasks - completedTasks} left</span>
                                                </div>
                                                {/* Progress Bar */}
                                                <div className="h-2 w-full bg-black/10 rounded-full overflow-hidden">
                                                    <div
                                                        className="h-full bg-white rounded-full transition-all duration-1000 ease-out"
                                                        style={{ width: `${progress}%` }}
                                                    />
                                                </div>
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>
                            </Link>
                        </motion.div>
                    );
                })}
            </div>
        </div>
    );
}
