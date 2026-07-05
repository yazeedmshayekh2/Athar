import { createContext, useContext, useState, useCallback, type ReactNode } from 'react';
import type { StudentAccount } from '../types';
import { getSessionUser, setSession, clearSession, updateUser } from './storage';

interface AuthContextType {
  user: StudentAccount | null;
  login: (user: StudentAccount) => void;
  logout: () => void;
  refreshUser: () => void;
  setUser: (user: StudentAccount) => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUserState] = useState<StudentAccount | null>(() => getSessionUser());

  const login = useCallback((account: StudentAccount) => {
    setSession(account.id);
    setUserState(account);
  }, []);

  const logout = useCallback(() => {
    clearSession();
    setUserState(null);
  }, []);

  const refreshUser = useCallback(() => {
    const session = getSessionUser();
    setUserState(session);
  }, []);

  const setUser = useCallback((account: StudentAccount) => {
    updateUser(account);
    setUserState(account);
  }, []);

  return (
    <AuthContext.Provider value={{ user, login, logout, refreshUser, setUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
