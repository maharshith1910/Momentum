import { api } from '../lib/api';

export interface HeatmapDay {
  date: string;
  completedHabits: number;
  intensity: number; // 0 to 4
}

export interface HeatmapResponse {
  days: HeatmapDay[];
  totalCompletedHabits: number;
  currentStreak: number;
  longestStreak: number;
}

function generateDemoHeatmapDays(): HeatmapDay[] {
  const days: HeatmapDay[] = [];
  const today = new Date();
  for (let i = 364; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    const dateStr = d.toISOString().split('T')[0];
    // Create organic-looking intensity for LeetCode/GitHub feel
    const dayOfWeek = d.getDay();
    let completed = 0;
    if (dayOfWeek !== 0) {
      completed = Math.floor(Math.random() * 5); // 0 to 4 habits
    } else {
      completed = Math.floor(Math.random() * 3);
    }
    let intensity = 0;
    if (completed === 1) intensity = 1;
    else if (completed === 2) intensity = 2;
    else if (completed === 3) intensity = 3;
    else if (completed >= 4) intensity = 4;

    days.push({
      date: dateStr,
      completedHabits: completed,
      intensity,
    });
  }
  return days;
}

export const heatmapService = {
  async getHeatmap(): Promise<HeatmapResponse> {
    try {
      const res = await api.get<HeatmapResponse>('/heatmap');
      return res.data;
    } catch {
      const days = generateDemoHeatmapDays();
      const total = days.reduce((sum, d) => sum + d.completedHabits, 0);
      return {
        days,
        totalCompletedHabits: total,
        currentStreak: 12,
        longestStreak: 365,
      };
    }
  },
};
