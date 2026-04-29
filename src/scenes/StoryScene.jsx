import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const StorySection = ({ title, content, isReversed, image }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 1 }}
      className={`flex flex-col ${isReversed ? 'md:flex-row-reverse' : 'md:flex-row'} items-center gap-8 min-h-[70vh] py-16`}
    >
      <div className="flex-1 w-full relative">
        <div className="absolute inset-0 bg-pink-500/20 blur-3xl rounded-full transform scale-150"></div>
        <img 
          src={image} 
          alt={title} 
          className="relative z-10 w-full h-[400px] object-cover rounded-3xl shadow-2xl glass-panel"
        />
      </div>
      
      <div className="flex-1 space-y-6 text-center md:text-left px-4">
        <h2 className="text-3xl md:text-5xl font-serif text-glow mb-4">{title}</h2>
        <p className="text-lg md:text-xl font-light text-white/80 leading-relaxed">
          {content}
        </p>
      </div>
    </motion.div>
  );
};

export default function StoryScene({ onNext }) {
  const containerRef = useRef(null);
  
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, y: -50 }}
      transition={{ duration: 1 }}
      className="absolute inset-0 overflow-y-auto overflow-x-hidden scroll-smooth"
      ref={containerRef}
    >
      <div className="max-w-6xl mx-auto px-6 py-24 space-y-32">
        <div className="text-center mb-32">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 1 }}
            className="text-5xl md:text-7xl font-serif text-glow mb-6"
          >
            Our Story
          </motion.h1>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5, duration: 1 }}
            className="w-1 h-24 bg-gradient-to-b from-pink-500 to-transparent mx-auto"
          />
        </div>

        <StorySection 
          title="The Day We Met"
          content="Do you remember that moment? The world seemed to stop just for a second. It was the beginning of something more beautiful than I ever could have imagined. Every day since then has been a blessing."
          image="https://images.unsplash.com/photo-1518199266791-5375a83190b7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
          isReversed={false}
        />

        <StorySection 
          title="Our Memories"
          content="From our spontaneous late-night adventures to the quiet evenings spent just holding each other. Each memory we've made is a treasure I keep close to my heart. We've built our own little world, filled with laughter and love."
          image="https://images.unsplash.com/photo-1522673607200-164d1b6ce486?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
          isReversed={true}
        />

        <StorySection 
          title="Why I Love You"
          content="I love your smile, the way your eyes light up when you're excited, and how you make everything feel okay when things get tough. You're my rock, my safe place, and my greatest adventure."
          image="https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
          isReversed={false}
        />

        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="flex justify-center py-24"
        >
          <button
            onClick={onNext}
            className="px-8 py-4 bg-white/10 hover:bg-white/20 border border-white/30 rounded-full text-white font-medium tracking-wider uppercase backdrop-blur-md transition-all duration-300"
          >
            See Our Gallery
          </button>
        </motion.div>
      </div>
    </motion.div>
  );
}
