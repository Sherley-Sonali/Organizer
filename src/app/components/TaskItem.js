"use client";
import React from "react";
import { CheckCircle, Circle, Trash2, Clock, Calendar } from "lucide-react";
import { cn } from "@/lib/utils";

export default function TaskItem({ task, onToggleStatus, onDelete, onEdit, overheadColor }) {
    const isDone = task.status === "Done";

    const getPriorityColor = (p) => {
        switch (p) {
            case 'High': return 'bg-red-100 text-red-500';
            case 'Medium': return 'bg-yellow-100 text-yellow-600';
            case 'Low': return 'bg-green-100 text-green-600';
            default: return 'bg-gray-100 text-gray-500';
        }
    };

    return (
        <div
            onClick={() => onEdit && onEdit(task.id)}
            className={cn(
                "group flex items-center gap-4 p-4 rounded-3xl transition-all duration-300 border border-transparent cursor-pointer",
                isDone ? "bg-gray-50/50 opacity-60" : "bg-white shadow-sm hover:shadow-md hover:border-gray-100 hover:scale-[1.01]"
            )}>
            {/* Checkbox */}
            <button
                onClick={(e) => { e.stopPropagation(); onToggleStatus(task.id); }}
                className="transition-transform duration-200 active:scale-90 focus:outline-none"
            >
                {isDone ? (
                    <CheckCircle className="text-[var(--pastel-green)]" size={28} weight="fill" />
                ) : (
                    <div
                        className="w-7 h-7 rounded-full border-2 transition-colors flex items-center justify-center hover:bg-gray-50"
                        style={{ borderColor: overheadColor || '#E5E7EB' }}
                    >
                        <div
                            className="w-4 h-4 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                            style={{ backgroundColor: overheadColor || '#E5E7EB' }}
                        />
                    </div>
                )}
            </button>

            {/* Content */}
            <div className="flex-1 min-w-0">
                <h4 className={cn(
                    "text-lg font-semibold truncate",
                    isDone ? "line-through text-gray-400" : "text-gray-800"
                )}>
                    {task.title}
                </h4>

                <div className="flex flex-wrap gap-2 mt-1 text-xs font-medium text-gray-500">
                    {task.deadline && (
                        <span className="flex items-center gap-1 bg-gray-50 px-2 py-1 rounded-lg">
                            <Calendar size={12} /> {new Date(task.deadline).toLocaleDateString()}
                        </span>
                    )}

                    <span className={cn("px-2 py-1 rounded-lg", getPriorityColor(task.priority))}>
                        {task.priority}
                    </span>
                </div>
            </div>

            {/* Actions */}
            <button
                onClick={(e) => { e.stopPropagation(); onDelete(task.id); }}
                className="opacity-0 group-hover:opacity-100 p-2 text-red-300 hover:text-red-500 hover:bg-red-50 rounded-full transition-all duration-200"
            >
                <Trash2 size={18} />
            </button>
        </div>
    );
}
