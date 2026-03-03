import React, { createContext, useContext, useMemo, useState, type ReactNode } from 'react';

type AuthContextValue = {
  user: null;
  loading: boolean;
  error: string | null;
  loginWithEmail: (email: string, password: string) => Promise<void>;
  signupWithEmail: (email: string, password: string) => Promise<void>;
  loginWithGoogle: () => Promise<void>;
  logout: () => Promise<void>;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

type AuthProviderProps = {
  children: ReactNode;
};

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user] = useState<null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loginWithEmail = async (email: string, password: string) => {
    void email;
    void password;
    setError('Authentication is disabled in this build.');
  };

  const signupWithEmail = async (email: string, password: string) => {
    void email;
    void password;
    setError('Authentication is disabled in this build.');
  };

  const loginWithGoogle = async () => {
    setError('Authentication is disabled in this build.');
  };

  const logout = async () => {
    setError(null);
  };

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      loading,
      error,
      loginWithEmail,
      signupWithEmail,
      loginWithGoogle,
      logout,
    }),
    [user, loading, error],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return ctx;
}

