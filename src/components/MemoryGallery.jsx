import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import birthdayConfig from '../config/birthdayConfig';
import { X } from 'lucide-react';

const MemoryGallery = ({ onComplete }) => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [shuffledMemories, setShuffledMemories] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);

  const captions = [
    "A moment to remember.",
    "Good times.",
    "Unforgettable.",
    "Pure joy.",
    "The best chapter.",
    "Treasured memory.",
    "Smiles all around."
  ];

  const getRandomCaption = () => captions[Math.floor(Math.random() * captions.length)];
  const [currentCaption, setCurrentCaption] = useState("");

  useEffect(() => {
    // Shuffle memories on load
    const shuffled = [...birthdayConfig.memories].sort(() => 0.5 - Math.random());
    setShuffledMemories(shuffled);
  }, []);

  const openModal = (index) => {
    setCurrentIndex(index);
    setSelectedImage(shuffledMemories[index]);
    setCurrentCaption(getRandomCaption());
  };

  const nextMemory = () => {
    const nextIdx = (currentIndex + 1) % shuffledMemories.length;
    setCurrentIndex(nextIdx);
    setSelectedImage(shuffledMemories[nextIdx]);
    setCurrentCaption(getRandomCaption());
  };

  const closeModal = () => {
    setSelectedImage(null);
  };

  return (
    <div className="section-full container" style={{ justifyContent: 'flex-start', paddingTop: '80px' }}>
      <div className="text-center" style={{ marginBottom: '4rem' }}>
        <motion.h2 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-gold"
          style={{ fontSize: '2.5rem', marginBottom: '1rem' }}
        >
          LOOK HOW FAR YOU'VE COME
        </motion.h2>
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          style={{ fontSize: '1.2rem', color: 'var(--text-secondary)' }}
        >
          A few moments worth remembering...
        </motion.p>
      </div>

      <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: '30px',
        justifyContent: 'center',
        padding: '20px'
      }}>
        {shuffledMemories.slice(0, 4).map((img, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, scale: 0.8, rotate: Math.random() * 20 - 10 }}
            animate={{ opacity: 1, scale: 1, rotate: Math.random() * 10 - 5 }}
            whileHover={{ scale: 1.05, rotate: 0, zIndex: 10 }}
            transition={{ delay: idx * 0.2, duration: 0.5 }}
            onClick={() => openModal(idx)}
            style={{
              width: '200px',
              height: '240px',
              backgroundColor: '#fff',
              padding: '10px 10px 40px 10px',
              borderRadius: '4px',
              boxShadow: '0 10px 25px rgba(0,0,0,0.5)',
              cursor: 'pointer'
            }}
          >
            <div className="image-placeholder" style={{ width: '100%', height: '100%', background: '#eee', color: '#666' }}>
              <img 
                src={img} 
                alt="Memory" 
                loading="lazy"
                onError={(e) => { e.target.style.display = 'none'; }}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        style={{ marginTop: '4rem', textAlign: 'center' }}
      >
        <button className="primary-button" onClick={onComplete}>
          WHAT'S NEXT? →
        </button>
      </motion.div>

      {/* Fullscreen Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
              position: 'fixed',
              top: 0,
              left: 0,
              width: '100vw',
              height: '100vh',
              backgroundColor: 'rgba(0,0,0,0.9)',
              backdropFilter: 'blur(10px)',
              zIndex: 100,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '20px'
            }}
          >
            <button 
              onClick={closeModal}
              style={{ position: 'absolute', top: '20px', right: '20px', background: 'transparent', color: '#fff' }}
            >
              <X size={32} />
            </button>
            
            <motion.div
              key={selectedImage}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              style={{ maxWidth: '90%', maxHeight: '60vh', marginBottom: '2rem' }}
            >
              <img 
                src={selectedImage} 
                alt="Selected Memory" 
                style={{ 
                  maxWidth: '100%', 
                  maxHeight: '60vh', 
                  objectFit: 'contain',
                  borderRadius: '10px',
                  boxShadow: '0 0 40px rgba(255,255,255,0.1)'
                }} 
              />
            </motion.div>
            
            <motion.p 
              key={currentCaption}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              style={{ fontSize: '1.5rem', fontStyle: 'italic', marginBottom: '2rem' }}
            >
              "{currentCaption}"
            </motion.p>

            <button className="primary-button" onClick={nextMemory} style={{ background: 'transparent', border: '1px solid var(--accent-pink)' }}>
              ONE MORE MEMORY →
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default MemoryGallery;
