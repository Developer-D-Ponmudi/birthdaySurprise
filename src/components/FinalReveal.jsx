import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import birthdayConfig from '../config/birthdayConfig';

const getRandomQuote = (category) => {
  const quotes = birthdayConfig.memoryQuotes?.[category];
  if (!quotes || quotes.length === 0) return "";
  return quotes[Math.floor(Math.random() * quotes.length)];
};

// Each entry: { type, image, text, delay, size, weight, class, isSpecial }
const SEQUENCE = [
  {
    type: 'childhood',
    image: birthdayConfig.memoryStory?.childhood[0],
    quote: getRandomQuote('childhood1'),
    visibleFor: 6000,
    fadeIn: 2500,
    fadeOut: 2500,
  },
  {
    type: 'childhood',
    image: birthdayConfig.memoryStory?.childhood[1],
    quote: getRandomQuote('childhood2'),
    visibleFor: 6000,
    fadeIn: 2500,
    fadeOut: 2500,
  },
  {
    type: 'present',
    title: "LOOK AT YOU NOW...",
    image: birthdayConfig.memoryStory?.current,
    quote: getRandomQuote('currentQuotes'),
    visibleFor: 7000,
    fadeIn: 3000,
    fadeOut: 2000,
  },
  {
    text: "AND IF THIS YEAR WAS GOOD...",
    visibleFor: 5000,  // 5s visible
    fadeIn: 2000,
    fadeOut: 1500,
    fontSize: 'clamp(1.4rem, 3.5vw, 2.2rem)',
    fontWeight: 300,
    className: 'text-gradient font-montserrat',
  },
  {
    text: "JUST WAIT UNTIL YOU SEE WHAT'S NEXT.",
    visibleFor: 6000,  // emotional – longer
    fadeIn: 2000,
    fadeOut: 2000,
    fontSize: 'clamp(1.6rem, 4vw, 2.8rem)',
    fontWeight: 600,
    className: 'text-gradient font-playfair',
  },
  {
    text: "YOUR NEXT CHAPTER STARTS NOW.",
    visibleFor: 6000,
    fadeIn: 2000,
    fadeOut: 2000,
    fontSize: 'clamp(1.6rem, 4vw, 2.8rem)',
    fontWeight: 700,
    className: 'text-gradient font-playfair',
  },
  {
    text: `HAPPY BIRTHDAY, ${birthdayConfig.name.toUpperCase()} ❤️`,
    visibleFor: 7000,  // longest pause – the main moment
    fadeIn: 2500,
    fadeOut: 2000,
    fontSize: 'clamp(2rem, 5vw, 3.8rem)',
    fontWeight: 700,
    className: 'name-shimmer font-playfair',
  },
  {
    text: "May this year bring you more laughter,\nmore adventures, more success,\nand more unforgettable memories.",
    visibleFor: 6500,
    fadeIn: 2000,
    fadeOut: 1800,
    fontSize: 'clamp(1rem, 2vw, 1.4rem)',
    fontWeight: 300,
    className: 'font-montserrat',
    style: { fontStyle: 'italic', color: 'var(--text-secondary)', lineHeight: 2 },
  },
  // ─── Personal letter sequence (replaces "THIS IS YOUR YEAR") ───────────────
  {
    type: 'personal',
    text: "Whatever life brings your way,\nI hope you always remember to choose happiness,\nprotect your peace,\ntake care of yourself,\nand never forget how much you are worth.",
    visibleFor: 9000,
    fadeIn: 3500,
    fadeOut: 2500,
    fontSize: 'clamp(1.05rem, 1.9vw, 1.5rem)',
    fontWeight: 400,
    className: 'font-cormorant',
    style: {
      fontStyle: 'italic',
      color: 'rgba(255, 255, 255, 0.92)',
      lineHeight: 2.2,
      letterSpacing: '0.025em',
      textShadow: '0 0 40px rgba(255, 215, 0, 0.12)',
    },
  },
  {
    type: 'personal',
    text: "Keep smiling. Keep growing. Keep being you.",
    visibleFor: 7000,
    fadeIn: 3000,
    fadeOut: 2500,
    fontSize: 'clamp(1.15rem, 2.1vw, 1.65rem)',
    fontWeight: 300,
    className: 'font-playfair',
    style: {
      color: 'rgba(255, 215, 0, 0.88)',
      letterSpacing: '0.06em',
      textShadow: '0 0 30px rgba(255, 215, 0, 0.22)',
      lineHeight: 1.6,
    },
  },
  {
    type: 'personal',
    text: "Because you deserve a beautiful life —\nnot just today, but every single day.",
    visibleFor: 8000,
    fadeIn: 3500,
    fadeOut: 2500,
    fontSize: 'clamp(1.05rem, 1.9vw, 1.5rem)',
    fontWeight: 400,
    className: 'font-cormorant',
    style: {
      fontStyle: 'italic',
      color: 'rgba(255, 255, 255, 0.9)',
      lineHeight: 2.1,
      textShadow: '0 0 35px rgba(247, 37, 133, 0.12)',
    },
  },
  {
    type: 'personal-signature',
    text: "With lots of love,\n— Ponmudi Devaraj",
    visibleFor: null, // stays until final card
    fadeIn: 3500,
    fadeOut: 0,
    fontSize: 'clamp(1.2rem, 2.2vw, 1.7rem)',
    fontWeight: 400,
    className: 'font-dancing',
    style: {
      color: 'rgba(255, 215, 100, 0.85)',
      textShadow: '0 0 25px rgba(255, 183, 3, 0.35)',
      lineHeight: 1.9,
      letterSpacing: '0.04em',
    },
  },
];

