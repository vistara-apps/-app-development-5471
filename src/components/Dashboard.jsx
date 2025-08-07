import React, { useState } from 'react';
import { BookOpen, Plus, Brain, Target, Layers } from 'lucide-react';
import BookSummary from './BookSummary';

const Dashboard = ({ user, subscriptionPlan }) => {
  const [selectedBook, setSelectedBook] = useState(null);
  const [showCreateSummary, setShowCreateSummary] = useState(false);

  const recentSummaries = [
    {
      id: 1,
      title: 'Atomic Habits',
      author: 'James Clear',
      progress: 100,
      lastAccessed: '2 days ago'
    },
    {
      id: 2,
      title: 'The 7 Habits of Highly Effective People',
      author: 'Stephen Covey',
      progress: 75,
      lastAccessed: '1 week ago'
    },
    {
      id: 3,
      title: 'Deep Work',
      author: 'Cal Newport',
      progress: 50,
      lastAccessed: '2 weeks ago'
    }
  ];

  const stats = [
    {
      icon: <BookOpen size={24} />,
      title: 'Books Summarized',
      value: subscriptionPlan === 'premium' ? '47' : '3',
      limit: subscriptionPlan === 'premium' ? 'Unlimited' : '3/month'
    },
    {
      icon: <Brain size={24} />,
      title: 'Mind Maps Created',
      value: subscriptionPlan === 'premium' ? '47' : '3',
      limit: subscriptionPlan === 'premium' ? 'Advanced' : 'Basic'
    },
    {
      icon: <Layers size={24} />,
      title: 'Flashcards Studied',
      value: subscriptionPlan === 'premium' ? '1,247' : '89',
      limit: subscriptionPlan === 'premium' ? 'Unlimited' : 'Limited'
    }
  ];

  if (selectedBook) {
    return (
      <BookSummary 
        book={selectedBook} 
        subscriptionPlan={subscriptionPlan}
        onBack={() => setSelectedBook(null)}
      />
    );
  }

  if (showCreateSummary) {
    return (
      <BookSummary 
        subscriptionPlan={subscriptionPlan}
        onBack={() => setShowCreateSummary(false)}
      />
    );
  }

  return (
    <div style={{ padding: '40px 0', minHeight: '80vh' }}>
      <div className="container">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Welcome back, {user?.name || 'there'}!</h1>
          <p className="text-gray-600">
            You're on the <span className="font-semibold">{subscriptionPlan}</span> plan
            {subscriptionPlan === 'free' && (
              <span> - <a href="#" className="text-blue-600">Upgrade to Premium</a> for unlimited access</span>
            )}
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-3 mb-8">
          {stats.map((stat, index) => (
            <div key={index} className="card text-center">
              <div style={{ color: '#667eea', marginBottom: '8px' }}>
                {stat.icon}
              </div>
              <h3 className="text-2xl font-bold mb-1">{stat.value}</h3>
              <p className="font-semibold text-gray-700">{stat.title}</p>
              <p className="text-gray-500 text-sm">{stat.limit}</p>
            </div>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold mb-4">Quick Actions</h2>
          <div className="grid grid-2">
            <div 
              className="card"
              style={{ cursor: 'pointer', border: '2px dashed #667eea' }}
              onClick={() => setShowCreateSummary(true)}
            >
              <div className="text-center">
                <Plus size={48} style={{ color: '#667eea', margin: '0 auto 16px' }} />
                <h3 className="text-xl font-semibold mb-2">Create New Summary</h3>
                <p className="text-gray-600">Generate a mind map from a new book</p>
              </div>
            </div>
            
            <div className="card">
              <div className="text-center">
                <Target size={48} style={{ color: '#10b981', margin: '0 auto 16px' }} />
                <h3 className="text-xl font-semibold mb-2">Practice Flashcards</h3>
                <p className="text-gray-600">Review key concepts with spaced repetition</p>
              </div>
            </div>
          </div>
        </div>

        {/* Recent Summaries */}
        <div>
          <h2 className="text-2xl font-bold mb-4">Recent Summaries</h2>
          <div className="grid grid-2">
            {recentSummaries.map((book) => (
              <div 
                key={book.id} 
                className="card"
                style={{ cursor: 'pointer' }}
                onClick={() => setSelectedBook(book)}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
                  <div>
                    <h3 className="font-semibold text-lg">{book.title}</h3>
                    <p className="text-gray-600">by {book.author}</p>
                  </div>
                  <BookOpen size={24} style={{ color: '#667eea' }} />
                </div>
                
                <div className="mb-2">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                    <span className="text-sm text-gray-600">Progress</span>
                    <span className="text-sm font-semibold">{book.progress}%</span>
                  </div>
                  <div style={{ 
                    width: '100%', 
                    height: '6px', 
                    backgroundColor: '#e2e8f0', 
                    borderRadius: '3px',
                    overflow: 'hidden'
                  }}>
                    <div style={{ 
                      width: `${book.progress}%`, 
                      height: '100%', 
                      backgroundColor: '#667eea',
                      transition: 'width 0.3s ease'
                    }}></div>
                  </div>
                </div>
                
                <p className="text-sm text-gray-500">Last accessed {book.lastAccessed}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;