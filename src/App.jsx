import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Features from './components/Features';
import BookSummary from './components/BookSummary';
import Subscription from './components/Subscription';
import Dashboard from './components/Dashboard';

function App() {
  const [currentView, setCurrentView] = useState('home');
  const [user, setUser] = useState(null);
  const [subscriptionPlan, setSubscriptionPlan] = useState('free');

  const handleLogin = (userData) => {
    setUser(userData);
    setCurrentView('dashboard');
  };

  const handleSubscribe = (plan) => {
    setSubscriptionPlan(plan);
    setCurrentView('dashboard');
  };

  const renderCurrentView = () => {
    switch (currentView) {
      case 'features':
        return <Features />;
      case 'subscription':
        return <Subscription onSubscribe={handleSubscribe} />;
      case 'dashboard':
        return <Dashboard user={user} subscriptionPlan={subscriptionPlan} />;
      case 'book-summary':
        return <BookSummary subscriptionPlan={subscriptionPlan} />;
      default:
        return (
          <>
            <Hero onGetStarted={() => setCurrentView('dashboard')} />
            <Features />
            <Subscription onSubscribe={handleSubscribe} />
          </>
        );
    }
  };

  return (
    <div className="app">
      <Header 
        currentView={currentView}
        setCurrentView={setCurrentView}
        user={user}
        onLogin={handleLogin}
      />
      {renderCurrentView()}
    </div>
  );
}

export default App;