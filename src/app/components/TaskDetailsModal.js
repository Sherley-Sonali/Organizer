"use client";
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Check, Trash2, Calendar, Clock, Repeat, AlignLeft, Flag } from "lucide-react";
import { useAppData } from "../hooks/useAppData";
import { Button } from "./ui/Button";

export default function TaskDetailsModal({ taskId, onClose }) {
    const { tasks, updateTask, deleteTask } = useAppData();
    const task = tasks.find(t => t.id === taskId);

    // Local state for editing to avoid constant re-renders/jitters
    const [title, setTitle] = useState("");
    const [notes, setNotes] = useState("");
    const [subtasks, setSubtasks] = useState([]);
    const [newSubtask, setNewSubtask] = useState("");

    useEffect(() => {
        if (task) {
            setTitle(task.title);
            setNotes(task.notes || "");
            setSubtasks(task.subtasks || []);
        }
    }, [task]);

    if (!task) return null;

    const handleSave = () => {
        updateTask(taskId, {
            title,
            notes,
            subtasks
        });
        onClose();
    };

    const handleDelete = () => {
        if (confirm("Are you sure you want to delete this task?")) {
            deleteTask(taskId);
            onClose();
        }
    };

    const addSubtask = (e) => {
        e.preventDefault();
        if (!newSubtask.trim()) return;
        setSubtasks([...subtasks, { id: crypto.randomUUID(), title: newSubtask, completed: false }]);
        setNewSubtask("");
    };

    const toggleSubtask = (id) => {
        setSubtasks(subtasks.map(st =>
            st.id === id ? { ...st, completed: !st.completed } : st
        ));
    };

    const deleteSubtask = (id) => {
        setSubtasks(subtasks.filter(st => st.id !== id));
    };

    return (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/20 backdrop-blur-sm">
            <motion.div
                initial={{ scale: 0.9, opacity: 0, y: 20 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.9, opacity: 0, y: 20 }}
                className="bg-white w-full max-w-lg rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[85vh]"
            >
                {/* Header */}
                <div className="p-6 border-b border-gray-100 flex items-start justify-between bg-gray-50/50">
                    <div className="flex-1 mr-4">
                        <input
                            type="text"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            className="bg-transparent text-xl font-bold text-gray-800 w-full outline-none placeholder-gray-300"
                            placeholder="Task Title"
                        />
                        <div className="flex items-center gap-2 mt-2 text-xs font-bold text-gray-500 uppercase tracking-wider">
                            <span className={`px-2 py-1 rounded bg-${getPriorityColor(task.priority)}-100 text-${getPriorityColor(task.priority)}-500`}>
                                {task.priority} Priority
                            </span>
                            {task.overheadId && <span>• {task.overheadId}</span>}
                        </div>
                    </div>
                    <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
                        <X size={24} />
                    </button>
                </div>

                {/* Content */}
                <div className="flex-1 overflow-y-auto p-6 space-y-6">
                    {/* Notes */}
                    <div className="space-y-2">
                        <label className="flex items-center gap-2 text-sm font-bold text-gray-600">
                            <AlignLeft size={16} /> Notes
                        </label>
                        <textarea
                            value={notes}
                            onChange={(e) => setNotes(e.target.value)}
                            placeholder="Add details, links, or thoughts..."
                            className="w-full h-24 p-3 rounded-xl bg-gray-50 border-transparent focus:bg-white focus:border-[var(--pastel-blue)] outline-none transition-all text-sm resize-none"
                        />
                    </div>

                    {/* Subtasks */}
                    <div className="space-y-3">
                        <label className="flex items-center gap-2 text-sm font-bold text-gray-600">
                            <Check size={16} /> Subtasks
                        </label>

                        {/* Progress Bar */}
                        {subtasks.length > 0 && (
                            <div className="h-1.5 w-full bg-gray-100 rounded-full overflow-hidden">
                                <div
                                    className="h-full bg-[var(--pastel-green)] transition-all duration-300"
                                    style={{ width: `${(subtasks.filter(s => s.completed).length / subtasks.length) * 100}%` }}
                                />
                            </div>
                        )}

                        <div className="space-y-2">
                            {subtasks.map(st => (
                                <div key={st.id} className="flex items-center gap-3 group">
                                    <button
                                        onClick={() => toggleSubtask(st.id)}
                                        className={`flex-shrink-0 w-5 h-5 rounded border transition-colors flex items-center justify-center ${st.completed ? 'bg-[var(--pastel-green)] border-[var(--pastel-green)]' : 'border-gray-300 hover:border-[var(--pastel-green)]'}`}
                                    >
                                        {st.completed && <Check size={12} className="text-white" />}
                                    </button>
                                    <span className={`flex-1 text-sm ${st.completed ? 'text-gray-400 line-through' : 'text-gray-700'}`}>
                                        {st.title}
                                    </span>
                                    <button
                                        onClick={() => deleteSubtask(st.id)}
                                        className="opacity-0 group-hover:opacity-100 text-gray-300 hover:text-red-400 transition-opacity"
                                    >
                                        <X size={14} />
                                    </button>
                                </div>
                            ))}
                        </div>

                        <form onSubmit={addSubtask} className="flex gap-2">
                            <input
                                type="text"
                                value={newSubtask}
                                onChange={(e) => setNewSubtask(e.target.value)}
                                placeholder="New subtask..."
                                className="flex-1 bg-transparent border-b border-gray-200 focus:border-[var(--pastel-green)] py-1 text-sm outline-none"
                            />
                            <button type="submit" className="text-[var(--pastel-green)] hover:text-green-600 font-bold text-xs uppercase">
                                Add
                            </button>
                        </form>
                    </div>

                    {/* Metadata Read-only (for now) */}
                    <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-100">
                        <div className="bg-gray-50 p-3 rounded-xl flex items-center gap-3">
                            <Calendar size={18} className="text-gray-400" />
                            <div>
                                <p className="text-[10px] font-bold text-gray-400 uppercase">Planned Date</p>
                                <p className="text-xs font-medium text-gray-700">{task.plannedDate || "Unplanned"}</p>
                            </div>
                        </div>
                        <div className="bg-gray-50 p-3 rounded-xl flex items-center gap-3">
                            <Clock size={18} className="text-gray-400" />
                            <div>
                                <p className="text-[10px] font-bold text-gray-400 uppercase">Time Spent</p>
                                <p className="text-xs font-medium text-gray-700">{task.timeSpent} mins</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <div className="p-4 border-t border-gray-100 bg-gray-50/50 flex items-center justify-between">
                    <Button variant="ghost" onClick={handleDelete} className="text-red-400 hover:bg-red-50 hover:text-red-600 gap-2">
                        <Trash2 size={16} /> Delete
                    </Button>
                    <div className="flex gap-2">
                        <Button variant="ghost" onClick={onClose}>Cancel</Button>
                        <Button onClick={handleSave} className="bg-gray-800 text-white hover:bg-black">Save Changes</Button>
                    </div>
                </div>
            </motion.div>
        </div>
    );
}

function getPriorityColor(priority) {
    switch (priority) {
        case 'High': return 'red';
        case 'Medium': return 'yellow';
        case 'Low': return 'blue';
        default: return 'gray';
    }
}
