import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import { Trophy } from "lucide-react";
import { useDashboard } from "../../../context/DashboardContext";
import { useTheme } from "../../../context/ThemeContext";

export default function XPCard() {
  const { userLevel } = useDashboard();
  const { theme } = useTheme();
  const isClassic = theme === "CLASSIC";
  const { xp, level, nextLevelXp, progress } = userLevel;
  const remaining = Math.max(0, nextLevelXp - xp);

  return (
    <Card
      className={`rounded-2xl border transition-all duration-300 group flex flex-col min-h-[168px] ${
        isClassic
          ? "bg-[#111111] border-white/[0.06] hover:border-white/[0.12]"
          : "bg-[#0d1525] border-white/[0.05] hover:border-white/[0.1]"
      }`}
    >
      <div className="flex-1">
        <CardHeader className="flex flex-row items-center justify-between p-6 pb-3">
          <CardTitle className="text-[10px] font-bold uppercase tracking-[0.15em] text-white/35">
            XP & Level
          </CardTitle>
          <div
            className={`rounded-lg p-2 border ${
              isClassic
                ? "bg-white/5 border-white/10 text-white/50"
                : "bg-amber-500/10 border-amber-500/20 text-amber-400"
            }`}
          >
            <Trophy size={15} />
          </div>
        </CardHeader>

        <CardContent className="px-6 pb-4 pt-1">
          <div className="flex items-baseline justify-between py-1">
            <div className="flex items-baseline gap-2.5">
              <span className="text-5xl font-black text-white tracking-tight leading-normal">
                {level}
              </span>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-white/30">
                  Level
                </p>
                <p className="text-xs font-bold text-white/50">
                  {xp.toLocaleString()} XP
                </p>
              </div>
            </div>
          </div>

          {/* Progress bar */}
          <div className="mt-4 h-1.5 rounded-full bg-white/5 overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-700 ease-out ${
                isClassic
                  ? "bg-white/60"
                  : "bg-gradient-to-r from-amber-400 to-orange-400"
              }`}
              style={{ width: `${progress}%` }}
            />
          </div>
        </CardContent>
      </div>

      <div className="px-6 pb-5 pt-2 flex items-center justify-between text-xs border-t border-white/[0.04] mt-auto">
        <span className="text-white/40 font-semibold">{progress}% to Lv.{level + 1}</span>
        <span
          className={`font-bold ${
            isClassic ? "text-white/60" : "text-amber-400"
          }`}
        >
          {remaining.toLocaleString()} XP left
        </span>
      </div>
    </Card>
  );
}