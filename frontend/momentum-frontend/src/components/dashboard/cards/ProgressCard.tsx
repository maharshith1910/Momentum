import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { Target, CheckCircle } from "lucide-react";
import { useDashboard } from "../../../context/DashboardContext";
import { useTheme } from "../../../context/ThemeContext";

export default function ProgressCard() {
  const { dashboardStats } = useDashboard();
  const { theme } = useTheme();
  const isClassic = theme === "CLASSIC";
  const { completedHabits, totalHabits } = dashboardStats;
  const completionPercentage = Math.round(Number(dashboardStats.completionPercentage) || 0);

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
            Today's Progress
          </CardTitle>
          <div
            className={`rounded-lg p-2 border ${
              isClassic
                ? "bg-white/5 border-white/10 text-white/50"
                : "bg-blue-500/10 border-blue-500/20 text-blue-400"
            }`}
          >
            <Target size={15} />
          </div>
        </CardHeader>

        <CardContent className="px-6 pb-4 pt-1">
          <div className="flex items-baseline justify-between py-1">
            <div className="flex items-baseline gap-1">
              <span className="text-5xl font-black text-white tracking-tight leading-normal">
                {completionPercentage}
              </span>
              <span className="text-2xl font-black text-white/30">%</span>
            </div>

            <span
              className={`text-xs font-bold px-3 py-1 rounded-full border ${
                completionPercentage === 100
                  ? isClassic
                    ? "bg-white/10 border-white/20 text-white"
                    : "bg-emerald-500/10 border-emerald-500/20 text-emerald-400"
                  : isClassic
                  ? "bg-white/5 border-white/10 text-white/50"
                  : "bg-blue-500/10 border-blue-500/20 text-blue-400"
              }`}
            >
              {completedHabits}/{totalHabits} done
            </span>
          </div>

          {/* Thin progress bar */}
          <div className="mt-4 h-1.5 rounded-full bg-white/5 overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-700 ease-out ${
                isClassic
                  ? "bg-white/70"
                  : completionPercentage === 100
                  ? "bg-emerald-400"
                  : "bg-gradient-to-r from-blue-500 to-indigo-400"
              }`}
              style={{ width: `${completionPercentage}%` }}
            />
          </div>
        </CardContent>
      </div>

      <div className="px-6 pb-5 pt-2 flex items-center justify-between text-xs border-t border-white/[0.04] mt-auto">
        <span className="text-white/40 font-semibold">
          {completedHabits} of {totalHabits} completed
        </span>
        {completionPercentage === 100 && (
          <span
            className={`flex items-center gap-1 font-bold ${
              isClassic ? "text-white/80" : "text-emerald-400"
            }`}
          >
            <CheckCircle className="h-3.5 w-3.5" />
            Perfect Day
          </span>
        )}
      </div>
    </Card>
  );
}