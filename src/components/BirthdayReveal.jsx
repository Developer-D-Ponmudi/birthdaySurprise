import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import birthdayConfig from '../config/birthdayConfig';
import ConfettiBlast from './ConfettiBlast';

// Individual letter animation for "HAPPY BIRTHDAY"
const LetterReveal = ({ text, delay = 0, style = {}, className = '' }) => {
  const letters = Array.from(text);
  return (
    <span style={{ display: 'inline-flex', gap: '0.02em', ...style }} className={className}>
      {letters.map((letter, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, y: 20, filter: 'blur(6px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 0.6, delay: delay + i * 0.07, ease: 'easeOut' }}
          style={{ display: 'inline-block', whiteSpace: letter === ' ' ? 'pre' : 'normal' }}
        >
          {letter}
        </motion.span>
      ))}
    </span>
  );
};

const BirthdayReveal = ({ onComplete }) => {
  const [phase, setPhase] = useState(0);
  const [imageLoaded, setImageLoaded] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const containerRef = useRef(null);
  const [blastTrigger, setBlastTrigger] = useState(0);
  const isMobile = typeof window !== 'undefined' && window.innerWidth <= 768;

  // Fire paper blast immediately when slide appears
  useEffect(() => {
    const t = setTimeout(() => setBlastTrigger(k => k + 1), 50);
    return () => clearTimeout(t);
  }, []);

  // Parallax
  useEffect(() => {
    if (isMobile) return;
    const handleMouseMove = (e) => {
      if (!containerRef.current) return;
      const { left, top, width, height } = containerRef.current.getBoundingClientRect();
      const x = (e.clientX - left - width / 2) / width;
      const y = (e.clientY - top - height / 2) / height;
      setMousePos({ x, y });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [isMobile]);

  // Sequence: starts once image is loaded
  useEffect(() => {
    if (!imageLoaded) return;
    const timers = [
      setTimeout(() => setPhase(1), 1000),   // image sharpened → "Today is not..."
      setTimeout(() => setPhase(2), 3500),   // "Today..." fades → HAPPY
      setTimeout(() => setPhase(3), 5200),   // BIRTHDAY
      setTimeout(() => setPhase(4), 7000),   // Name
      setTimeout(() => setPhase(5), 9000),   // Supporting text
      setTimeout(() => setPhase(6), 10500),  // CTA
    ];
    return () => timers.forEach(clearTimeout);
  }, [imageLoaded]);

  const [particles] = useState(() =>
    Array.from({ length: 30 }).map((_, i) => ({
      id: i,
      top: Math.random() * 100 + '%',
      left: Math.random() * 100 + '%',
      size: Math.random() * 4 + 1,
      opacity: Math.random() * 0.5 + 0.15,
      duration: Math.random() * 4 + 3,
      color: i % 3 === 0 ? '#ffd700' : i % 3 === 1 ? '#f72585' : '#c77dff',
    }))
  );

  return (
    <div className="hero-scene" ref={containerRef} style={{ background: '#000' }}>
      {/* Paper blast — fires on entrance, auto-cleans up */}
      <ConfettiBlast trigger={blastTrigger} isMobile={isMobile} />

      {/* LAYER 1: Background gradient + blurred image */}
      <motion.div
        className="hero-layer"
        animate={!isMobile ? { x: mousePos.x * -8, y: mousePos.y * -8 } : {}}
        transition={{ type: 'spring', stiffness: 50, damping: 20 }}
      >
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 3 }}
          style={{
            position: 'absolute', inset: 0,
            background: 'radial-gradient(ellipse at 60% 40%, rgba(157,78,221,0.3) 0%, rgba(3,1,9,0.98) 65%)',
            zIndex: 0,
          }}
        />
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.25 }}
          transition={{ duration: 4 }}
          style={{
            position: 'absolute', inset: 0,
            backgroundImage: `url(${birthdayConfig.happyBirthdayImage})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            filter: 'blur(30px) saturate(1.8)',
            zIndex: 1,
          }}
        />
      </motion.div>

      {/* LAYER 2: Portrait + Text */}
      <div className="hero-content">
        {/* Portrait side */}
        <motion.div
          className="hero-image-container"
          animate={!isMobile ? {
            x: mousePos.x * -16,
            y: mousePos.y * -16,
            rotateX: mousePos.y * 3,
            rotateY: mousePos.x * -3,
          } : {}}
          transition={{ type: 'spring', stiffness: 70, damping: 22 }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 1.08, filter: 'blur(20px)' }}
            animate={imageLoaded ? { opacity: 1, scale: 1, filter: 'blur(0px)' } : {}}
            transition={{ duration: 3, ease: 'easeOut' }}
            style={{ width: '100%', height: '100%', position: 'relative' }}
          >
            {/* Portrait glow */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={imageLoaded ? { opacity: 1 } : {}}
              transition={{ delay: 2.5, duration: 2.5 }}
              style={{
                position: 'absolute', top: '5%', left: '10%', width: '80%', height: '80%',
                background: 'radial-gradient(circle, rgba(255,215,0,0.25) 0%, rgba(247,37,133,0.2) 40%, transparent 75%)',
                filter: 'blur(50px)',
                zIndex: 0,
                animation: imageLoaded ? 'pulseGlow 4s ease-in-out infinite' : 'none',
              }}
            />
            {/* Placeholder */}
            {!imageLoaded && (
              <div className="image-placeholder" style={{ position: 'absolute', inset: 0 }}>
                Loading...
              </div>
            )}
            <img
              src={birthdayConfig.happyBirthdayImage}
              alt={birthdayConfig.name}
              className="portrait-mask"
              onLoad={() => setImageLoaded(true)}
              onError={(e) => { e.target.style.display = 'none'; setImageLoaded(true); }}
              style={{ objectFit: 'cover', objectPosition: 'center top', position: 'relative', zIndex: 1 }}
            />
          </motion.div>
        </motion.div>

        {/* Text side */}
        <motion.div
          className="hero-text-container"
          animate={!isMobile ? { x: mousePos.x * -5, y: mousePos.y * -5 } : {}}
          transition={{ type: 'spring', stiffness: 80, damping: 25 }}
        >
          <div style={{ minHeight: '380px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <AnimatePresence mode="wait">

              {/* Phase 1: Opening line (fades in, stays until phase 2) */}
              {phase === 1 && (
                <motion.p
                  key="opening"
                  initial={{ opacity: 0, y: 15, filter: 'blur(6px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  exit={{ opacity: 0, filter: 'blur(6px)' }}
                  transition={{ duration: 1.2 }}
                  className="font-montserrat"
                  style={{
                    fontSize: 'clamp(1rem, 2vw, 1.4rem)',
                    color: 'var(--text-secondary)',
                    fontStyle: 'italic',
                    letterSpacing: '1px',
                    lineHeight: 1.8,
                  }}
                >
                  Today is not just another day...
                </motion.p>
              )}

              {/* Phase 2+: HAPPY BIRTHDAY & Name */}
              {phase >= 2 && (
                <motion.div
                  key="main-text"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.5 }}
                  style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}
                >
                  {/* HAPPY */}
                  <div className="font-playfair" style={{
                    fontSize: 'clamp(3rem, 7vw, 6rem)',
                    fontWeight: 700,
                    lineHeight: 1,
                    color: '#fff',
                    textShadow: '0 0 30px rgba(255,215,0,0.3)',
                    letterSpacing: '0.12em',
                  }}>
                    <LetterReveal text="HAPPY" delay={0} />
                  </div>

                  {/* BIRTHDAY */}
                  {phase >= 3 && (
                    <div className="font-playfair" style={{
                      fontSize: 'clamp(3rem, 7vw, 6rem)',
                      fontWeight: 700,
                      lineHeight: 1,
                      letterSpacing: '0.12em',
                      marginBottom: '1rem',
                    }}>
                      <LetterReveal
                        text="BIRTHDAY"
                        delay={0}
                        className="text-gold"
                      />
                    </div>
                  )}

                  {/* Name: Vijayalakshmi */}
                  {phase >= 4 && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95, filter: 'blur(10px)' }}
                      animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                      transition={{ duration: 1.5, ease: 'easeOut' }}
                    >
                      <h2
                        className="font-cormorant name-shimmer"
                        style={{
                          fontSize: 'clamp(2rem, 5vw, 4rem)',
                          fontWeight: 600,
                          fontStyle: 'italic',
                          lineHeight: 1.3,
                          marginBottom: '1.5rem',
                          letterSpacing: '0.05em',
                          textShadow: '0 0 40px rgba(247,37,133,0.4)',
                        }}
                      >
                        {birthdayConfig.name}
                      </h2>
                    </motion.div>
                  )}

                  {/* Supporting text */}
                  {phase >= 5 && (
                    <motion.p
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 1 }}
                      className="font-montserrat"
                      style={{
                        fontSize: 'clamp(0.85rem, 1.5vw, 1rem)',
                        color: 'var(--text-secondary)',
                        fontStyle: 'italic',
                        lineHeight: 1.8,
                        marginBottom: '2rem',
                        maxWidth: '380px',
                      }}
                    >
                      "May this year become the most beautiful chapter of your story."
                    </motion.p>
                  )}

                  {/* CTA */}
                  {phase >= 6 && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9, y: 10 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      transition={{ duration: 0.7, type: 'spring' }}
                    >
                      <button className="primary-button animate-pulse-glow" onClick={onComplete}>
                        KEEP GOING →
                      </button>
                    </motion.div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>

      {/* LAYER 3: Foreground sparkles */}
      <motion.div
        className="hero-layer"
        animate={!isMobile ? { x: mousePos.x * -32, y: mousePos.y * -32 } : {}}
        transition={{ type: 'spring', stiffness: 40, damping: 15 }}
        style={{ zIndex: 20, pointerEvents: 'none' }}
      >
        <AnimatePresence>
          {phase >= 2 && particles.map((p) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: p.opacity, y: [0, -20, 0], scale: [1, 1.3, 1] }}
              transition={{
                opacity: { duration: 2, delay: p.id * 0.08 },
                y: { duration: p.duration, repeat: Infinity, ease: 'easeInOut', delay: p.id * 0.15 },
                scale: { duration: p.duration * 1.2, repeat: Infinity, ease: 'easeInOut', delay: p.id * 0.2 },
              }}
              className="hero-particle"
              style={{
                top: p.top,
                left: p.left,
                width: `${p.size}px`,
                height: `${p.size}px`,
                backgroundColor: p.color,
                boxShadow: `0 0 ${p.size * 3}px ${p.color}`,
              }}
            />
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
};

export default BirthdayReveal;
