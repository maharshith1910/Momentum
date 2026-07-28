import { useEffect, useState } from "react";
import { reminderService, type ReminderResponse } from "../../services";
import {
  Bell,
  Clock,
  Plus,
  Trash2,
  Check,
  Calendar,
  Sparkles,
  Smartphone,
  Mail,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const DAYS_OF_WEEK = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export default function Reminders() {
  const [reminders, setReminders] = useState<ReminderResponse[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isAddOpen, setIsAddOpen] = useState(false);

  // Form state
  const [title, setTitle] = useState("");
  const [time, setTime] = useState("08:00 AM");
  const [selectedDays, setSelectedDays] = useState<string[]>([
    "Mon",
    "Tue",
    "Wed",
    "Thu",
    "Fri",
  ]);
  const [channel, setChannel] = useState<"PUSH" | "EMAIL" | "SMS">("PUSH");
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchReminders = async () => {
    setIsLoading(true);
    try {
      const list = await reminderService.getReminders();
      setReminders(list);
    } catch (err) {
      console.error("Failed to load reminders:", err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchReminders();
  }, []);

  const handleToggle = async (id: number) => {
    // Optimistic UI
    setReminders((prev) =>
      prev.map((r) => (r.id === id ? { ...r, enabled: !r.enabled } : r))
    );
    try {
      await reminderService.toggleReminder(id);
    } catch (err) {
      console.error("Failed to toggle reminder:", err);
      fetchReminders();
    }
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm("Are you sure you want to remove this reminder?")) {
      return;
    }
    setReminders((prev) => prev.filter((r) => r.id !== id));
    try {
      await reminderService.deleteReminder(id);
    } catch (err) {
      console.error("Failed to delete reminder:", err);
      fetchReminders();
    }
  };

  const toggleDay = (day: string) => {
    if (selectedDays.includes(day)) {
      if (selectedDays.length > 1) {
        setSelectedDays(selectedDays.filter((d) => d !== day));
      }
    } else {
      setSelectedDays([...selectedDays, day]);
    }
  };

  const handleCreate = async () => {
    if (!title.trim()) {
      setError("Reminder title is required");
      return;
    }
    setIsSaving(true);
    setError(null);
    try {
      await reminderService.createReminder({
        title: title.trim(),
        time,
        days: selectedDays.length === 7 ? ["Every day"] : selectedDays,
        enabled: true,
        channel,
      });
      setIsAddOpen(false);
      setTitle("");
      setTime("08:00 AM");
      setSelectedDays(["Mon", "Tue", "Wed", "Thu", "Fri"]);
      fetchReminders();
    } catch (err) {
      setError("Failed to create reminder.");
    } finally {
      setIsSaving(false);
    }
  };

  const activeCount = reminders.filter((r) => r.enabled).length;

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800/80 pb-6">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-3xl font-black text-white">
              Reminders & Cues
            </h1>
            <span className="rounded-full bg-blue-500/15 border border-blue-500/30 px-2.5 py-0.5 text-xs font-bold text-blue-400">
              {activeCount} active
            </span>
          </div>
          <p className="text-slate-400 text-sm mt-1">
            Automate your habits by setting timely triggers and push cues throughout the day.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setIsAddOpen(true)}
          className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-500/20 hover:from-blue-500 hover:to-indigo-500 transition"
        >
          <Plus className="h-4 w-4" />
          <span>New Reminder</span>
        </button>
      </div>

      {/* Reminders Grid */}
      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[1, 2, 3].map((n) => (
            <div
              key={n}
              className="h-28 rounded-2xl bg-slate-900/40 border border-slate-800 animate-pulse"
            />
          ))}
        </div>
      ) : reminders.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-800 bg-slate-900/30 py-16 px-6 text-center">
          <div className="rounded-2xl bg-blue-500/10 p-4 text-blue-400 mb-3">
            <Bell className="h-8 w-8" />
          </div>
          <h3 className="text-lg font-bold text-white">No reminders set</h3>
          <p className="text-slate-400 text-sm max-w-md mt-1 mb-6">
            Create scheduled cues to build automatic habit loops that prompt you at exact times.
          </p>
          <button
            type="button"
            onClick={() => setIsAddOpen(true)}
            className="flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-xs font-semibold text-white hover:bg-blue-500 transition shadow-lg"
          >
            <Plus className="h-4 w-4" />
            <span>Add First Reminder</span>
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {reminders.map((rem) => (
            <div
              key={rem.id}
              className={`group relative rounded-2xl border p-5 transition-all duration-300 flex items-center justify-between ${
                rem.enabled
                  ? "border-slate-800/80 bg-gradient-to-br from-slate-900/90 to-[#0f172a] hover:border-slate-700 shadow-xl"
                  : "border-slate-800/40 bg-slate-950/40 opacity-60"
              }`}
            >
              <div className="flex items-start gap-4">
                <div
                  className={`rounded-xl p-3 ${
                    rem.enabled
                      ? "bg-blue-500/10 text-blue-400 border border-blue-500/20"
                      : "bg-slate-800 text-slate-500"
                  }`}
                >
                  <Clock className="h-5 w-5" />
                </div>

                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-base font-bold text-white">
                      {rem.title || rem.habitName || "Habit Reminder"}
                    </h3>
                    <span className="rounded-md bg-slate-800/80 border border-slate-700/60 px-2 py-0.5 text-[10px] font-bold text-slate-300 flex items-center gap-1">
                      {(rem.channel || "PUSH") === "PUSH" ? (
                        <Smartphone className="h-3 w-3 text-blue-400" />
                      ) : (
                        <Mail className="h-3 w-3 text-emerald-400" />
                      )}
                      <span>{rem.channel || "PUSH"}</span>
                    </span>
                  </div>

                  <p className="text-xs text-slate-400 mt-1 flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5 text-blue-400" />
                    <span>{(rem.days || ["Every day"]).join(", ")}</span>
                  </p>

                  <div className="mt-3 flex items-center gap-2">
                    <span className="text-xs font-extrabold text-blue-400 bg-blue-500/10 px-2.5 py-1 rounded-full border border-blue-500/20">
                      {rem.time || rem.reminderTime || "08:00 AM"}
                    </span>
                    {rem.enabled && (
                      <span className="text-xs font-semibold text-emerald-400 flex items-center gap-1">
                        <Sparkles className="h-3.5 w-3.5" />
                        <span>Active</span>
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                {/* Toggle switch */}
                <button
                  type="button"
                  onClick={() => handleToggle(rem.id)}
                  className={`w-12 h-6 rounded-full transition-colors relative p-0.5 ${
                    rem.enabled ? "bg-blue-600" : "bg-slate-800"
                  }`}
                  title={rem.enabled ? "Disable reminder" : "Enable reminder"}
                >
                  <div
                    className={`w-5 h-5 rounded-full bg-white transition-transform ${
                      rem.enabled ? "translate-x-6" : "translate-x-0"
                    }`}
                  />
                </button>

                {/* Delete button */}
                <button
                  type="button"
                  onClick={() => handleDelete(rem.id)}
                  className="rounded-xl p-2 text-slate-400 hover:text-red-400 hover:bg-red-500/10 transition"
                  title="Delete reminder"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add Reminder Modal */}
      <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
        <DialogContent className="bg-[#0f172a] border-slate-800 text-white sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold flex items-center gap-2">
              <div className="rounded-xl bg-blue-500/10 p-2 text-blue-400">
                <Bell className="h-4 w-4" />
              </div>
              <span>Create New Reminder</span>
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
                Reminder Title *
              </label>
              <Input
                placeholder="e.g. Morning Workout Cue"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="bg-slate-900 border-slate-700 text-white placeholder:text-slate-500 rounded-xl"
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-400 mb-1.5 block">
                Time of Day
              </label>
              <Input
                type="text"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                placeholder="08:00 AM"
                className="bg-slate-900 border-slate-700 text-white rounded-xl font-mono text-sm"
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-400 mb-1.5 block">
                Repeat Days
              </label>
              <div className="flex flex-wrap gap-1.5">
                {DAYS_OF_WEEK.map((d) => {
                  const isSelected = selectedDays.includes(d);
                  return (
                    <button
                      key={d}
                      type="button"
                      onClick={() => toggleDay(d)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition flex items-center gap-1 ${
                        isSelected
                          ? "bg-blue-600 border-blue-500 text-white"
                          : "bg-slate-900 border-slate-800 text-slate-400 hover:text-white"
                      }`}
                    >
                      {isSelected && <Check className="h-3 w-3" />}
                      <span>{d}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-400 mb-1.5 block">
                Notification Channel
              </label>
              <div className="flex gap-2">
                {(["PUSH", "EMAIL", "SMS"] as const).map((ch) => (
                  <button
                    key={ch}
                    type="button"
                    onClick={() => setChannel(ch)}
                    className={`flex-1 py-2 rounded-xl text-xs font-semibold border transition ${
                      channel === ch
                        ? "bg-blue-600 border-blue-500 text-white"
                        : "bg-slate-900 border-slate-800 text-slate-400 hover:text-white"
                    }`}
                  >
                    {ch}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <DialogFooter className="gap-2">
            <Button
              variant="outline"
              onClick={() => setIsAddOpen(false)}
              className="border-slate-700 text-slate-300 hover:bg-slate-800 rounded-xl"
            >
              Cancel
            </Button>
            <Button
              onClick={handleCreate}
              disabled={isSaving}
              className="bg-blue-600 hover:bg-blue-500 text-white font-semibold rounded-xl"
            >
              {isSaving ? "Saving..." : "Save Reminder"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}