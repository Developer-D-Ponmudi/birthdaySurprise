import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import birthdayConfig from '../config/birthdayConfig';

const RandomPrediction = ({ onComplete }) => {
  const [revealed, setRevealed] = useState(false);
  const [prediction, setPrediction] = useState("");
  const [usedPredictions, setUsedPredictions] = useState([]);
  
  // Also include the Surprise Photo Moment in this step or a separate one?
  // Let's implement the surprise photo moment separately before final reveal.

  const predictions = [
    "You're going to make a memory you never planned for.",
    "You're going to achieve something you almost gave up on.",
    "You're going to laugh harder than expected.",
    "Someone is going to make your year better.",
    "You're going to surprise yourself."
  ];

  const revealPrediction = () => {
    let available = predictions.filter(p => !usedPredictions.includes(p));
    if (available.length === 0) {
      available = predictions; // reset if all used
      setUsedPredictions([]);
    }
    const next = available[Math.floor(Math.random() * available.length)];
    setPrediction(next);
    setUsedPredictions(prev => [...prev, next]);
    setRevealed(true);
  };

  return (
    <div className="section-full container" style={{ justifyContent: 'center' }}>
      <AnimatePresence mode="wait">
        {!revealed ? (
          <motion.div
            key="start"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, y: -50 }}
            className="text-center"
          >
            <h2 className="text-gradient" style={{ fontSize: '2.5rem', marginBottom: '2rem' }}>ONE LAST THING...</h2>
            <button className="primary-button animate-pulse-glow" onClick={revealPrediction}>
              REVEAL IT ✨
            </button>
          </motion.div>
        ) : (
          <motion.div
            key="revealed"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center glass-panel"
            style={{ padding: '3rem 2rem', maxWidth: '600px', width: '100%' }}
          >
            <motion.p 
              key={prediction}
              initial={{ opacity: 0, filter: 'blur(10px)' }}
              animate={{ opacity: 1, filter: 'blur(0px)' }}
              style={{ fontSize: '1.8rem', fontStyle: 'italic', marginBottom: '2rem', lineHeight: 1.5 }}
            >
              "{prediction}"
            </motion.p>
            
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
              <button className="primary-button" style={{ background: 'transparent', border: '1px solid var(--accent-pink)' }} onClick={revealPrediction}>
                ONE MORE →
              </button>
              <button className="primary-button" onClick={onComplete}>
                CONTINUE →
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default RandomPrediction;
