import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export default function LoadingScreen({ onComplete }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Simulate loading progress since we don't have heavy 3D assets
    const duration = 3000;
    const intervalTime = 30;
    const steps = duration / intervalTime;
    let currentStep = 0;

    const interval = setInterval(() => {
      currentStep++;
      const newProgress = Math.min((currentStep / steps) * 100, 100);
      setProgress(newProgress);

      if (currentStep >= steps) {
        clearInterval(interval);
        setTimeout(onComplete, 500); // brief pause at 100%
      }
    }, intervalTime);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1.5, ease: 'easeInOut' }}
      className="flex flex-col items-center justify-center w-full h-full text-white"
    >
      <motion.div
        animate={{ scale: [1, 1.1, 1] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        className="w-24 h-24 mb-8"
      >
        <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full text-pink-500 drop-shadow-[0_0_15px_rgba(236,72,153,0.8)]">
          <path d="M12 21.35L10.55 20.03C5.4 15.36 2 12.28 2 8.5C2 5.42 4.42 3 7.5 3C9.24 3 10.91 3.81 12 5.09C13.09 3.81 14.76 3 16.5 3C19.58 3 22 5.42 22 8.5C22 12.28 18.6 15.36 13.45 20.04L12 21.35Z" fill="currentColor" />
        </svg>
      </motion.div>

      <h2 className="text-2xl font-light tracking-wider mb-6 text-glow">
        Something special is loading...
      </h2>

      <div className="w-64 h-1 bg-white/20 rounded-full overflow-hidden">
        <motion.div
          style={{ width: `${Math.max(progress, 10)}%` }}
          className="h-full bg-pink-500 rounded-full transition-all duration-75"
        />
      </div>
      <p className="mt-2 text-sm text-white/70">{Math.round(progress)}%</p>
    </motion.div>
  );
}
