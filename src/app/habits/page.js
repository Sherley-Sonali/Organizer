import HabitTracker from "../components/HabitTracker";

export const metadata = {
    title: "Habits | Cute Organizer",
};

export default function HabitsPage() {
    return (
        <div className="animate-in fade-in duration-700">
            <h1 className="text-3xl font-extrabold mb-2 text-gray-800">Habit Tracker 🌿</h1>
            <p className="text-gray-500 mb-8">Small steps every day lead to big changes.</p>

            <HabitTracker />

            {/* Placeholder for streaks or calendar view in future */}
            <div className="mt-8 p-6 bg-[var(--pastel-lavender)]/20 rounded-3xl dashed border-2 border-[var(--pastel-lavender)]/50 text-center">
                <p className="text-[var(--pastel-lavender)] font-bold">Streak Calendar Coming Soon! 📅</p>
            </div>
        </div>
    );
}
