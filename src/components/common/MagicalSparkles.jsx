import React, { useEffect, useState } from 'react';

const MagicalSparkles = () => {
  const [sparkles, setSparkles] = useState([]);

  useEffect(() => {
    const createSparkle = () => {
      const sparkle = {
        id: Math.random(),
        size: Math.random() * 4 + 2,
        left: Math.random() * 100,
        top: Math.random() * 100,
      };
      setSparkles(current => [...current, sparkle]);
      setTimeout(() => {
        setSparkles(current => current.filter(s => s.id !== sparkle.id));
      }, 2000);
    };

    const interval = setInterval(createSparkle, 300);
    return () => clearInterval(interval);
  }, []);

  return (
    <>
      {sparkles.map(sparkle => (
        <div
          key={sparkle.id}
          className="magical-sparkle"
          style={{
            width: `${sparkle.size}px`,
            height: `${sparkle.size}px`,
            left: `${sparkle.left}%`,
            top: `${sparkle.top}%`,
          }}
        />
      ))}
    </>
  );
};

export default MagicalSparkles;
