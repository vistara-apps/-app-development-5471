import React from 'react';
import { Check, Star } from 'lucide-react';
import { usePaymentContext } from '../hooks/usePaymentContext';

const Subscription = ({ onSubscribe }) => {
  const { createSession } = usePaymentContext();

  const handlePremiumUpgrade = async () => {
    try {
      await createSession();
      onSubscribe('premium');
    } catch (error) {
      console.error('Payment failed:', error);
      // For demo purposes, still allow access
      onSubscribe('premium');
    }
  };

  const plans = [
    {
      name: 'Free',
      price: '$0',
      period: 'forever',
      description: 'Perfect for trying out BookMind',
      features: [
        '3 book summaries per month',
        'Basic mind maps',
        'Limited flashcards',
        'Community support'
      ],
      buttonText: 'Get Started',
      buttonClass: 'btn-secondary',
      onSelect: () => onSubscribe('free')
    },
    {
      name: 'Premium',
      price: '$12',
      period: 'month',
      description: 'Unlock the full power of visual learning',
      features: [
        'Unlimited book summaries',
        'Advanced interactive mind maps',
        'Unlimited flashcards',
        'Spaced repetition algorithm',
        'Export to PDF',
        'Priority support',
        'Early access to new features'
      ],
      buttonText: 'Upgrade to Premium',
      buttonClass: 'btn-premium',
      popular: true,
      onSelect: handlePremiumUpgrade
    }
  ];

  return (
    <section style={{ padding: '80px 0' }}>
      <div className="container">
        <div className="text-center mb-8">
          <h2 className="text-4xl font-bold mb-4">Choose Your Learning Journey</h2>
          <p className="text-xl text-gray-600">
            Start free and upgrade when you're ready for more
          </p>
        </div>
        
        <div className="grid grid-2">
          {plans.map((plan, index) => (
            <div 
              key={index} 
              className={`subscription-tier ${plan.popular ? 'premium' : ''}`}
            >
              {plan.popular && (
                <div className="premium-badge">
                  <Star size={14} style={{ display: 'inline', marginRight: '4px' }} />
                  Most Popular
                </div>
              )}
              
              <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
              <div className="mb-4">
                <span className="text-4xl font-bold">{plan.price}</span>
                <span className="text-gray-500">/{plan.period}</span>
              </div>
              <p className="text-gray-600 mb-6">{plan.description}</p>
              
              <ul className="mb-8" style={{ textAlign: 'left' }}>
                {plan.features.map((feature, idx) => (
                  <li key={idx} style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                    <Check size={16} style={{ color: '#10b981' }} />
                    {feature}
                  </li>
                ))}
              </ul>
              
              <button 
                className={`btn ${plan.buttonClass}`}
                onClick={plan.onSelect}
                style={{ width: '100%' }}
              >
                {plan.buttonText}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Subscription;