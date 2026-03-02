import React, { useState, FormEvent } from 'react';
import { useAuth } from './AuthContext';

export const LoginScreen: React.FC = () => {
  const { loginWithEmail, signupWithEmail, loginWithGoogle, loading, error } = useAuth();
  const [mode, setMode] = useState<'login' | 'signup'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!email || !password) return;

    if (mode === 'login') {
      await loginWithEmail(email, password);
    } else {
      await signupWithEmail(email, password);
    }
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'radial-gradient(circle at top left, #1db95422, #000000)',
        color: '#fff',
        fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, sans-serif',
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: 420,
          background: '#121212',
          padding: '32px 28px',
          borderRadius: 16,
          boxShadow: '0 24px 60px rgba(0,0,0,0.6)',
          border: '1px solid rgba(255,255,255,0.06)',
        }}
      >
        <h1
          style={{
            fontSize: 26,
            marginBottom: 8,
          }}
        >
          {mode === 'login' ? 'Welcome back' : 'Create your account'}
        </h1>
        <p style={{ marginBottom: 24, color: '#b3b3b3', fontSize: 14 }}>
          {mode === 'login'
            ? 'Sign in to continue listening to your playlists.'
            : 'Sign up to start building your own library.'}
        </p>

        {error && (
          <div
            style={{
              marginBottom: 16,
              padding: '8px 10px',
              borderRadius: 8,
              background: 'rgba(255,0,0,0.08)',
              color: '#ff6b6b',
              fontSize: 13,
            }}
          >
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <label style={{ fontSize: 13, color: '#b3b3b3' }}>
            Email
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              style={{
                width: '100%',
                marginTop: 4,
                padding: '10px 12px',
                borderRadius: 8,
                border: '1px solid #333',
                background: '#181818',
                color: '#fff',
                fontSize: 14,
              }}
            />
          </label>

          <label style={{ fontSize: 13, color: '#b3b3b3' }}>
            Password
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              style={{
                width: '100%',
                marginTop: 4,
                padding: '10px 12px',
                borderRadius: 8,
                border: '1px solid #333',
                background: '#181818',
                color: '#fff',
                fontSize: 14,
              }}
            />
          </label>

          <button
            type="submit"
            disabled={loading}
            style={{
              marginTop: 8,
              padding: '10px 14px',
              borderRadius: 999,
              border: 'none',
              cursor: 'pointer',
              fontWeight: 600,
              letterSpacing: 0.4,
              textTransform: 'uppercase',
              fontSize: 13,
              background: 'linear-gradient(135deg, #1db954, #1ed760)',
              color: '#000',
              opacity: loading ? 0.7 : 1,
            }}
          >
            {loading ? 'Please wait…' : mode === 'login' ? 'Log in' : 'Sign up'}
          </button>
        </form>

        <button
          type="button"
          onClick={() => loginWithGoogle()}
          disabled={loading}
          style={{
            marginTop: 12,
            width: '100%',
            padding: '10px 14px',
            borderRadius: 999,
            border: '1px solid #333',
            background: '#000',
            color: '#fff',
            cursor: 'pointer',
            fontSize: 13,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 8,
          }}
        >
          <span
            style={{
              width: 18,
              height: 18,
              borderRadius: '50%',
              background:
                'conic-gradient(from 120deg, #ea4335, #fbbc05, #34a853, #4285f4, #ea4335)',
            }}
          />
          <span>Continue with Google</span>
        </button>

        <button
          type="button"
          onClick={() => setMode(mode === 'login' ? 'signup' : 'login')}
          style={{
            marginTop: 16,
            width: '100%',
            border: 'none',
            background: 'transparent',
            color: '#b3b3b3',
            fontSize: 13,
            textDecoration: 'underline',
            cursor: 'pointer',
          }}
        >
          {mode === 'login' ? "Don't have an account? Sign up" : 'Already have an account? Log in'}
        </button>
      </div>
    </div>
  );
};

