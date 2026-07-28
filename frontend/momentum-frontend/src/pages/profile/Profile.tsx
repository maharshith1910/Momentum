import { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { useDashboard } from "../../context/DashboardContext";
import { useTheme } from "../../context/ThemeContext";
import { Card, CardHeader, CardTitle, CardContent } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "../../components/ui/dialog";
import {
  Award,
  Flame,
  CheckCircle2,
  Lock,
  User,
  Edit3,
  ShieldCheck,
  Mail,
  Calendar,
} from "lucide-react";

export default function Profile() {
  const { user } = useAuth();
  const { userLevel, dashboardStats } = useDashboard();
  const { theme } = useTheme();
  const isClassic = theme === "CLASSIC";

  const streak = dashboardStats?.currentStreak || 12;

  const [displayName, setDisplayName] = useState(
    user?.email?.split("@")[0] || "Builder"
  );
  const [bio, setBio] = useState(
    "Building consistent daily systems and mastering high-leverage habits."
  );
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [tempName, setTempName] = useState("");
  const [tempBio, setTempBio] = useState("");

  const handleSaveProfile = () => {
    if (tempName.trim()) {
      setDisplayName(tempName.trim());
    }
    setBio(tempBio.trim());
    setIsEditOpen(false);
  };

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/[0.08] pb-6">
        <div>
          <div className="flex items-center gap-2.5">
            <h1 className="text-3xl font-black text-white tracking-tight">
              Developer Profile
            </h1>
            <span
              className={`rounded-full px-2.5 py-0.5 text-xs font-bold border ${
                isClassic
                  ? "bg-white/10 border-white/20 text-white"
                  : "bg-blue-500/15 border-blue-500/30 text-blue-400"
              }`}
            >
              Pro Member
            </span>
          </div>
          <p className="text-white/40 text-sm mt-1">
            Manage your personal identity, public bio, and view your cumulative Momentum statistics.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            setTempName(displayName);
            setTempBio(bio);
            setIsEditOpen(true);
          }}
          className={`flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold text-white transition shadow-lg border ${
            isClassic
              ? "bg-white/10 hover:bg-white/15 border-white/15"
              : "bg-slate-800 hover:bg-slate-700 border-slate-700/80"
          }`}
        >
          <Edit3 className={`h-4 w-4 ${isClassic ? "text-white/70" : "text-blue-400"}`} />
          <span>Edit Profile</span>
        </button>
      </div>

      {/* Hero Card */}
      <Card
        className={`rounded-2xl shadow-2xl p-6 md:p-8 relative overflow-hidden transition-all duration-300 ${
          isClassic
            ? "bg-[#111111] border-white/[0.08]"
            : "bg-gradient-to-r from-[#0f172a] via-slate-900 to-[#0f172a] border-slate-800"
        }`}
      >
        {!isClassic && (
          <div className="absolute top-0 right-0 -mt-16 -mr-16 w-72 h-72 rounded-full bg-blue-500/10 blur-3xl pointer-events-none" />
        )}

        <div className="flex flex-col md:flex-row items-center md:items-start gap-6 relative z-10">
          {/* Avatar */}
          <div className="relative">
            <div
              className={`w-24 h-24 rounded-2xl flex items-center justify-center text-3xl font-black text-white shadow-xl border-2 ${
                isClassic
                  ? "bg-gradient-to-tr from-[#1a1a1a] to-[#3a3a3a] border-white/20"
                  : "bg-gradient-to-tr from-blue-600 to-indigo-600 border-blue-400/30"
              }`}
            >
              {displayName.charAt(0).toUpperCase()}
            </div>
            <div
              className={`absolute -bottom-2 -right-2 rounded-xl px-2 py-0.5 text-xs font-black shadow-md ${
                isClassic
                  ? "bg-white text-black"
                  : "bg-amber-500 text-slate-950"
              }`}
            >
              Lv.{userLevel.level}
            </div>
          </div>

          {/* User Info */}
          <div className="flex-1 text-center md:text-left space-y-2.5">
            <div className="flex flex-col md:flex-row md:items-center gap-2">
              <h2 className="text-2xl font-black text-white">{displayName}</h2>
              <span
                className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-bold self-center md:self-auto border ${
                  isClassic
                    ? "bg-white/10 border-white/20 text-white"
                    : "bg-emerald-500/15 border-emerald-500/30 text-emerald-400"
                }`}
              >
                <ShieldCheck className="h-3.5 w-3.5" />
                <span>Verified Stacker</span>
              </span>
            </div>

            <p className="text-sm text-white/70 max-w-2xl leading-relaxed">
              "{bio}"
            </p>

            <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 text-xs text-white/40 pt-2">
              <span className="flex items-center gap-1.5">
                <Mail className={`h-3.5 w-3.5 ${isClassic ? "text-white/60" : "text-blue-400"}`} />
                <span>{user?.email || "builder@momentum.dev"}</span>
              </span>
              <span className="flex items-center gap-1.5">
                <Calendar className={`h-3.5 w-3.5 ${isClassic ? "text-white/60" : "text-indigo-400"}`} />
                <span>Joined Jan 2026</span>
              </span>
            </div>
          </div>
        </div>
      </Card>

      {/* Stats Summary Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <Card
          className={`rounded-2xl shadow-xl transition-all duration-300 flex flex-col justify-between ${
            isClassic
              ? "bg-[#111111] border-white/[0.08]"
              : "bg-[#0f172a] border-slate-800"
          }`}
        >
          <CardHeader className="flex flex-row items-center justify-between p-6 pb-2">
            <CardTitle className="text-xs font-semibold text-white/40">
              Active Streak
            </CardTitle>
            <div
              className={`rounded-xl p-2 border ${
                isClassic
                  ? "bg-white/5 border-white/10 text-white/60"
                  : "bg-orange-500/10 border-orange-500/20 text-orange-400"
              }`}
            >
              <Flame className="h-4 w-4" />
            </div>
          </CardHeader>
          <CardContent className="px-6 pb-6 pt-2">
            <h2 className="text-3xl font-black text-white">{streak} Days</h2>
            <p
              className={`mt-1 text-xs font-semibold ${
                isClassic ? "text-white/60" : "text-orange-400"
              }`}
            >
              Personal Best: {dashboardStats?.longestStreak || Math.max(21, streak)}d
            </p>
          </CardContent>
        </Card>

        <Card
          className={`rounded-2xl shadow-xl transition-all duration-300 flex flex-col justify-between ${
            isClassic
              ? "bg-[#111111] border-white/[0.08]"
              : "bg-[#0f172a] border-slate-800"
          }`}
        >
          <CardHeader className="flex flex-row items-center justify-between p-6 pb-2">
            <CardTitle className="text-xs font-semibold text-white/40">
              Total XP
            </CardTitle>
            <div
              className={`rounded-xl p-2 border ${
                isClassic
                  ? "bg-white/5 border-white/10 text-white/60"
                  : "bg-amber-500/10 border-amber-500/20 text-amber-400"
              }`}
            >
              <Award className="h-4 w-4" />
            </div>
          </CardHeader>
          <CardContent className="px-6 pb-6 pt-2">
            <h2 className="text-3xl font-black text-white">
              {userLevel.xp} XP
            </h2>
            <p
              className={`mt-1 text-xs font-semibold ${
                isClassic ? "text-white/60" : "text-amber-400"
              }`}
            >
              Level {userLevel.level} Master
            </p>
          </CardContent>
        </Card>

        <Card
          className={`rounded-2xl shadow-xl transition-all duration-300 flex flex-col justify-between ${
            isClassic
              ? "bg-[#111111] border-white/[0.08]"
              : "bg-[#0f172a] border-slate-800"
          }`}
        >
          <CardHeader className="flex flex-row items-center justify-between p-6 pb-2">
            <CardTitle className="text-xs font-semibold text-white/40">
              Total Check-ins
            </CardTitle>
            <div
              className={`rounded-xl p-2 border ${
                isClassic
                  ? "bg-white/5 border-white/10 text-white/60"
                  : "bg-emerald-500/10 border-emerald-500/20 text-emerald-400"
              }`}
            >
              <CheckCircle2 className="h-4 w-4" />
            </div>
          </CardHeader>
          <CardContent className="px-6 pb-6 pt-2">
            <h2 className="text-3xl font-black text-white">142</h2>
            <p
              className={`mt-1 text-xs font-semibold ${
                isClassic ? "text-white/60" : "text-emerald-400"
              }`}
            >
              88% All-time Consistency
            </p>
          </CardContent>
        </Card>

        <Card
          className={`rounded-2xl shadow-xl transition-all duration-300 flex flex-col justify-between ${
            isClassic
              ? "bg-[#111111] border-white/[0.08]"
              : "bg-[#0f172a] border-slate-800"
          }`}
        >
          <CardHeader className="flex flex-row items-center justify-between p-6 pb-2">
            <CardTitle className="text-xs font-semibold text-white/40">
              Account Security
            </CardTitle>
            <div
              className={`rounded-xl p-2 border ${
                isClassic
                  ? "bg-white/5 border-white/10 text-white/60"
                  : "bg-blue-500/10 border-blue-500/20 text-blue-400"
              }`}
            >
              <Lock className="h-4 w-4" />
            </div>
          </CardHeader>
          <CardContent className="px-6 pb-6 pt-2">
            <h2 className="text-lg font-bold text-white">2FA Protected</h2>
            <p className="mt-1 text-xs text-white/40">
              Enterprise grade security
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Edit Profile Modal */}
      <Dialog open={isEditOpen} onOpenChange={setIsEditOpen}>
        <DialogContent
          className={`border text-white sm:max-w-[425px] ${
            isClassic
              ? "bg-[#111111] border-white/10"
              : "bg-[#0f172a] border-slate-800"
          }`}
        >
          <DialogHeader>
            <DialogTitle className="text-xl font-bold flex items-center gap-2">
              <div
                className={`rounded-xl p-2 border ${
                  isClassic
                    ? "bg-white/5 border-white/10 text-white"
                    : "bg-blue-500/10 border-blue-500/20 text-blue-400"
                }`}
              >
                <User className="h-4 w-4" />
              </div>
              <span>Edit Developer Profile</span>
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-4 py-3">
            <div>
              <label className="text-xs font-semibold text-white/40 mb-1.5 block">
                Display Name
              </label>
              <Input
                value={tempName}
                onChange={(e) => setTempName(e.target.value)}
                placeholder="Your Name"
                className={`text-white rounded-xl ${
                  isClassic
                    ? "bg-white/5 border-white/15"
                    : "bg-slate-900 border-slate-700"
                }`}
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-white/40 mb-1.5 block">
                Bio / Tagline
              </label>
              <textarea
                value={tempBio}
                onChange={(e) => setTempBio(e.target.value)}
                rows={3}
                placeholder="What drives your daily consistency?"
                className={`w-full rounded-xl p-3 text-sm text-white placeholder:text-white/20 focus:outline-none border ${
                  isClassic
                    ? "bg-white/5 border-white/15 focus:border-white/40"
                    : "bg-slate-900 border-slate-700 focus:border-blue-500"
                }`}
              />
            </div>
          </div>

          <DialogFooter className="gap-2">
            <Button
              variant="outline"
              onClick={() => setIsEditOpen(false)}
              className={`rounded-xl ${
                isClassic
                  ? "border-white/20 text-white hover:bg-white/10"
                  : "border-slate-700 text-slate-300 hover:bg-slate-800"
              }`}
            >
              Cancel
            </Button>
            <Button
              onClick={handleSaveProfile}
              className={`font-semibold rounded-xl text-white ${
                isClassic
                  ? "bg-white text-black hover:bg-white/80"
                  : "bg-blue-600 hover:bg-blue-500"
              }`}
            >
              Save Changes
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}