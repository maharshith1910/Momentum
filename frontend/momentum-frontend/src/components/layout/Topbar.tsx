import { Bell, Moon, Search } from "lucide-react";

export default function Topbar() {

    const hour = new Date().getHours();

    const greeting =
        hour < 12
            ? "Good Morning"
            : hour < 17
                ? "Good Afternoon"
                : "Good Evening";

    const today = new Date().toLocaleDateString("en-US", {
        weekday: "long",
        month: "long",
        day: "numeric",
    });

    return (
        <header className="h-20 border-b border-slate-700 bg-slate-900 flex items-center justify-between px-8">

            {/* Left */}

            <div>

                <h2 className="text-2xl font-bold text-white">
                    {greeting}, Maharshith 👋
                </h2>

                <p className="text-slate-400 text-sm">
                    {today}
                </p>

            </div>

            {/* Center */}

            <div className="relative hidden md:block">

                <Search
                    size={18}
                    className="absolute left-4 top-3 text-slate-400"
                />

                <input
                    type="text"
                    placeholder="Search habits..."
                    className="
                        w-72
                        bg-slate-800
                        border
                        border-slate-700
                        rounded-xl
                        py-2.5
                        pl-11
                        pr-4
                        text-white
                        placeholder:text-slate-500
                        focus:outline-none
                        focus:border-indigo-500
                    "
                />

            </div>

            {/* Right */}

            <div className="flex items-center gap-5">

                <button className="text-slate-400 hover:text-white transition">
                    <Bell size={22} />
                </button>

                <button className="text-slate-400 hover:text-white transition">
                    <Moon size={22} />
                </button>

                <div className="flex items-center gap-3">

                    <div className="w-11 h-11 rounded-full bg-indigo-600 flex items-center justify-center font-bold text-white">
                        M
                    </div>

                    <div className="hidden md:block">

                        <p className="text-white font-semibold">
                            Maharshith
                        </p>

                        <p className="text-slate-400 text-xs">
                            Level 12 Streak 🔥
                        </p>

                    </div>

                </div>

            </div>

        </header>
    );
}