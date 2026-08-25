import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import birthdayConfig from '../config/birthdayConfig';

const Intro = ({ onComplete }) => {
  const [phase, setPhase] = useState(0);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const containerRef = useRef(null);
  const isMobile = typeof window !== 'undefined' && window.innerWidth <= 768;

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

  // Text reveal sequence
  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase(1), 800),   // small text
      setTimeout(() => setPhase(2), 2200),  // main headline
      setTimeout(() => setPhase(3), 3600),  // name
      setTimeout(() => setPhase(4), 5000),  // supporting text
      setTimeout(() => setPhase(5), 6200),  // CTA
    ];
    return () => timers.forEach(clearTimeout);
  }, []);

  const [particles] = useState(() =>
    Array.from({ length: 25 }).map((_, i) => ({
      id: i,
      top: Math.random() * 100 + '%',
      left: Math.random() * 100 + '%',
      size: Math.random() * 3 + 1,
      opacity: Math.random() * 0.4 + 0.1,
      duration: Math.random() * 4 + 3,
      color: i % 3 === 0 ? 'var(--accent-pink)' : i % 3 === 1 ? 'var(--accent-gold)' : 'var(--accent-purple)',
    }))
  );

  const smallText = birthdayConfig.hero?.smallText || 'A Beautiful Day Begins...';
  const mainText = birthdayConfig.hero?.mainText || 'Something Special Awaits';
  const ctaText = birthdayConfig.hero?.ctaText || 'Open Your Surprise ✨';
  const supportText = birthdayConfig.hero?.supportingText || 'A little journey made especially for you.';

  return (
    <div className="hero-scene" ref={containerRef}>
      {/* LAYER 1: Background */}
      <motion.div
        className="hero-layer"
        animate={!isMobile ? { x: mousePos.x * -10, y: mousePos.y * -10 } : {}}
        transition={{ type: 'spring', stiffness: 50, damping: 20 }}
      >
        {/* Atmospheric gradient */}
        <div style={{
          position: 'absolute', inset: 0,
          background: 'radial-gradient(ellipse at 30% 50%, rgba(157,78,221,0.25) 0%, rgba(7,5,13,0.95) 65%)',
          zIndex: 0,
        }} />
        {/* Blurred backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.2 }}
          transition={{ duration: 3 }}
          style={{
            position: 'absolute', inset: 0,
            backgroundImage: `url(${birthdayConfig.landingHeroImage})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            filter: 'blur(35px) saturate(1.5)',
            zIndex: 1,
          }}
        />
        {/* Light ray accent */}
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(135deg, rgba(247,37,133,0.06) 0%, transparent 50%, rgba(157,78,221,0.08) 100%)',
          zIndex: 2,
        }} />
      </motion.div>

      {/* LAYER 2: Main content */}
      <div className="hero-content">
        {/* Portrait side */}
        <motion.div
          className="hero-image-container"
          animate={!isMobile ? {
            x: mousePos.x * -18,
            y: mousePos.y * -18,
            rotateX: mousePos.y * 4,
            rotateY: mousePos.x * -4,
          } : {}}
          transition={{ type: 'spring', stiffness: 70, damping: 22 }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 1.06, filter: 'blur(15px)' }}
            animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
            transition={{ duration: 2.5, ease: 'easeOut' }}
            style={{ width: '100%', height: '100%', position: 'relative' }}
          >
            {/* Glow behind portrait */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.8, duration: 2.5 }}
              style={{
                position: 'absolute', top: '10%', left: '15%', width: '70%', height: '70%',
                background: 'radial-gradient(circle, rgba(247,37,133,0.35) 0%, rgba(157,78,221,0.15) 50%, transparent 75%)',
                filter: 'blur(50px)',
                zIndex: 0,
              }}
            />
            <img
              src={birthdayConfig.landingHeroImage}
              alt="Birthday Person"
              className="portrait-mask"
              style={{ objectFit: 'contain', objectPosition: 'center bottom' }}
            />
          </motion.div>
        </motion.div>

        {/* Text side */}
        <motion.div
          className="hero-text-container"
          animate={!isMobile ? { x: mousePos.x * -6, y: mousePos.y * -6 } : {}}
          transition={{ type: 'spring', stiffness: 80, damping: 25 }}
        >
          <AnimatePresence>
            {phase >= 1 && (
              <motion.p
                key="small"
                initial={{ opacity: 0, y: 15, filter: 'blur(6px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                transition={{ duration: 1 }}
                className="font-montserrat"
                style={{
                  color: 'var(--accent-pink)',
                  letterSpacing: '3px',
                  fontSize: 'clamp(0.7rem, 1.5vw, 0.95rem)',
                  textTransform: 'uppercase',
                  marginBottom: '1.2rem',
                  fontWeight: 500,
                }}
              >
                {smallText}
              </motion.p>
            )}

            {phase >= 2 && (
              <motion.h1
                key="main"
                initial={{ opacity: 0, y: 20, filter: 'blur(8px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                transition={{ duration: 1.1 }}
                className="font-playfair"
                style={{
                  fontSize: 'clamp(2rem, 4.5vw, 3.8rem)',
                  lineHeight: 1.15,
                  margin: '0 0 0.5rem 0',
                  color: '#fff',
                  fontWeight: 700,
                  textShadow: '0 2px 20px rgba(157,78,221,0.3)',
                }}
              >
                {mainText}
              </motion.h1>
            )}

            {phase >= 3 && (
              <motion.h2
                key="name"
                initial={{ opacity: 0, y: 20, scale: 0.95, filter: 'blur(8px)' }}
                animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
                transition={{ duration: 1.2 }}
                className="font-cormorant name-shimmer"
                style={{
                  fontSize: 'clamp(2.2rem, 5vw, 4.2rem)',
                  lineHeight: 1.2,
                  margin: '0 0 1.5rem 0',
                  fontWeight: 600,
                  fontStyle: 'italic',
                }}
              >
                {birthdayConfig.name}
              </motion.h2>
            )}

            {phase >= 4 && (
              <motion.p
                key="support"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1 }}
                className="font-montserrat"
                style={{
                  fontSize: 'clamp(0.9rem, 1.6vw, 1.1rem)',
                  color: 'var(--text-secondary)',
                  marginBottom: '2.5rem',
                  fontStyle: 'italic',
                  lineHeight: 1.7,
                  maxWidth: '400px',
                }}
              >
                "{supportText}"
              </motion.p>
            )}

            {phase >= 5 && (
              <motion.div
                key="cta"
                initial={{ opacity: 0, scale: 0.9, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.7, type: 'spring' }}
              >
                <button
                  className="primary-button animate-pulse-glow"
                  onClick={onComplete}
                  style={{ fontSize: 'clamp(0.9rem, 1.5vw, 1.1rem)', letterSpacing: '1.5px' }}
                >
                  {ctaText}
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* LAYER 3: Foreground particles */}
      <motion.div
        className="hero-layer"
        animate={!isMobile ? { x: mousePos.x * -35, y: mousePos.y * -35 } : {}}
        transition={{ type: 'spring', stiffness: 40, damping: 15 }}
        style={{ zIndex: 20, pointerEvents: 'none' }}
      >
        {particles.map((p) => (
          <motion.div
            key={p.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: p.opacity, y: [0, -18, 0] }}
            transition={{
              opacity: { duration: 2, delay: 1 + p.id * 0.1 },
              y: { duration: p.duration, repeat: Infinity, ease: 'easeInOut', delay: p.id * 0.2 },
            }}
            className="hero-particle"
            style={{
              top: p.top,
              left: p.left,
              width: `${p.size}px`,
              height: `${p.size}px`,
              backgroundColor: p.color,
            }}
          />
        ))}
      </motion.div>
    </div>
  );
};

export default Intro;
