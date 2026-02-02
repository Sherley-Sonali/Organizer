"use client";
import React, { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { ArrowLeft, Plus } from "lucide-react";
import { useAppData } from "../../hooks/useAppData";
import TaskItem from "../../components/TaskItem";
import TaskDetailsModal from "../../components/TaskDetailsModal";
import { Button } from "../../components/ui/Button";
import { Card, CardContent } from "../../components/ui/Card";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";

export default function CategoryPage() {
    const params = useParams(); // params.id
    const router = useRouter();
    const { overheads, tasks, addTask, updateTask, deleteTask } = useAppData();

    const [isAdding, setIsAdding] = useState(false);
    const [newTaskTitle, setNewTaskTitle] = useState("");
    const [editingTaskId, setEditingTaskId] = useState(null);

    const overhead = overheads.find((o) => o.id === params.id);
    const categoryTasks = tasks.filter((t) => t.overheadId === params.id);
    const activeTasks = categoryTasks.filter((t) => t.status !== "Done");
    const completedTasks = categoryTasks.filter((t) => t.status === "Done");

    if (!overhead) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[50vh] text-center space-y-4">
                <p className="text-gray-400">Category not found</p>
                <Button variant="outline" onClick={() => router.back()}>Go Back</Button>
            </div>
        );
    }

    const handleToggleStatus = (taskId) => {
        const task = tasks.find((t) => t.id === taskId);
        const newStatus = task.status === "Done" ? "Not Started" : "Done";
        updateTask(taskId, { status: newStatus });
    };

    const handleAddTask = (e) => {
        e.preventDefault();
        if (!newTaskTitle.trim()) return;

        addTask({
            title: newTaskTitle,
            overheadId: overhead.id,
            priority: "Medium", // Default
            estimatedTime: 30, // Default
        });
        setNewTaskTitle("");
        setIsAdding(false);
    };

    return (
        <div className="animate-in slide-in-from-right-4 duration-500 pb-24">
            {/* Header with Hero Card */}
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="relative mb-8"
            >
                <div
                    className="absolute inset-0 rounded-[2rem] opacity-20 blur-2xl transform scale-105"
                    style={{ backgroundColor: overhead.color }}
                />
                <Card
                    className="border-none shadow-lg text-white relative overflow-hidden rounded-[2rem]"
                    style={{ backgroundColor: overhead.color }}
                >
                    <CardContent className="p-8">
                        <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => router.back()}
                            className="absolute top-4 left-4 text-white hover:bg-white/20 rounded-full"
                        >
                            <ArrowLeft size={24} />
                        </Button>

                        <div className="mt-8">
                            <h1 className="text-3xl font-extrabold tracking-tight mb-2">{overhead.name}</h1>
                            <div className="flex items-center gap-2 opacity-90 font-medium">
                                <span className="bg-white/20 px-3 py-1 rounded-full text-xs backdrop-blur-md">
                                    {activeTasks.length} Pending
                                </span>
                                <span className="bg-white/10 px-3 py-1 rounded-full text-xs backdrop-blur-md">
                                    {completedTasks.length} Done
                                </span>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </motion.div>

            {/* Task List */}
            <div className="space-y-6">
                {/* Add Task Area */}
                {!isAdding ? (
                    <motion.button
                        whileTap={{ scale: 0.98 }}
                        onClick={() => setIsAdding(true)}
                        className="w-full py-4 border-2 border-dashed border-[var(--pastel-blue)]/30 rounded-3xl text-gray-400 font-medium hover:bg-[var(--pastel-blue)]/5 hover:border-[var(--pastel-blue)] hover:text-[var(--pastel-blue)] transition-all flex justify-center items-center gap-2 group"
                    >
                        <div className="bg-[var(--pastel-blue)]/10 p-2 rounded-full group-hover:bg-[var(--pastel-blue)] group-hover:text-white transition-colors">
                            <Plus size={20} />
                        </div>
                        Add New Task
                    </motion.button>
                ) : (
                    <motion.form
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        onSubmit={handleAddTask}
                        className="bg-white p-2 rounded-[2rem] shadow-card border border-gray-100 pl-4 flex items-center gap-2 focus-within:ring-2 focus-within:ring-[var(--pastel-blue)] focus-within:ring-offset-2 transition-all"
                    >
                        <input
                            autoFocus
                            type="text"
                            placeholder="Type a new task..."
                            className="flex-1 text-lg font-medium placeholder:text-gray-300 outline-none bg-transparent py-4 ml-2"
                            value={newTaskTitle}
                            onChange={(e) => setNewTaskTitle(e.target.value)}
                        />
                        <Button
                            type="button"
                            size="icon"
                            variant="ghost"
                            onClick={() => setIsAdding(false)}
                            className="text-gray-400 hover:text-red-400"
                        >
                            ✕
                        </Button>
                        <Button
                            type="submit"
                            disabled={!newTaskTitle.trim()}
                            className="rounded-[1.5rem] px-6 h-12 bg-gray-900 text-white hover:bg-black disabled:opacity-50"
                        >
                            <Plus size={20} />
                        </Button>
                    </motion.form>
                )}

                {/* Active Tasks */}
                <div className="space-y-3">
                    {activeTasks.map(task => (
                        <TaskItem
                            key={task.id}
                            task={task}
                            overheadColor={overhead.color}
                            onToggleStatus={handleToggleStatus}
                            onDelete={deleteTask}
                            onEdit={setEditingTaskId}
                        />
                    ))}
                    {activeTasks.length === 0 && !isAdding && (
                        <div className="text-center py-10 opacity-50">
                            <p className="text-gray-400 text-sm">No pending tasks. You're all caught up! 🎉</p>
                        </div>
                    )}
                </div>

                {/* Completed Tasks */}
                {completedTasks.length > 0 && (
                    <div className="pt-6">
                        <div className="flex items-center gap-4 mb-4">
                            <div className="h-px flex-1 bg-gray-100"></div>
                            <h3 className="text-xs font-bold text-gray-300 uppercase tracking-wider">Completed</h3>
                            <div className="h-px flex-1 bg-gray-100"></div>
                        </div>
                        <div className="space-y-3 opacity-60 hover:opacity-100 transition-opacity">
                            {completedTasks.map(task => (
                                <TaskItem
                                    key={task.id}
                                    task={task}
                                    overheadColor={overhead.color}
                                    onToggleStatus={handleToggleStatus}
                                    onDelete={deleteTask}
                                    onEdit={setEditingTaskId}
                                />
                            ))}
                        </div>
                    </div>
                )}
            </div>

            <AnimatePresence>
                {editingTaskId && (
                    <TaskDetailsModal
                        taskId={editingTaskId}
                        onClose={() => setEditingTaskId(null)}
                    />
                )}
            </AnimatePresence>
        </div>
    );
}
