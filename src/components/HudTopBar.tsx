import HealthBar from '@/components/ui/8bit/health-bar';
import InventoryMenu from './InventoryMenu';

export default function HudTopBar() {
  return (
    <div
      className="fixed top-0 left-0 w-full flex items-center justify-between z-[999] retro-hud-bar px-4 sm:px-8 md:px-12"
      style={{
        paddingTop: 'max(env(safe-area-inset-top), 2rem)',
        paddingLeft: 'max(env(safe-area-inset-left), 2rem)',
        paddingRight: 'max(env(safe-area-inset-right), 2rem)',
        boxSizing: 'border-box',
      }}
    >
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 sm:w-10 sm:h-10 bg-[#23233a] border-2 border-[#b4befe] rounded-md flex items-center justify-center text-xl sm:text-2xl select-none">
          <span role="img" aria-label="avatar">👾</span>
        </div>
        <div className="flex flex-col">
          <span className="retro text-[#b4befe] text-sm sm:text-base font-bold">hexdev</span>
          <span className="retro text-xs text-[#a6adc8]">Level 69</span>
        </div>
      </div>
      <div className="flex flex-col items-end">
        <span className="retro text-xs text-[#a6adc8] mb-1">HP</span>
        <HealthBar value={90} variant="retro" className="w-28 sm:w-40 h-3 sm:h-4" />
      </div>
          <InventoryMenu />
    </div>
  );
}
