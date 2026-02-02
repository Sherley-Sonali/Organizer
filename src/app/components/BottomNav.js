"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, ListTodo, CalendarDays, BarChart2, Calendar, Settings } from "lucide-react";
import { cn } from "@/lib/utils";

export default function BottomNav() {
    const pathname = usePathname();

    const navItems = [
        { name: "Home", href: "/", icon: Home },
        { name: "Plan", href: "/planner", icon: Calendar },
        { name: "Tasks", href: "/overheads", icon: ListTodo },
        { name: "Habits", href: "/habits", icon: CalendarDays },
        { name: "Stats", href: "/stats", icon: BarChart2 },
        { name: "Settings", href: "/settings", icon: Settings },
    ];

    return (
        <div className="fixed bottom-0 left-0 right-0 z-50 h-20 bg-white/80 backdrop-blur-lg border-t border-gray-100 pb-2">
            <nav className="flex h-full items-center justify-around px-2">
                {navItems.map((item) => {
                    const isActive = pathname === item.href;
                    const Icon = item.icon;

                    return (
                        <Link
                            key={item.name}
                            href={item.href}
                            className={cn(
                                "flex flex-col items-center justify-center w-full h-full space-y-1 transition-all duration-200",
                                isActive ? "text-primary -translate-y-1" : "text-gray-400 hover:text-gray-600"
                            )}
                        >
                            <div
                                className={cn(
                                    "p-2 rounded-2xl transition-all duration-200",
                                    isActive ? "bg-pastel-pink/30" : "bg-transparent"
                                )}
                            >
                                <Icon size={24} strokeWidth={isActive ? 2.5 : 2} />
                            </div>
                            <span className="text-[10px] font-medium">{item.name}</span>
                        </Link>
                    );
                })}
            </nav>
        </div>
    );
}
