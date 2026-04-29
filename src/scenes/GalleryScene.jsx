import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const photos = [
  "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1518199266791-5375a83190b7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1494774157365-9e04c6720e47?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1507223707798-1e42dd744043?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
];

export default function GalleryScene({ onNext }) {
  const [selectedId, setSelectedId] = useState(null);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 1 }}
      className="absolute inset-0 overflow-y-auto overflow-x-hidden p-8"
    >
      <div className="max-w-6xl mx-auto py-12">
        <h2 className="text-4xl md:text-6xl font-serif text-center mb-12 text-glow">Our Beautiful Moments</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {photos.map((photo, index) => (
            <motion.div
              key={index}
              layoutId={`photo-${index}`}
              onClick={() => setSelectedId(index)}
              className="relative cursor-pointer overflow-hidden rounded-2xl aspect-square glass-panel group"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <motion.img 
                src={photo} 
                alt={`Memory ${index + 1}`} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <span className="text-white text-lg font-light tracking-widest">View Memory</span>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-20 flex justify-center pb-20">
          <button
            onClick={onNext}
            className="px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full text-white font-medium tracking-wider uppercase shadow-[0_0_20px_rgba(255,105,180,0.6)] hover:shadow-[0_0_30px_rgba(255,105,180,0.8)] transition-all duration-300 transform hover:-translate-y-1"
          >
            Open My Heart
          </button>
        </div>
      </div>

      <AnimatePresence>
        {selectedId !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedId(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm cursor-zoom-out"
          >
            <motion.div
              layoutId={`photo-${selectedId}`}
              className="relative w-full max-w-4xl max-h-[80vh] rounded-2xl overflow-hidden"
            >
              <img 
                src={photos[selectedId]} 
                alt={`Memory ${selectedId + 1}`} 
                className="w-full h-full object-contain"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
