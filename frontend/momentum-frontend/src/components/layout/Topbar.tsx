import { useState } from "react";
import {
  Bell,
  Sparkles,
  LogOut,
  User as UserIcon,
  Flame,
  Layout,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { useDashboard } from "../../context/DashboardContext";
import { useTheme } from "../../context/ThemeContext";

export default function Topbar() {
  const { user, logout } = useAuth();
  const { userLevel, experienceMode, setExperienceMode } = useDashboard();
  const { theme } = useTheme();
  const isClassic = theme === "CLASSIC";
  const [showDropdown, setShowDropdown] = useState(false);
  const navigate = useNavigate();

  const hour = new Date().getHours();
  const greeting =
    hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";

  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });

  const username = user?.username || "Aryan";
  const avatarLetter = username.charAt(0).toUpperCase();

  return (
    <header
      className={`h-14 border-b flex-shrink-0 flex items-center justify-between px-5 xl:px-6 sticky top-0 z-40 transition-colors duration-300 ${
        isClassic
          ? "bg-[#0d0d0d]/95 border-white/[0.05]"
          : "bg-[#080c18]/90 border-white/[0.04]"
      } backdrop-blur-xl`}
    >
      {/* Left — greeting */}
      <div className="flex items-center gap-3 min-w-0">
        <div className="min-w-0">
          <h2 className="text-[13px] font-bold text-white/80 truncate">
            {greeting}, {username}
          </h2>
          <p className="text-[10px] text-white/25 font-medium mt-px">{today}</p>
        </div>
      </div>

      {/* Center — mode switcher */}
      <div className="hidden lg:flex items-center gap-0.5 rounded-lg border border-white/[0.07] bg-white/[0.025] p-0.5">
        <button
          type="button"
          onClick={() => setExperienceMode("PULSE")}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-[11px] font-bold transition-all duration-200 ${
            experienceMode === "PULSE"
              ? "bg-indigo-600 text-white shadow-md shadow-indigo-500/20"
              : "text-white/30 hover:text-white/60"
          }`}
        >
          <Sparkles className="h-3 w-3" />
          Pulse
        </button>
        <button
          type="button"
          onClick={() => setExperienceMode("CLASSIC")}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-[11px] font-bold transition-all duration-200 ${
            experienceMode === "CLASSIC"
              ? "bg-white/10 text-white border border-white/10"
              : "text-white/30 hover:text-white/60"
          }`}
        >
          <Layout className="h-3 w-3" />
          Classic
        </button>
      </div>

      {/* Right */}
      <div className="flex items-center gap-2">
        {/* XP badge */}
        <div
          className={`hidden sm:flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-[11px] font-bold transition-colors ${
            isClassic
              ? "bg-white/[0.03] border-white/[0.06] text-white/40"
              : "bg-white/[0.03] border-white/[0.05] text-white/50"
          }`}
        >
          <Flame
            className={`h-3 w-3 ${isClassic ? "text-white/40" : "text-orange-400"}`}
          />
          Lv.{userLevel.level}&nbsp;&bull;&nbsp;{userLevel.xp.toLocaleString()}
        </div>

        {/* Bell */}
        <button
          type="button"
          onClick={() => navigate("/reminders")}
          className="relative rounded-lg bg-white/[0.03] border border-white/[0.06] p-2 text-white/30 hover:text-white/70 hover:bg-white/[0.06] transition-all"
          title="Reminders"
        >
          <Bell size={15} />
          <span className="absolute top-1.5 right-1.5 h-1.5 w-1.5 rounded-full bg-indigo-500 ring-1 ring-[#080c18]" />
        </button>

        {/* Avatar Dropdown */}
        <div className="relative">
          <button
            type="button"
            onClick={() => setShowDropdown(!showDropdown)}
            className="flex items-center gap-2 rounded-lg bg-white/[0.03] border border-white/[0.06] p-1.5 pr-2.5 hover:bg-white/[0.06] transition-all"
          >
            <div
              className={`w-7 h-7 rounded-md flex items-center justify-center font-black text-xs text-white ${
                isClassic ? "bg-white/10" : "bg-indigo-600/60"
              }`}
            >
              {avatarLetter}
            </div>
            <div className="hidden md:block text-left">
              <p className="text-[12px] font-bold text-white/70 leading-tight">
                {username}
              </p>
              <p className="text-[10px] text-white/25 font-medium">
                {experienceMode === "PULSE" ? "Pulse ⚡" : "Classic 🌿"}
              </p>
            </div>
          </button>

          {showDropdown && (
            <>
              <div
                className="fixed inset-0 z-40"
                onClick={() => setShowDropdown(false)}
              />
              <div className="absolute right-0 mt-1.5 w-44 rounded-xl border border-white/[0.08] bg-[#111111]/98 p-1.5 shadow-2xl backdrop-blur-xl z-50">
                <button
                  type="button"
                  onClick={() => { setShowDropdown(false); navigate("/profile"); }}
                  className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-[12px] font-semibold text-white/50 hover:bg-white/[0.05] hover:text-white/80 transition-all"
                >
                  <UserIcon className="h-3.5 w-3.5" />
                  My Profile
                </button>
                <button
                  type="button"
                  onClick={() => { setShowDropdown(false); navigate("/settings"); }}
                  className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-[12px] font-semibold text-white/50 hover:bg-white/[0.05] hover:text-white/80 transition-all"
                >
                  <Layout className="h-3.5 w-3.5" />
                  Settings
                </button>
                <div className="my-1 h-px bg-white/[0.05]" />
                <button
                  type="button"
                  onClick={() => { setShowDropdown(false); logout(); navigate("/login"); }}
                  className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-[12px] font-semibold text-red-400/60 hover:bg-red-500/[0.06] hover:text-red-400 transition-all"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  Sign Out
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </header>
  );
}