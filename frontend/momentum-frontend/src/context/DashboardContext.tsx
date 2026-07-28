import React, { createContext, useContext, useState, useEffect, useCallback, type ReactNode } from 'react';
import {
  habitService,
  dashboardService,
  analyticsService,
  achievementService,
} from '../services';
import type {
  HabitResponse,
  DashboardResponse,
  AnalyticsSummaryResponse,
  UserLevelResponse,
  AnalyticsDataPoint,
} from '../services';

export type ExperienceMode = 'PULSE' | 'CLASSIC';

// Shape of the full week data used for the bar chart
export type WeeklyData = AnalyticsDataPoint[];

interface DashboardContextType {
  habits: HabitResponse[];
  dashboardStats: DashboardResponse;
  analyticsSummary: AnalyticsSummaryResponse;
  userLevel: UserLevelResponse;
  weeklyData: WeeklyData;
  experienceMode: ExperienceMode;
  setExperienceMode: (mode: ExperienceMode) => void;
  isLoading: boolean;
  error: string | null;
  toggleHabit: (id: number) => Promise<void>;
  createHabit: (data: { name: string; description: string; category?: string }) => Promise<void>;
  deleteHabit: (id: number) => Promise<void>;
  refreshDashboard: () => Promise<void>;
}

const DEFAULT_STATS: DashboardResponse = {
  totalHabits: 5,
  completedHabits: 4,
  currentStreak: 12,
  longestStreak: 21,
  completionPercentage: 80,
};

const DEFAULT_SUMMARY: AnalyticsSummaryResponse = {
  totalCompletions: 142,
  currentStreak: 12,
  longestStreak: 21,
  successRate: 85,
  bestHabit: 'Workout 30 min',
  worstHabit: 'No Junk Food All day',
  mostConsistentHabit: 'Code 1 Hour',
  averagePerDay: 4.2,
  motivationalQuote: 'Small actions repeated every day create extraordinary lives.',
};

const DEFAULT_LEVEL: UserLevelResponse = {
  xp: 2450,
  level: 12,
  nextLevelXp: 3000,
  progress: 81,
};

// Today's day label e.g. "Mon"
function getTodayLabel(): string {
  return new Date().toLocaleDateString('en-US', { weekday: 'short' }).slice(0, 3);
}

const DEFAULT_WEEKLY: WeeklyData = [
  { label: 'Mon', value: 70 },
  { label: 'Tue', value: 85 },
  { label: 'Wed', value: 60 },
  { label: 'Thu', value: 90 },
  { label: 'Fri', value: 75 },
  { label: 'Sat', value: 100 },
  { label: 'Sun', value: 80 },
];

const DashboardContext = createContext<DashboardContextType | undefined>(undefined);

