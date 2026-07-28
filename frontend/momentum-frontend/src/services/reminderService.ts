import { api } from '../lib/api';

export interface ReminderResponse {
  id: number;
  habitId?: number;
  habitName?: string;
  reminderTime?: string; // HH:mm:ss or HH:mm
  enabled: boolean;
  title?: string;
  days?: string[];
  channel?: 'PUSH' | 'EMAIL' | 'SMS';
  time?: string;
}

const LOCAL_REMINDERS_KEY = 'momentum_demo_reminders';

function getLocalReminders(): ReminderResponse[] {
  const saved = localStorage.getItem(LOCAL_REMINDERS_KEY);
  if (saved) {
    try {
      return JSON.parse(saved);
    } catch {
      // ignore
    }
  }
  const defaults: ReminderResponse[] = [
    {
      id: 1,
      habitId: 1,
      habitName: 'Workout 30 min',
      title: 'Morning Gym Session',
      reminderTime: '06:30 AM',
      enabled: true,
      days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
      channel: 'PUSH',
    },
    {
      id: 2,
      habitId: 2,
      habitName: 'Read 20 min',
      title: 'Night Reading Cue',
      reminderTime: '09:30 PM',
      enabled: true,
      days: ['Every day'],
      channel: 'PUSH',
    },
    {
      id: 3,
      habitId: 3,
      habitName: 'Meditate 10 min',
      title: 'Mindful Breathing',
      reminderTime: '07:15 AM',
      enabled: false,
      days: ['Sat', 'Sun'],
      channel: 'EMAIL',
    },
  ];
  localStorage.setItem(LOCAL_REMINDERS_KEY, JSON.stringify(defaults));
  return defaults;
}

function saveLocalReminders(reminders: ReminderResponse[]): void {
  localStorage.setItem(LOCAL_REMINDERS_KEY, JSON.stringify(reminders));
}

export const reminderService = {
  async getReminders(): Promise<ReminderResponse[]> {
    try {
      const res = await api.get<ReminderResponse[]>('/reminders');
      return res.data;
    } catch {
      return getLocalReminders();
    }
  },

  async createReminder(data: {
    habitId?: number;
    habitName?: string;
    title?: string;
    reminderTime?: string;
    time?: string;
    days?: string[];
    enabled?: boolean;
    channel?: 'PUSH' | 'EMAIL' | 'SMS';
  }): Promise<ReminderResponse> {
    const timeStr = data.time || data.reminderTime || '08:00 AM';
    try {
      const res = await api.post<ReminderResponse>('/reminders', {
        habitId: data.habitId || 1,
        reminderTime: timeStr,
      });
      return res.data;
    } catch {
      const reminders = getLocalReminders();
      const newRem: ReminderResponse = {
        id: Date.now(),
        habitId: data.habitId || 1,
        habitName: data.habitName || data.title || 'Habit Reminder',
        title: data.title || data.habitName || 'New Habit Cue',
        reminderTime: timeStr,
        enabled: data.enabled ?? true,
        days: data.days || ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
        channel: data.channel || 'PUSH',
      };
      saveLocalReminders([...reminders, newRem]);
      return newRem;
    }
  },

  async updateReminder(
    id: number,
    data: { reminderTime: string; enabled: boolean }
  ): Promise<ReminderResponse> {
    try {
      const res = await api.put<ReminderResponse>(`/reminders/${id}`, data);
      return res.data;
    } catch {
      const reminders = getLocalReminders();
      const idx = reminders.findIndex((r) => r.id === id);
      if (idx > -1) {
        reminders[idx] = {
          ...reminders[idx],
          reminderTime: data.reminderTime,
          enabled: data.enabled,
        };
        saveLocalReminders(reminders);
        return reminders[idx];
      }
      throw new Error('Reminder not found');
    }
  },

  async toggleReminder(id: number): Promise<ReminderResponse> {
    const reminders = getLocalReminders();
    const idx = reminders.findIndex((r) => r.id === id);
    if (idx > -1) {
      reminders[idx].enabled = !reminders[idx].enabled;
      saveLocalReminders(reminders);
      return reminders[idx];
    }
    throw new Error('Reminder not found');
  },

  async deleteReminder(id: number): Promise<void> {
    try {
      await api.delete(`/reminders/${id}`);
    } catch {
      const reminders = getLocalReminders().filter((r) => r.id !== id);
      saveLocalReminders(reminders);
    }
  },
};
