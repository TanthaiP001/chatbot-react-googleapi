import React from 'react';
import './AnimatedTitle.css';

const AnimatedTitle = () => {
  return (
    <div className="animated-title">
      <div className="cyber-title">
        <span className="cyber-glitch" data-text="V">V</span>
        <span className="agent-text">AGENT</span>
      </div>
      <div className="subtitle">
        <span className="cyber-line">/ / / MYSTICAL AI ASSISTANT / / /</span>
      </div>
    </div>
  );
};

export default AnimatedTitle;
