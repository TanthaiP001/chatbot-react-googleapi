import React from 'react';

const MagicPortal = () => {
  return (
    <div className="magic-portal">
      <div className="portal-container">
        {/* Magic Circle Base */}
        <svg className="magic-circle" viewBox="0 0 100 100">
          <circle className="circle-outer" cx="50" cy="50" r="45" />
          <circle className="circle-inner" cx="50" cy="50" r="35" />
          
          {/* Magical Symbols */}
          <path className="magic-symbol" d="M50 5 L55 15 L45 15 Z" />
          <path className="magic-symbol" d="M95 50 L85 55 L85 45 Z" />
          <path className="magic-symbol" d="M50 95 L45 85 L55 85 Z" />
          <path className="magic-symbol" d="M5 50 L15 45 L15 55 Z" />
          
          {/* Runic Circle */}
          <circle className="runic-circle" cx="50" cy="50" r="40" />
          
          {/* Energy Lines */}
          <line className="energy-line" x1="50" y1="15" x2="50" y2="85" />
          <line className="energy-line" x1="15" y1="50" x2="85" y2="50" />
        </svg>

        {/* Glowing Orb */}
        <div className="magic-orb"></div>

        {/* Particles */}
        <div className="particles">
          {[...Array(12)].map((_, i) => (
            <div key={i} className="particle" style={{
              '--delay': `${i * 0.1}s`,
              '--angle': `${i * 30}deg`
            }}></div>
          ))}
        </div>

        {/* Energy Waves */}
        <div className="energy-waves">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="wave" style={{ '--delay': `${i * 0.3}s` }}></div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MagicPortal;
