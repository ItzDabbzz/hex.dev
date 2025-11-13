import { useRef, useImperativeHandle, forwardRef } from 'react';
import { Button } from '@/components/ui/8bit/button';

interface RetroMusicPlayerHandle {
  play: () => void;
}

interface RetroMusicPlayerProps {
  src: string;
  title: string;
}

const RetroMusicPlayer = forwardRef<RetroMusicPlayerHandle, RetroMusicPlayerProps>(
  ({ src, title }, ref) => {
    const audioRef = useRef<HTMLAudioElement | null>(null);

    useImperativeHandle(ref, () => ({
      play: () => {
        if (audioRef.current) {
          audioRef.current.volume = 0.2;
          audioRef.current.play();
        }
      },
    }));

    return (
      <audio ref={audioRef} src={src} preload="auto" />
    );
  }
);

export type { RetroMusicPlayerHandle };
export default RetroMusicPlayer;
