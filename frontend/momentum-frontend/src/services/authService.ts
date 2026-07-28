import { api, TOKEN_KEY, USER_KEY } from '../lib/api';

export interface LoginRequest {
  email: string;
  password?: string;
}

export interface LoginResponse {
  token: string;
}

export interface RegisterRequest {
  username: string;
  email: string;
  password?: string;
}

export interface UserResponse {
  id: number;
  username: string;
  email: string;
  createdAt?: string;
}

export const authService = {
  async login(request: LoginRequest): Promise<{ token: string; user: UserResponse }> {
    const res = await api.post<LoginResponse>('/auth/login', request);
    const token = res.data.token;
    localStorage.setItem(TOKEN_KEY, token);
    // Derive user from email or fetch profile
    const user: UserResponse = {
      id: 1,
      username: request.email.split('@')[0] || 'User',
      email: request.email,
      createdAt: new Date().toISOString(),
    };
    localStorage.setItem(USER_KEY, JSON.stringify(user));
    return { token, user };
  },

  async register(request: RegisterRequest): Promise<{ token: string; user: UserResponse }> {
    await api.post<UserResponse>('/users', request);
    // Auto login after register
    const loginRes = await this.login({ email: request.email, password: request.password });
    return loginRes;
  },

  logout(): void {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
  },

  getToken(): string | null {
    return localStorage.getItem(TOKEN_KEY);
  },

  getCurrentUser(): UserResponse | null {
    const data = localStorage.getItem(USER_KEY);
    if (!data) return null;
    try {
      return JSON.parse(data) as UserResponse;
    } catch {
      return null;
    }
  },

  isAuthenticated(): boolean {
    return !!this.getToken();
  },
};
