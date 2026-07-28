import { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog.tsx";
import { Button } from "@/components/ui/button.tsx";
import { Input } from "@/components/ui/input";
import { habitService } from "../../services";
import type { HabitResponse } from "../../services";
import { useDashboard } from "../../context/DashboardContext";
import { Loader2, Edit3 } from "lucide-react";

type EditHabitDialogProps = {
  habit: HabitResponse | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

const CATEGORIES = ["Fitness", "Productivity", "Mindfulness", "Learning", "Health", "General"];

export default function EditHabitDialog({
  habit,
  open,
  onOpenChange,
}: EditHabitDialogProps) {
  const { refreshDashboard } = useDashboard();
  const [name, setName] = useState("");
  const [category, setCategory] = useState("Fitness");
  const [description, setDescription] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (habit) {
      setName(habit.name);
      setCategory(habit.category || "Fitness");
      setDescription(habit.description || "");
    }
  }, [habit]);

  async function handleSave() {
    if (!habit || !name.trim()) {
      setError("Habit name is required");
      return;
    }
    setIsLoading(true);
    setError(null);
    try {
      await habitService.updateHabit(habit.id, {
        name: name.trim(),
        description: description.trim(),
        category,
      });
      await refreshDashboard();
      onOpenChange(false);
    } catch (err) {
      setError("Failed to update habit. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }

  if (!habit) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="bg-[#0f172a] border-slate-800 text-white sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle className="text-xl font-bold flex items-center gap-2">
            <div className="rounded-xl bg-indigo-500/10 p-2 text-indigo-400">
              <Edit3 className="h-4 w-4" />
            </div>
            <span>Edit Habit</span>
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4 py-3">
          {error && (
            <div className="rounded-xl bg-red-500/15 border border-red-500/30 p-3 text-xs text-red-300">
              {error}
            </div>
          )}

          <div>
            <label className="text-xs font-semibold text-slate-400 mb-1.5 block">
              Habit Name *
            </label>
            <Input
              placeholder="e.g. Code for 1 Hour"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="bg-slate-900 border-slate-700 text-white placeholder:text-slate-500 rounded-xl"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-400 mb-1.5 block">
              Category
            </label>
            <div className="flex flex-wrap gap-1.5">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition ${
                    category === cat
                      ? "bg-indigo-600 border-indigo-500 text-white"
                      : "bg-slate-900 border-slate-800 text-slate-400 hover:text-white"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-400 mb-1.5 block">
              Description / Notes
            </label>
            <Input
              placeholder="Habit details"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="bg-slate-900 border-slate-700 text-white placeholder:text-slate-500 rounded-xl"
            />
          </div>
        </div>

        <DialogFooter className="gap-2">
          <Button
            variant="outline"
            onClick={() => onOpenChange(false)}
            className="border-slate-700 text-slate-300 hover:bg-slate-800 rounded-xl"
            disabled={isLoading}
          >
            Cancel
          </Button>

          <Button
            onClick={handleSave}
            disabled={isLoading}
            className="bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-xl"
          >
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Saving...
              </>
            ) : (
              "Save Changes"
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
