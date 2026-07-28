import { useEffect, useState } from "react";
import { heatmapService, type HeatmapDay, type HeatmapResponse } from "../../services";
import { Flame, Trophy, Calendar, Sparkles, Activity } from "lucide-react";

export default function Heatmap() {
  const [data, setData] = useState<HeatmapResponse | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [hoveredDay, setHoveredDay] = useState<HeatmapDay | null>(null);

  useEffect(() => {
    let isMounted = true;
    const fetchHeatmap = async () => {
      setIsLoading(true);
      try {
        const res = await heatmapService.getHeatmap();
        if (isMounted) {
          setData(res);
        }
      } catch (err) {
        console.error("Failed to fetch heatmap:", err);
      } finally {
        if (isMounted) setIsLoading(false);
      }
    };
    fetchHeatmap();
    return () => {
      isMounted = false;
    };
  }, []);

  const getIntensityClass = (intensity: number) => {
    switch (intensity) {
      case 0:
        return "bg-slate-900/90 border border-slate-800/80 hover:border-slate-700";
      case 1:
        return "bg-emerald-950 border border-emerald-900/60 hover:border-emerald-700";
      case 2:
        return "bg-emerald-800 border border-emerald-700/60 hover:border-emerald-500";
      case 3:
        return "bg-emerald-600 border border-emerald-500/60 hover:border-emerald-400";
      case 4:
      default:
        return "bg-emerald-400 border border-emerald-300 shadow-sm shadow-emerald-400/40 hover:brightness-125";
    }
  };

  // Group days into columns of 7 (weeks)
  const weeks: HeatmapDay[][] = [];
  if (data?.days) {
    let currentWeek: HeatmapDay[] = [];
    data.days.forEach((day, i) => {
      currentWeek.push(day);
      if (currentWeek.length === 7 || i === data.days.length - 1) {
        weeks.push(currentWeek);
        currentWeek = [];
      }
    });
  }

  const months = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800/80 pb-6">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-3xl font-black text-white">
              Consistency Heatmap
            </h1>
            <span className="rounded-full bg-emerald-500/15 border border-emerald-500/30 px-2.5 py-0.5 text-xs font-bold text-emerald-400">
              LeetCode Style
            </span>
          </div>
          <p className="text-slate-400 text-sm mt-1">
            Visualizing your daily momentum across the past 365 days.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <div className="rounded-xl bg-slate-900 border border-slate-800 px-4 py-2 text-xs font-semibold text-slate-300 flex items-center gap-2">
            <Calendar className="h-4 w-4 text-emerald-400" />
            <span>Past 12 Months</span>
          </div>
        </div>
      </div>

      {/* Stats Banner */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-2xl bg-[#0f172a] border border-slate-800 p-5 shadow-xl">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400">
              Total Completions
            </span>
            <div className="rounded-xl bg-emerald-500/10 p-2 text-emerald-400">
              <Activity className="h-4 w-4" />
            </div>
          </div>
          <p className="mt-2 text-3xl font-black text-white">
            {data?.totalCompletedHabits ?? 0}
          </p>
          <p className="mt-1 text-xs text-slate-400">habits in the last year</p>
        </div>

        <div className="rounded-2xl bg-[#0f172a] border border-slate-800 p-5 shadow-xl">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400">
              Current Streak
            </span>
            <div className="rounded-xl bg-orange-500/10 p-2 text-orange-400">
              <Flame className="h-4 w-4" />
            </div>
          </div>
          <p className="mt-2 text-3xl font-black text-white">
            {data?.currentStreak ?? 0}
            <span className="text-sm font-semibold text-slate-400 ml-1">
              days
            </span>
          </p>
          <p className="mt-1 text-xs text-orange-400 font-medium">
            🔥 Keep the fire burning!
          </p>
        </div>

        <div className="rounded-2xl bg-[#0f172a] border border-slate-800 p-5 shadow-xl">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400">
              Longest Streak
            </span>
            <div className="rounded-xl bg-amber-500/10 p-2 text-amber-400">
              <Trophy className="h-4 w-4" />
            </div>
          </div>
          <p className="mt-2 text-3xl font-black text-white">
            {data?.longestStreak ?? 0}
            <span className="text-sm font-semibold text-slate-400 ml-1">
              days
            </span>
          </p>
          <p className="mt-1 text-xs text-slate-400">Personal best record</p>
        </div>

        <div className="rounded-2xl bg-[#0f172a] border border-slate-800 p-5 shadow-xl">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400">
              Consistency Score
            </span>
            <div className="rounded-xl bg-blue-500/10 p-2 text-blue-400">
              <Sparkles className="h-4 w-4" />
            </div>
          </div>
          <p className="mt-2 text-3xl font-black text-white">88%</p>
          <p className="mt-1 text-xs text-blue-400 font-medium">
            Top 15% of Momentum users
          </p>
        </div>
      </div>

      {/* Heatmap Grid Container */}
      <div className="rounded-2xl bg-[#0f172a] border border-slate-800 p-6 shadow-2xl">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <h3 className="text-base font-bold text-white">365-Day Grid</h3>
            <span className="text-xs text-slate-400">
              (Each square represents one day)
            </span>
          </div>

          {hoveredDay && (
            <div className="hidden sm:flex items-center gap-2 text-xs font-semibold px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-700 text-slate-200">
              <span className="text-emerald-400 font-bold">
                {hoveredDay.completedHabits} habits
              </span>
              <span>on {hoveredDay.date}</span>
            </div>
          )}
        </div>

        {isLoading ? (
          <div className="h-48 w-full rounded-xl bg-slate-900/40 animate-pulse flex items-center justify-center">
            <span className="text-sm text-slate-400">Loading heatmap...</span>
          </div>
        ) : (
          <div className="overflow-x-auto pb-4 scrollbar-thin scrollbar-thumb-slate-800">
            {/* Months Header */}
            <div className="flex items-center justify-between text-[11px] font-semibold text-slate-400 mb-2 px-1 min-w-[700px]">
              {months.map((m) => (
                <span key={m}>{m}</span>
              ))}
            </div>

            {/* Main Week Columns Grid */}
            <div className="flex gap-1 min-w-[700px]">
              {weeks.map((week, weekIdx) => (
                <div key={weekIdx} className="flex flex-col gap-1">
                  {week.map((day, dayIdx) => (
                    <div
                      key={`${weekIdx}-${dayIdx}`}
                      onMouseEnter={() => setHoveredDay(day)}
                      onMouseLeave={() => setHoveredDay(null)}
                      className={`h-3.5 w-3.5 sm:h-4 sm:w-4 rounded-[3px] transition-all duration-150 cursor-pointer ${getIntensityClass(
                        day.intensity
                      )}`}
                      title={`${day.completedHabits} habits completed on ${day.date}`}
                    />
                  ))}
                </div>
              ))}
            </div>

            {/* Legend & Summary */}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-800/80">
              <div className="flex items-center gap-2 text-xs text-slate-400">
                <span>Less</span>
                <div className="flex items-center gap-1">
                  {[0, 1, 2, 3, 4].map((lvl) => (
                    <div
                      key={lvl}
                      className={`h-3.5 w-3.5 rounded-[3px] ${getIntensityClass(
                        lvl
                      )}`}
                    />
                  ))}
                </div>
                <span>More</span>
              </div>

              <div className="text-xs text-slate-400 italic">
                "Consistency is what transforms average into excellence."
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}