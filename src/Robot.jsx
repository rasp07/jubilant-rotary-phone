import { useState, useEffect } from 'react';
import './Robot.css';

function Robot() {
  const [position, setPosition] = useState(0);
  const [direction, setDirection] = useState(1); // 1 for right, -1 for left
  const [isJumping, setIsJumping] = useState(false);

  useEffect(() => {
    console.log('[Robot] Initialized at position:', position);

    // Lazy walking animation - moves every 100ms
    const walkInterval = setInterval(() => {
      setPosition(prev => {
        const newPos = prev + (direction * 2); // Move 2px at a time for lazy walk
        const maxPos = window.innerWidth - 60; // 60px is robot width

        // Bounce off edges
        if (newPos >= maxPos) {
          console.log('[Robot] Hit right edge, turning around');
          setDirection(-1);
          return maxPos;
        } else if (newPos <= 0) {
          console.log('[Robot] Hit left edge, turning around');
          setDirection(1);
          return 0;
        }

        return newPos;
      });
    }, 100); // Update every 100ms for lazy movement

    return () => clearInterval(walkInterval);
  }, [direction]);

  const handleMouseEnter = () => {
    console.log('[Robot] Mouse entered - JUMP!');
    setIsJumping(true);
  };

  const handleMouseLeave = () => {
    console.log('[Robot] Mouse left - landing');
    setIsJumping(false);
  };

  return (
    <div
      className={`robot ${isJumping ? 'jumping' : ''} ${direction === 1 ? 'facing-right' : 'facing-left'}`}
      style={{ left: `${position}px` }}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      role="img"
      aria-label="Walking robot"
    >
      <div className="robot-body">
        <div className="robot-head">
          <div className="robot-antenna"></div>
          <div className="robot-eye robot-eye-left"></div>
          <div className="robot-eye robot-eye-right"></div>
        </div>
        <div className="robot-torso">
          <div className="robot-panel"></div>
        </div>
        <div className="robot-legs">
          <div className="robot-leg robot-leg-left"></div>
          <div className="robot-leg robot-leg-right"></div>
        </div>
      </div>
    </div>
  );
}

export default Robot;
