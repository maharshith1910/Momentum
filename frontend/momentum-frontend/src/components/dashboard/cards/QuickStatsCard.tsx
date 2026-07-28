import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { useDashboard } from "../../../context/DashboardContext";
import { useTheme } from "../../../context/ThemeContext";

export default function QuickStatsCard() {
  const { dashboardStats, analyticsSummary } = useDashboard();
  const { theme } = useTheme();
  const isClassic = theme === "CLASSIC";

  const stats = [
    {
      label: "Total Habits",
      value: dashboardStats.totalHabits,
      suffix: "",
    },
    {
      label: "Done Today",
      value: dashboardStats.completedHabits,
      suffix: "",
    },
    {
      label: "Success Rate",
      value: analyticsSummary.successRate,
      suffix: "%",
    },
    {
      label: "Longest Streak",
      value: dashboardStats.longestStreak,
      suffix: "d",
    },
    {
      label: "Avg / Day",
      value: analyticsSummary.averagePerDay.toFixed(1),
      suffix: "",
    },
  ];

  return (
    <Card
      className={`rounded-2xl border flex flex-col justify-between transition-all duration-300 ${
        isClassic
          ? "bg-[#111111] border-white/[0.06] hover:border-white/[0.12]"
          : "bg-[#0d1525] border-white/[0.05] hover:border-white/[0.1]"
      }`}
    >
      <CardHeader className="p-6 pb-4">
        <CardTitle className="text-sm font-bold text-white leading-tight">
          Quick Stats
        </CardTitle>
        <p className="text-[11px] text-white/35 font-medium mt-1">
          Performance at a glance
        </p>
      </CardHeader>

      <CardContent className="px-6 pb-6 pt-0 flex-1 flex flex-col justify-between space-y-2.5">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className={`flex items-center justify-between rounded-xl px-4 py-3 border transition-all ${
              isClassic
                ? "bg-white/[0.025] border-white/[0.05] hover:border-white/[0.1]"
                : "bg-white/[0.025] border-white/[0.04] hover:border-white/10"
            }`}
          >
            <span className="text-xs font-semibold text-white/40 tracking-wide">
              {stat.label}
            </span>
            <span className="text-sm font-black text-white tracking-tight">
              {stat.value}
              {stat.suffix && (
                <span className="text-white/40 font-semibold text-xs ml-0.5">
                  {stat.suffix}
                </span>
              )}
            </span>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}