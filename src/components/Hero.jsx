import React from 'react';
import { ArrowRight, Play } from 'lucide-react';

const Hero = ({ onGetStarted }) => {
  return (
    <section className="hero">
      <div className="container">
        <h1>Unleash the Power of Visual Learning</h1>
        <p>
          Transform your reading experience with interactive mind maps, actionable insights, 
          and spaced repetition flashcards for better retention.
        </p>
        <div style={{ display: 'flex', gap: '16px', justifyContent: 'center' }}>
          <button className="btn btn-primary" onClick={onGetStarted}>
            <Play size={16} />
            Get Started Free
          </button>
          <button className="btn btn-secondary">
            <ArrowRight size={16} />
            Watch Demo
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;