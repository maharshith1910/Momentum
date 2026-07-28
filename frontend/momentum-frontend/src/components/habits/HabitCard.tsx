import { useState } from "react";
import {
  CheckCircle2,
  Circle,
  Flame,
  Edit2,
  Trash2,
  MoreVertical,
  Calendar,
  Sparkles,
} from "lucide-react";
import type { HabitResponse } from "../../services";
import { useDashboard } from "../../context/DashboardContext";

type HabitCardProps = {
  habit: HabitResponse;
  onEdit: (habit: HabitResponse) => void;
};

export default function HabitCard({ habit, onEdit }: HabitCardProps) {
  const { toggleHabit, deleteHabit } = useDashboard();
  const [showMenu, setShowMenu] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDelete = async () => {
    if (window.confirm(`Are you sure you want to delete "${habit.name}"?`)) {
      setIsDeleting(true);
      await deleteHabit(habit.id);
    }
  };

  return (
    <div
      className={`group relative rounded-2xl border transition-all duration-300 p-5 ${
        habit.completed
          ? "border-emerald-500/30 bg-gradient-to-br from-emerald-500/10 via-slate-900/90 to-[#0f172a] shadow-lg shadow-emerald-500/5"
          : "border-slate-800/80 bg-gradient-to-br from-slate-900/90 to-[#0f172a] hover:border-slate-700 hover:shadow-xl"
      } ${isDeleting ? "opacity-50 pointer-events-none" : ""}`}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-start gap-3.5">
          <button
            type="button"
            onClick={() => toggleHabit(habit.id)}
            className="mt-0.5 text-slate-400 transition-transform group-hover:scale-110 shrink-0"
            title={habit.completed ? "Mark incomplete" : "Mark completed"}
          >
            {habit.completed ? (
              <CheckCircle2 className="h-7 w-7 text-emerald-400 fill-emerald-400/20" />
            ) : (
              <Circle className="h-7 w-7 text-slate-500 hover:text-slate-300" />
            )}
          </button>

          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h3
                className={`text-lg font-bold transition-colors ${
                  habit.completed
                    ? "text-slate-400 line-through"
                    : "text-white group-hover:text-blue-400"
                }`}
              >
                {habit.name}
              </h3>

              {habit.category && (
                <span className="rounded-md bg-slate-800/80 border border-slate-700/60 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-slate-300">
                  {habit.category}
                </span>
              )}
            </div>

            {habit.description && (
              <p className="mt-1 text-xs text-slate-400 line-clamp-2">
                {habit.description}
              </p>
            )}

            <div className="mt-3 flex items-center gap-4 text-xs text-slate-400">
              <div className="flex items-center gap-1">
                <Calendar className="h-3.5 w-3.5 text-blue-400" />
                <span>Daily target</span>
              </div>
              {habit.completed && (
                <span className="flex items-center gap-1 text-emerald-400 font-semibold">
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>Completed today</span>
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Right side controls */}
        <div className="flex items-center gap-2">
          {/* Streak badge */}
          <div
            className={`flex items-center gap-1 rounded-full px-3 py-1 text-xs font-bold border ${
              habit.streak > 0
                ? "bg-orange-500/15 border-orange-500/30 text-orange-400 shadow-sm shadow-orange-500/10"
                : "bg-slate-800/60 border-slate-700 text-slate-500"
            }`}
          >
            <Flame className="h-3.5 w-3.5" />
            <span>{habit.streak}d streak</span>
          </div>

          {/* Action menu */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setShowMenu(!showMenu)}
              className="rounded-xl p-1.5 text-slate-400 hover:text-white hover:bg-slate-800 transition"
            >
              <MoreVertical className="h-4 w-4" />
            </button>

            {showMenu && (
              <div className="absolute right-0 mt-2 w-36 rounded-xl border border-slate-800 bg-slate-900/95 p-1.5 shadow-2xl backdrop-blur-xl z-20">
                <button
                  type="button"
                  onClick={() => {
                    setShowMenu(false);
                    onEdit(habit);
                  }}
                  className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-xs text-slate-300 hover:bg-slate-800 hover:text-white transition"
                >
                  <Edit2 className="h-3.5 w-3.5 text-blue-400" />
                  <span>Edit</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowMenu(false);
                    handleDelete();
                  }}
                  className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-xs text-red-400 hover:bg-red-500/10 transition"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  <span>Delete</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
