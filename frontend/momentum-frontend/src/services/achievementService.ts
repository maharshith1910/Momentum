import { api } from '../lib/api';

export interface AchievementResponse {
  id: number;
  title: string;
  name?: string;
  description: string;
  badge: string; // e.g. "First Step", "Consistent", "Unstoppable", "Disciplinarian", "Legend"
  xpReward: number;
  unlocked: boolean;
  unlockedAt?: string;
  icon?: string;
  iconUrl?: string;
  category?: 'Streak' | 'Milestone' | 'Dedication' | 'Special';
}

export interface UserLevelResponse {
  xp: number;
  level: number;
  nextLevelXp: number;
  progress: number; // 0-100 percentage
}

export interface LeaderboardUser {
  rank: number;
  name: string;
  username?: string;
  xp: number;
  level?: number;
  isCurrentUser?: boolean;
  avatar?: string;
  streak: number;
}
export type BadgeResponse = AchievementResponse;

const DEFAULT_ACHIEVEMENTS: AchievementResponse[] = [
  {
    id: 1,
    title: 'First Step',
    description: 'Complete your first habit on Momentum',
    badge: 'First Step',
    xpReward: 100,
    unlocked: true,
    unlockedAt: '2026-07-20',
    category: 'Milestone',
  },
  {
    id: 2,
    title: 'Consistent',
    description: 'Maintain a 7-day completion streak',
    badge: 'Consistent',
    xpReward: 350,
    unlocked: true,
    unlockedAt: '2026-07-24',
    category: 'Streak',
  },
  {
    id: 3,
    title: 'Unstoppable',
    description: 'Reach an impressive 30-day streak',
    badge: 'Unstoppable',
    xpReward: 1000,
    unlocked: false,
    category: 'Streak',
  },
  {
    id: 4,
    title: 'Disciplinarian',
    description: 'Maintain a 90-day streak without missing a day',
    badge: 'Disciplinarian',
    xpReward: 2500,
    unlocked: false,
    category: 'Dedication',
  },
  {
    id: 5,
    title: 'Legend',
    description: 'Complete 365 days of consistent habits',
    badge: 'Legend',
    xpReward: 10000,
    unlocked: false,
    category: 'Dedication',
  },
  {
    id: 6,
    title: 'Early Bird',
    description: 'Complete a habit before 7:00 AM',
    badge: 'Early Bird',
    xpReward: 200,
    unlocked: true,
    unlockedAt: '2026-07-25',
    category: 'Special',
  },
];

const DEFAULT_LEADERBOARD: LeaderboardUser[] = [
  { rank: 1, name: 'You', username: 'You', xp: 12450, level: 25, isCurrentUser: true, streak: 12 },
  { rank: 2, name: 'Aryan', username: 'Aryan', xp: 11230, level: 23, streak: 45 },
  { rank: 3, name: 'Riya', username: 'Riya', xp: 10890, level: 22, streak: 31 },
  { rank: 4, name: 'Aditya', username: 'Aditya', xp: 9320, level: 19, streak: 19 },
  { rank: 5, name: 'Siddharth', username: 'Siddharth', xp: 8400, level: 17, streak: 14 },
  { rank: 6, name: 'Neha', username: 'Neha', xp: 7950, level: 16, streak: 10 },
];

export const achievementService = {
  async getAchievements(): Promise<AchievementResponse[]> {
    try {
      const res = await api.get<AchievementResponse[]>('/achievements');
      return res.data;
    } catch {
      return DEFAULT_ACHIEVEMENTS;
    }
  },

  async getBadges(): Promise<AchievementResponse[]> {
    return this.getAchievements();
  },

  async checkAchievements(): Promise<AchievementResponse[]> {
    try {
      const res = await api.post<AchievementResponse[]>('/achievements/check');
      return res.data;
    } catch {
      return DEFAULT_ACHIEVEMENTS;
    }
  },

  async getLevel(): Promise<UserLevelResponse> {
    try {
      const res = await api.get<UserLevelResponse>('/achievements/level');
      return res.data;
    } catch {
      return {
        xp: 2450,
        level: 12,
        nextLevelXp: 3000,
        progress: 81,
      };
    }
  },

  getLeaderboard(): LeaderboardUser[] {
    return DEFAULT_LEADERBOARD;
  },
};
