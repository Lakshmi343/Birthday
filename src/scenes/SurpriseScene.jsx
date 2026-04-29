import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';

export default function SurpriseScene({ onRestart }) {
  useEffect(() => {
    // Fire confetti cannons
    const duration = 15 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    const randomInRange = (min, max) => Math.random() * (max - min) + min;

    const interval = setInterval(function() {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);
      
      confetti({
        ...defaults, particleCount,
        origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 }
      });
      confetti({
        ...defaults, particleCount,
        origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 }
      });
    }, 250);

    return () => clearInterval(interval);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1.5 }}
      className="absolute inset-0 flex flex-col items-center justify-center p-4 z-10"
    >
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.5, type: 'spring', stiffness: 50 }}
        className="text-center"
      >
        <motion.div
          animate={{ 
            scale: [1, 1.2, 1],
            textShadow: [
              "0 0 20px rgba(255,105,180,0.5)",
              "0 0 60px rgba(255,105,180,0.8)",
              "0 0 20px rgba(255,105,180,0.5)"
            ]
          }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          className="text-9xl mb-8"
        >
          ❤️
        </motion.div>
        
        <h1 className="text-5xl md:text-7xl font-serif mb-6 text-glow font-bold">
          Happy Birthday!
        </h1>
        
        <p className="text-2xl md:text-3xl font-light text-white/90 italic max-w-2xl mx-auto leading-relaxed mb-12">
          "You mean absolutely everything to me. I love you more than words can say."
        </p>

        <motion.button
          onClick={onRestart}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="text-white/50 hover:text-white underline tracking-widest uppercase text-sm transition-colors"
        >
          Relive the journey
        </motion.button>
      </motion.div>
    </motion.div>
  );
}
