"use client";
import React, { useState } from 'react';
import { useAppData } from '../hooks/useAppData';
import { Card, CardContent } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Plus, Calendar, ArrowRight, BrainCircuit, GripVertical } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';
import GlobalTimer from '../components/GlobalTimer';

// DND Kit
import {
    DndContext,
    closestCenter,
    KeyboardSensor,
    PointerSensor,
    useSensor,
    useSensors,
} from '@dnd-kit/core';
import {
    arrayMove,
    SortableContext,
    sortableKeyboardCoordinates,
    verticalListSortingStrategy,
    useSortable,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';

// Sortable Item Component
function SortableTaskItem({ task, overheads, onRemove }) {
    const {
        attributes,
        listeners,
        setNodeRef,
        transform,
        transition,
        isDragging,
    } = useSortable({ id: task.id });

    const style = {
        transform: CSS.Transform.toString(transform),
        transition,
        zIndex: isDragging ? 50 : "auto",
        position: "relative",
    };

    const overhead = overheads.find(o => o.id === task.overheadId);

    return (
        <div ref={setNodeRef} style={style} {...attributes}>
            <div
                className={cn(
                    "bg-white border rounded-2xl p-4 shadow-sm flex items-center gap-3 group touch-none",
                    isDragging && "shadow-xl ring-2 ring-[var(--pastel-pink)] opacity-90 scale-105"
                )}
                style={{ borderLeft: `4px solid ${overhead?.color || 'gray'}` }}
            >
                <div {...listeners} className="cursor-grab active:cursor-grabbing text-gray-300 hover:text-gray-500">
                    <GripVertical size={20} />
                </div>

                <div className="flex-1">
                    <p className="font-bold text-gray-700">{task.title}</p>
                    <span className="text-[10px] text-gray-400 uppercase font-bold">{overhead?.name}</span>
                </div>
                <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => onRemove(task.id)}
                    className="text-red-300 hover:text-red-500 hover:bg-red-50"
                >
                    Remove
                </Button>
            </div>
        </div>
    );
}

export default function PlannerPage() {
    const { tasks, overheads, updateTask, reorderTasks } = useAppData();
    const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);

    // Format: YYYY-MM-DD
    const today = new Date().toISOString().split('T')[0];

    // Sort logic: Ideally, tasks should have an 'order' field. 
    // For now, we rely on the tasks array order which we will manipulate.

    const unallocatedTasks = tasks.filter(t => !t.plannedDate && t.status !== "Done");
    const plannedTasks = tasks.filter(t => t.plannedDate === selectedDate && t.status !== "Done");

    const sensors = useSensors(
        useSensor(PointerSensor, { activationConstraint: { distance: 5 } }), // Prevent accidental drags
        useSensor(KeyboardSensor, {
            coordinateGetter: sortableKeyboardCoordinates,
        })
    );

    const assignForToday = (taskId) => {
        // Find highest order or just append
        updateTask(taskId, { plannedDate: selectedDate });
    };

    const removeFromPlan = (taskId) => {
        updateTask(taskId, { plannedDate: null });
    };

    const handleDragEnd = (event) => {
        const { active, over } = event;

        if (active.id !== over.id) {
            const oldIndex = tasks.findIndex(t => t.id === active.id);
            const newIndex = tasks.findIndex(t => t.id === over.id);

            // Reorder the GLOBAL tasks array
            // Note: This moves items within the global array, but since we filter by plannedDate,
            // the visual order within the planned list changes correctly.
            const newOrder = arrayMove(tasks, oldIndex, newIndex);
            reorderTasks(newOrder);
        }
    };

    return (
        <div className="pb-32 px-1">
            <header className="mb-8">
                <h1 className="text-3xl font-extrabold text-gray-800 mb-1">Plan Your Day 🗓️</h1>
                <p className="text-gray-500 text-sm">Drag to reorder your priority list.</p>
            </header>

            <div className="space-y-8">
                {/* Today's Plan Area */}
                <section>
                    <div className="flex items-center justify-between mb-4">
                        <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
                            <span className="bg-[var(--pastel-pink)]/20 p-2 rounded-lg text-[var(--pastel-pink)]"><Calendar size={20} /></span>
                            Today's Focus
                        </h2>
                        <span className="text-xs font-bold bg-black text-white px-2 py-1 rounded-full">{plannedTasks.length} Tasks</span>
                    </div>

                    <div className="min-h-[150px] bg-white rounded-3xl border-2 border-dashed border-gray-200 p-4 space-y-3">
                        {plannedTasks.length === 0 && (
                            <div className="h-full flex flex-col items-center justify-center text-gray-300 py-10">
                                <BrainCircuit size={40} className="mb-2 opacity-50" />
                                <p className="text-sm">No tasks planned yet!</p>
                            </div>
                        )}

                        <DndContext
                            sensors={sensors}
                            collisionDetection={closestCenter}
                            onDragEnd={handleDragEnd}
                        >
                            <SortableContext
                                items={plannedTasks.map(t => t.id)}
                                strategy={verticalListSortingStrategy}
                            >
                                <div className="space-y-3">
                                    {plannedTasks.map(task => (
                                        <SortableTaskItem
                                            key={task.id}
                                            task={task}
                                            overheads={overheads}
                                            onRemove={removeFromPlan}
                                        />
                                    ))}
                                </div>
                            </SortableContext>
                        </DndContext>
                    </div>
                </section>

                {/* Unallocated Backlog */}
                <section>
                    <h2 className="text-lg font-bold text-gray-600 mb-4 px-1">Backlog</h2>
                    <div className="space-y-3">
                        {unallocatedTasks.map(task => {
                            const overhead = overheads.find(o => o.id === task.overheadId);
                            return (
                                <motion.div
                                    key={task.id}
                                    layout
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    className="bg-white/50 border border-gray-100 rounded-2xl p-4 flex items-center justify-between hover:bg-white hover:shadow-md transition-all"
                                >
                                    <div className="flex items-center gap-3">
                                        <div
                                            className="w-3 h-3 rounded-full"
                                            style={{ backgroundColor: overhead?.color }}
                                        />
                                        <p className="font-medium text-gray-600 text-sm">{task.title}</p>
                                    </div>
                                    <Button
                                        size="icon"
                                        onClick={() => assignForToday(task.id)}
                                        className="h-8 w-8 rounded-full bg-[var(--pastel-blue)]/10 text-[var(--pastel-blue)] hover:bg-[var(--pastel-blue)] hover:text-white"
                                    >
                                        <Plus size={16} />
                                    </Button>
                                </motion.div>
                            );
                        })}
                        {unallocatedTasks.length === 0 && (
                            <p className="text-center text-gray-400 text-sm py-8">Inbox Zero! 🎉</p>
                        )}
                    </div>
                </section>
            </div>

            <GlobalTimer />
        </div>
    );
}
