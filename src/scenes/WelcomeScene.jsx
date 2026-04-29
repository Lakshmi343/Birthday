import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export default function WelcomeScene({ onNext }) {
  const [text, setText] = useState('');
  const fullText = "Happy Birthday My Love ❤️";

  useEffect(() => {
    let i = 0;
    const timer = setInterval(() => {
      if (i < fullText.length) {
        setText(fullText.slice(0, i + 1));
        i++;
      } else {
        clearInterval(timer);
      }
    }, 150);

    return () => clearInterval(timer);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, y: -50 }}
      transition={{ duration: 1 }}
      className="flex flex-col items-center justify-center w-full h-full p-4 text-center"
    >
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.5, duration: 1.5 }}
        className="glass-panel p-10 md:p-16 rounded-3xl max-w-2xl w-full mx-4"
      >
        <h1 className="text-4xl md:text-6xl font-serif mb-8 text-glow h-24 flex items-center justify-center">
          {text}
          <motion.span
            animate={{ opacity: [1, 0] }}
            transition={{ repeat: Infinity, duration: 0.8 }}
            className="inline-block w-1 h-10 md:h-14 bg-white ml-2"
          />
        </h1>
        
        <p className="text-lg md:text-xl text-white/80 font-light mb-12">
          A special journey just for you...
        </p>

        <motion.button
          whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(255, 105, 180, 0.5)" }}
          whileTap={{ scale: 0.95 }}
          onClick={onNext}
          className="px-8 py-4 bg-gradient-to-r from-pink-500 to-purple-500 rounded-full text-white font-semibold tracking-wider uppercase text-sm shadow-[0_0_15px_rgba(255,105,180,0.5)] transition-all"
        >
          Start Journey
        </motion.button>
      </motion.div>
    </motion.div>
  );
}
