import React, { useState, useEffect } from 'react';
import { ArrowLeft, Brain, Shuffle, RotateCcw, BookOpen } from 'lucide-react';
import MindMap from './MindMap';
import Flashcards from './Flashcards';
import { generateBookSummary } from '../services/openaiService';

const BookSummary = ({ book, subscriptionPlan, onBack }) => {
  const [activeTab, setActiveTab] = useState('mindmap');
  const [searchQuery, setSearchQuery] = useState('');
  const [summaryData, setSummaryData] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleGenerateSummary = async () => {
    if (!searchQuery.trim()) return;
    
    setLoading(true);
    try {
      const data = await generateBookSummary(searchQuery, subscriptionPlan);
      setSummaryData(data);
    } catch (error) {
      console.error('Failed to generate summary:', error);
      // Fallback to demo data
      setSummaryData(getDemoSummary(searchQuery));
    }
    setLoading(false);
  };

  const getDemoSummary = (bookTitle) => ({
    title: bookTitle || 'Atomic Habits',
    author: 'James Clear',
    mindMap: {
      central: 'Atomic Habits',
      branches: [
        {
          title: 'The Four Laws',
          leaves: ['Make it Obvious', 'Make it Attractive', 'Make it Easy', 'Make it Satisfying']
        },
        {
          title: 'Habit Loop',
          leaves: ['Cue', 'Craving', 'Response', 'Reward']
        },
        {
          title: 'Identity Change',
          leaves: ['Who you want to become', 'Systems over goals', 'Prove identity with wins']
        },
        {
          title: 'Environment Design',
          leaves: ['Context is key', 'Prime the environment', 'Reduce friction']
        }
      ]
    },
    highlights: [
      'You do not rise to the level of your goals. You fall to the level of your systems.',
      'Habits are the compound interest of self-improvement.',
      'Every action is a vote for the type of person you wish to become.',
      'The most effective way to change your habits is to focus not on what you want to achieve, but on who you wish to become.'
    ],
    flashcards: [
      {
        id: 1,
        front: 'What are the Four Laws of Behavior Change?',
        back: '1. Make it Obvious\n2. Make it Attractive\n3. Make it Easy\n4. Make it Satisfying'
      },
      {
        id: 2,
        front: 'What is the difference between outcomes, processes, and identity?',
        back: 'Outcomes are what you get, processes are what you do, identity is what you believe about yourself. Focus on identity change for lasting habits.'
      },
      {
        id: 3,
        front: 'What is the 1% rule?',
        back: 'Small improvements compound over time. Getting 1% better each day leads to being 37x better after one year.'
      },
      {
        id: 4,
        front: 'How do you break a bad habit?',
        back: 'Invert the Four Laws: Make it Invisible, Make it Unattractive, Make it Difficult, Make it Unsatisfying'
      }
    ]
  });

  // Load demo data if book is provided
  useEffect(() => {
    if (book) {
      setSummaryData(getDemoSummary(book.title));
    }
  }, [book]);

  const tabs = [
    { id: 'mindmap', label: 'Mind Map', icon: <Brain size={16} /> },
    { id: 'highlights', label: 'Highlights', icon: <BookOpen size={16} /> },
    { id: 'flashcards', label: 'Flashcards', icon: <Shuffle size={16} /> }
  ];

  return (
    <div style={{ padding: '40px 0', minHeight: '80vh' }}>
      <div className="container">
        <div className="mb-6">
          <button 
            className="btn btn-secondary mb-4"
            onClick={onBack}
          >
            <ArrowLeft size={16} />
            Back to Dashboard
          </button>
          
          {!summaryData && (
            <div className="card">
              <h2 className="text-2xl font-bold mb-4">Create Book Summary</h2>
              <div style={{ display: 'flex', gap: '12px', marginBottom: '16px' }}>
                <input
                  type="text"
                  placeholder="Enter book title (e.g., 'Atomic Habits by James Clear')"
                  className="search-bar"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleGenerateSummary()}
                />
                <button 
                  className="btn btn-primary"
                  onClick={handleGenerateSummary}
                  disabled={loading || !searchQuery.trim()}
                >
                  {loading ? 'Generating...' : 'Generate Summary'}
                </button>
              </div>
              <p className="text-gray-600">
                {subscriptionPlan === 'free' 
                  ? 'You have 3 free summaries remaining this month.' 
                  : 'Unlimited summaries available with your Premium plan.'
                }
              </p>
            </div>
          )}
        </div>

        {loading && (
          <div className="loading">
            <RotateCcw size={24} className="animate-spin" style={{ marginRight: '8px' }} />
            Generating your book summary...
          </div>
        )}

        {summaryData && (
          <>
            <div className="card mb-6">
              <h1 className="text-3xl font-bold mb-2">{summaryData.title}</h1>
              <p className="text-xl text-gray-600 mb-4">by {summaryData.author}</p>
              
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    className={`btn ${activeTab === tab.id ? 'btn-primary' : 'btn-secondary'}`}
                    onClick={() => setActiveTab(tab.id)}
                  >
                    {tab.icon}
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="card">
              {activeTab === 'mindmap' && (
                <MindMap data={summaryData.mindMap} subscriptionPlan={subscriptionPlan} />
              )}
              
              {activeTab === 'highlights' && (
                <div>
                  <h3 className="text-2xl font-bold mb-4">Key Highlights</h3>
                  <div className="grid grid-1" style={{ gap: '16px' }}>
                    {summaryData.highlights.map((highlight, index) => (
                      <div key={index} className="card" style={{ background: '#fef3c7', border: '1px solid #fbbf24' }}>
                        <p style={{ fontStyle: 'italic', fontSize: '18px', lineHeight: '1.6' }}>
                          "{highlight}"
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              
              {activeTab === 'flashcards' && (
                <Flashcards 
                  flashcards={summaryData.flashcards} 
                  subscriptionPlan={subscriptionPlan}
                />
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default BookSummary;