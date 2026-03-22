import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipBack, SkipForward, Volume2, Music, ListMusic, ChevronUp, ChevronDown, GripVertical } from 'lucide-react';
import { Track } from '../types';

const INITIAL_TRACKS: Track[] = [
  {
    id: '1',
    title: 'Neon Dreams',
    artist: 'SynthWave AI',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    cover: 'https://picsum.photos/seed/neon1/300/300',
  },
  {
    id: '2',
    title: 'Cyber Runner',
    artist: 'Electronic Pulse',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
    cover: 'https://picsum.photos/seed/cyber/300/300',
  },
  {
    id: '3',
    title: 'Midnight Grid',
    artist: 'Retro Future',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
    cover: 'https://picsum.photos/seed/grid/300/300',
  },
];

export const MusicPlayer: React.FC = () => {
  const [queue, setQueue] = useState<Track[]>(INITIAL_TRACKS);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [showQueue, setShowQueue] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  const currentTrack = queue[currentIndex];

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(() => setIsPlaying(false));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentIndex, queue]);

  const togglePlay = () => setIsPlaying(!isPlaying);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % queue.length);
    setProgress(0);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + queue.length) % queue.length);
    setProgress(0);
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const current = audioRef.current.currentTime;
      const duration = audioRef.current.duration;
      if (duration) {
        setProgress((current / duration) * 100);
      }
    }
  };

  const handleEnded = () => {
    handleNext();
  };

  const moveTrack = (index: number, direction: 'up' | 'down') => {
    const newQueue = [...queue];
    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    
    if (targetIndex < 0 || targetIndex >= queue.length) return;

    // Swap tracks
    [newQueue[index], newQueue[targetIndex]] = [newQueue[targetIndex], newQueue[index]];
    
    // Update current index if the playing track moved
    if (currentIndex === index) {
      setCurrentIndex(targetIndex);
    } else if (currentIndex === targetIndex) {
      setCurrentIndex(index);
    }

    setQueue(newQueue);
  };

  return (
    <div className="w-full max-w-[400px] bg-black/80 backdrop-blur-xl p-6 border-2 border-neon-pink flex flex-col gap-6 shadow-[0_0_20px_rgba(255,0,255,0.2)] font-sans">
      <audio
        ref={audioRef}
        src={currentTrack.url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleEnded}
      />

      {!showQueue ? (
        <>
          <div className="flex items-center gap-5">
            <div className="relative w-24 h-24 flex-shrink-0 border-2 border-neon-blue p-1 shadow-[0_0_10px_#00ffff]">
              <img
                src={currentTrack.cover}
                alt={currentTrack.title}
                className="w-full h-full object-cover grayscale contrast-200 brightness-150"
                referrerPolicy="no-referrer"
              />
              <div className="absolute -top-1 -left-1 w-3 h-3 bg-neon-pink" />
              <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-neon-blue" />
              {isPlaying && (
                <div className="absolute inset-0 flex items-center justify-center bg-neon-pink/10">
                  <div className="flex gap-1 items-end h-8">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <div
                        key={i}
                        className="w-1.5 bg-neon-pink animate-pulse"
                        style={{ height: `${20 + Math.random() * 80}%` }}
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>
            <div className="flex-grow overflow-hidden">
              <h3 className="text-xl font-display neon-text-pink truncate glitch-text" data-text={currentTrack.title.toUpperCase()}>{currentTrack.title.toUpperCase()}</h3>
              <p className="text-xs text-neon-blue opacity-80 truncate uppercase tracking-[0.2em] font-sans">SRC: {currentTrack.artist.toUpperCase()}</p>
            </div>
          </div>

          <div className="space-y-3">
            <div className="h-2 w-full bg-neon-blue/10 border border-neon-blue/30 overflow-hidden">
              <div
                className="h-full bg-neon-blue shadow-[0_0_15px_#00ffff]"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </>
      ) : (
        <div className="flex flex-col gap-4 max-h-[250px] overflow-y-auto pr-3 custom-scrollbar">
          <div className="flex justify-between items-center mb-2 border-b border-neon-pink/30 pb-2">
            <h4 className="text-xs font-display neon-text-pink uppercase tracking-[0.3em] glitch-text" data-text="DATA_STACK">DATA_STACK</h4>
            <span className="text-[10px] text-neon-blue font-display">{queue.length}_NODES</span>
          </div>
          {queue.map((track, index) => (
            <div 
              key={track.id} 
              className={`flex items-center gap-4 p-3 transition-all ${currentIndex === index ? 'bg-neon-pink/20 border-l-4 border-neon-pink' : 'bg-white/5 border-l-4 border-transparent hover:bg-white/10'}`}
            >
              <div className="w-10 h-10 flex-shrink-0 border border-neon-blue/50">
                <img src={track.cover} className="w-full h-full object-cover grayscale" alt="" />
              </div>
              <div className="flex-grow overflow-hidden">
                <p className={`text-xs font-display truncate ${currentIndex === index ? 'neon-text-pink' : 'text-neon-blue'}`}>{track.title}</p>
                <p className="text-[10px] opacity-50 truncate uppercase tracking-tighter">{track.artist}</p>
              </div>
              <div className="flex flex-col gap-2">
                <button 
                  onClick={() => moveTrack(index, 'up')}
                  disabled={index === 0}
                  className="p-1 text-neon-blue hover:text-neon-pink disabled:opacity-10"
                >
                  <ChevronUp size={16} />
                </button>
                <button 
                  onClick={() => moveTrack(index, 'down')}
                  disabled={index === queue.length - 1}
                  className="p-1 text-neon-blue hover:text-neon-pink disabled:opacity-10"
                >
                  <ChevronDown size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="flex items-center justify-between border-t border-neon-blue/20 pt-4">
        <button className="p-2 text-neon-blue hover:text-neon-pink transition-colors">
          <Volume2 size={24} />
        </button>
        
        <div className="flex items-center gap-8">
          <button
            onClick={handlePrev}
            className="p-2 text-neon-blue hover:text-neon-pink transition-colors"
          >
            <SkipBack size={28} fill="currentColor" />
          </button>
          
          <button
            onClick={togglePlay}
            className="w-14 h-14 flex items-center justify-center bg-neon-pink text-black hover:scale-110 transition-transform shadow-[0_0_20px_#ff00ff]"
          >
            {isPlaying ? <Pause size={32} fill="currentColor" /> : <Play size={32} fill="currentColor" className="ml-1" />}
          </button>
          
          <button
            onClick={handleNext}
            className="p-2 text-neon-blue hover:text-neon-pink transition-colors"
          >
            <SkipForward size={28} fill="currentColor" />
          </button>
        </div>

        <button 
          onClick={() => setShowQueue(!showQueue)}
          className={`p-2 transition-all ${showQueue ? 'text-neon-pink' : 'text-neon-blue opacity-60 hover:opacity-100'}`}
        >
          <ListMusic size={24} />
        </button>
      </div>
    </div>
  );
};
