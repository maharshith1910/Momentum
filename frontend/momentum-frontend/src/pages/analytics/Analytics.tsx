import { useEffect, useState } from "react";
import { analyticsService, type AnalyticsSummaryResponse, type AnalyticsDataPoint } from "../../services";
import {
  Activity, Award, BarChart3,
  Target, AlertTriangle, CheckCircle2, BrainCircuit,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import { useDashboard } from "../../context/DashboardContext";
import { useTheme } from "../../context/ThemeContext";
import {
  cardClass, cardHeaderClass, cardContentClass, titleClass,
  subtitleClass, pillTabClass, statBarClass, statBarFillClass,
  pageHeaderBorder,
} from "../../lib/theme";

export default function Analytics() {
  const { analyticsSummary: ctxSummary } = useDashboard();
  const { theme } = useTheme();
  const isClassic = theme === "CLASSIC";

  const [summary, setSummary] = useState<AnalyticsSummaryResponse | null>(null);
  const [weeklyData, setWeeklyData] = useState<AnalyticsDataPoint[]>([]);
  const [monthlyData, setMonthlyData] = useState<AnalyticsDataPoint[]>([]);
  const [timeRange, setTimeRange] = useState<"WEEK" | "MONTH">("WEEK");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    const fetchAnalytics = async () => {
      setIsLoading(true);
      try {
        const todayStr = new Date().toISOString().slice(0, 10);
        const [sumRes, weekRes, monthRes] = await Promise.all([
          analyticsService.getSummary(),
          analyticsService.getWeekly(todayStr),
          analyticsService.getMonthly(new Date().getFullYear(), new Date().getMonth() + 1),
        ]);
        if (isMounted) {
          setSummary(sumRes);
          setWeeklyData(weekRes.dataPoints || []);
          setMonthlyData(monthRes.dataPoints || []);
        }
      } catch (err) {
        console.error("Failed to load analytics:", err);
      } finally {
        if (isMounted) setIsLoading(false);
      }
    };
    fetchAnalytics();
    return () => { isMounted = false; };
  }, []);

  // Use ctx summary as fallback for live data
  const liveSummary = summary ?? ctxSummary;
  const chartData = timeRange === "WEEK" ? weeklyData : monthlyData;
  const maxVal = Math.max(...(chartData.map((d) => d.value) || [100]), 100);

  const CATEGORY_STATS = [
    { name: "Fitness", percentage: 88 },
    { name: "Productivity", percentage: 92 },
    { name: "Mindfulness", percentage: 75 },
    { name: "Learning", percentage: 80 },
  ];

  const kpis = [
    {
      label: "Success Rate",
      value: `${liveSummary?.successRate ?? 85}%`,
      icon: Activity,
      sub: "+5.2% from last period",
      bar: liveSummary?.successRate ?? 85,
    },
    {
      label: "Total Completions",
      value: liveSummary?.totalCompletions ?? 142,
      icon: CheckCircle2,
      sub: `Avg ${liveSummary?.averagePerDay ?? 4.2} per day`,
      bar: null,
    },
    {
      label: "Top Performer",
      value: liveSummary?.bestHabit || "Workout 30 min",
      icon: Award,
      sub: "Most consistent",
      bar: null,
      isText: true,
    },
    {
      label: "Opportunity Area",
      value: liveSummary?.worstHabit || "No Junk Food",
      icon: AlertTriangle,
      sub: "Needs attention",
      bar: null,
      isText: true,
    },
  ];

  return (
    <div className="space-y-8 max-w-7xl mx-auto p-6 xl:p-8">
      {/* Header */}
      <div className={`flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${pageHeaderBorder(isClassic)}`}>
        <div>
          <h1 className={titleClass(isClassic)}>Analytics</h1>
          <p className={subtitleClass(isClassic)}>
            Deep dive into your habit trends and consistency patterns.
          </p>
        </div>

        {/* Time range switcher */}
        <div className={`flex items-center gap-0.5 rounded-xl border p-0.5 ${isClassic ? "bg-white/[0.02] border-white/[0.06]" : "bg-white/[0.02] border-white/[0.05]"}`}>
          {(["WEEK", "MONTH"] as const).map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setTimeRange(r)}
              className={`px-4 py-1.5 rounded-lg text-[12px] font-bold transition-all ${pillTabClass(isClassic, timeRange === r)}`}
            >
              {r === "WEEK" ? "Weekly" : "Monthly"}
            </button>
          ))}
        </div>
      </div>

      {/* KPI Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {kpis.map((kpi) => {
          const Icon = kpi.icon;
          return (
            <Card key={kpi.label} className={cardClass(isClassic)}>
              <CardHeader className={`flex flex-row items-center justify-between ${cardHeaderClass()} pb-2`}>
                <CardTitle className="text-[10px] font-bold uppercase tracking-[0.15em] text-white/30">
                  {kpi.label}
                </CardTitle>
                <div className={`rounded-lg p-1.5 border ${isClassic ? "bg-white/5 border-white/8 text-white/40" : "bg-white/5 border-white/8 text-white/50"}`}>
                  <Icon className="h-3.5 w-3.5" />
                </div>
              </CardHeader>
              <CardContent className={cardContentClass()}>
                <p className={`font-black text-white leading-tight ${kpi.isText ? "text-base" : "text-3xl tracking-tighter"}`}>
                  {kpi.value}
                </p>
                {kpi.bar !== null && (
                  <div className={`mt-3 ${statBarClass(isClassic)}`}>
                    <div className={statBarFillClass(isClassic, "indigo")} style={{ width: `${kpi.bar}%` }} />
                  </div>
                )}
                <p className="mt-2 text-[11px] text-white/25 font-medium">{kpi.sub}</p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Chart Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Trend Chart */}
        <Card className={`${cardClass(isClassic)} lg:col-span-2`}>
          <CardHeader className={`flex flex-row items-center justify-between ${cardHeaderClass()} pb-4`}>
            <div>
              <CardTitle className="text-[13px] font-bold text-white flex items-center gap-2">
                <BarChart3 className={`h-4 w-4 ${isClassic ? "text-white/40" : "text-blue-400"}`} />
                {timeRange === "WEEK" ? "Weekly" : "Monthly"} Completion Trend
              </CardTitle>
              <p className="text-[11px] text-white/25 mt-0.5">Daily completion % over time</p>
            </div>
            <span className={`text-[11px] font-bold px-2.5 py-1 rounded-lg border ${isClassic ? "bg-white/5 border-white/8 text-white/40" : "bg-indigo-500/8 border-indigo-500/15 text-indigo-400"}`}>
              Target: 80%
            </span>
          </CardHeader>

          <CardContent className="px-6 pb-6">
            {isLoading ? (
              <div className="h-56 w-full rounded-xl bg-white/[0.025] animate-pulse" />
            ) : chartData.length === 0 ? (
              <div className="h-56 flex items-center justify-center text-[13px] text-white/25">
                No data for this period
              </div>
            ) : (
              <div className="flex items-end justify-between h-56 gap-1.5">
                {chartData.map((item) => {
                  const heightPx = Math.max(8, (item.value / maxVal) * 200);
                  const isPerfect = item.value >= 80;
                  return (
                    <div key={item.label} className="group flex flex-col items-center gap-2 flex-1">
                      <div className="relative flex flex-col items-center w-full">
                        <span className="absolute -top-7 opacity-0 group-hover:opacity-100 transition-opacity text-[10px] font-bold bg-[#1a1a1a] border border-white/10 text-white py-0.5 px-2 rounded-md whitespace-nowrap z-10 pointer-events-none shadow-xl">
                          {item.value}%
                        </span>
                        <div
                          className={`w-full max-w-[36px] rounded-lg transition-all duration-300 group-hover:opacity-100 ${
                            isPerfect
                              ? isClassic ? "bg-white/60" : "bg-indigo-500 shadow-md shadow-indigo-500/20"
                              : isClassic ? "bg-white/20" : "bg-white/15"
                          } opacity-80`}
                          style={{ height: `${heightPx}px` }}
                        />
                      </div>
                      <span className="text-[10px] font-semibold uppercase tracking-widest text-white/25 group-hover:text-white/60 transition-colors truncate">
                        {item.label}
                      </span>
                    </div>
                  );
                })}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Category Breakdown */}
        <Card className={cardClass(isClassic)}>
          <CardHeader className={cardHeaderClass()}>
            <CardTitle className="text-[13px] font-bold text-white flex items-center gap-2">
              <Target className={`h-4 w-4 ${isClassic ? "text-white/40" : "text-emerald-400"}`} />
              By Category
            </CardTitle>
            <p className="text-[11px] text-white/25 mt-0.5">Consistency across life areas</p>
          </CardHeader>

          <CardContent className="px-6 pb-6 space-y-4">
            {CATEGORY_STATS.map((cat) => (
              <div key={cat.name} className="space-y-1.5">
                <div className="flex items-center justify-between text-[12px] font-semibold">
                  <span className="text-white/60">{cat.name}</span>
                  <span className="text-white/35 tabular-nums">{cat.percentage}%</span>
                </div>
                <div className={statBarClass(isClassic)}>
                  <div className={statBarFillClass(isClassic, "indigo")} style={{ width: `${cat.percentage}%` }} />
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* AI Insight Banner */}
      <Card className={`${cardClass(isClassic)} relative overflow-hidden`}>
        <div className={`absolute inset-0 ${isClassic ? "" : "bg-gradient-to-r from-indigo-900/10 via-blue-900/10 to-transparent"}`} />
        <CardContent className="px-6 py-6 relative">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <div className="flex items-center gap-2.5">
                <div className={`rounded-lg p-1.5 border ${isClassic ? "bg-white/5 border-white/8 text-white/40" : "bg-indigo-500/10 border-indigo-500/20 text-indigo-400"}`}>
                  <BrainCircuit className="h-4 w-4" />
                </div>
                <h3 className="text-[13px] font-bold text-white">Behavioral Insight</h3>
                <span className={`text-[9px] font-black uppercase tracking-widest px-2 py-0.5 rounded-full border ${isClassic ? "bg-white/5 border-white/10 text-white/30" : "bg-indigo-500/10 border-indigo-500/20 text-indigo-400"}`}>
                  Live
                </span>
              </div>
              <p className="text-[13px] text-white/40 leading-relaxed">
                Your habit velocity shows a{" "}
                <span className="text-white/70 font-semibold">22% surge</span> on Tuesday and Thursday mornings.
                Stack{" "}
                <span className={isClassic ? "text-white/60 font-semibold" : "text-amber-300 font-semibold"}>
                  {liveSummary?.worstHabit || "No Junk Food"}
                </span>{" "}
                immediately after your{" "}
                <span className={isClassic ? "text-white/60 font-semibold" : "text-emerald-300 font-semibold"}>
                  {liveSummary?.bestHabit || "Workout"}
                </span>{" "}
                routine for maximum consistency.
              </p>
            </div>
            <div className={`flex-shrink-0 rounded-xl border px-5 py-3 text-center ${isClassic ? "bg-white/[0.025] border-white/[0.06]" : "bg-white/[0.025] border-white/[0.05]"}`}>
              <p className="text-[9px] font-bold uppercase tracking-[0.15em] text-white/25 block">Next Milestone</p>
              <p className="text-[13px] font-bold text-white mt-1">30-Day Streak 🔥</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Quote */}
      <div className={`border-t pt-6 ${isClassic ? "border-white/[0.04]" : "border-white/[0.03]"}`}>
        <p className="text-[12px] text-white/20 italic font-medium leading-relaxed">
          "{liveSummary?.motivationalQuote || "Small actions repeated every day create extraordinary lives."}"
        </p>
      </div>
    </div>
  );
}