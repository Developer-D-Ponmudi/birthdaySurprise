import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import birthdayConfig from '../config/birthdayConfig';

const SurprisePhoto = ({ onComplete }) => {
  const [step, setStep] = useState(0);
  const [randomPhoto, setRandomPhoto] = useState(null);
  
  useEffect(() => {
    if (birthdayConfig.memories && birthdayConfig.memories.length > 0) {
      const random = birthdayConfig.memories[Math.floor(Math.random() * birthdayConfig.memories.length)];
      setRandomPhoto(random);
    }
  }, []);

  useEffect(() => {
    if (step < 2) {
      const timer = setTimeout(() => {
        setStep(prev => prev + 1);
      }, 4000);
      return () => clearTimeout(timer);
    }
  }, [step]);

  return (
    <div className="section-full text-center" style={{ backgroundColor: '#000', zIndex: 10 }}>
      {/* Dimmed Background Photo */}
      {randomPhoto && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.3 }}
          transition={{ duration: 4 }}
          style={{
            position: 'absolute',
            top: 0, left: 0, width: '100%', height: '100%',
            backgroundImage: `url(${randomPhoto})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            filter: 'blur(5px)',
            zIndex: 0
          }}
        />
      )}

      <div style={{ position: 'relative', zIndex: 1, padding: '20px' }}>
        <AnimatePresence mode="wait">
          {step === 0 && (
            <motion.h2
              key="msg1"
              initial={{ opacity: 0, filter: 'blur(10px)' }}
              animate={{ opacity: 1, filter: 'blur(0px)' }}
              exit={{ opacity: 0, filter: 'blur(10px)' }}
              transition={{ duration: 2 }}
              className="font-montserrat"
              style={{ fontSize: 'clamp(1.2rem, 3vw, 2rem)', fontWeight: 300, fontStyle: 'italic', maxWidth: '600px', lineHeight: 1.7, color: 'var(--text-secondary)' }}
            >
              Some people make ordinary moments unforgettable.
            </motion.h2>
          )}
          {step === 1 && (
            <motion.h2
              key="msg2"
              initial={{ opacity: 0, filter: 'blur(10px)' }}
              animate={{ opacity: 1, filter: 'blur(0px)' }}
              exit={{ opacity: 0, filter: 'blur(10px)' }}
              transition={{ duration: 2 }}
              className="font-playfair"
              style={{ fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', fontWeight: 600, maxWidth: '600px', lineHeight: 1.4 }}
            >
              You're one of those people.
            </motion.h2>
          )}
          {step >= 2 && (
            <motion.div
              key="button"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
            >
              <button className="primary-button animate-pulse-glow" onClick={onComplete}>
                CONTINUE →
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default SurprisePhoto;