export const DashboardProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [habits, setHabits] = useState<HabitResponse[]>([]);
  const [dashboardStats, setDashboardStats] = useState<DashboardResponse>(DEFAULT_STATS);
  const [analyticsSummary, setAnalyticsSummary] = useState<AnalyticsSummaryResponse>(DEFAULT_SUMMARY);
  const [userLevel, setUserLevel] = useState<UserLevelResponse>(DEFAULT_LEVEL);
  const [weeklyData, setWeeklyData] = useState<WeeklyData>(DEFAULT_WEEKLY);
  const [experienceMode, setExperienceModeState] = useState<ExperienceMode>(() => {
    return (localStorage.getItem('momentum_experience_mode') as ExperienceMode) || 'PULSE';
  });
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const setExperienceMode = (mode: ExperienceMode) => {
    localStorage.setItem('momentum_experience_mode', mode);
    setExperienceModeState(mode);
  };

  const refreshDashboard = useCallback(async () => {
    setError(null);
    try {
      const today = new Date().toISOString().slice(0, 10);
      const [habitsData, statsData, summaryData, levelData, weeklyRes] = await Promise.all([
        habitService.getHabits(),
        dashboardService.getDashboard(),
        analyticsService.getSummary(),
        achievementService.getLevel(),
        analyticsService.getWeekly(today).catch(() => null),
      ]);
      setHabits(habitsData);
      setDashboardStats({
        ...statsData,
        completionPercentage: Math.round(Number(statsData.completionPercentage) || 0),
      });
      setAnalyticsSummary({
        ...summaryData,
        successRate: Math.round(Number(summaryData.successRate) || 0),
      });
      setUserLevel(levelData);
      if (weeklyRes && weeklyRes.dataPoints && weeklyRes.dataPoints.length > 0) {
        setWeeklyData(weeklyRes.dataPoints);
      }
    } catch (err) {
      console.error('Failed to load dashboard data:', err);
      setError('Could not refresh live data. Showing local session state.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshDashboard();
  }, [refreshDashboard]);

  const toggleHabit = async (id: number) => {
    // 1. Snapshot for rollback
    const prevHabits = habits;
    const prevStats = dashboardStats;
    const prevWeekly = weeklyData;
    const prevSummary = analyticsSummary;
    const prevLevel = userLevel;

    // 2. Compute next state
    const targetHabit = habits.find((h) => h.id === id);
    const completed = targetHabit ? !targetHabit.completed : true;

    const updatedHabits = habits.map((h) => {
      if (h.id === id) {
        const streak = completed ? h.streak + 1 : Math.max(0, h.streak - 1);
        return { ...h, completed, streak };
      }
      return h;
    });

    const totalHabits = updatedHabits.length || 1;
    const completedCount = updatedHabits.filter((h) => h.completed).length;
    const prevCompletedCount = prevHabits.filter((h) => h.completed).length;
    const completionPercentage = Math.round((completedCount / totalHabits) * 100);
    const todayLabel = getTodayLabel();

    // Streak reactivity: increment currentStreak by 1 when all habits are finished
    const prevAllCompleted = prevHabits.length > 0 && prevCompletedCount === prevHabits.length;
    const nowAllCompleted = updatedHabits.length > 0 && completedCount === updatedHabits.length;
    let streakDelta = 0;
    if (nowAllCompleted && !prevAllCompleted) {
      streakDelta = 1;
    } else if (!nowAllCompleted && prevAllCompleted) {
      streakDelta = -1;
    }
    const newCurrentStreak = Math.max(0, prevStats.currentStreak + streakDelta);
    const newLongestStreak = Math.max(prevStats.longestStreak, newCurrentStreak);

    // XP & Level reactivity: +50 XP per task, +100 bonus when all tasks finished
    const xpDelta = completed ? 50 : -50;
    const bonusXp = nowAllCompleted && !prevAllCompleted ? 100 : (!nowAllCompleted && prevAllCompleted ? -100 : 0);
    const newXp = Math.max(0, prevLevel.xp + xpDelta + bonusXp);
    let nextLevelNum = prevLevel.level;
    let nextLevelXpNum = prevLevel.nextLevelXp;
    while (newXp >= nextLevelXpNum) {
      nextLevelNum += 1;
      nextLevelXpNum += 500 + nextLevelNum * 100;
    }
    const newProgress = Math.min(100, Math.max(0, Math.round((newXp / nextLevelXpNum) * 100)));
    const updatedUserLevel = {
      xp: newXp,
      level: nextLevelNum,
      nextLevelXp: nextLevelXpNum,
      progress: newProgress,
    };

    // 3. Apply optimistic updates synchronously — UI updates instantly
    setHabits(updatedHabits);
    setDashboardStats((prev) => ({
      ...prev,
      completedHabits: completedCount,
      completionPercentage,
      currentStreak: newCurrentStreak,
      longestStreak: newLongestStreak,
    }));
    setWeeklyData((prev) =>
      prev.map((d, index) => {
        const isToday =
          index === prev.length - 1 ||
          d.label.toLowerCase() === todayLabel.toLowerCase() ||
          d.label.toLowerCase().startsWith(todayLabel.toLowerCase());
        return isToday ? { ...d, value: completionPercentage } : d;
      })
    );
    setAnalyticsSummary((prev) => ({
      ...prev,
      successRate: completionPercentage,
      currentStreak: newCurrentStreak,
      longestStreak: newLongestStreak,
      totalCompletions: Math.max(0, prev.totalCompletions + (completed ? 1 : -1)),
    }));
    setUserLevel(updatedUserLevel);

    // 4. Persist to backend / localStorage — no UI refresh on success
    try {
      await habitService.completeHabit(id);
      // ✅ Don't call refreshDashboard here — optimistic state is already correct
    } catch (err) {
      // ❌ On error: roll back to previous state
      console.error('Failed to complete habit:', err);
      setHabits(prevHabits);
      setDashboardStats(prevStats);
      setWeeklyData(prevWeekly);
      setAnalyticsSummary(prevSummary);
      setUserLevel(prevLevel);
    }
  };


  const createHabit = async (data: { name: string; description: string; category?: string }) => {
    try {
      await habitService.createHabit(data);
      await refreshDashboard();
    } catch (err) {
      console.error('Failed to create habit:', err);
      throw err;
    }
  };

  const deleteHabit = async (id: number) => {
    setHabits((prev) => prev.filter((h) => h.id !== id));
    try {
      await habitService.deleteHabit(id);
      await refreshDashboard();
    } catch (err) {
      console.error('Failed to delete habit:', err);
      await refreshDashboard();
    }
  };

  return (
    <DashboardContext.Provider
      value={{
        habits,
        dashboardStats,
        analyticsSummary,
        userLevel,
        weeklyData,
        experienceMode,
        setExperienceMode,
        isLoading,
        error,
        toggleHabit,
        createHabit,
        deleteHabit,
        refreshDashboard,
      }}
    >
      {children}
    </DashboardContext.Provider>
  );
};

export const useDashboard = (): DashboardContextType => {
  const context = useContext(DashboardContext);
  if (!context) {
    throw new Error('useDashboard must be used within a DashboardProvider');
  }
  return context;
};
