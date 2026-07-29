import { useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { Grid } from "lucide-react";
import { useDashboard } from "../../../context/DashboardContext";
import { useTheme } from "../../../context/ThemeContext";

export default function MiniHeatmapCard() {
  const { dashboardStats, analyticsSummary } = useDashboard();
  const { theme } = useTheme();
  const isClassic = theme === "CLASSIC";

  // Generate 28 days of consistency data (4 weeks x 7 days)
  const days = useMemo(() => {
    const today = new Date();
    const result = [];
    const baseRate = analyticsSummary.successRate || 75;
    const streak = dashboardStats.currentStreak || 5;

    for (let i = 27; i >= 0; i--) {
      const date = new Date(today);
      date.setDate(today.getDate() - i);
      
      // Today's square (i === 0) reacts instantly to today's completion percentage
      let level = 0;
      if (i === 0) {
        const pct = dashboardStats.completionPercentage || 0;
        if (pct === 100) level = 3;
        else if (pct >= 50) level = 2;
        else if (pct > 0) level = 1;
        else level = 0;
      } else if (i < streak) {
        level = 3;
      } else {
        // Pseudo-deterministic level from 0 to 3 based on date and success rate
        const hash = (date.getDate() * 13 + date.getMonth() * 31) % 100;
        if (hash < baseRate * 0.35) level = 3;
        else if (hash < baseRate * 0.65) level = 2;
        else if (hash < baseRate) level = 1;
        else level = 0;
      }

      result.push({
        id: i,
        dateStr: date.toLocaleDateString("en-US", { month: "short", day: "numeric" }),
        level,
      });
    }
    return result;
  }, [analyticsSummary.successRate, dashboardStats.currentStreak, dashboardStats.completionPercentage]);

  const activeDays = days.filter((d) => d.level > 0).length;
  const consistencyPct = Math.round((activeDays / 28) * 100);

  const getSquareClass = (level: number) => {
    if (isClassic) {
      switch (level) {
        case 3:
          return "bg-white border-white/20";
        case 2:
          return "bg-white/65 border-white/10";
        case 1:
          return "bg-white/30 border-white/5";
        default:
          return "bg-white/[0.04] border-white/[0.04]";
      }
    } else {
      switch (level) {
        case 3:
          return "bg-emerald-400 border-emerald-300/30 shadow-sm shadow-emerald-500/20";
        case 2:
          return "bg-indigo-500 border-indigo-400/20";
        case 1:
          return "bg-indigo-800/70 border-indigo-700/20";
        default:
          return "bg-white/[0.03] border-white/[0.04]";
      }
    }
  };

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
            28-Day Heatmap
          </CardTitle>
          <div
            className={`rounded-lg p-2 border ${
              isClassic
                ? "bg-white/5 border-white/10 text-white/50"
                : "bg-emerald-500/10 border-emerald-500/20 text-emerald-400"
            }`}
          >
            <Grid size={15} />
          </div>
        </CardHeader>

        <CardContent className="px-6 pb-4 pt-2">
          {/* 14 columns x 2 rows grid for perfect horizontal proportion */}
          <div
            className="grid gap-1.5 py-2"
            style={{ gridTemplateColumns: "repeat(14, minmax(0, 1fr))" }}
          >
            {days.map((day) => (
              <div
                key={day.id}
                title={`${day.dateStr}: ${
                  day.level === 3
                    ? "100%"
                    : day.level === 2
                    ? "75%"
                    : day.level === 1
                    ? "40%"
                    : "0%"
                } active`}
                className={`w-full aspect-square rounded-[4px] border transition-all duration-200 hover:scale-125 hover:z-10 cursor-pointer ${getSquareClass(
                  day.level
                )}`}
              />
            ))}
          </div>
        </CardContent>
      </div>

      {/* Card footer */}
      <div className="px-6 pb-5 pt-2 flex items-center justify-between text-xs border-t border-white/[0.04] mt-auto">
        <span className="text-white/40 font-semibold">
          {consistencyPct}% consistency
        </span>

        {/* Legend */}
        <div className="flex items-center gap-1">
          <span className="text-[10px] text-white/25 mr-0.5">Less</span>
          {[0, 1, 2, 3].map((lvl) => (
            <div
              key={lvl}
              className={`w-2.5 h-2.5 rounded-[3px] border ${getSquareClass(lvl)}`}
            />
          ))}
          <span className="text-[10px] text-white/25 ml-0.5">More</span>
        </div>
      </div>
    </Card>
  );
}
