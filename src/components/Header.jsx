import React from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { Brain, BookOpen, Zap, User } from 'lucide-react';

const Header = ({ currentView, setCurrentView, user, onLogin }) => {
  const handleLogin = () => {
    // Simulate user login
    onLogin({
      id: 1,
      name: 'Demo User',
      email: 'demo@bookmind.com',
      subscription_plan: 'free'
    });
  };

  return (
    <header className="header">
      <div className="container">
        <div className="header-content">
          <div 
            className="logo" 
            onClick={() => setCurrentView('home')}
            style={{ cursor: 'pointer' }}
          >
            <Brain size={24} style={{ display: 'inline', marginRight: '8px' }} />
            BookMind
          </div>
          
          <nav className="nav">
            <a 
              href="#" 
              onClick={(e) => { e.preventDefault(); setCurrentView('home'); }}
            >
              Home
            </a>
            <a 
              href="#" 
              onClick={(e) => { e.preventDefault(); setCurrentView('features'); }}
            >
              Features
            </a>
            <a 
              href="#" 
              onClick={(e) => { e.preventDefault(); setCurrentView('subscription'); }}
            >
              Pricing
            </a>
            
            {user ? (
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                <a 
                  href="#" 
                  onClick={(e) => { e.preventDefault(); setCurrentView('dashboard'); }}
                >
                  Dashboard
                </a>
                <ConnectButton />
              </div>
            ) : (
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                <button className="btn btn-secondary" onClick={handleLogin}>
                  <User size={16} />
                  Demo Login
                </button>
                <ConnectButton />
              </div>
            )}
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;