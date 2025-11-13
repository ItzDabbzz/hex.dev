import { Button } from '@/components/ui/8bit/button';

interface RetroEntryScreenProps {
  show: boolean;
  onEnter: () => void;
}

export default function RetroEntryScreen({ show, onEnter }: RetroEntryScreenProps) {
  if (!show) return null;
  return (
    <div className="fixed inset-0 z-[1000] flex items-center justify-center bg-black/80 backdrop-blur-[2px] retro-entry-bg">
      <div className="flex flex-col items-center gap-8">
        <h1 className="retro text-3xl text-[#b4befe] drop-shadow-lg mb-2 text-center">WELCOME</h1>
        <Button font="retro" size="lg" variant="default" className="retro px-10 py-4 text-xl animate-pulse" onClick={onEnter}>
          ENTER SITE
        </Button>
        <p className="retro text-xs text-[#a6adc8] mt-4 text-center">Click to enter and start the music</p>
      </div>
      <div className="retro-scanlines pointer-events-none absolute inset-0" />
    </div>
  );
}
