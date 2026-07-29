import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { Flame } from "lucide-react";
import { useDashboard } from "../../../context/DashboardContext";
import { useTheme } from "../../../context/ThemeContext";

export default function StreakCard() {
  const { dashboardStats } = useDashboard();
  const { theme } = useTheme();
  const isClassic = theme === "CLASSIC";

  const { currentStreak, longestStreak } = dashboardStats;
  const pct = Math.min(100, Math.round((currentStreak / Math.max(longestStreak, 1)) * 100));

  return (
    <Card
      className={`rounded-2xl border transition-all duration-300 group flex flex-col min-h-[168px] ${
        isClassic
          ? "bg-[#111111] border-white/[0.06] hover:border-white/[0.12]"
          : "bg-[#0d1525] border-white/[0.05] hover:border-white/[0.1]"
      }`}
    >
      <div className="flex-1">
        <CardHeader className="flex flex-row items-center justify-between p-6 pb-3">
          <CardTitle className="text-[10px] font-bold uppercase tracking-[0.15em] text-white/35">
            Current Streak
          </CardTitle>
          <div
            className={`rounded-lg p-2 border flex-shrink-0 ${
              isClassic
                ? "bg-white/5 border-white/10 text-white/50"
                : "bg-orange-500/10 border-orange-500/20 text-orange-400"
            }`}
          >
            <Flame size={15} />
          </div>
        </CardHeader>

        <CardContent className="px-6 pb-4 pt-1">
          <div className="flex items-baseline gap-2 py-1">
            <span className="text-5xl font-black text-white tracking-tight leading-none">
              {currentStreak}
            </span>
            <span className="text-sm font-bold text-white/40 uppercase tracking-wider">
              days
            </span>
          </div>

          {/* Progress bar */}
          <div className="mt-4 h-1.5 rounded-full bg-white/5 overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-700 ${
                isClassic
                  ? "bg-white/60"
                  : "bg-gradient-to-r from-orange-500 to-amber-400"
              }`}
              style={{ width: `${pct}%` }}
            />
          </div>
        </CardContent>
      </div>

      {/* Card footer info */}
      <div className="px-6 pb-5 pt-2 flex items-center justify-between text-xs border-t border-white/[0.04] mt-auto">
        <span
          className={`font-bold px-2.5 py-1 rounded-full border text-[11px] ${
            isClassic
              ? "bg-white/5 border-white/10 text-white/60"
              : "bg-orange-500/10 border-orange-500/20 text-orange-400"
          }`}
        >
          🔥 Active
        </span>
        <span className="text-white/40 font-semibold">Best: {longestStreak}d</span>
      </div>
    </Card>
  );
}