import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import {
  type User,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signInWithPopup,
  signOut,
} from 'firebase/auth';
import { auth, googleProvider } from '../../services/firebaseClient';

type AuthContextValue = {
  user: User | null;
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
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      setUser(firebaseUser);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const loginWithEmail = async (email: string, password: string) => {
    setError(null);
    await signInWithEmailAndPassword(auth, email, password).catch((err) => {
      setError(err.message);
      throw err;
    });
  };

  const signupWithEmail = async (email: string, password: string) => {
    setError(null);
    await createUserWithEmailAndPassword(auth, email, password).catch((err) => {
      setError(err.message);
      throw err;
    });
  };

  const loginWithGoogle = async () => {
    setError(null);
    await signInWithPopup(auth, googleProvider).catch((err) => {
      setError(err.message);
      throw err;
    });
  };

  const logout = async () => {
    setError(null);
    await signOut(auth).catch((err) => {
      setError(err.message);
      throw err;
    });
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

