import React, { useState } from 'react';
import { motion } from 'framer-motion';
import birthdayConfig from '../config/birthdayConfig';

const PredictionCards = ({ onComplete }) => {
  const [revealed, setRevealed] = useState(false);

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.3 }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 50 } }
  };

  return (
    <div className="section-full container" style={{ justifyContent: 'center' }}>
      <div className="text-center" style={{ marginBottom: '3rem' }}>
        <h2 className="text-gradient" style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>SO... WHAT'S NEXT?</h2>
        <p style={{ fontSize: '1.2rem', color: 'var(--text-secondary)' }}>Let's see what your next year has planned for you.</p>
      </div>

      <motion.div 
        className="cards-container"
        variants={containerVariants}
        initial="hidden"
        animate="show"
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '20px',
          width: '100%',
          maxWidth: '900px',
          marginBottom: '3rem'
        }}
      >
        {birthdayConfig.predictions.map((pred, idx) => (
          <motion.div
            key={idx}
            variants={cardVariants}
            className="glass-panel"
            style={{
              padding: '2rem',
              textAlign: 'center',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '1rem',
              position: 'relative',
              overflow: 'hidden'
            }}
            whileHover={revealed ? { scale: 1.05, boxShadow: '0 0 20px rgba(157, 78, 221, 0.4)' } : {}}
          >
            <div style={{ fontSize: '3rem' }}>{pred.icon}</div>
            <h3 style={{ margin: 0, letterSpacing: '1px' }}>{pred.title}</h3>
            <p style={{ 
              color: 'var(--text-secondary)',
              filter: revealed ? 'blur(0px)' : 'blur(8px)',
              transition: 'filter 1.5s ease',
              margin: 0
            }}>
              {pred.message}
            </p>
            {revealed && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1 }}
                style={{
                  position: 'absolute',
                  top: 0, left: 0, right: 0, bottom: 0,
                  boxShadow: 'inset 0 0 20px rgba(247, 37, 133, 0.2)',
                  pointerEvents: 'none',
                  borderRadius: '20px'
                }}
              />
            )}
          </motion.div>
        ))}
      </motion.div>

      {!revealed ? (
        <button className="primary-button animate-pulse-glow" onClick={() => setRevealed(true)}>
          REVEAL MY YEAR 🔮
        </button>
      ) : (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2 }}>
          <button className="primary-button" onClick={onComplete}>
            SPIN FOR MORE →
          </button>
        </motion.div>
      )}
    </div>
  );
};

export default PredictionCards;
