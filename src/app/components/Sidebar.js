"use client";
import { Home, List, CheckSquare, BarChart2, Settings } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Sidebar() {
    const pathname = usePathname();

    const navItems = [
        { name: "Dashboard", href: "/", icon: Home },
        { name: "Tasks", href: "/tasks", icon: List },
        { name: "Habits", href: "/habits", icon: CheckSquare },
        { name: "Stats", href: "/stats", icon: BarChart2 },
    ];

    return (
        <>
            {/* Desktop Sidebar */}
            <aside className="hidden md:flex flex-col w-64 h-screen p-6 bg-[var(--card-bg)] border-r border-[var(--glass-border)] backdrop-blur-md fixed left-0 top-0 z-50 shadow-soft">
                <h1 className="text-2xl font-bold mb-10 text-[var(--pastel-pink)] drop-shadow-sm">
                    Cute Organizer
                </h1>
                <nav className="flex flex-col gap-4">
                    {navItems.map((item) => {
                        const isActive = pathname === item.href;
                        return (
                            <Link
                                key={item.name}
                                href={item.href}
                                className={`flex items-center gap-3 p-3 rounded-2xl transition-all duration-300 ${isActive
                                        ? "bg-[var(--pastel-blue)] text-white shadow-md transform scale-105"
                                        : "hover:bg-[var(--background)] hover:shadow-sm"
                                    }`}
                            >
                                <item.icon size={20} />
                                <span className="font-medium">{item.name}</span>
                            </Link>
                        );
                    })}
                </nav>
            </aside>

            {/* Mobile Bottom Nav */}
            <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-[var(--card-bg)] backdrop-blur-xl border-t border-[var(--glass-border)] p-4 flex justify-around items-center z-50 shadow-[0_-5px_20px_rgba(0,0,0,0.05)] pb-6">
                {navItems.map((item) => {
                    const isActive = pathname === item.href;
                    return (
                        <Link
                            key={item.name}
                            href={item.href}
                            className={`flex flex-col items-center gap-1 transition-all duration-300 ${isActive ? "text-[var(--pastel-blue)] transform -translate-y-1" : "text-gray-400"
                                }`}
                        >
                            <div className={`p-2 rounded-xl ${isActive ? 'bg-[var(--pastel-blue)]/20' : ''}`}>
                                <item.icon size={24} strokeWidth={isActive ? 2.5 : 2} />
                            </div>
                            <span className="text-xs font-medium">{item.name}</span>
                        </Link>
                    );
                })}
            </nav>
        </>
    );
}
