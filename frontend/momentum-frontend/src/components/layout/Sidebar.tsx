import {
  LayoutDashboard,
  Flame,
  BarChart3,
  CalendarDays,
  Trophy,
  Bell,
  User,
  Settings,
  LogOut,
} from "lucide-react";
import { NavLink, useNavigate } from "react-router-dom";
import logo from "../../assets/logos/momentum-logo.png";
import { useAuth } from "../../context/AuthContext";
import { useDashboard } from "../../context/DashboardContext";
import { useTheme } from "../../context/ThemeContext";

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
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const { dashboardStats, userLevel } = useDashboard();
  const { theme } = useTheme();
  const isClassic = theme === "CLASSIC";

  const username = user?.username || "Maharshith";
  const avatarLetter = username.charAt(0).toUpperCase();
  const streakPct = Math.min(
    100,
    Math.round(
      (dashboardStats.currentStreak / Math.max(dashboardStats.longestStreak, 1)) * 100
    )
  );

  return (
    <aside
      className={`w-[220px] xl:w-[240px] h-full flex flex-col flex-shrink-0 transition-colors duration-300 ${
        isClassic
          ? "bg-[#0d0d0d] border-r border-white/[0.05]"
          : "bg-[#080c18] border-r border-white/[0.04]"
      }`}
    >
      {/* Logo */}
      <div className="px-5 pt-6 pb-5 border-b border-white/[0.05] flex-shrink-0">
        <div className="flex items-center gap-3">
          <img src={logo} alt="Momentum" className="w-8 h-8 opacity-90" />
          <div>
            <h1 className="text-[15px] font-black tracking-tight text-white">
              Momentum
            </h1>
            <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-white/20 mt-0.5">
              {isClassic ? "Classic" : "Pulse"}
            </p>
          </div>
        </div>
      </div>

      {/* Navigation — this is the only scrollable area in sidebar */}
      <nav className="flex-1 min-h-0 px-2.5 py-4 space-y-0.5 overflow-y-auto">
        {links.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `group flex items-center gap-3 rounded-lg px-3 py-2 text-[13px] font-medium transition-all duration-150 ${
                  isActive
                    ? isClassic
                      ? "bg-white/8 text-white border border-white/[0.08]"
                      : "bg-indigo-500/12 text-white border border-indigo-500/20"
                    : "text-white/30 hover:text-white/70 hover:bg-white/[0.04] border border-transparent"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <Icon
                    size={15}
                    className={
                      isActive
                        ? isClassic
                          ? "text-white/80"
                          : "text-indigo-400"
                        : "text-white/25 group-hover:text-white/50 transition-colors"
                    }
                  />
                  <span>{item.name}</span>
                  {isActive && (
                    <span
                      className={`ml-auto w-1 h-1 rounded-full flex-shrink-0 ${
                        isClassic ? "bg-white/40" : "bg-indigo-400"
                      }`}
                    />
                  )}
                </>
              )}
            </NavLink>
          );
        })}
      </nav>

      {/* Streak widget */}
      <div className="px-3 pb-3 flex-shrink-0">
        <div
          className={`rounded-xl p-3.5 border ${
            isClassic
              ? "bg-white/[0.025] border-white/[0.05]"
              : "bg-indigo-500/[0.07] border-indigo-500/[0.12]"
          }`}
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[9px] font-bold uppercase tracking-[0.15em] text-white/25">
                Streak
              </p>
              <p className="text-2xl font-black text-white mt-0.5 leading-none">
                {dashboardStats.currentStreak}
                <span className="text-xs font-semibold text-white/25 ml-1">d</span>
              </p>
            </div>
            <div className="text-right">
              <p className="text-[9px] text-white/20 font-medium uppercase tracking-widest">
                Best
              </p>
              <p className="text-base font-black text-white/40">
                {dashboardStats.longestStreak}
              </p>
            </div>
          </div>
          <div className="mt-3 h-[2px] rounded-full bg-white/5 overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-700 ${
                isClassic ? "bg-white/30" : "bg-indigo-400"
              }`}
              style={{ width: `${streakPct}%` }}
            />
          </div>
        </div>
      </div>

      {/* User footer */}
      <div className="border-t border-white/[0.05] px-3 py-3.5 flex-shrink-0">
        <div className="flex items-center justify-between gap-2.5">
          <div className="flex items-center gap-2.5 min-w-0">
            <div
              className={`w-8 h-8 rounded-lg flex items-center justify-center font-black text-sm flex-shrink-0 ${
                isClassic
                  ? "bg-white/10 text-white"
                  : "bg-indigo-600/40 text-indigo-200"
              }`}
            >
              {avatarLetter}
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="font-bold text-[13px] text-white/80 truncate">{username}</h3>
              <p className="text-[10px] text-white/25 font-medium">
                Lv.{userLevel.level} &bull; {userLevel.xp.toLocaleString()} XP
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              logout();
              navigate("/login");
            }}
            title="Log Out"
            className="p-1.5 rounded-lg text-white/30 hover:text-red-400 hover:bg-red-500/10 transition-colors shrink-0"
          >
            <LogOut className="h-4 w-4" />
          </button>
        </div>
      </div>
    </aside>
  );
}