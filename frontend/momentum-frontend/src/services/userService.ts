import { api } from '../lib/api';
import { authService, type UserResponse } from './authService';

export const userService = {
  async getUsers(): Promise<UserResponse[]> {
    try {
      const res = await api.get<UserResponse[]>('/users');
      return res.data;
    } catch {
      return [
        { id: 1, username: 'Aryan', email: 'aryan@momentum.app', createdAt: '2026-01-01' },
      ];
    }
  },

  async getUserById(id: number): Promise<UserResponse> {
    try {
      const res = await api.get<UserResponse>(`/users/${id}`);
      return res.data;
    } catch {
      return (
        authService.getCurrentUser() || {
          id: 1,
          username: 'Aryan',
          email: 'aryan@momentum.app',
          createdAt: '2026-01-01',
        }
      );
    }
  },

  async updateUser(id: number, data: Partial<UserResponse>): Promise<UserResponse> {
    try {
      const res = await api.put<UserResponse>(`/users/${id}`, data);
      return res.data;
    } catch {
      const current = authService.getCurrentUser() || {
        id: 1,
        username: 'Aryan',
        email: 'aryan@momentum.app',
      };
      const updated = { ...current, ...data };
      localStorage.setItem('momentum_user', JSON.stringify(updated));
      return updated;
    }
  },

  async deleteUser(id: number): Promise<void> {
    try {
      await api.delete(`/users/${id}`);
    } catch {
      // Ignore offline error
    }
  },
};
