import { createContext, useState, useEffect, ReactNode } from 'react';
import { User, UserRole, AuthContextType } from '@/types';

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  // Initialize from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem('authUser');
    if (stored) {
      try {
        setUser(JSON.parse(stored));
      } catch (e) {
        console.error('Failed to parse stored user:', e);
      }
    }
  }, []);

  const login = (email: string, password: string, role: UserRole) => {
    // Mock authentication - in real app, this would call an API
    if (email && password && password.length >= 6) {
      const newUser: User = {
        id: `user_${Date.now()}`,
        name: email.split('@')[0],
        email,
        role,
        department: role === 'faculty' ? 'Engineering' : undefined,
      };
      setUser(newUser);
      localStorage.setItem('authUser', JSON.stringify(newUser));
    }
  };

  const signup = (name: string, email: string, password: string, role: UserRole) => {
    // Mock signup - in real app, this would call an API
    if (name && email && password && password.length >= 6) {
      const newUser: User = {
        id: `user_${Date.now()}`,
        name,
        email,
        role,
        department: role === 'faculty' ? 'Engineering' : undefined,
      };
      setUser(newUser);
      localStorage.setItem('authUser', JSON.stringify(newUser));
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('authUser');
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextType {
  const context = window.__authContext as AuthContextType | undefined;
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
}
