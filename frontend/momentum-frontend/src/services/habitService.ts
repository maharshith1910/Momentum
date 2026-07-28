import { api } from '../lib/api';

export interface HabitResponse {
  id: number;
  name: string;
  description: string;
  completed: boolean;
  streak: number;
  longestStreak: number;
  lastCompletedDate?: string;
  category?: string;
}

export interface CompleteHabitResponse {
  id: number;
  name: string;
  completed: boolean;
  streak: number;
  longestStreak: number;
  lastCompletedDate?: string;
  message: string;
}

export interface HabitCompletionResponse {
  id: number;
  habitId: number;
  habitName: string;
  completedDate: string;
}

const LOCAL_HABITS_KEY = 'momentum_demo_habits';

function getLocalHabits(): HabitResponse[] {
  const saved = localStorage.getItem(LOCAL_HABITS_KEY);
  if (saved) {
    try {
      return JSON.parse(saved);
    } catch {
      // ignore
    }
  }
  const defaultHabits: HabitResponse[] = [
    {
      id: 1,
      name: 'Workout 30 min',
      description: 'Daily morning exercise and cardio routine',
      completed: true,
      streak: 12,
      longestStreak: 15,
      category: 'Fitness',
    },
    {
      id: 2,
      name: 'Read 20 min',
      description: 'Read non-fiction or technical books before sleep',
      completed: true,
      streak: 7,
      longestStreak: 10,
      category: 'Learning',
    },
    {
      id: 3,
      name: 'Meditate 10 min',
      description: 'Mindfulness meditation using breathwork',
      completed: true,
      streak: 5,
      longestStreak: 8,
      category: 'Wellness',
    },
    {
      id: 4,
      name: 'No Junk Food All day',
      description: 'Stick to clean, home-cooked whole foods',
      completed: false,
      streak: 3,
      longestStreak: 14,
      category: 'Health',
    },
    {
      id: 5,
      name: 'Code 1 Hour',
      description: 'Work on Momentum SaaS features and clean code',
      completed: true,
      streak: 12,
      longestStreak: 21,
      category: 'Productivity',
    },
  ];
  localStorage.setItem(LOCAL_HABITS_KEY, JSON.stringify(defaultHabits));
  return defaultHabits;
}

function saveLocalHabits(habits: HabitResponse[]): void {
  localStorage.setItem(LOCAL_HABITS_KEY, JSON.stringify(habits));
}

export const habitService = {
  async getHabits(): Promise<HabitResponse[]> {
    try {
      const res = await api.get<HabitResponse[]>('/habits');
      return res.data;
    } catch {
      return getLocalHabits();
    }
  },

  async getHabitById(id: number): Promise<HabitResponse | undefined> {
    try {
      const res = await api.get<HabitResponse>(`/habits/${id}`);
      return res.data;
    } catch {
      return getLocalHabits().find((h) => h.id === id);
    }
  },

  async createHabit(data: { name: string; description: string; category?: string }): Promise<HabitResponse> {
    try {
      const res = await api.post<HabitResponse>('/habits', data);
      return res.data;
    } catch {
      const habits = getLocalHabits();
      const newHabit: HabitResponse = {
        id: Date.now(),
        name: data.name,
        description: data.description,
        completed: false,
        streak: 0,
        longestStreak: 0,
        category: data.category || 'General',
      };
      saveLocalHabits([...habits, newHabit]);
      return newHabit;
    }
  },

  async updateHabit(
    id: number,
    data: { name: string; description: string; completed?: boolean; category?: string }
  ): Promise<HabitResponse> {
    try {
      const res = await api.put<HabitResponse>(`/habits/${id}`, data);
      return res.data;
    } catch {
      const habits = getLocalHabits();
      const idx = habits.findIndex((h) => h.id === id);
      if (idx > -1) {
        habits[idx] = {
          ...habits[idx],
          name: data.name,
          description: data.description,
          category: data.category || habits[idx].category,
        };
        saveLocalHabits(habits);
        return habits[idx];
      }
      throw new Error('Habit not found');
    }
  },

  async deleteHabit(id: number): Promise<void> {
    try {
      await api.delete(`/habits/${id}`);
    } catch {
      const habits = getLocalHabits().filter((h) => h.id !== id);
      saveLocalHabits(habits);
    }
  },

  async completeHabit(id: number): Promise<CompleteHabitResponse> {
    try {
      const res = await api.patch<CompleteHabitResponse>(`/habits/${id}/complete`);
      return res.data;
    } catch {
      const habits = getLocalHabits();
      const idx = habits.findIndex((h) => h.id === id);
      if (idx > -1) {
        const habit = habits[idx];
        const newCompleted = !habit.completed;
        const newStreak = newCompleted ? habit.streak + 1 : Math.max(0, habit.streak - 1);
        const newLongest = Math.max(habit.longestStreak, newStreak);
        habits[idx] = {
          ...habit,
          completed: newCompleted,
          streak: newStreak,
          longestStreak: newLongest,
          lastCompletedDate: newCompleted ? new Date().toISOString() : undefined,
        };
        saveLocalHabits(habits);
        return {
          id: habit.id,
          name: habit.name,
          completed: newCompleted,
          streak: newStreak,
          longestStreak: newLongest,
          lastCompletedDate: habits[idx].lastCompletedDate,
          message: newCompleted ? 'Habit completed today!' : 'Habit unchecked',
        };
      }
      throw new Error('Habit not found');
    }
  },

  async getCompletionHistory(): Promise<HabitCompletionResponse[]> {
    try {
      const res = await api.get<HabitCompletionResponse[]>('/habits/history');
      return res.data;
    } catch {
      const habits = getLocalHabits();
      return habits
        .filter((h) => h.completed)
        .map((h, index) => ({
          id: index + 1,
          habitId: h.id,
          habitName: h.name,
          completedDate: new Date().toISOString().split('T')[0],
        }));
    }
  },
};