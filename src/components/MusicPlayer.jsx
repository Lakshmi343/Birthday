import React, { useEffect, useRef } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { Howl } from 'howler';

export default function MusicPlayer({ isPlaying, setIsPlaying }) {
  const soundRef = useRef(null);

  useEffect(() => {
    // We're using a placeholder romantic piano track from a public source
    // In a real app, you would place 'music.mp3' in the public folder and reference it here.
    soundRef.current = new Howl({
      src: ['https://cdn.pixabay.com/download/audio/2022/05/16/audio_0152c10b4f.mp3?filename=romantic-piano-110034.mp3'],
      html5: true,
      loop: true,
      volume: 0.5,
    });

    return () => {
      if (soundRef.current) {
        soundRef.current.unload();
      }
    };
  }, []);

  useEffect(() => {
    if (isPlaying) {
      soundRef.current?.play();
    } else {
      soundRef.current?.pause();
    }
  }, [isPlaying]);

  return (
    <button
      onClick={() => setIsPlaying(!isPlaying)}
      className="fixed bottom-6 right-6 z-50 p-4 rounded-full glass-panel hover:bg-white/20 transition-all duration-300"
    >
      {isPlaying ? (
        <Volume2 className="text-white w-6 h-6" />
      ) : (
        <VolumeX className="text-white w-6 h-6" />
      )}
    </button>
  );
}
