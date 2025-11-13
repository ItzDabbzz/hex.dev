
"use client";
import { useRef, useState, useEffect, useImperativeHandle, forwardRef } from 'react';
import { Button } from '@/components/ui/8bit/button';
import { Progress } from '@/components/ui/8bit/progress';
import { Kbd } from '@/components/ui/8bit/kbd';

export interface RetroMusicControllerHandle {
  play: () => void;
}

interface RetroMusicControllerProps {
  src: string;
  title: string;
}


const RetroMusicController = forwardRef<RetroMusicControllerHandle, RetroMusicControllerProps>(
  ({ src, title }, ref) => {
    const audioRef = useRef<HTMLAudioElement | null>(null);
    const [isPlaying, setIsPlaying] = useState(false);
    const [currentTime, setCurrentTime] = useState(0);
    const [duration, setDuration] = useState(0);
    const [volume, setVolume] = useState(0.02);

    useImperativeHandle(ref, () => ({
      play: () => {
        if (audioRef.current) {
          audioRef.current.volume = volume;
          audioRef.current.play();
        }
      }
    }));

    useEffect(() => {
      if (audioRef.current) {
        audioRef.current.volume = volume;
      }
    }, [volume]);

    const togglePlay = () => {
      if (!audioRef.current) return;
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
    };

    const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
      if (audioRef.current) {
        audioRef.current.currentTime = parseFloat(e.target.value);
      }
    };

    const handleVolume = (e: React.ChangeEvent<HTMLInputElement>) => {
      setVolume(parseFloat(e.target.value));
    };

    useEffect(() => {
      const audio = audioRef.current;
      if (!audio) return;
      const update = () => {
        setCurrentTime(audio.currentTime);
        setDuration(audio.duration || 0);
      };
      audio.addEventListener('timeupdate', update);
      audio.addEventListener('loadedmetadata', update);
      audio.addEventListener('play', () => setIsPlaying(true));
      audio.addEventListener('pause', () => setIsPlaying(false));
      return () => {
        audio.removeEventListener('timeupdate', update);
        audio.removeEventListener('loadedmetadata', update);
        audio.removeEventListener('play', () => setIsPlaying(true));
        audio.removeEventListener('pause', () => setIsPlaying(false));
      };
    }, []);

    // Spacebar toggles play/pause
    useEffect(() => {
      const onKeyDown = (e: KeyboardEvent) => {
        if (e.code === 'Space') {
          e.preventDefault();
          togglePlay();
        }
      };
      window.addEventListener('keydown', onKeyDown);
      return () => window.removeEventListener('keydown', onKeyDown);
    });

    return (
      <div
    className="retro-music-controller fixed bottom-7 left-1/2 -translate-x-1/2 z-[999] flex flex-col items-center px-4 py-2 bg-[#181818f8] border-4 border-[#fff] rounded-2xl shadow-2xl retro pixel-border"
        style={{
          minWidth: 220,
          maxWidth: 460,
          boxShadow: '0 0 0 4px #222, 0 0 16px 2px #000',
        }}
      >
        <div className="flex items-center gap-2 w-full justify-between mb-1">
          <button
            className="retro-music-btn px-2 py-1 bg-[#232323] border-2 border-[#b4befe] rounded-md shadow retro hover:bg-[#313244] focus:outline-none focus:ring-2 focus:ring-[#f38ba8]"
            onClick={togglePlay}
            aria-label={isPlaying ? 'Pause' : 'Play'}
          >
            {isPlaying ? (
              <span className="text-[#f38ba8] text-lg">❚❚</span>
            ) : (
              <span className="text-[#a6e3a1] text-lg">▶</span>
            )}
          </button>
          <span className="retro text-xs text-[#b4befe] truncate w-full text-center px-2 max-w-[120px]">
            {title}
          </span>
          <span className="retro-music-time text-xs text-[#a6adc8] w-10 text-right">
            {formatTime(currentTime)}
          </span>
        </div>
        <input
          type="range"
          min={0}
          max={duration}
          step={0.01}
          value={currentTime}
          onChange={handleSeek}
          className="retro-music-seek w-full mb-1 accent-[#b4befe]"
          style={{ height: 6, borderRadius: 4, background: '#232323', boxShadow: '0 1px 0 #fff' }}
        />
        {/* <div className="flex items-center gap-2 w-full justify-between">
          <span className="retro-music-time text-xs text-[#a6adc8] w-10">
            {formatTime(currentTime)}
          </span>
          <input
            type="range"
            min={0}
            max={1}
            step={0.01}
            value={volume}
            onChange={handleVolume}
            className="retro-music-volume w-20 accent-[#f38ba8]"
            style={{ height: 6, borderRadius: 4, background: '#232323', boxShadow: '0 1px 0 #fff' }}
          />
          <span className="retro-music-time text-xs text-[#a6adc8] w-10 text-right">
            {formatTime(duration)}
          </span>
        </div> */}
        <audio
          ref={audioRef}
          src={src}
          preload="auto"
          onEnded={() => setIsPlaying(false)}
          style={{ display: 'none' }}
        />
      </div>
    );
  }
);

export default RetroMusicController;



function formatTime(sec: number) {
  if (!isFinite(sec)) return '0:00';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${s.toString().padStart(2, '0')}`;
}
