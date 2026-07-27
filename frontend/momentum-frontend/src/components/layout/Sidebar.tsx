import {
    LayoutDashboard,
    Flame,
    BarChart3,
    CalendarDays,
    Trophy,
    Bell,
    User,
    Settings,
} from "lucide-react";

import { NavLink } from "react-router-dom";

import logo from "../../assets/logos/momentum-logo.png";

import {
    Avatar,
    AvatarFallback,
} from "../ui/avatar.tsx";

const links = [
    { name: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
    { name: "Habits", path: "/habits", icon: Flame },
    { name: "Analytics", path: "/analytics", icon: BarChart3 },
    { name: "Heatmap", path: "/heatmap", icon: CalendarDays },
    { name: "Achievements", path: "/achievements", icon: Trophy },
    { name: "Reminders", path: "/reminders", icon: Bell },
    { name: "Profile", path: "/profile", icon: User },
    { name: "Settings", path: "/settings", icon: Settings },
];

export default function Sidebar() {
    return (
        <aside className="w-72 bg-slate-900 border-r border-slate-800 flex flex-col">

            {/* Logo */}

            <div className="px-6 py-6 border-b border-slate-800">

                <div className="flex items-center gap-4">

                    <img
                        src={logo}
                        alt="Momentum"
                        className="w-12 h-12"
                    />

                    <div>

                        <h1 className="text-2xl font-black text-white">
                            Momentum
                        </h1>

                        <p className="text-xs text-slate-400">
                            Build Consistency.
                        </p>

                    </div>

                </div>

            </div>

            {/* Navigation */}

            <nav className="flex-1 px-4 py-6 space-y-2">

                {links.map((item) => {
                    const Icon = item.icon;

                    return (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            className={({ isActive }) =>
                                `flex items-center gap-4 rounded-xl px-4 py-3 transition-all duration-200 ${
                                    isActive
                                        ? "bg-indigo-600 text-white shadow-lg"
                                        : "text-slate-400 hover:bg-slate-800 hover:text-white"
                                }`
                            }
                        >
                            <Icon size={20} />

                            <span className="font-medium">
                {item.name}
              </span>

                        </NavLink>
                    );
                })}

            </nav>

            {/* Streak */}

            <div className="px-5">

                <div className="rounded-2xl bg-gradient-to-r from-indigo-600 to-violet-600 p-5">

                    <p className="text-sm text-indigo-100">
                        🔥 Current Streak
                    </p>

                    <h2 className="mt-2 text-4xl font-black text-white">
                        12
                    </h2>

                    <p className="text-indigo-100">
                        Days
                    </p>

                </div>

            </div>

            {/* User */}

            <div className="border-t border-slate-800 mt-6 p-5">

                <div className="flex items-center gap-4">

                    <Avatar>

                        <AvatarFallback className="bg-indigo-600 text-white">
                            M
                        </AvatarFallback>

                    </Avatar>

                    <div>

                        <h3 className="font-semibold text-white">
                            Maharshith
                        </h3>

                        <p className="text-xs text-slate-400">
                            Level 7 • Consistency Hero
                        </p>

                    </div>

                </div>

            </div>

        </aside>
    );
}