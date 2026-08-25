import React, { useState } from 'react';
import Intro from './components/Intro';
import GiftReveal from './components/GiftReveal';
import BirthdayReveal from './components/BirthdayReveal';
import MemoryGallery from './components/MemoryGallery';
import PredictionCards from './components/PredictionCards';
import FortuneWheel from './components/FortuneWheel';
import RandomPrediction from './components/RandomPrediction';
import SurprisePhoto from './components/SurprisePhoto';
import FinalReveal from './components/FinalReveal';
import MusicControl from './components/MusicControl';
import Particles from './components/Particles';

function App() {
  const [stage, setStage] = useState(0);
  const [musicRequested, setMusicRequested] = useState(false);

  const nextStage = () => {
    if (stage === 0) setMusicRequested(true);
    setStage(prev => prev + 1);
  };

  const reset = () => {
    setStage(0);
  };

  const stages = [
    <Intro onComplete={nextStage} />,
    <GiftReveal onComplete={nextStage} />,
    <BirthdayReveal onComplete={nextStage} />,
    <MemoryGallery onComplete={nextStage} />,
    <PredictionCards onComplete={nextStage} />,
    <FortuneWheel onComplete={nextStage} />,
    <RandomPrediction onComplete={nextStage} />,
    <SurprisePhoto onComplete={nextStage} />,
    <FinalReveal onReset={reset} />
  ];

  return (
    <div className="app-container">
      <div className="cinematic-bg" />
      <Particles />
      <MusicControl playRequested={musicRequested} />

      {/* Progress Indicator */}
      <div style={{
        position: 'fixed',
        top: '30px',
        left: '30px',
        zIndex: 50,
        fontFamily: 'Outfit, sans-serif',
        fontSize: '14px',
        letterSpacing: '2px',
        color: 'rgba(255,255,255,0.5)',
        mixBlendMode: 'difference'
      }}>
        {String(stage + 1).padStart(2, '0')} / {String(stages.length).padStart(2, '0')}
      </div>

      <div className="content-layer">
        {stages[stage]}
      </div>
    </div>
  );
}

export default App;
