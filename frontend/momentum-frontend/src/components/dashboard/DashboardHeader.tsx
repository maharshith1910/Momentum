import { CalendarDays } from "lucide-react";

export default function DashboardHeader() {
    const now = new Date();

    const greeting =
        now.getHours() < 12
            ? "Good Morning ☀️"
            : now.getHours() < 17
                ? "Good Afternoon 🌤️"
                : "Good Evening 🌙";

    const date = now.toLocaleDateString("en-US", {
        weekday: "long",
        month: "long",
        day: "numeric",
        year: "numeric",
    });

    return (
        <div className="mb-8 flex items-center justify-between">

            <div>

                <p className="text-sm text-slate-400">
                    {greeting}
                </p>

                <h1 className="mt-1 text-4xl font-black text-white">
                    Welcome back, Maharshith 👋
                </h1>

                <p className="mt-3 text-slate-400 italic">
                    "Small habits become big victories."
                </p>

            </div>

            <div className="flex items-center gap-3 rounded-2xl border border-slate-700 bg-slate-800 px-5 py-3">

                <CalendarDays className="text-indigo-400" size={20} />

                <span className="text-slate-300">
                    {date}
                </span>

            </div>

        </div>
    );
}