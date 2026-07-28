import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { Bell, Clock, ArrowRight, Plus } from "lucide-react";
import { reminderService, type ReminderResponse } from "../../../services";
import { useTheme } from "../../../context/ThemeContext";
import { useNavigate } from "react-router-dom";

export default function ReminderCard() {
  const [reminders, setReminders] = useState<ReminderResponse[]>([]);
  const { theme } = useTheme();
  const isClassic = theme === "CLASSIC";
  const navigate = useNavigate();

  useEffect(() => {
    let isMounted = true;
    reminderService.getReminders()
      .then((list) => {
        if (isMounted) setReminders(list.slice(0, 3));
      })
      .catch(() => {
        if (isMounted) {
          setReminders([
            {
              id: 1,
              title: "Morning Meditation",
              time: "08:00 AM",
              enabled: true,
              days: ["Mon", "Tue", "Wed", "Thu", "Fri"],
              channel: "PUSH",
            },
            {
              id: 2,
              title: "Drink 500ml Water",
              time: "02:00 PM",
              enabled: true,
              days: ["Every day"],
              channel: "PUSH",
            },
          ]);
        }
      });
    return () => { isMounted = false; };
  }, []);

  return (
    <Card
      className={`rounded-2xl border flex flex-col justify-between transition-all duration-300 ${
        isClassic
          ? "bg-[#111111] border-white/[0.06]"
          : "bg-[#0d1525] border-white/[0.05]"
      }`}
    >
      <CardHeader className="flex flex-row items-center justify-between p-6 pb-4">
        <div>
          <CardTitle className="text-sm font-bold text-white flex items-center gap-2 leading-tight">
            <Bell
              className={`h-4 w-4 ${
                isClassic ? "text-white/40" : "text-blue-400"
              }`}
            />
            Reminders
          </CardTitle>
          <p className="text-[11px] text-white/35 font-medium mt-1">
            Upcoming habit cues
          </p>
        </div>
        <button
          type="button"
          onClick={() => navigate("/reminders")}
          className="flex items-center gap-1 text-xs font-semibold text-white/35 hover:text-white/70 transition-colors"
        >
          Manage
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </CardHeader>

      <CardContent className="space-y-2 px-6 pb-6 pt-0">
        {reminders.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-white/10 py-10 text-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center">
              <Bell className="h-5 w-5 text-white/40" />
            </div>
            <div>
              <p className="text-sm font-bold text-white/70">No reminders</p>
              <p className="text-xs text-white/30 mt-0.5">
                Add cues to build automatic habits
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate("/reminders")}
              className="flex items-center gap-1.5 rounded-lg bg-white/10 border border-white/10 hover:bg-white/15 px-4 py-2 text-xs font-bold text-white transition-all"
            >
              <Plus className="h-3.5 w-3.5" />
              Add Reminder
            </button>
          </div>
        ) : (
          reminders.map((r) => (
            <button
              key={r.id}
              type="button"
              onClick={() => navigate("/reminders")}
              className="w-full group flex items-center justify-between rounded-xl border border-white/[0.05] bg-transparent px-4 py-3 hover:border-white/10 hover:bg-white/[0.03] transition-all duration-150 text-left"
            >
              <div className="flex items-center gap-3">
                <div
                  className={`rounded-lg border p-2 flex-shrink-0 ${
                    isClassic
                      ? "bg-white/5 border-white/10 text-white/50"
                      : "bg-blue-500/10 border-blue-500/20 text-blue-400"
                  }`}
                >
                  <Clock className="h-3.5 w-3.5" />
                </div>
                <div>
                  <h4 className="font-semibold text-sm text-white/80 group-hover:text-white transition-colors">
                    {r.title || r.habitName || "Reminder"}
                  </h4>
                  <p className="text-[10px] text-white/25 font-medium mt-0.5 uppercase tracking-widest">
                    {(r.days || ["Every day"]).slice(0, 3).join(" · ")}
                    {(r.days || []).length > 3 ? " …" : ""}
                  </p>
                </div>
              </div>

              <span
                className={`text-xs font-bold px-3 py-1 rounded-full border whitespace-nowrap ${
                  isClassic
                    ? "text-white/50 border-white/10 bg-white/5"
                    : "text-blue-400 border-blue-500/20 bg-blue-500/10"
                }`}
              >
                {r.time}
              </span>
            </button>
          ))
        )}
      </CardContent>
    </Card>
  );
}