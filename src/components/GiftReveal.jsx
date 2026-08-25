import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import birthdayConfig from '../config/birthdayConfig';
import { Gift } from 'lucide-react';

const GiftReveal = ({ onComplete }) => {
  const [opened, setOpened] = useState(false);
  const [showNext, setShowNext] = useState(false);

  const handleOpen = () => {
    setOpened(true);
    
    // Trigger confetti
    const duration = 3000;
    const end = Date.now() + duration;

    const frame = () => {
      confetti({
        particleCount: 5,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ['#9d4edd', '#f72585', '#ffb703']
      });
      confetti({
        particleCount: 5,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ['#9d4edd', '#f72585', '#ffb703']
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    };
    frame();

    setTimeout(() => {
      setShowNext(true);
    }, 4000);
  };

  return (
    <div className="section-full text-center">
      <AnimatePresence mode="wait">
        {!opened ? (
          <motion.div
            key="unopened"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.2, filter: 'blur(10px)' }}
            transition={{ duration: 0.5 }}
            style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '2rem' }}
          >
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            >
              <Gift size={120} color="#f72585" style={{ filter: 'drop-shadow(0 0 20px rgba(247, 37, 133, 0.6))' }} />
            </motion.div>
            <h2 className="text-gradient">There's something inside...</h2>
            <button className="primary-button" onClick={handleOpen}>
              OPEN IT
            </button>
          </motion.div>
        ) : (
          <motion.div
            key="opened"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, type: "spring" }}
            style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '2rem' }}
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: [0, 1.5, 1], rotate: [0, 180, 360] }}
              transition={{ duration: 1.5 }}
              style={{
                width: '150px',
                height: '150px',
                background: 'radial-gradient(circle, rgba(255,255,255,0.8) 0%, rgba(255,255,255,0) 70%)',
                position: 'absolute',
                zIndex: -1
              }}
            />
            <h2 className="text-gradient font-cormorant" style={{ fontSize: 'clamp(1.6rem, 4vw, 2.8rem)', margin: 0, fontStyle: 'italic', letterSpacing: '0.06em' }}>Your surprise is ready...</h2>
            
            <AnimatePresence>
              {showNext && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8 }}
                  style={{ marginTop: '2rem' }}
                >
                  <button className="primary-button" onClick={onComplete}>
                    SEE YOUR NEXT SURPRISE →
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default GiftReveal;