const FinalReveal = ({ onReset }) => {
  const [step, setStep] = useState(0);
  const [showFinalCard, setShowFinalCard] = useState(false);
  const [showReplay, setShowReplay] = useState(false);

  // Drive the sequence
  useEffect(() => {
    if (step >= SEQUENCE.length) return;

    const current = SEQUENCE[step];

    // If it's the last item (signature) – show final card after it fades in, then show replay after a delay
    if (step === SEQUENCE.length - 1) {
      // Extra pause: signature fades in (3.5s) + 7s reading time before final card appears
      const signatureTimer = setTimeout(() => {
        setShowFinalCard(true);
      }, current.fadeIn + 7000);

      // Replay button appears well after the final card
      const replayTimer = setTimeout(() => {
        setShowReplay(true);
      }, current.fadeIn + 12000);

      return () => {
        clearTimeout(signatureTimer);
        clearTimeout(replayTimer);
      };
    }

    // Otherwise advance to the next step.
    // For photos, we want the next photo to start entering while this one is exiting.
    // By changing `step` after `fadeIn + visibleFor`, this element will start its `fadeOut` (exit animation)
    // exactly as the next element starts its `fadeIn` (enter animation), creating a beautiful crossfade.
    const isPhoto = current.type === 'childhood' || current.type === 'present';
    const total = isPhoto 
      ? current.fadeIn + current.visibleFor // Starts exiting immediately when next one enters
      : current.fadeIn + current.visibleFor + current.fadeOut + 800; // Text elements wait to fade out completely + 800ms gap
    
    const timer = setTimeout(() => {
      setStep(prev => prev + 1);
    }, total);
    return () => clearTimeout(timer);
  }, [step]);

  // Trigger confetti when we reach the "HAPPY BIRTHDAY" line
  useEffect(() => {
    // The "HAPPY BIRTHDAY" line is at index 6 now (0,1,2 for images, 3,4,5 for text, 6 is happy birthday)
    if (step === 6) {
      const duration = 10000;
      const end = Date.now() + duration;
      const frame = () => {
        confetti({ particleCount: 2, angle: 60, spread: 55, origin: { x: 0 }, colors: ['#ffffff', '#ffb703', '#f72585', '#9d4edd'] });
        confetti({ particleCount: 2, angle: 120, spread: 55, origin: { x: 1 }, colors: ['#ffffff', '#ffb703', '#f72585', '#9d4edd'] });
        if (Date.now() < end) requestAnimationFrame(frame);
      };
      frame();
    }
  }, [step]);

  return (
    <div className="section-full text-center" style={{ background: '#05020a', position: 'relative', overflow: 'hidden' }}>
      {/* Blurred background image – appears after the happy birthday line */}
      {step >= 6 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.14 }}
          transition={{ duration: 5 }}
          style={{
            position: 'absolute',
            top: 0, left: 0, width: '100%', height: '100%',
            backgroundImage: `url(${birthdayConfig.happyBirthdayImage || birthdayConfig.mainImage})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center top',
            filter: 'blur(12px)',
            zIndex: 0,
          }}
        />
      )}

      <div
        style={{
          position: 'relative', zIndex: 1, padding: '20px',
          display: 'flex', flexDirection: 'column', alignItems: 'center',
          justifyContent: 'center', minHeight: '100vh', width: '100%',
        }}
      >
        {/* Cinematic sequence */}
        <AnimatePresence>
          {!showFinalCard && step < SEQUENCE.length && SEQUENCE.map((current, idx) => {
            if (idx !== step) return null;
            
            // Animation configs based on type
            let initial = { opacity: 0, scale: 0.97, filter: 'blur(8px)' };
            let animate = { opacity: 1, scale: 1, filter: 'blur(0px)' };
            let exit = { opacity: 0, scale: 1.05, filter: 'blur(8px)' };

            if (current.type === 'childhood') {
              initial = { opacity: 0, scale: 1.1, zIndex: 2 };
              animate = { opacity: 1, scale: 1, zIndex: 2 };
              // photo slowly moves backward on exit
              exit = { opacity: 0, scale: 0.85, zIndex: 1 };
            } else if (current.type === 'present') {
              initial = { opacity: 0, scale: 0.9, zIndex: 3 };
              animate = { opacity: 1, scale: 1, zIndex: 3 };
              exit = { opacity: 0, scale: 1.1, filter: 'blur(10px)', zIndex: 1 };
            } else if (current.type === 'personal' || current.type === 'personal-signature') {
              // Quiet, emotional entrance: soft blur-to-sharp + very gentle upward drift
              initial = { opacity: 0, scale: 0.985, filter: 'blur(12px)', y: 14 };
              animate = { opacity: 1, scale: 1, filter: 'blur(0px)', y: 0 };
              // Quiet exit: just fade + slight blur, no aggressive scale
              exit = { opacity: 0, scale: 1.01, filter: 'blur(8px)', y: -8 };
            }

            return (
              <motion.div
                key={idx}
                initial={initial}
                animate={animate}
                exit={exit}
                transition={{
                  enter: { duration: current.fadeIn / 1000, ease: 'easeOut' },
                  exit: { duration: (current.fadeOut || 1500) / 1000, ease: 'easeIn' },
                  duration: current.fadeIn / 1000,
                }}
                style={{
                  position: 'absolute',
                  maxWidth: current.type === 'childhood' || current.type === 'present' ? '1200px'
                    : (current.type === 'personal' || current.type === 'personal-signature') ? '680px'
                    : '820px',
                  width: current.type === 'personal' || current.type === 'personal-signature' ? 'min(90vw, 680px)' : '100%',
                  padding: '0 24px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                {current.type === 'childhood' && (
                  <div style={{ display: 'flex', flexDirection: idx % 2 === 0 ? 'row' : 'row-reverse', alignItems: 'center', justifyContent: 'center', gap: '4rem', width: '100%', flexWrap: 'wrap' }}>
                    {/* Image Container (Polaroid style) */}
                    <motion.div 
                      initial={{ rotate: idx % 2 === 0 ? -3 : 3 }}
                      animate={{ rotate: idx % 2 === 0 ? -1 : 1, scale: 1.03 }}
                      transition={{ duration: (current.fadeIn + current.visibleFor) / 1000, ease: "linear" }}
                      style={{
                        flex: '1 1 300px',
                        padding: '16px 16px 50px 16px',
                        background: '#f9f9f9',
                        borderRadius: '4px',
                        boxShadow: '0 25px 50px rgba(0,0,0,0.6), inset 0 0 40px rgba(0,0,0,0.05)',
                        position: 'relative',
                        maxWidth: '450px'
                      }}
                    >
                      {/* Film Grain overlay */}
                      <div style={{ position: 'absolute', inset: 0, opacity: 0.25, mixBlendMode: 'overlay', pointerEvents: 'none', backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.8%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")' }} />
                      <img src={current.image} alt="Childhood Memory" style={{ width: '100%', height: 'auto', display: 'block', borderRadius: '2px', filter: 'sepia(0.2) contrast(1.05)' }} />
                    </motion.div>
                    
                    {/* Quote Container */}
                    <motion.div
                      initial={{ opacity: 0, y: 30, filter: 'blur(10px)', textShadow: '0 0 0px rgba(255,255,255,0)' }}
                      animate={{ opacity: 1, y: 0, filter: 'blur(0px)', textShadow: '0 0 20px rgba(255,255,255,0.4)' }}
                      transition={{ delay: 1, duration: 2, ease: "easeOut" }}
                      style={{ flex: '1 1 300px', textAlign: idx % 2 === 0 ? 'left' : 'right' }}
                    >
                      <p className="font-cormorant text-gradient" style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.8rem)', fontStyle: 'italic', lineHeight: 1.4 }}>
                        "{current.quote}"
                      </p>
                    </motion.div>
                  </div>
                )}

                {current.type === 'present' && (
                  <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: '4rem', width: '100%', flexWrap: 'wrap' }}>
                    {/* Cinematic Image Container */}
                    <motion.div 
                      initial={{ scale: 0.95 }}
                      animate={{ scale: 1.05 }}
                      transition={{ duration: (current.fadeIn + current.visibleFor) / 1000, ease: "linear" }}
                      style={{
                        flex: '1 1 300px',
                        maxWidth: '550px',
                        position: 'relative',
                        borderRadius: '16px',
                        boxShadow: '0 40px 80px rgba(0,0,0,0.8), 0 0 60px rgba(255,215,0,0.2)',
                        overflow: 'hidden'
                      }}
                    >
                      {/* Dust particles overlay effect via CSS noise/gradient */}
                      <div style={{ position: 'absolute', inset: 0, opacity: 0.15, pointerEvents: 'none', background: 'radial-gradient(circle at center, transparent 40%, #000 120%)' }} />
                      <img src={current.image} alt="Present Memory" style={{ width: '100%', height: 'auto', display: 'block' }} />
                    </motion.div>
                    
                    {/* Title and Quote Container */}
                    <div style={{ flex: '1 1 300px', textAlign: 'left', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                      <motion.div
                        initial={{ opacity: 0, y: -20, filter: 'blur(8px)' }}
                        animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                        transition={{ duration: 2, ease: "easeOut" }}
                      >
                         <h3 className="font-montserrat text-gold" style={{ fontSize: '1.2rem', letterSpacing: '6px', margin: 0, textShadow: '0 0 20px rgba(255,215,0,0.5)' }}>
                           {current.title}
                         </h3>
                      </motion.div>
                      
                      <motion.div
                        initial={{ opacity: 0, y: 30, filter: 'blur(10px)', textShadow: '0 0 0px rgba(255,255,255,0)' }}
                        animate={{ opacity: 1, y: 0, filter: 'blur(0px)', textShadow: '0 0 20px rgba(255,255,255,0.4)' }}
                        transition={{ delay: 1.5, duration: 2, ease: "easeOut" }}
                      >
                        <p className="font-playfair name-shimmer" style={{ fontSize: 'clamp(1.8rem, 4vw, 3.2rem)', lineHeight: 1.3, fontStyle: 'italic', margin: 0 }}>
                          "{current.quote}"
                        </p>
                      </motion.div>
                    </div>
                  </div>
                )}

                {!current.type && (
                  <p
                    className={current.className || ''}
                    style={{
                      fontSize: current.fontSize,
                      fontWeight: current.fontWeight,
                      lineHeight: 1.4,
                      margin: 0,
                      whiteSpace: 'pre-line',
                      ...(current.style || {}),
                    }}
                  >
                    {current.text}
                  </p>
                )}

                {/* Personal letter messages — intimate, slow, centered */}
                {(current.type === 'personal' || current.type === 'personal-signature') && (
                  <p
                    className={current.className || 'font-cormorant'}
                    style={{
                      fontSize: current.fontSize,
                      fontWeight: current.fontWeight,
                      margin: 0,
                      whiteSpace: 'pre-line',
                      textAlign: 'center',
                      width: '100%',
                      lineHeight: 1.4,
                      ...(current.style || {}),
                    }}
                  >
                    {current.text}
                  </p>
                )}
              </motion.div>
            );
          })}
        </AnimatePresence>

        {/* Final card: photo + name + replay */}
        <AnimatePresence>
          {showFinalCard && (
            <motion.div
              key="final-card"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 2.5, ease: 'easeOut' }}
              style={{ position: 'absolute', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.5rem', maxWidth: '500px', width: '100%' }}
            >
              {/* Portrait */}
              <div style={{
                width: '140px', height: '140px',
                borderRadius: '50%', overflow: 'hidden',
                boxShadow: '0 0 35px rgba(255,215,0,0.25)',
              }}>
                <img
                  src={birthdayConfig.happyBirthdayImage || birthdayConfig.mainImage}
                  alt={birthdayConfig.name}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center top' }}
                  onError={(e) => { e.target.style.display = 'none'; }}
                />
              </div>

              {/* Vijayalakshmi name + year */}
              <h2 className="font-cormorant name-shimmer" style={{ fontSize: 'clamp(2.2rem, 6vw, 3.5rem)', margin: 0, fontStyle: 'italic', letterSpacing: '0.05em' }}>
                {birthdayConfig.name}
              </h2>
              <p className="font-montserrat" style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', letterSpacing: '3px', margin: 0, textTransform: 'uppercase' }}>
                This is your year ✨
              </p>

              {/* Signature */}
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 2, delay: 1 }}
                className="font-cormorant"
                style={{
                  fontStyle: 'italic',
                  fontSize: 'clamp(1rem, 2vw, 1.25rem)',
                  letterSpacing: '0.1em',
                  color: 'rgba(255,215,100,0.75)',
                  textShadow: '0 0 15px rgba(255,183,3,0.3)',
                  marginTop: '0.5rem',
                }}
              >
                — By Ponmudi Devaraj
              </motion.p>

              {/* Replay button – delayed */}
              {showReplay && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1.2 }}
                  style={{ marginTop: '1rem' }}
                >
                  <button
                    className="primary-button"
                    onClick={onReset}
                    style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.2)', letterSpacing: '1px' }}
                  >
                    REPLAY THE SURPRISE 🔄
                  </button>
                </motion.div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default FinalReveal;
