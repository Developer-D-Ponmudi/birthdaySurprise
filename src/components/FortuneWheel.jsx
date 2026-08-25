import React, { useState } from 'react';
import { motion } from 'framer-motion';

const FortuneWheel = ({ onComplete }) => {
  const [spinning, setSpinning] = useState(false);
  const [result, setResult] = useState(null);
  const [rotation, setRotation] = useState(0);

  const categories = [
    "SUCCESS",
    "ADVENTURE",
    "HAPPINESS",
    "GROWTH",
    "DREAMS",
    "MEMORIES",
    "SURPRISE"
  ];

  const spinWheel = () => {
    if (spinning) return;
    setSpinning(true);
    setResult(null);

    // Random number of spins (5 to 10) + random angle
    const spins = Math.floor(Math.random() * 5) + 5;
    const randomCategoryIndex = Math.floor(Math.random() * categories.length);
    const segmentAngle = 360 / categories.length;
    
    // Calculate final rotation to land on the center of the selected segment
    // Offset by 90 degrees if pointer is at top, depending on rendering
    const targetAngle = spins * 360 + (categories.length - randomCategoryIndex) * segmentAngle;
    
    setRotation(targetAngle);

    setTimeout(() => {
      setSpinning(false);
      setResult(categories[randomCategoryIndex]);
    }, 5000); // 5 seconds spin duration
  };

  return (
    <div className="section-full container" style={{ justifyContent: 'center', overflow: 'hidden' }}>
      <div className="text-center" style={{ marginBottom: '2rem' }}>
        <h2 className="text-gold" style={{ fontSize: '2rem', marginBottom: '1rem' }}>WHAT ELSE?</h2>
        <p style={{ color: 'var(--text-secondary)' }}>Let fate decide one more thing...</p>
      </div>

      <div style={{ position: 'relative', width: '300px', height: '300px', margin: '0 auto 3rem auto' }}>
        {/* Pointer */}
        <div style={{
          position: 'absolute',
          top: '-15px',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '0',
          height: '0',
          borderLeft: '15px solid transparent',
          borderRight: '15px solid transparent',
          borderTop: '25px solid var(--accent-pink)',
          zIndex: 10,
          filter: 'drop-shadow(0 0 10px rgba(247,37,133,0.5))'
        }} />

        {/* Wheel */}
        <motion.div
          animate={{ rotate: rotation }}
          transition={{ duration: 5, ease: [0.2, 0.8, 0.2, 1] }}
          style={{
            width: '100%',
            height: '100%',
            borderRadius: '50%',
            border: '2px solid var(--glass-border)',
            position: 'relative',
            overflow: 'hidden',
            boxShadow: '0 0 30px rgba(157, 78, 221, 0.2)',
            background: 'var(--glass-bg)'
          }}
        >
          {categories.map((cat, i) => {
            const angle = (360 / categories.length) * i;
            return (
              <div
                key={i}
                style={{
                  position: 'absolute',
                  top: '0',
                  left: '50%',
                  width: '50%',
                  height: '50%',
                  transformOrigin: 'bottom left',
                  transform: `rotate(${angle}deg) skewY(${90 - 360 / categories.length}deg)`,
                  border: '1px solid rgba(255,255,255,0.05)',
                  background: i % 2 === 0 ? 'rgba(157, 78, 221, 0.1)' : 'rgba(247, 37, 133, 0.1)'
                }}
              />
            );
          })}
          {categories.map((cat, i) => {
            const angle = (360 / categories.length) * i + (360 / categories.length) / 2;
            return (
              <div
                key={`text-${i}`}
                style={{
                  position: 'absolute',
                  top: '10%',
                  left: '50%',
                  transformOrigin: '50% 120px',
                  transform: `translateX(-50%) rotate(${angle}deg)`,
                  color: 'rgba(255,255,255,0.8)',
                  fontWeight: '600',
                  fontSize: '0.9rem',
                  letterSpacing: '1px',
                  textShadow: '0 0 5px rgba(0,0,0,0.5)'
                }}
              >
                {cat}
              </div>
            );
          })}
          
          {/* Center dot */}
          <div style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: '30px',
            height: '30px',
            background: 'var(--accent-gold)',
            borderRadius: '50%',
            boxShadow: '0 0 15px rgba(255,183,3,0.5)'
          }} />
        </motion.div>
      </div>

      <div style={{ minHeight: '100px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
        {!result ? (
          <button 
            className="primary-button" 
            onClick={spinWheel}
            disabled={spinning}
            style={{ opacity: spinning ? 0.5 : 1, cursor: spinning ? 'not-allowed' : 'pointer' }}
          >
            {spinning ? 'SPINNING...' : 'SPIN MY YEAR'}
          </button>
        ) : (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <h3 className="text-gradient" style={{ fontSize: '1.5rem', marginBottom: '1.5rem' }}>
              ✨ YOUR YEAR IS FULL OF {result} ✨
            </h3>
            <button className="primary-button" onClick={onComplete}>
              CONTINUE →
            </button>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default FortuneWheel;
