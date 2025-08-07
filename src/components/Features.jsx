import React from 'react';
import { Brain, Target, Layers, RefreshCw } from 'lucide-react';

const Features = () => {
  const features = [
    {
      icon: <Brain size={32} />,
      title: 'Visual Book Summaries',
      description: 'Intuitive mind maps that visually capture the core ideas, frameworks, and flow of non-fiction books.',
      value: 'Gain a clear, organized overview of a book\'s content in minutes.'
    },
    {
      icon: <Target size={32} />,
      title: 'Actionable Highlights',
      description: 'Extract and organize the most impactful tips, tactics, and frameworks from books for easy reference.',
      value: 'Easily access a book\'s most valuable insights to implement in your work and life.'
    },
    {
      icon: <Layers size={32} />,
      title: 'Interactive Flashcards',
      description: 'Customizable digital flashcards tied to a book\'s key concepts and definitions for active learning.',
      value: 'Reinforce a book\'s core ideas through interactive, spaced repetition flashcards.'
    },
    {
      icon: <RefreshCw size={32} />,
      title: 'Spaced Repetition',
      description: 'Algorithmically timed review of a book\'s essential ideas to strengthen long-term retention.',
      value: 'Never forget a book\'s key learnings with our scientifically-proven spaced repetition system.'
    }
  ];

  return (
    <section className="features-grid">
      <div className="container">
        <div className="text-center mb-8">
          <h2 className="text-4xl font-bold mb-4">Transform How You Learn</h2>
          <p className="text-xl text-gray-600">
            Powerful features designed to maximize your learning potential
          </p>
        </div>
        
        <div className="grid grid-2">
          {features.map((feature, index) => (
            <div key={index} className="card feature-card">
              <div className="feature-icon">
                {feature.icon}
              </div>
              <h3 className="text-2xl font-semibold mb-2">{feature.title}</h3>
              <p className="text-gray-600 mb-4">{feature.description}</p>
              <p className="font-semibold text-gray-700">{feature.value}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;