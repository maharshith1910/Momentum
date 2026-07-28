import { Card, CardContent, CardHeader } from "../../ui/card";
import { useDashboard } from "../../../context/DashboardContext";
import { useTheme } from "../../../context/ThemeContext";
import { Flame, Plus, ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

// Custom crisp square checkbox — no Lucide icon dependency
function Checkbox({ checked, isClassic }: { checked: boolean; isClassic: boolean }) {
  return (
    <span
      className={`relative flex-shrink-0 flex items-center justify-center rounded-[5px] transition-all duration-200 ${
        checked
          ? isClassic
            ? "bg-white/80 border-transparent"
            : "bg-white border-transparent"
          : "bg-transparent border border-white/15 group-hover:border-white/30"
      }`}
      style={{ width: 18, height: 18 }}
    >
      {checked && (
        <svg
          viewBox="0 0 10 8"
          fill="none"
          className="absolute"
          style={{ width: 10, height: 8 }}
        >
          <path
            d="M1 4L3.8 7L9 1"
            stroke={isClassic ? "#0d0d0d" : "#111827"}
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )}
    </span>
  );
}

export default function TodayHabitsCard() {
  const { habits, toggleHabit } = useDashboard();
  const { theme } = useTheme();
  const isClassic = theme === "CLASSIC";
  const navigate = useNavigate();

  const completedCount = habits.filter((h) => h.completed).length;

  return (
    <Card
      className={`rounded-2xl border flex flex-col justify-between transition-all duration-300 ${
        isClassic
          ? "bg-[#111111] border-white/[0.06]"
          : "bg-[#0d1525] border-white/[0.05]"
      }`}
    >
      {/* Header */}
      <CardHeader className="flex flex-row items-center justify-between pt-6 pb-4 px-6">
        <div>
          <h3 className="text-sm font-bold text-white tracking-tight">Today's Habits</h3>
          <p className="text-[11px] text-white/35 font-medium mt-1">
            {completedCount} of {habits.length} completed
          </p>
        </div>
        <button
          type="button"
          onClick={() => navigate("/habits")}
          className="flex items-center gap-1 text-xs font-semibold text-white/35 hover:text-white/70 transition-colors"
        >
          View all
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </CardHeader>

      {/* Body */}
      <CardContent className="px-6 pb-6 pt-0">
        {habits.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-white/10 py-12 text-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center">
              <Plus className="h-5 w-5 text-white/40" />
            </div>
            <div>
              <p className="text-sm font-bold text-white/70">No habits yet</p>
              <p className="text-xs text-white/30 mt-0.5">
                Create your first habit to start tracking
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate("/habits")}
              className={`flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-bold text-white transition-all ${
                isClassic
                  ? "bg-white/10 hover:bg-white/15 border border-white/10"
                  : "bg-indigo-600 hover:bg-indigo-500"
              }`}
            >
              <Plus className="h-3.5 w-3.5" />
              Add Habit
            </button>
          </div>
        ) : (
          <div className="space-y-1.5">
            {habits.map((habit) => (
              <button
                key={habit.id}
                type="button"
                onClick={() => toggleHabit(habit.id)}
                className={`w-full group flex items-center justify-between rounded-xl border px-4 py-3.5 cursor-pointer transition-all duration-150 text-left active:scale-[0.99] ${
                  habit.completed
                    ? isClassic
                      ? "border-white/10 bg-white/[0.04]"
                      : "border-white/10 bg-white/[0.03]"
                    : isClassic
                    ? "border-transparent hover:border-white/10 hover:bg-white/[0.03]"
                    : "border-transparent hover:border-white/10 hover:bg-white/[0.03]"
                }`}
              >
                {/* Left: checkbox + name */}
                <div className="flex items-center gap-3.5 min-w-0">
                  <Checkbox checked={habit.completed} isClassic={isClassic} />

                  <div className="min-w-0">
                    <span
                      className={`font-medium text-sm block leading-tight transition-all duration-150 ${
                        habit.completed
                          ? "text-white/25 line-through decoration-white/30"
                          : "text-white/80 group-hover:text-white"
                      }`}
                    >
                      {habit.name}
                    </span>
                    {habit.category && (
                      <span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-white/25 mt-1 block">
                        {habit.category}
                      </span>
                    )}
                  </div>
                </div>

                {/* Right: streak */}
                <div className="flex items-center gap-2 flex-shrink-0">
                  <div className="flex items-center gap-1 rounded-full px-2 py-0.5">
                    <Flame
                      className={`h-3.5 w-3.5 flex-shrink-0 ${
                        habit.streak > 0
                          ? isClassic
                            ? "text-white/50"
                            : "text-orange-400/90"
                          : "text-white/20"
                      }`}
                    />
                    <span className="text-xs font-bold text-white/40 tabular-nums">
                      {habit.streak}
                    </span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}