'use client';

import { useState, useRef } from 'react';
import { Play, Pause, Volume2, CloudRain, Waves, TreePine } from 'lucide-react';

const SOUNDS = [
  { id: 'rain', label: 'Rain', icon: CloudRain, url: 'https://cdn.pixabay.com/audio/2022/02/22/audio_c3beba12f8.mp3' },
  { id: 'ocean', label: 'Ocean Waves', icon: Waves, url: 'https://cdn.pixabay.com/audio/2021/08/09/audio_82bd92911b.mp3' },
  { id: 'forest', label: 'Forest', icon: TreePine, url: 'https://cdn.pixabay.com/audio/2021/09/06/audio_2c54ee9ba4.mp3' }
];

export default function AmbientPlayer() {
  const [activeSound, setActiveSound] = useState<string | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.5);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const toggleSound = (soundId: string, url: string) => {
    if (activeSound === soundId) {
      // Toggle play/pause if same sound
      if (isPlaying) {
        audioRef.current?.pause();
        setIsPlaying(false);
      } else {
        audioRef.current?.play();
        setIsPlaying(true);
      }
    } else {
      // Change sound
      setActiveSound(soundId);
      if (audioRef.current) {
        audioRef.current.src = url;
        audioRef.current.volume = volume;
        audioRef.current.play();
        setIsPlaying(true);
      }
    }
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    setVolume(val);
    if (audioRef.current) {
      audioRef.current.volume = val;
    }
  };

  return (
    <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-sm border border-transparent dark:border-slate-800 p-8 h-full flex flex-col">
      <h2 className="text-xl font-medium text-slate-700 dark:text-slate-200 mb-2">Ambient Sounds</h2>
      <p className="text-slate-500 dark:text-slate-400 text-sm mb-6">Select a soundscape to focus or relax.</p>

      <audio ref={audioRef} loop />

      <div className="grid grid-cols-3 gap-4 mb-8 flex-grow">
        {SOUNDS.map((sound) => {
          const Icon = sound.icon;
          const isActive = activeSound === sound.id;
          return (
            <button
              key={sound.id}
              onClick={() => toggleSound(sound.id, sound.url)}
              className={`flex flex-col items-center justify-center p-4 rounded-2xl transition-all ${
                isActive ? 'bg-emerald-500 text-white shadow-md' : 'bg-slate-50 dark:bg-slate-800 text-slate-500 dark:text-slate-400 hover:bg-emerald-50 dark:hover:bg-emerald-900/30 hover:text-emerald-600 dark:hover:text-emerald-400'
              }`}
            >
              <Icon className="w-8 h-8 mb-2" />
              <span className="text-xs font-medium">{sound.label}</span>
              {isActive && (
                <div className="mt-2 text-white">
                  {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                </div>
              )}
            </button>
          );
        })}
      </div>

      <div className="flex items-center gap-4 mt-auto">
        <Volume2 className="w-5 h-5 text-slate-400 dark:text-slate-500" />
        <input
          type="range"
          min="0"
          max="1"
          step="0.01"
          value={volume}
          onChange={handleVolumeChange}
          className="w-full h-2 bg-slate-100 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-emerald-500 dark:accent-emerald-400"
        />
      </div>
    </div>
  );
}
