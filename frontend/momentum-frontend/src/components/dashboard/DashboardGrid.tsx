import StreakCard from "./cards/StreakCard";
import ProgressCard from "./cards/ProgressCard";
import XPCard from "./cards/XPCard";
import MiniHeatmapCard from "./cards/MiniHeatmapCard";
import WeeklyProgressCard from "./cards/WeeklyProgressCard";
import QuickStatsCard from "./cards/QuickStatsCard";
import TodayHabitsCard from "./cards/TodayHabitsCard";
import ReminderCard from "./cards/ReminderCard";
import { useDashboard } from "../../context/DashboardContext";

export default function DashboardGrid() {
  const { experienceMode, dashboardStats, analyticsSummary } = useDashboard();

  if (experienceMode === "CLASSIC") {
    return (
      <div className="flex flex-col gap-8 max-w-6xl">
        {/* Classic header — minimal, Notion-like */}
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-2xl font-black text-white tracking-tight">Today</h1>
            <p className="text-xs text-white/35 font-medium mt-1">
              {new Date().toLocaleDateString("en-US", {
                weekday: "long",
                month: "long",
                day: "numeric",
              })}
              &nbsp;&nbsp;·&nbsp;&nbsp;
              {dashboardStats.completedHabits} of {dashboardStats.totalHabits} habits done
            </p>
          </div>

          {/* Inline progress — Apple-style thin ring simulation with numbers */}
          <div className="text-right">
            <p className="text-3xl font-black text-white">
              {Math.round(Number(dashboardStats.completionPercentage) || 0)}
              <span className="text-sm font-semibold text-white/35 ml-0.5">%</span>
            </p>
            <p className="text-[10px] text-white/30 font-medium uppercase tracking-widest mt-0.5">
              completion
            </p>
          </div>
        </div>

        {/* Classic thin progress bar — full width */}
        <div className="h-[2px] rounded-full bg-white/5 overflow-hidden -mt-4">
          <div
            className="h-full rounded-full bg-white/60 transition-all duration-700 ease-out"
            style={{ width: `${Math.round(Number(dashboardStats.completionPercentage) || 0)}%` }}
          />
        </div>

        {/* 4-card stats row including the MiniHeatmapCard */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
          <StreakCard />
          <ProgressCard />
          <XPCard />
          <MiniHeatmapCard />
        </div>

        {/* Today's Habits + Quick Stats */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          <div className="lg:col-span-2">
            <TodayHabitsCard />
          </div>
          <div>
            <QuickStatsCard />
          </div>
        </div>

        {/* Bottom row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <WeeklyProgressCard />
          <ReminderCard />
        </div>

        {/* Quote */}
        <div className="border-t border-white/[0.06] pt-6">
          <p className="text-xs text-white/30 font-medium italic leading-relaxed max-w-lg">
            "{analyticsSummary.motivationalQuote}"
          </p>
        </div>
      </div>
    );
  }

  // ── PULSE MODE — gamified, dense ──
  return (
    <div className="flex flex-col gap-5">
      {/* Top stat cards - 4 columns across XL with MiniHeatmapCard */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        <StreakCard />
        <ProgressCard />
        <XPCard />
        <MiniHeatmapCard />
      </div>

      {/* Weekly chart + Quick Stats */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
        <div className="xl:col-span-2">
          <WeeklyProgressCard />
        </div>
        <QuickStatsCard />
      </div>

      {/* Habits + Reminders */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
        <TodayHabitsCard />
        <ReminderCard />
      </div>
    </div>
  );
}