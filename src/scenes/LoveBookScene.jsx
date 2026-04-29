import React, { forwardRef, useRef } from 'react';
import { motion } from 'framer-motion';
import HTMLFlipBook from 'react-pageflip';

const Page = forwardRef((props, ref) => {
  return (
    <div className="demoPage bg-[#fcf8f2] flex flex-col justify-center items-center p-8 shadow-inner relative" ref={ref}>
      <div className="absolute inset-0 bg-orange-900/5 pointer-events-none" style={{ backgroundSize: '100% 2px', backgroundImage: 'linear-gradient(rgba(0,0,0,0.05) 1px, transparent 1px)' }}></div>
      <div className="z-10 w-full h-full border-2 border-double border-[#d2b48c] p-6 flex flex-col items-center text-center justify-center">
        {props.children}
      </div>
      <p className="absolute bottom-4 text-xs text-gray-400 font-serif">Page {props.number}</p>
    </div>
  );
});

export default function LoveBookScene({ onNext }) {
  const bookRef = useRef();

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.1 }}
      transition={{ duration: 1 }}
      className="absolute inset-0 flex flex-col items-center justify-center overflow-hidden py-10"
    >
      <h2 className="text-4xl font-serif text-glow mb-10 text-center">Our Book of Love</h2>
      
      <div className="hidden md:block shadow-[0_0_50px_rgba(255,105,180,0.3)] rounded-r-lg">
        <HTMLFlipBook 
          width={400} 
          height={600} 
          size="fixed"
          minWidth={315}
          maxWidth={1000}
          minHeight={400}
          maxHeight={1533}
          maxShadowOpacity={0.5}
          showCover={true}
          mobileScrollSupport={true}
          className="rounded-lg overflow-hidden"
          ref={bookRef}
        >
          {/* Cover */}
          <Page number={1}>
            <div className="text-center">
              <h1 className="text-4xl font-serif text-pink-800 mb-6 font-bold">To My Love</h1>
              <p className="text-gray-600 italic">A collection of reasons why you are my everything.</p>
              <div className="mt-12 text-6xl">❤️</div>
            </div>
          </Page>

          {/* Page 2 */}
          <Page number={2}>
            <h3 className="text-2xl font-serif text-pink-700 mb-6">Chapter 1</h3>
            <p className="text-gray-700 text-lg leading-relaxed font-light">
              You are the first thing I think of when I wake up and the last thought before I fall asleep.
            </p>
          </Page>

          {/* Page 3 */}
          <Page number={3}>
            <img 
              src="https://images.unsplash.com/photo-1518199266791-5375a83190b7?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" 
              alt="Memory" 
              className="w-full h-64 object-cover rounded-md mb-6 shadow-md"
            />
            <p className="text-gray-700 italic">Every moment with you is magic.</p>
          </Page>

          {/* Page 4 */}
          <Page number={4}>
            <h3 className="text-2xl font-serif text-pink-700 mb-6">Your Smile</h3>
            <p className="text-gray-700 text-lg leading-relaxed font-light">
              Your smile can light up the darkest of rooms and cure the saddest of days. I promise to spend my life keeping that smile on your face.
            </p>
          </Page>

          {/* Page 5 */}
          <Page number={5}>
            <h3 className="text-2xl font-serif text-pink-700 mb-6">Forever</h3>
            <p className="text-gray-700 text-lg leading-relaxed font-light mb-8">
              Happy Birthday, my love. Here's to a hundred more birthdays together.
            </p>
            <p className="text-pink-600 font-bold signature font-serif text-xl">Yours Always.</p>
          </Page>
        </HTMLFlipBook>
      </div>

      <div className="md:hidden text-center text-white/80 max-w-sm px-6">
        <p className="mb-8">Please view on a larger screen to experience the interactive Love Book, or continue to the final surprise!</p>
      </div>

      <motion.button
        onClick={onNext}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="mt-12 px-8 py-3 bg-white/10 hover:bg-white/20 border border-white/30 rounded-full text-white font-medium tracking-wider uppercase backdrop-blur-md transition-all duration-300"
      >
        One Last Surprise
      </motion.button>
    </motion.div>
  );
}
