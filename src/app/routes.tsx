import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from '../features/auth/AuthContext';
import { LoginScreen } from '../features/auth/LoginScreen';

const LoadingScreen: React.FC = () => (
  <div
    style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: '#000',
      color: '#fff',
    }}
  >
    <span>Loading…</span>
  </div>
);

const MainAppScreen: React.FC = () => {
  // Placeholder – here you would render your existing Spotify UI.
  return (
    <div style={{ minHeight: '100vh', background: '#000', color: '#fff' }}>
      <h1 style={{ padding: 24 }}>Spotify Clone</h1>
      {/* Mount your player / library / playlists features here */}
    </div>
  );
};

const ProtectedRoute: React.FC<{ children: React.ReactElement }> = ({ children }) => {
  const { user, loading } = useAuth();

  if (loading) return <LoadingScreen />;
  if (!user) return <Navigate to="/login" replace />;

  return children;
};

export const AppRoutes: React.FC = () => (
  <Routes>
    <Route path="/login" element={<LoginScreen />} />
    <Route
      path="/*"
      element={
        <ProtectedRoute>
          <MainAppScreen />
        </ProtectedRoute>
      }
    />
  </Routes>
);

