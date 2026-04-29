import React, { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import Background3D from './components/Background3D';
import MusicPlayer from './components/MusicPlayer';

import LoadingScreen from './scenes/LoadingScreen';
import WelcomeScene from './scenes/WelcomeScene';
import StoryScene from './scenes/StoryScene';
import GalleryScene from './scenes/GalleryScene';
import LoveBookScene from './scenes/LoveBookScene';
import SurpriseScene from './scenes/SurpriseScene';

function App() {
  const [currentScene, setCurrentScene] = useState(0);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);

  const nextScene = () => {
    setCurrentScene((prev) => prev + 1);
  };

  const setScene = (index) => {
    setCurrentScene(index);
  }

  return (
    <div className="relative w-full h-screen overflow-hidden bg-gradient-to-br from-[#0f0c29] via-[#302b63] to-[#24243e]">
      {/* 3D Background always rendering but adapts to scene */}
      <Background3D sceneIndex={currentScene} />
      
      {/* Global Music Player */}
      <MusicPlayer isPlaying={isMusicPlaying} setIsPlaying={setIsMusicPlaying} />

      {/* Main Content Area */}
      <div className="absolute inset-0 w-full h-full z-10">
        <AnimatePresence mode="wait">
          {currentScene === 0 && <LoadingScreen key="loading" onComplete={nextScene} />}
          {currentScene === 1 && <WelcomeScene key="welcome" onNext={nextScene} />}
          {currentScene === 2 && <StoryScene key="story" onNext={nextScene} />}
          {currentScene === 3 && <GalleryScene key="gallery" onNext={nextScene} />}
          {currentScene === 4 && <LoveBookScene key="book" onNext={nextScene} />}
          {currentScene === 5 && <SurpriseScene key="surprise" onRestart={() => setScene(1)} />}
        </AnimatePresence>
      </div>
    </div>
  );
}

export default App;
