import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Volume2, VolumeX } from 'lucide-react';

// ─── Constants ────────────────────────────────────────────────────────────────
const TARGET_VOLUME = 0.35;   // 35% – comfortable cinematic level
const FADE_IN_MS    = 2000;   // 2 s fade-in on first start / user resume
const FADE_OUT_MS   = 1200;   // 1.2 s fade-out on user pause

// ─── Singleton audio ─────────────────────────────────────────────────────────
// Lives at module scope so it is NEVER destroyed between renders or section
// changes. The "started" flag is stored here too so remounts cannot retrigger
// audio.currentTime = 0 while music is already playing.
let _audio = null;
let _started = false;   // true once play() has been called the first time

const getAudio = () => {
  if (!_audio) {
    _audio = new Audio('/music/pookal_pookum_flute.mp3');
    _audio.volume  = 0;
    _audio.loop    = true;   // seamless looping – no gap, no fade, no silence
    _audio.preload = 'auto';
  }
  return _audio;
};

// ─── Fade helper ─────────────────────────────────────────────────────────────
// Returns a cancel-function so any in-flight fade can be aborted immediately.
const fadeTo = (audio, targetVol, durationMs, onDone) => {
  const startVol  = audio.volume;
  const startTime = performance.now();
  let rafId;
  const step = (now) => {
    const t    = Math.min((now - startTime) / durationMs, 1);
    // cubic ease-in-out
    const ease = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    audio.volume = Math.max(0, Math.min(1, startVol + (targetVol - startVol) * ease));
    if (t < 1) {
      rafId = requestAnimationFrame(step);
    } else {
      audio.volume = targetVol;
      onDone?.();
    }
  };
  rafId = requestAnimationFrame(step);
  return () => cancelAnimationFrame(rafId);
};

// ─────────────────────────────────────────────────────────────────────────────

const MusicControl = ({ playRequested }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const cancelFadeRef = useRef(null);

  const audio = getAudio();

  // Cancel any in-flight RAF fade
  const cancelFade = useCallback(() => {
    if (cancelFadeRef.current) {
      cancelFadeRef.current();
      cancelFadeRef.current = null;
    }
  }, []);

  // ── One-time audio error listener (logs only, never hides the button) ──────
  useEffect(() => {
    const handleError = (e) => console.warn('Audio load error:', e);
    audio.addEventListener('error', handleError);
    return () => audio.removeEventListener('error', handleError);
  }, [audio]);

  // ── Cleanup RAF on unmount (audio keeps playing – only RAF is cleaned) ─────
  useEffect(() => {
    return () => cancelFade();
  }, [cancelFade]);

  // ── Start music the first time the user clicks the CTA ────────────────────
  // After this, section changes do NOT touch the audio at all.
  const startMusic = useCallback(() => {
    if (_started) return;
    _started = true;
    audio.volume = 0;
    audio.play()
      .then(() => {
        setIsPlaying(true);
        cancelFade();
        cancelFadeRef.current = fadeTo(audio, TARGET_VOLUME, FADE_IN_MS, null);
      })
      .catch((err) => {
        console.warn('Audio play blocked by browser policy:', err);
        _started = false; // allow retry on next interaction
      });
  }, [audio, cancelFade]);

  useEffect(() => {
    if (playRequested) startMusic();
  }, [playRequested, startMusic]);

  // ── User-controlled toggle: pause / resume with smooth fade ───────────────
  const toggleMusic = () => {
    if (!_started) {
      // Music hasn't started yet – try starting now (user gesture)
      startMusic();
      return;
    }

    if (isPlaying) {
      // Fade out → then pause (position is preserved)
      cancelFade();
      cancelFadeRef.current = fadeTo(audio, 0, FADE_OUT_MS, () => {
        audio.pause();
        setIsPlaying(false);
      });
    } else {
      // Resume from exact currentTime → fade in
      audio.play()
        .then(() => {
          setIsPlaying(true);
          cancelFade();
          cancelFadeRef.current = fadeTo(audio, TARGET_VOLUME, FADE_IN_MS, null);
        })
        .catch((err) => {
          console.warn('Audio resume failed:', err);
        });
    }
  };

  return (
    <button
      id="music-control-btn"
      onClick={toggleMusic}
      title={isPlaying ? 'Pause music' : 'Play music'}
      aria-label={isPlaying ? 'Pause background music' : 'Play background music'}
      style={{
        position: 'fixed',
        top: '20px',
        right: '20px',
        zIndex: 1000,
        background: 'rgba(255,255,255,0.08)',
        backdropFilter: 'blur(14px)',
        WebkitBackdropFilter: 'blur(14px)',
        border: '1px solid rgba(255,255,255,0.18)',
        borderRadius: '50%',
        width: '46px',
        height: '46px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: isPlaying ? '#fff' : 'rgba(255,255,255,0.45)',
        cursor: 'pointer',
        transition: 'background 0.3s ease, color 0.3s ease, box-shadow 0.3s ease',
        boxShadow: isPlaying
          ? '0 0 18px rgba(247,37,133,0.25), inset 0 0 8px rgba(255,255,255,0.04)'
          : '0 4px 14px rgba(0,0,0,0.3)',
        outline: 'none',
        padding: 0,
      }}
    >
      {isPlaying ? <Volume2 size={19} /> : <VolumeX size={19} />}
    </button>
  );
};

export default MusicControl;
