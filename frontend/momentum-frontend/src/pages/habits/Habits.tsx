import { useState, useMemo } from "react";
import { useDashboard } from "../../context/DashboardContext";
import { useTheme } from "../../context/ThemeContext";
import HabitCard from "../../components/habits/HabitCard";
import AddHabitDialog from "../../components/dashboard/AddHabitDialog";
import EditHabitDialog from "../../components/habits/EditHabitDialog";
import type { HabitResponse } from "../../services";
import { Search, Plus, Layers } from "lucide-react";
import {
  titleClass, subtitleClass, pillTabClass, pageHeaderBorder, actionButtonClass,
} from "../../lib/theme";

const CATEGORIES = ["All", "Fitness", "Productivity", "Mindfulness", "Learning", "Health", "General"];

export default function Habits() {
  const { habits, isLoading } = useDashboard();
  const { theme } = useTheme();
  const isClassic = theme === "CLASSIC";

  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [statusFilter, setStatusFilter] = useState<"ALL" | "DONE" | "PENDING">("ALL");
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [editingHabit, setEditingHabit] = useState<HabitResponse | null>(null);

  const filteredHabits = useMemo(() => {
    return habits.filter((h) => {
      const matchesSearch =
        h.name.toLowerCase().includes(search.toLowerCase()) ||
        (h.description && h.description.toLowerCase().includes(search.toLowerCase()));
      const matchesCategory = selectedCategory === "All" || h.category === selectedCategory;
      const matchesStatus =
        statusFilter === "ALL" ? true : statusFilter === "DONE" ? h.completed : !h.completed;
      return matchesSearch && matchesCategory && matchesStatus;
    });
  }, [habits, search, selectedCategory, statusFilter]);

  const completedCount = habits.filter((h) => h.completed).length;

  return (
    <div className="space-y-7 max-w-7xl mx-auto p-6 xl:p-8">
      {/* Header */}
      <div className={`flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${pageHeaderBorder(isClassic)}`}>
        <div>
          <div className="flex items-center gap-2.5">
            <h1 className={titleClass(isClassic)}>Habits</h1>
            <span className={`text-[11px] font-bold px-2 py-0.5 rounded-full border ${
              isClassic ? "bg-white/5 border-white/10 text-white/30" : "bg-white/5 border-white/8 text-white/40"
            }`}>
              {habits.length}
            </span>
          </div>
          <p className={subtitleClass(isClassic)}>
            Build consistency and stack your streak.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <span className={`hidden md:inline-flex items-center gap-1.5 text-[12px] font-semibold px-3 py-1.5 rounded-lg border ${
            isClassic ? "bg-white/5 border-white/8 text-white/30" : "bg-white/5 border-white/8 text-white/35"
          }`}>
            {completedCount} done today
          </span>
          <button type="button" onClick={() => setIsAddOpen(true)} className={actionButtonClass(isClassic)}>
            <Plus className="h-3.5 w-3.5" />
            New Habit
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col lg:flex-row gap-3 items-stretch lg:items-center justify-between">
        {/* Category tabs */}
        <div className="flex items-center gap-1 overflow-x-auto pb-1 lg:pb-0">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-lg text-[12px] font-semibold whitespace-nowrap transition-all ${pillTabClass(isClassic, selectedCategory === cat)}`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Status + Search */}
        <div className="flex items-center gap-2.5">
          <div className={`flex items-center gap-0.5 rounded-lg border p-0.5 ${isClassic ? "bg-white/[0.025] border-white/[0.06]" : "bg-white/[0.025] border-white/[0.05]"}`}>
            {(["ALL", "DONE", "PENDING"] as const).map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setStatusFilter(s)}
                className={`px-2.5 py-1 rounded-md text-[11px] font-bold transition-all capitalize ${
                  statusFilter === s
                    ? isClassic ? "bg-white/10 text-white" : "bg-white/10 text-white"
                    : "text-white/25 hover:text-white/50"
                }`}
              >
                {s.charAt(0) + s.slice(1).toLowerCase()}
              </button>
            ))}
          </div>

          <div className={`relative flex items-center rounded-xl border ${isClassic ? "bg-white/[0.025] border-white/[0.06]" : "bg-white/[0.025] border-white/[0.05]"}`}>
            <Search className="absolute left-3 h-3.5 w-3.5 text-white/25 pointer-events-none" />
            <input
              type="text"
              placeholder="Search habits…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="h-9 pl-9 pr-4 bg-transparent text-[12px] font-medium text-white placeholder:text-white/20 outline-none w-52"
            />
          </div>
        </div>
      </div>

      {/* Grid */}
      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[1, 2, 3, 4].map((n) => (
            <div key={n} className="h-32 rounded-2xl bg-white/[0.025] border border-white/[0.04] animate-pulse" />
          ))}
        </div>
      ) : filteredHabits.length === 0 ? (
        <div className={`flex flex-col items-center justify-center rounded-2xl border border-dashed py-16 px-6 text-center gap-4 ${
          isClassic ? "border-white/[0.06]" : "border-white/[0.05]"
        }`}>
          <div className="w-12 h-12 rounded-2xl bg-white/4 border border-white/8 flex items-center justify-center">
            <Layers className="h-6 w-6 text-white/25" />
          </div>
          <div>
            <h3 className="text-[15px] font-bold text-white/70">No habits found</h3>
            <p className="text-[13px] text-white/25 max-w-md mt-1">
              {search || selectedCategory !== "All" || statusFilter !== "ALL"
                ? "Adjust your filters to see matching habits."
                : "Create your first habit to start tracking."}
            </p>
          </div>
          <button
            type="button"
            onClick={() => { setSearch(""); setSelectedCategory("All"); setStatusFilter("ALL"); setIsAddOpen(true); }}
            className={actionButtonClass(isClassic)}
          >
            <Plus className="h-3.5 w-3.5" />
            Create Habit
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredHabits.map((habit) => (
            <HabitCard key={habit.id} habit={habit} onEdit={(h) => setEditingHabit(h)} />
          ))}
        </div>
      )}

      <AddHabitDialog open={isAddOpen} onOpenChange={setIsAddOpen} />
      <EditHabitDialog
        habit={editingHabit}
        open={Boolean(editingHabit)}
        onOpenChange={(open) => !open && setEditingHabit(null)}
      />
    </div>
  );
}