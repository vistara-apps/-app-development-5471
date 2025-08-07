import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, RotateCcw, Shuffle } from 'lucide-react';

const Flashcards = ({ flashcards, subscriptionPlan }) => {
  const [currentCard, setCurrentCard] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [shuffledCards, setShuffledCards] = useState([]);
  const [studyMode, setStudyMode] = useState(false);

  useEffect(() => {
    setShuffledCards([...flashcards]);
  }, [flashcards]);

  const nextCard = () => {
    setIsFlipped(false);
    setCurrentCard((prev) => (prev + 1) % shuffledCards.length);
  };

  const prevCard = () => {
    setIsFlipped(false);
    setCurrentCard((prev) => (prev - 1 + shuffledCards.length) % shuffledCards.length);
  };

  const shuffleCards = () => {
    const shuffled = [...flashcards].sort(() => Math.random() - 0.5);
    setShuffledCards(shuffled);
    setCurrentCard(0);
    setIsFlipped(false);
  };

  const resetProgress = () => {
    setCurrentCard(0);
    setIsFlipped(false);
    setStudyMode(false);
  };

  const limitedCards = subscriptionPlan === 'free' ? shuffledCards.slice(0, 2) : shuffledCards;
  const currentCardData = limitedCards[currentCard];

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <h3 className="text-2xl font-bold">Interactive Flashcards</h3>
        <div style={{ display: 'flex', gap: '8px' }}>
          <button className="btn btn-secondary" onClick={shuffleCards}>
            <Shuffle size={16} />
            Shuffle
          </button>
          <button className="btn btn-secondary" onClick={resetProgress}>
            <RotateCcw size={16} />
            Reset
          </button>
        </div>
      </div>

      {subscriptionPlan === 'free' && (
        <div className="card mb-4" style={{ background: '#fef3c7', border: '1px solid #fbbf24' }}>
          <p><strong>Free Plan:</strong> You can access {limitedCards.length} out of {flashcards.length} flashcards. Upgrade to Premium for unlimited flashcards and spaced repetition.</p>
        </div>
      )}

      <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '24px' }}>
        <div style={{ 
          display: 'flex', 
          alignItems: 'center', 
          gap: '16px',
          maxWidth: '800px',
          width: '100%'
        }}>
          <button 
            className="btn btn-secondary"
            onClick={prevCard}
            disabled={limitedCards.length <= 1}
          >
            <ChevronLeft size={20} />
          </button>

          <div style={{ flex: 1, textAlign: 'center' }}>
            {currentCardData && (
              <div 
                className={`flashcard ${isFlipped ? 'flipped' : ''}`}
                onClick={() => setIsFlipped(!isFlipped)}
              >
                <div style={{ fontSize: '18px', lineHeight: '1.6' }}>
                  {isFlipped ? (
                    <div>
                      <div style={{ marginBottom: '16px', fontSize: '16px', opacity: 0.8 }}>Answer:</div>
                      <div style={{ whiteSpace: 'pre-line' }}>{currentCardData.back}</div>
                    </div>
                  ) : (
                    <div>
                      <div style={{ marginBottom: '16px', fontSize: '16px', opacity: 0.8 }}>Question:</div>
                      <div>{currentCardData.front}</div>
                    </div>
                  )}
                </div>
              </div>
            )}
            
            <div style={{ marginTop: '16px', color: '#64748b' }}>
              Card {currentCard + 1} of {limitedCards.length}
              <div style={{ fontSize: '14px', marginTop: '4px' }}>
                Click card to {isFlipped ? 'show question' : 'reveal answer'}
              </div>
            </div>
          </div>

          <button 
            className="btn btn-secondary"
            onClick={nextCard}
            disabled={limitedCards.length <= 1}
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>

      {subscriptionPlan === 'premium' && (
        <div className="card" style={{ background: '#f0f9ff', border: '1px solid #0ea5e9' }}>
          <h4 className="font-semibold mb-2">Spaced Repetition (Premium)</h4>
          <p className="text-sm text-gray-600 mb-3">
            Our algorithm tracks your performance and schedules optimal review times for maximum retention.
          </p>
          <div style={{ display: 'flex', gap: '12px' }}>
            <button className="btn btn-primary">
              Start Spaced Review
            </button>
            <button className="btn btn-secondary">
              View Statistics
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Flashcards;