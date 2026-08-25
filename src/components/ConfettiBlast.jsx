import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// ─── Shape types ─────────────────────────────────────────────────────────────
const SHAPES = ['rect', 'strip', 'circle', 'star', 'curved'];

// ─── Color palette (theme-compatible) ─────────────────────────────────────
const COLORS = [
  '#f72585', // pink
  '#c77dff', // purple
  '#ffd700', // gold
  '#ffffff', // white
  '#4cc9f0', // blue
  '#ff7f50', // orange
  '#80ed99', // light green
  '#ffb703', // amber gold
  '#e040fb', // vivid purple
];

// ─── Helper: create a single confetti piece ────────────────────────────────
const makePiece = (id, side, isMobile) => {
  const color = COLORS[Math.floor(Math.random() * COLORS.length)];
  const shape = SHAPES[Math.floor(Math.random() * SHAPES.length)];

  // Start position: outside the screen edge
  const startX = side === 'left'
    ? -(40 + Math.random() * 80)  // -40 to -120 vw from left edge
    : (140 + Math.random() * 80); // 140-220 vw (outside right)

  // Vertical start: spread across ~20-80% of the viewport height
  const startY = 15 + Math.random() * 60; // 15-75 vh

  // Mid-point: burst toward center (35-65 vw)
  const midX = side === 'left'
    ? 35 + Math.random() * 20   // 35-55 vw
    : 45 + Math.random() * 20;  // 45-65 vw

  // End: fall downward from midpoint
  const endY = startY + 40 + Math.random() * 50; // fall 40-90 vh further down

  // Rotation arc
  const rot0 = (Math.random() - 0.5) * 360;
  const rot1 = rot0 + (side === 'left' ? 1 : -1) * (180 + Math.random() * 360);

  // Size
  const baseSize = isMobile
    ? 8 + Math.random() * 10
    : 10 + Math.random() * 16;

  // Timing
  const burstDuration = 0.8 + Math.random() * 0.6;  // 0.8-1.4 s burst phase
  const fallDuration  = 1.2 + Math.random() * 1.0;  // 1.2-2.2 s fall phase
  const delay         = 0.05 + Math.random() * 0.25; // 0.05-0.3 s stagger

  return {
    id, side, color, shape,
    startX, startY, midX, endY,
    rot0, rot1,
    width:  shape === 'strip' ? baseSize * 2.5 : baseSize,
    height: shape === 'strip' ? baseSize * 0.55 : baseSize,
    burstDuration, fallDuration, delay,
    driftX: (Math.random() - 0.5) * 8, // slight horizontal drift during fall
  };
};

// ─── Individual piece renderer ─────────────────────────────────────────────
const Piece = ({ p, pieceKey }) => {
  // Shape-specific CSS
  const shapeStyle = (() => {
    switch (p.shape) {
      case 'circle':
        return { borderRadius: '50%' };
      case 'star':
        return {
          borderRadius: '2px',
          clipPath: 'polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)',
        };
      case 'curved':
        return { borderRadius: '50% 10% 50% 10%' };
      case 'strip':
        return { borderRadius: '2px' };
      default: // rect
        return { borderRadius: '3px' };
    }
  })();

  // Mid-point translate in vw from the start position
  const midDeltaX = `${p.midX - p.startX}vw`;
  // End translate
  const endDeltaX = `${p.midX - p.startX + p.driftX}vw`;
  const endDeltaY = `${p.endY - p.startY}vh`;

  return (
    <motion.div
      key={pieceKey}
      style={{
        position: 'fixed',
        top: `${p.startY}vh`,
        left: `${p.startX}vw`,
        width: `${p.width}px`,
        height: `${p.height}px`,
        background: p.color,
        boxShadow: `0 0 6px ${p.color}88`,
        zIndex: 999,
        pointerEvents: 'none',
        transformOrigin: 'center center',
        willChange: 'transform, opacity',
        ...shapeStyle,
      }}
      initial={{
        opacity: 0,
        x: 0,
        y: 0,
        rotate: p.rot0,
        scale: 0.4,
      }}
      animate={{
        opacity:  [0,    1,    1,    0   ],
        x:        [0, midDeltaX, midDeltaX, endDeltaX],
        y:        [0,    0,    endDeltaY, endDeltaY],
        rotate:   [p.rot0, p.rot1 * 0.5, p.rot1, p.rot1 + 45],
        scale:    [0.4,  1,    0.85, 0.6 ],
      }}
      transition={{
        duration: p.burstDuration + p.fallDuration,
        delay: p.delay,
        ease: 'easeOut',
        times: [0, p.burstDuration / (p.burstDuration + p.fallDuration), 0.75, 1],
      }}
    />
  );
};

// ─── Main ConfettiBlast ────────────────────────────────────────────────────
const ConfettiBlast = ({ trigger, isMobile }) => {
  const [blastKey, setBlastKey] = useState(0);
  const [active, setActive] = useState(false);

  const count = isMobile ? 20 : 44;

  // Generate pieces — regenerated on each blast via blastKey
  const allPieces = useMemo(() => {
    const half = Math.floor(count / 2);
    return [
      ...Array.from({ length: half }, (_, i) => makePiece(i, 'left', isMobile)),
      ...Array.from({ length: count - half }, (_, i) =>
        makePiece(i + half, 'right', isMobile)
      ),
    ];
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [blastKey, count]);

  useEffect(() => {
    if (!trigger) return;

    // Deactivate first to allow re-trigger (replay)
    setActive(false);

    const t1 = setTimeout(() => {
      setBlastKey(k => k + 1); // new random pieces
      setActive(true);
    }, 120); // 0.12 s after slide appears → blast fires

    // Auto-cleanup: max animation duration is burst(1.4) + fall(2.2) + delay(0.3) + buffer
    const t2 = setTimeout(() => {
      setActive(false);
    }, 5500);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [trigger]);

  return (
    <AnimatePresence>
      {active && allPieces.map(p => (
        <Piece
          key={`${blastKey}-${p.id}`}
          p={p}
          pieceKey={`${blastKey}-${p.id}`}
        />
      ))}
    </AnimatePresence>
  );
};

export default ConfettiBlast;
