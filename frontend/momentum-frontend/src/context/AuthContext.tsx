import React, { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import { authService } from '../services/authService';
import type { LoginRequest, RegisterRequest, UserResponse } from '../services/authService';
import { TOKEN_KEY } from '../lib/api';

interface AuthContextType {
  user: UserResponse | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
  login: (request: LoginRequest) => Promise<void>;
  register: (request: RegisterRequest) => Promise<void>;
  logout: () => void;
  clearError: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserResponse | null>(() => authService.getCurrentUser());
  const [token, setToken] = useState<string | null>(() => authService.getToken());
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Check initial token and user from localStorage
    const currentToken = localStorage.getItem(TOKEN_KEY);
    const currentUser = authService.getCurrentUser();
    if (currentToken && currentUser) {
      setToken(currentToken);
      setUser(currentUser);
    } else {
      setToken(null);
      setUser(null);
    }
    setIsLoading(false);
  }, []);

  const login = async (request: LoginRequest) => {
    setIsLoading(true);
    setError(null);
    try {
      localStorage.removeItem('momentum_has_logged_out');
      const { token: newToken, user: newUser } = await authService.login(request);
      setToken(newToken);
      setUser(newUser);
    } catch (err: any) {
      const msg =
        err?.response?.data?.message ||
        err?.response?.data?.error ||
        (typeof err?.response?.data === 'string' ? err.response.data : null) ||
        (!err?.response ? 'Cannot connect to backend server (CORS or server offline). Please restart Spring Boot.' : 'Login failed. Please verify your credentials.');
      setError(msg);
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  const register = async (request: RegisterRequest) => {
    setIsLoading(true);
    setError(null);
    try {
      localStorage.removeItem('momentum_has_logged_out');
      const { token: newToken, user: newUser } = await authService.register(request);
      setToken(newToken);
      setUser(newUser);
    } catch (err: any) {
      const msg =
        err?.response?.data?.message ||
        err?.response?.data?.error ||
        (typeof err?.response?.data === 'string' ? err.response.data : null) ||
        (!err?.response ? 'Cannot connect to backend server (CORS or server offline). Please restart Spring Boot.' : 'Registration failed. Please try again.');
      setError(msg);
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    authService.logout();
    localStorage.setItem('momentum_has_logged_out', 'true');
    setToken(null);
    setUser(null);
  };

  const clearError = () => setError(null);

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isAuthenticated: !!token && !!user,
        isLoading,
        error,
        login,
        register,
        logout,
        clearError,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
