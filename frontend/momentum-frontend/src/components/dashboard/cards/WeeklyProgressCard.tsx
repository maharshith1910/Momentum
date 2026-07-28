import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { BarChart3, TrendingUp } from "lucide-react";
import { useTheme } from "../../../context/ThemeContext";
import { useDashboard } from "../../../context/DashboardContext";

export default function WeeklyProgressCard() {
  const { weeklyData } = useDashboard();
  const { theme } = useTheme();
  const isClassic = theme === "CLASSIC";

  const max = 100;
  const avg = Math.round(
    weeklyData.reduce((acc, curr) => acc + curr.value, 0) / (weeklyData.length || 1)
  );

  const todayLabel = new Date().toLocaleDateString("en-US", { weekday: "short" }).slice(0, 3);

  return (
    <Card
      className={`rounded-2xl border transition-all duration-300 flex flex-col justify-between ${
        isClassic
          ? "bg-[#111111] border-white/[0.06] hover:border-white/[0.12]"
          : "bg-[#0d1525] border-white/[0.05] hover:border-white/[0.1]"
      }`}
    >
      <CardHeader className="flex flex-row items-center justify-between p-6 pb-4">
        <div>
          <CardTitle
            className={`text-sm font-bold flex items-center gap-2 leading-tight ${
              isClassic ? "text-white" : "text-white"
            }`}
          >
            <BarChart3
              className={`h-4 w-4 ${isClassic ? "text-white/60" : "text-blue-400"}`}
            />
            Weekly Progress
          </CardTitle>
          <p className="text-[11px] text-white/35 font-medium mt-1 tracking-wide">
            Daily completion rate
          </p>
        </div>

        <div
          className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold border ${
            isClassic
              ? "bg-white/5 border-white/10 text-white/70"
              : "bg-emerald-500/10 border-emerald-500/20 text-emerald-400"
          }`}
        >
          <TrendingUp className="h-3.5 w-3.5" />
          {avg}% avg
        </div>
      </CardHeader>

      <CardContent className="px-6 pb-6 pt-2">
        <div className="flex items-end justify-between gap-2 h-40 pt-4">
          {weeklyData.map((item, idx) => {
            const isToday =
              idx === weeklyData.length - 1 ||
              item.label.toLowerCase() === todayLabel.toLowerCase() ||
              item.label.toLowerCase().startsWith(todayLabel.toLowerCase());
            const heightPx = Math.max(10, (item.value / max) * 128);
            const isPerfect = item.value === 100;

            return (
              <div
                key={item.label}
                className="group flex flex-col items-center gap-2.5 flex-1"
              >
                <div className="relative flex flex-col items-center w-full">
                  <span className="absolute -top-7 opacity-0 group-hover:opacity-100 transition-opacity duration-150 bg-[#1a1a1a] border border-white/10 text-white text-[10px] font-bold py-0.5 px-2 rounded-md whitespace-nowrap z-10 pointer-events-none shadow-xl">
                    {item.value}%
                  </span>

                  <div
                    className={`rounded-lg transition-all duration-500 ease-out group-hover:opacity-100 ${
                      isToday
                        ? "opacity-100"
                        : "opacity-60 group-hover:opacity-85"
                    } ${
                      isPerfect
                        ? isClassic
                          ? "bg-white"
                          : "bg-emerald-400 shadow-lg shadow-emerald-500/30"
                        : isToday
                        ? isClassic
                          ? "bg-white/90"
                          : "bg-white shadow-lg shadow-white/10"
                        : isClassic
                        ? "bg-white/40"
                        : "bg-indigo-500/70"
                    }`}
                    style={{
                      height: `${heightPx}px`,
                      width: "100%",
                      maxWidth: "36px",
                    }}
                  />
                </div>

                <span
                  className={`font-semibold text-[11px] uppercase tracking-wider transition-colors ${
                    isToday
                      ? "text-white font-bold"
                      : "text-white/35 group-hover:text-white/70"
                  }`}
                >
                  {item.label}
                </span>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}