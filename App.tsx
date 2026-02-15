
import React, { useState, useEffect } from 'react';
import { SplashScreen } from './components/SplashScreen';
import { Login } from './components/Auth/Login';
import { Register } from './components/Auth/Register';
import { Dashboard } from './components/Dashboard/Dashboard';
import { User, Transaction } from './types';

const App: React.FC = () => {
  const [showSplash, setShowSplash] = useState(true);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [view, setView] = useState<'login' | 'register' | 'dashboard'>('login');
  const [transactions, setTransactions] = useState<Transaction[]>([]);

  useEffect(() => {
    const timer = setTimeout(() => setShowSplash(false), 4000);
    return () => clearTimeout(timer);
  }, []);

  const handleLogin = (user: User) => {
    setCurrentUser(user);
    setView('dashboard');
  };

  const handleRegister = (user: User) => {
    setCurrentUser(user);
    setView('dashboard');
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setView('login');
  };

  if (showSplash) {
    return <SplashScreen />;
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-start overflow-x-hidden">
      <div className="w-full max-w-md min-h-screen bg-white shadow-xl relative flex flex-col">
        {view === 'login' && (
          <Login onLogin={handleLogin} onSwitchToRegister={() => setView('register')} />
        )}
        {view === 'register' && (
          <Register onRegister={handleRegister} onSwitchToLogin={() => setView('login')} />
        )}
        {view === 'dashboard' && currentUser && (
          <Dashboard 
            user={currentUser} 
            setUser={setCurrentUser}
            onLogout={handleLogout} 
            transactions={transactions}
            setTransactions={setTransactions}
          />
        )}
      </div>
    </div>
  );
};

export default App;
