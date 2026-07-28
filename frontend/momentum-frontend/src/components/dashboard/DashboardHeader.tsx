import { CalendarDays, Quote } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { useDashboard } from "../../context/DashboardContext";

export default function DashboardHeader() {
  const { user } = useAuth();
  const { analyticsSummary, experienceMode } = useDashboard();
  const now = new Date();

  const greeting =
    now.getHours() < 12
      ? "Good Morning ☀️"
      : now.getHours() < 17
      ? "Good Afternoon 🌤️"
      : "Good Evening 🌙";

  const date = now.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  const username = user?.username || "Aryan";

  return (
    <div className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
      <div>
        <p className="text-sm font-semibold uppercase tracking-wider text-slate-400">
          {greeting}
        </p>
        <h1 className="mt-1 text-3xl md:text-4xl font-black text-white">
          Welcome back, {username} 👋
        </h1>
        <div className="mt-3 flex items-center gap-2 text-slate-400 text-sm">
          <Quote className="h-4 w-4 text-blue-400 shrink-0" />
          <p className="italic">"{analyticsSummary.motivationalQuote}"</p>
        </div>
      </div>

      <div className="flex items-center gap-3 self-start md:self-auto rounded-2xl border border-slate-800 bg-slate-900/80 px-5 py-3.5 backdrop-blur-md">
        <CalendarDays className="text-blue-400" size={20} />
        <span className="text-sm font-semibold text-slate-200">{date}</span>
        {experienceMode === "PULSE" && (
          <span className="ml-2 rounded-full bg-blue-500/15 border border-blue-500/30 px-2.5 py-0.5 text-xs font-bold text-blue-400">
            Pulse Active
          </span>
        )}
      </div>
    </div>
  );
}