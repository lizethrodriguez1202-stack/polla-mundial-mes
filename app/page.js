'use client';

import { useEffect, useState } from 'react';
import LoginScreen from './components/LoginScreen';
import AppShell from './components/AppShell';

export default function HomePage() {
  const [userName, setUserName] = useState(null);
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    const saved = localStorage.getItem('polla_mes_username');
    if (saved) setUserName(saved);
    setChecking(false);
  }, []);

  function handleLogin(name) {
    localStorage.setItem('polla_mes_username', name);
    setUserName(name);
  }

  function handleLogout() {
    localStorage.removeItem('polla_mes_username');
    setUserName(null);
  }

  if (checking) return null;

  if (!userName) {
    return <LoginScreen onLogin={handleLogin} />;
  }

  return <AppShell userName={userName} onLogout={handleLogout} />;
}
