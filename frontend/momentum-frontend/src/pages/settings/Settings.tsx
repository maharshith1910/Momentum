import { useState } from "react";
import { useDashboard, type ExperienceMode } from "../../context/DashboardContext";
import {
  Sparkles,
  Bell,
  Shield,
  Download,
  Trash2,
  Zap,
  Layout,
  Check,
  Volume2,
  Mail,
  Smartphone,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useTheme } from "../../context/ThemeContext";

function Toggle({
  enabled,
  onChange,
  isClassic,
}: {
  enabled: boolean;
  onChange: () => void;
  isClassic?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onChange}
      aria-checked={enabled}
      role="switch"
      className={`w-10 h-[22px] rounded-full transition-colors duration-200 relative flex-shrink-0 ${
        enabled
          ? isClassic
            ? "bg-white/70"
            : "bg-indigo-600"
          : "bg-white/8 border border-white/10"
      }`}
    >
      <div
        className={`absolute top-0.5 w-[18px] h-[18px] rounded-full shadow-md transition-transform duration-200 ${
          enabled ? (isClassic ? "bg-[#0d0d0d] translate-x-[20px]" : "bg-white translate-x-[20px]") : "bg-white/40 translate-x-0.5"
        }`}
      />
    </button>
  );
}

export default function Settings() {
  const { experienceMode, setExperienceMode } = useDashboard();
  const { theme } = useTheme();
  const isClassic = theme === "CLASSIC";
  const [pushEnabled, setPushEnabled] = useState(true);
  const [emailEnabled, setEmailEnabled] = useState(true);
  const [soundEnabled, setSoundEnabled] = useState(true);

  const THEMES: {
    id: ExperienceMode;
    label: string;
    subtitle: string;
    desc: string;
    icon: any;
    accentClass: string;
    iconBg: string;
  }[] = [
    {
      id: "PULSE",
      label: "Pulse Mode",
      subtitle: "High energy · Gamified",
      desc: "Immersive dark cyberpunk aesthetic with XP, streaks, animated stats and full gamification.",
      icon: Zap,
      accentClass: "border-indigo-500 bg-indigo-500/8 shadow-indigo-500/10",
      iconBg: "bg-indigo-600/20 border-indigo-500/25 text-indigo-400",
    },
    {
      id: "CLASSIC",
      label: "Classic Mode",
      subtitle: "Clean · Focused · Minimal",
      desc: "Ultra-clean executive layout. Just you and your goals. No distractions.",
      icon: Layout,
      accentClass: "border-slate-500/60 bg-white/4 shadow-white/5",
      iconBg: "bg-white/8 border-white/10 text-slate-300",
    },
  ];

  const cardBase = `rounded-2xl shadow-xl border transition-colors duration-300 ${
    isClassic ? "bg-[#16191f] border-white/6" : "bg-[#0e1628] border-indigo-900/25"
  }`;

  const NOTIFICATION_ROWS = [
    {
      icon: Smartphone,
      label: "Push Notifications",
      desc: "Instant mobile & desktop alerts for habit reminders.",
      state: pushEnabled,
      toggle: () => setPushEnabled(!pushEnabled),
    },
    {
      icon: Mail,
      label: "Weekly Email Summary",
      desc: "Monday morning digest with heatmap & AI insights.",
      state: emailEnabled,
      toggle: () => setEmailEnabled(!emailEnabled),
    },
    {
      icon: Volume2,
      label: "Check-in Sounds",
      desc: "Micro-audio reward sound on habit completion.",
      state: soundEnabled,
      toggle: () => setSoundEnabled(!soundEnabled),
    },
  ];

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      {/* Page header */}
      <div className="pb-6 border-b border-white/5">
        <div className="flex items-center gap-3">
          <h1 className="text-2xl font-black text-white tracking-tight">
            Platform Settings
          </h1>
          <span className="rounded-full bg-blue-500/12 border border-blue-500/25 px-2.5 py-0.5 text-[10px] font-black text-blue-400 uppercase tracking-widest">
            v1.0 Pro
          </span>
        </div>
        <p className="text-slate-500 text-sm font-medium mt-1.5">
          Customize your Momentum experience, notifications, and privacy controls.
        </p>
      </div>

      {/* ── Experience & Theme ── */}
      <Card className={cardBase}>
        <CardHeader className="pt-6 px-6 pb-4">
          <CardTitle className="text-white text-base font-bold flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-blue-400" />
            Visual Experience & Theme
          </CardTitle>
          <CardDescription className="text-xs text-slate-500 mt-0.5">
            Switch between high-energy Pulse aesthetics and clean Classic layouts.
            Changes apply instantly everywhere.
          </CardDescription>
        </CardHeader>

        <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4 px-6 pb-6">
          {THEMES.map((t) => {
            const Icon = t.icon;
            const isSelected = experienceMode === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setExperienceMode(t.id)}
                className={`group cursor-pointer rounded-2xl border p-5 transition-all duration-300 flex items-start gap-4 text-left w-full shadow-lg ${
                  isSelected
                    ? t.accentClass
                    : "border-white/5 bg-white/3 hover:border-white/10 hover:bg-white/5"
                }`}
              >
                <div
                  className={`rounded-xl border p-3 transition-colors ${
                    isSelected ? t.iconBg : "bg-white/5 border-white/8 text-slate-500"
                  }`}
                >
                  <Icon className="h-5 w-5" />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <h3 className="font-bold text-white text-sm leading-tight">
                        {t.label}
                      </h3>
                      <p className="text-[10px] font-bold uppercase tracking-widest text-slate-500 mt-0.5">
                        {t.subtitle}
                      </p>
                    </div>
                    {isSelected && (
                      <span className="flex-shrink-0 rounded-full bg-blue-500/15 border border-blue-500/25 px-2.5 py-0.5 text-[10px] font-black text-blue-400 flex items-center gap-1 uppercase tracking-wide">
                        <Check className="h-3 w-3" />
                        Active
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-slate-500 mt-2 leading-relaxed">
                    {t.desc}
                  </p>
                </div>
              </button>
            );
          })}
        </CardContent>
      </Card>

      {/* ── Notifications ── */}
      <Card className={cardBase}>
        <CardHeader className="pt-6 px-6 pb-4">
          <CardTitle className="text-white text-base font-bold flex items-center gap-2">
            <Bell className="h-4 w-4 text-indigo-400" />
            Notification & Audio Preferences
          </CardTitle>
          <CardDescription className="text-xs text-slate-500 mt-0.5">
            Control how Momentum alerts you about habit cues and streak milestones.
          </CardDescription>
        </CardHeader>

        <CardContent className="px-6 pb-6 divide-y divide-white/5">
          {NOTIFICATION_ROWS.map((row, i) => {
            const RowIcon = row.icon;
            return (
              <div
                key={i}
                className="flex items-center justify-between py-4 first:pt-0 last:pb-0"
              >
                <div className="flex items-start gap-3.5">
                  <div className="rounded-xl bg-white/5 border border-white/8 p-2.5 text-slate-400 mt-0.5">
                    <RowIcon className="h-4 w-4" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-white">{row.label}</h4>
                    <p className="text-xs text-slate-500 font-medium mt-0.5 max-w-xs">
                      {row.desc}
                    </p>
                  </div>
                </div>
                <Toggle enabled={row.state} onChange={row.toggle} />
              </div>
            );
          })}
        </CardContent>
      </Card>

      {/* ── Data & Export ── */}
      <Card className={cardBase}>
        <CardHeader className="pt-6 px-6 pb-4">
          <CardTitle className="text-white text-base font-bold flex items-center gap-2">
            <Shield className="h-4 w-4 text-emerald-400" />
            Data Ownership & Export
          </CardTitle>
          <CardDescription className="text-xs text-slate-500 mt-0.5">
            You own 100% of your habit data. Export anytime, no lock-in.
          </CardDescription>
        </CardHeader>

        <CardContent className="flex flex-wrap gap-3 px-6 pb-6">
          <Button
            variant="outline"
            className="border-white/10 bg-white/4 text-slate-200 hover:bg-white/8 hover:text-white rounded-xl flex items-center gap-2 text-sm"
            onClick={() => alert("Exporting habit data to JSON...")}
          >
            <Download className="h-4 w-4 text-blue-400" />
            Export as JSON
          </Button>
          <Button
            variant="outline"
            className="border-white/10 bg-white/4 text-slate-200 hover:bg-white/8 hover:text-white rounded-xl flex items-center gap-2 text-sm"
            onClick={() => alert("Exporting habit data to CSV...")}
          >
            <Download className="h-4 w-4 text-emerald-400" />
            Export as CSV
          </Button>
        </CardContent>
      </Card>

      {/* ── Danger Zone ── */}
      <Card className="bg-red-950/10 border border-red-500/20 rounded-2xl shadow-xl">
        <CardHeader className="pt-6 px-6 pb-4">
          <CardTitle className="text-red-400 text-base font-bold flex items-center gap-2">
            <Trash2 className="h-4 w-4" />
            Danger Zone
          </CardTitle>
          <CardDescription className="text-xs text-red-400/60 mt-0.5">
            Irreversible actions that affect your habit history and account data.
          </CardDescription>
        </CardHeader>

        <CardContent className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 px-6 pb-6">
          <div>
            <h4 className="font-bold text-sm text-white">Reset All Demo Habits</h4>
            <p className="text-xs text-slate-500 font-medium mt-0.5">
              Clear local modifications and restore the initial demo state.
            </p>
          </div>
          <Button
            variant="destructive"
            className="bg-red-600/80 hover:bg-red-500 text-white font-bold rounded-xl border border-red-500/30 flex-shrink-0"
            onClick={() => {
              if (window.confirm("Are you sure you want to reset demo habits?")) {
                localStorage.clear();
                window.location.reload();
              }
            }}
          >
            Reset Demo Data
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}