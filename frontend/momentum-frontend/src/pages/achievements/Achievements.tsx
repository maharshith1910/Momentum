import { useEffect, useState } from "react";
import {
  achievementService,
  type BadgeResponse,
  type LeaderboardUser,
} from "../../services";
import { useDashboard } from "../../context/DashboardContext";
import {
  Trophy,
  Award,
  Flame,
  Lock,
  Crown,
  Sparkles,
  ShieldCheck,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardHeader,
} from "@/components/ui/card";

export default function Achievements() {
  const { userLevel } = useDashboard();
  const [badges, setBadges] = useState<BadgeResponse[]>([]);
  const [leaderboard, setLeaderboard] = useState<LeaderboardUser[]>([]);
  const [filter, setFilter] = useState<"ALL" | "UNLOCKED" | "LOCKED">("ALL");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    const fetchData = async () => {
      setIsLoading(true);
      try {
        const [badgeList, leadList] = await Promise.all([
          achievementService.getBadges(),
          achievementService.getLeaderboard(),
        ]);
        if (isMounted) {
          setBadges(badgeList);
          setLeaderboard(leadList);
        }
      } catch (err) {
        console.error("Failed to load achievement data:", err);
      } finally {
        if (isMounted) setIsLoading(false);
      }
    };
    fetchData();
    return () => {
      isMounted = false;
    };
  }, []);

  const filteredBadges = badges.filter((b) => {
    if (filter === "UNLOCKED") return b.unlocked;
    if (filter === "LOCKED") return !b.unlocked;
    return true;
  });

  const unlockedCount = badges.filter((b) => b.unlocked).length;

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800/80 pb-6">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-3xl font-black text-white">
              Achievements & Leaderboard
            </h1>
            <span className="rounded-full bg-amber-500/15 border border-amber-500/30 px-2.5 py-0.5 text-xs font-bold text-amber-400">
              LeetCode Style
            </span>
          </div>
          <p className="text-slate-400 text-sm mt-1">
            Level up, unlock developer-grade consistency badges, and climb the community leaderboard.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <div className="rounded-xl bg-slate-900 border border-slate-800 px-4 py-2 text-xs font-semibold text-amber-400 flex items-center gap-2">
            <Award className="h-4 w-4" />
            <span>{unlockedCount} / {badges.length} Badges Unlocked</span>
          </div>
        </div>
      </div>

      {/* Level & XP Banner Card */}
      <Card className="bg-gradient-to-r from-amber-500/15 via-orange-500/15 to-yellow-500/15 border border-amber-500/30 rounded-2xl shadow-2xl p-6 relative overflow-hidden backdrop-blur-xl">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 relative z-10">
          <div className="flex items-center gap-5">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-amber-500 to-orange-500 flex items-center justify-center text-2xl font-black text-slate-950 shadow-lg shrink-0">
              Lv.{userLevel.level}
            </div>

            <div>
              <h2 className="text-2xl font-black text-white flex items-center gap-2">
                <span>Consistency Knight</span>
                <Sparkles className="h-5 w-5 text-amber-400" />
              </h2>
              <p className="text-sm text-slate-300">
                You have earned <strong className="text-amber-400">{userLevel.xp} total XP</strong> across your journey.
              </p>

              <div className="mt-3 flex items-center gap-3">
                <div className="h-3 w-48 sm:w-64 rounded-full bg-slate-900 overflow-hidden border border-slate-800">
                  <div
                    className="h-full bg-gradient-to-r from-amber-400 to-orange-500 transition-all duration-500"
                    style={{ width: `${userLevel.progress}%` }}
                  />
                </div>
                <span className="text-xs font-bold text-amber-400">
                  {userLevel.progress}% to Lv.{userLevel.level + 1}
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="rounded-2xl bg-slate-900/80 border border-slate-800 px-5 py-3 text-center">
              <span className="text-xs font-semibold text-slate-400 block">
                Next Reward
              </span>
              <span className="text-sm font-bold text-amber-400 flex items-center gap-1 mt-0.5">
                <Crown className="h-4 w-4" />
                <span>Level 15 Master Title</span>
              </span>
            </div>
          </div>
        </div>
      </Card>

      {/* Main Grid: Badges (2 columns) & Leaderboard (1 column) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Badges Section (Left 2 cols) */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Trophy className="h-5 w-5 text-amber-400" />
              <h2 className="text-xl font-bold text-white">
                Badge Collection
              </h2>
            </div>

            {/* Filter Pill Tabs */}
            <div className="flex items-center gap-1 rounded-xl bg-slate-900 border border-slate-800 p-1 text-xs font-semibold">
              {(["ALL", "UNLOCKED", "LOCKED"] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setFilter(tab)}
                  className={`px-3 py-1 rounded-lg transition ${
                    filter === tab
                      ? "bg-slate-800 text-white"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  {tab === "ALL"
                    ? "All"
                    : tab === "UNLOCKED"
                    ? "Unlocked"
                    : "Locked"}
                </button>
              ))}
            </div>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[1, 2, 3, 4].map((n) => (
                <div
                  key={n}
                  className="h-28 rounded-2xl bg-slate-900/40 border border-slate-800 animate-pulse"
                />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {filteredBadges.map((badge) => (
                <div
                  key={badge.id}
                  className={`group rounded-2xl border p-5 transition-all duration-300 flex items-start gap-4 ${
                    badge.unlocked
                      ? "border-amber-500/30 bg-gradient-to-br from-amber-500/10 via-slate-900/90 to-[#0f172a] shadow-xl hover:border-amber-500/50"
                      : "border-slate-800/80 bg-slate-900/40 opacity-70 hover:opacity-90"
                  }`}
                >
                  <div
                    className={`w-12 h-12 rounded-2xl flex items-center justify-center text-2xl shrink-0 ${
                      badge.unlocked
                        ? "bg-amber-500/20 border border-amber-500/30 text-amber-400 shadow-md shadow-amber-500/10"
                        : "bg-slate-800 text-slate-500"
                    }`}
                  >
                    {badge.unlocked ? (
                      <span>{badge.iconUrl || badge.icon || "🏆"}</span>
                    ) : (
                      <Lock className="h-5 w-5" />
                    )}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-bold text-base text-white truncate">
                        {badge.name || badge.title}
                      </h3>
                      {badge.unlocked ? (
                        <span className="rounded-full bg-emerald-500/20 px-2 py-0.5 text-[10px] font-bold text-emerald-400">
                          Unlocked
                        </span>
                      ) : (
                        <span className="rounded-full bg-slate-800 px-2 py-0.5 text-[10px] font-bold text-slate-400">
                          Locked
                        </span>
                      )}
                    </div>

                    <p className="text-xs text-slate-400 mt-1 line-clamp-2">
                      {badge.description}
                    </p>

                    {badge.unlockedAt && (
                      <p className="text-[10px] font-semibold text-amber-400 mt-2 flex items-center gap-1">
                        <ShieldCheck className="h-3 w-3" />
                        <span>Earned on {badge.unlockedAt}</span>
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Community Leaderboard (Right 1 col) */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Crown className="h-5 w-5 text-amber-400" />
              <h2 className="text-xl font-bold text-white">
                Global Leaderboard
              </h2>
            </div>
            <span className="text-xs text-slate-400 font-semibold">
              Top 10 Stackers
            </span>
          </div>

          <Card className="bg-[#0f172a] border-slate-800 rounded-2xl shadow-xl overflow-hidden">
            <CardHeader className="bg-slate-900/60 border-b border-slate-800 py-3 px-5">
              <div className="flex items-center justify-between text-xs font-semibold text-slate-400">
                <span>Rank & User</span>
                <span>Level / XP</span>
              </div>
            </CardHeader>

            <CardContent className="p-0 divide-y divide-slate-800/80">
              {isLoading ? (
                <div className="p-6 text-center text-sm text-slate-400">
                  Loading leaderboard...
                </div>
              ) : (
                leaderboard.map((u) => {
                  const rankBadge =
                    u.rank === 1
                      ? "bg-amber-500 text-slate-950"
                      : u.rank === 2
                      ? "bg-slate-300 text-slate-950"
                      : u.rank === 3
                      ? "bg-amber-700 text-white"
                      : "bg-slate-800 text-slate-400";

                  return (
                    <div
                      key={u.username || u.name}
                      className={`flex items-center justify-between px-5 py-3.5 transition-colors ${
                        u.isCurrentUser
                          ? "bg-blue-500/10 border-l-4 border-blue-500"
                          : "hover:bg-slate-900/60"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span
                          className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${rankBadge}`}
                        >
                          {u.rank}
                        </span>

                        <div>
                          <p
                            className={`font-bold text-sm ${
                              u.isCurrentUser
                                ? "text-blue-400"
                                : "text-white"
                            }`}
                          >
                            {u.username || u.name}
                            {u.isCurrentUser && (
                              <span className="ml-1.5 text-[10px] uppercase font-extrabold bg-blue-500/20 text-blue-300 px-1.5 py-0.5 rounded">
                                You
                              </span>
                            )}
                          </p>
                          <p className="text-xs text-slate-400 flex items-center gap-1 mt-0.5">
                            <Flame className="h-3 w-3 text-orange-400" />
                            <span>{u.streak}d streak</span>
                          </p>
                        </div>
                      </div>

                      <div className="text-right">
                        <span className="text-sm font-bold text-white block">
                          Lv.{u.level || Math.floor(u.xp / 500)}
                        </span>
                        <span className="text-xs font-semibold text-amber-400">
                          {u.xp} XP
                        </span>
                      </div>
                    </div>
                  );
                })
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}