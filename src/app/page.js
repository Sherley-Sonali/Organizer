"use client";
import React from "react";
import { useAppData } from "./hooks/useAppData";
import { Card, CardContent } from "./components/ui/Card";
import { motion } from "framer-motion";
import { CheckCircle2, Circle } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export default function Home() {
  const { overheads, tasks } = useAppData();

  const today = new Date();
  const dateString = today.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" });

  // Calculate Progress
  const todayTasks = tasks.filter(t => new Date(t.createdAt).toDateString() === today.toDateString());
  const completedToday = todayTasks.filter(t => t.status === "Done").length;
  const totalToday = todayTasks.length;
  const progress = totalToday === 0 ? 0 : Math.round((completedToday / totalToday) * 100);

  const getGreeting = () => {
    const hour = today.getHours();
    if (hour < 12) return "Good Morning";
    if (hour < 18) return "Good Afternoon";
    return "Good Evening";
  };

  return (
    <div className="flex flex-col space-y-8 pb-24">
      {/* Header Section */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col space-y-1"
      >
        <span className="text-sm font-medium text-gray-400 uppercase tracking-wider">{dateString}</span>
        <h1 className="text-3xl font-bold text-gray-800">
          {getGreeting()}, <span className="text-primary">Bestie! 💖</span>
        </h1>
        <p className="text-gray-500 text-sm">Ready to conquer the day?</p>
      </motion.div>

      {/* Daily Progress Card */}
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.1 }}
      >
        <Card className="bg-gradient-to-br from-pastel-pink to-pastel-lavender border-none text-white shadow-lg overflow-hidden relative">
          <div className="absolute top-0 right-0 p-10 bg-white/10 rounded-full -mr-10 -mt-10 blur-2xl w-32 h-32" />
          <CardContent className="p-6 flex items-center justify-between relative z-10">
            <div>
              <h2 className="text-lg font-bold mb-1">Daily Progress</h2>
              <p className="text-white/90 text-sm font-medium mb-4">You're doing great!</p>
              <div className="text-3xl font-extrabold">{progress}%</div>
            </div>
            {/* Simple SVG Ring for Ring Chart */}
            <div className="w-20 h-20 relative">
              <svg className="w-full h-full transform -rotate-90">
                <circle
                  cx="40" cy="40" r="36"
                  stroke="currentColor" strokeWidth="8" fill="transparent"
                  className="text-white/30"
                />
                <circle
                  cx="40" cy="40" r="36"
                  stroke="currentColor" strokeWidth="8" fill="transparent"
                  strokeDasharray={226}
                  strokeDashoffset={226 - (226 * progress) / 100}
                  className="text-white transition-all duration-1000 ease-out"
                  strokeLinecap="round"
                />
              </svg>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Overheads Grid */}
      <section>
        <div className="flex items-center justify-between mb-4 px-1">
          <h2 className="text-xl font-bold text-gray-800">My Overheads</h2>
          <Link href="/overheads" className="text-xs font-bold text-primary hover:underline">See All</Link>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {overheads.map((overhead, index) => {
            // Count tasks for this overhead
            const overheadTasks = tasks.filter(t => t.overheadId === overhead.id && t.status !== "Done");
            const count = overheadTasks.length;

            return (
              <motion.div
                key={overhead.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index }}
              >
                <Link href={`/overheads?id=${overhead.id}`}>
                  <Card className="group hover:shadow-md transition-all duration-300 border-none bg-white/50 hover:bg-white/80 backdrop-blur-sm cursor-pointer active:scale-95">
                    <CardContent className="p-5 flex flex-col items-center justify-center text-center space-y-3">
                      <div
                        className="w-12 h-12 rounded-full flex items-center justify-center text-xl shadow-sm transition-transform group-hover:scale-110"
                        style={{ backgroundColor: overhead.color }}
                      >
                        {/* Placeholder Icon based on ID */}
                        {overhead.id === 'coursework' ? '📚' :
                          overhead.id === 'honors' ? '🎓' :
                            overhead.id === 'interview' ? '💼' :
                              overhead.id === 'dsa' ? '💻' : '🌟'}
                      </div>
                      <div>
                        <h3 className="font-bold text-gray-700 text-sm">{overhead.name}</h3>
                        <p className="text-xs text-gray-400 mt-1">{count} tasks pending</p>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Motivation Quote */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="text-center px-8 py-4"
      >
        <p className="text-xs font-medium text-gray-400 italic">"Believe you can and you're halfway there."</p>
      </motion.div>
    </div>
  );
}
