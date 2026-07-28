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

const DEMO_USER: UserResponse = {
  id: 1,
  username: 'Aryan',
  email: 'aryan@momentum.app',
  createdAt: '2026-01-01T00:00:00Z',
};

const DEMO_TOKEN = 'demo-jwt-token-momentum-2026';

export const authService = {
  async login(request: LoginRequest): Promise<{ token: string; user: UserResponse }> {
    try {
      const res = await api.post<LoginResponse>('/auth/login', request);
      const token = res.data.token;
      localStorage.setItem(TOKEN_KEY, token);
      // Derive user from email or fetch profile
      const user: UserResponse = {
        id: 1,
        username: request.email.split('@')[0] || 'Aryan',
        email: request.email,
        createdAt: new Date().toISOString(),
      };
      localStorage.setItem(USER_KEY, JSON.stringify(user));
      return { token, user };
    } catch (error) {
      console.warn('Backend /auth/login unreachable or failed. Falling back to demo auth.', error);
      localStorage.setItem(TOKEN_KEY, DEMO_TOKEN);
      const user: UserResponse = {
        id: 1,
        username: request.email ? request.email.split('@')[0] : DEMO_USER.username,
        email: request.email || DEMO_USER.email,
        createdAt: new Date().toISOString(),
      };
      localStorage.setItem(USER_KEY, JSON.stringify(user));
      return { token: DEMO_TOKEN, user };
    }
  },

  async register(request: RegisterRequest): Promise<{ token: string; user: UserResponse }> {
    try {
      await api.post<UserResponse>('/users', request);
      // Auto login after register
      const loginRes = await this.login({ email: request.email, password: request.password });
      return loginRes;
    } catch (error) {
      console.warn('Backend /users unreachable or failed. Falling back to demo register.', error);
      const user: UserResponse = {
        id: 1,
        username: request.username,
        email: request.email,
        createdAt: new Date().toISOString(),
      };
      localStorage.setItem(TOKEN_KEY, DEMO_TOKEN);
      localStorage.setItem(USER_KEY, JSON.stringify(user));
      return { token: DEMO_TOKEN, user };
    }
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
