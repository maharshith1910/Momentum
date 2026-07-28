import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog.tsx";
import { Button } from "@/components/ui/button.tsx";
import { Input } from "@/components/ui/input";
import { useDashboard } from "../../context/DashboardContext";
import { Loader2, Plus, AlertCircle } from "lucide-react";
import { useTheme } from "../../context/ThemeContext";

type AddHabitDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

const CATEGORIES = ["Fitness", "Productivity", "Mindfulness", "Learning", "Health", "General"];

export default function AddHabitDialog({ open, onOpenChange }: AddHabitDialogProps) {
  const { createHabit } = useDashboard();
  const { theme } = useTheme();
  const isClassic = theme === "CLASSIC";

  const [habit, setHabit] = useState({
    name: "",
    category: "General",
    notes: "",
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSave() {
    if (!habit.name.trim()) {
      setError("Habit name is required");
      return;
    }
    setIsLoading(true);
    setError(null);
    try {
      await createHabit({
        name: habit.name.trim(),
        description: habit.notes.trim() || `Daily ${habit.category} habit`,
        category: habit.category,
      });
      onOpenChange(false);
      setHabit({ name: "", category: "General", notes: "" });
    } catch {
      setError("Failed to create habit. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="bg-[#111111] border border-white/[0.08] text-white sm:max-w-[440px] rounded-2xl p-0 overflow-hidden shadow-2xl">
        {/* Dialog header */}
        <DialogHeader className="px-6 pt-6 pb-5 border-b border-white/[0.05]">
          <DialogTitle className="text-[15px] font-bold text-white flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-lg bg-white/8 border border-white/8 flex items-center justify-center flex-shrink-0">
              <Plus className="h-3.5 w-3.5 text-white/60" />
            </div>
            New Habit
          </DialogTitle>
          <p className="text-[12px] text-white/30 font-medium mt-1 ml-9.5">
            Build a new daily practice
          </p>
        </DialogHeader>

        {/* Form body */}
        <div className="px-6 py-5 space-y-5">
          {error && (
            <div className="flex items-center gap-2.5 rounded-xl bg-red-500/8 border border-red-500/20 px-4 py-3">
              <AlertCircle className="h-4 w-4 text-red-400 flex-shrink-0" />
              <p className="text-[12px] text-red-300 font-medium">{error}</p>
            </div>
          )}

          {/* Name */}
          <div className="space-y-2">
            <label className="text-[11px] font-bold uppercase tracking-[0.12em] text-white/30 block">
              Habit Name <span className="text-red-400/60">*</span>
            </label>
            <Input
              placeholder="e.g. Meditate for 10 min"
              value={habit.name}
              onChange={(e) => setHabit({ ...habit, name: e.target.value })}
              onKeyDown={(e) => e.key === "Enter" && handleSave()}
              autoFocus
            />
          </div>

          {/* Category */}
          <div className="space-y-2.5">
            <label className="text-[11px] font-bold uppercase tracking-[0.12em] text-white/30 block">
              Category
            </label>
            <div className="flex flex-wrap gap-1.5">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setHabit({ ...habit, category: cat })}
                  className={`px-3 py-1.5 rounded-lg text-[12px] font-semibold border transition-all duration-150 ${
                    habit.category === cat
                      ? isClassic
                        ? "bg-white/15 border-white/20 text-white"
                        : "bg-indigo-600/20 border-indigo-500/30 text-indigo-300"
                      : "bg-transparent border-white/[0.06] text-white/30 hover:text-white/60 hover:border-white/12"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Notes */}
          <div className="space-y-2">
            <label className="text-[11px] font-bold uppercase tracking-[0.12em] text-white/30 block">
              Notes <span className="text-white/20 font-normal normal-case tracking-normal">— optional</span>
            </label>
            <Input
              placeholder="Why is this habit important?"
              value={habit.notes}
              onChange={(e) => setHabit({ ...habit, notes: e.target.value })}
            />
          </div>
        </div>

        {/* Footer */}
        <DialogFooter className="px-6 pb-6 pt-0 flex gap-2">
          <Button
            variant="outline"
            onClick={() => onOpenChange(false)}
            disabled={isLoading}
            className="flex-1 h-11 rounded-xl bg-transparent border-white/8 text-white/40 hover:bg-white/5 hover:text-white/70 hover:border-white/12 font-semibold text-[13px] transition-all"
          >
            Cancel
          </Button>

          <Button
            onClick={handleSave}
            disabled={isLoading}
            className={`flex-1 h-11 rounded-xl font-semibold text-[13px] transition-all ${
              isClassic
                ? "bg-white text-[#0d0d0d] hover:bg-white/90"
                : "bg-indigo-600 hover:bg-indigo-500 text-white"
            }`}
          >
            {isLoading ? (
              <span className="flex items-center gap-2">
                <Loader2 className="h-4 w-4 animate-spin" />
                Saving...
              </span>
            ) : (
              "Create Habit"
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}