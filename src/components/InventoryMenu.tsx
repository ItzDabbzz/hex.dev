import { FaDiscord, FaGithub, FaSteam, FaTelegram, FaTiktok } from 'react-icons/fa';
import { GiMinigun } from 'react-icons/gi';
import { SiRoblox, SiFivem } from 'react-icons/si';
import { MdOutlineSignalWifiStatusbarNull } from 'react-icons/md';

const links = [
  { href: 'https://guns.lol/hexdev', icon: <GiMinigun />, label: 'Guns.lol', color: 'bg-[#23233a] text-[#8080FF]' },
  { href: 'https://discord.com/users/_hexdev_', icon: <FaDiscord />, label: 'Discord', color: 'bg-[#23233a] text-[#7289DA]' },
  { href: 'https://www.tiktok.com/@hex_dev_nerd', icon: <FaTiktok />, label: 'TikTok', color: 'bg-[#23233a] text-[#FFFFFF]' },
  { href: 'https://www.roblox.com/users/249893836/profile', icon: <SiRoblox />, label: 'Roblox', color: 'bg-[#23233a] text-[#FF1B1B]' },
  { href: 'https://steamcommunity.com/profiles/76561198836596654', icon: <FaSteam />, label: 'Steam', color: 'bg-[#23233a] text-[#24A1DE]' },
  { href: 'https://discord.gg/wethepeoplerp', icon: <SiFivem />, label: 'FiveM', color: 'bg-[#23233a] text-[#808080]' },
  { href: 'https://status.wethepeoplerp.com/', icon: <MdOutlineSignalWifiStatusbarNull />, label: 'Status', color: 'bg-[#23233a] text-[#ff9e64]' },
];

export default function InventoryMenu() {
  return (
    <>
      {/* Left floating - visible on sm and up */}
      <div
        className="hidden sm:flex fixed left-6 top-1/2 -translate-y-1/2 flex-col gap-3 z-[999]"
        style={{
          marginTop: 'max(env(safe-area-inset-top), 0px)',
          marginBottom: 'max(env(safe-area-inset-bottom), 0px)',
        }}
      >
        {links.map((link) => (
          <a
            key={link.label}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={link.label}
            className={`group flex items-center justify-center w-12 h-12 rounded-full border-4 border-[#fff] shadow-lg pixel-border ${link.color} transition-all duration-150 hover:border-[#f38ba8] focus:border-[#f38ba8] hover:scale-110 focus:scale-110 focus:outline-none relative`}
          >
            <span className="drop-shadow-lg flex items-center justify-center text-lg">{link.icon}</span>
            <span className="absolute left-full ml-2 top-1/2 -translate-y-1/2 bg-[#181818] text-[#b4befe] retro text-[10px] px-2 py-1 rounded shadow-lg border-2 border-[#fff] opacity-0 group-hover:opacity-100 group-focus:opacity-100 transition-opacity pointer-events-none whitespace-nowrap">
              {link.label}
            </span>
          </a>
        ))}
      </div>

      {/* Bottom center bar - visible only on xs (slightly smaller on mobile) */}
      <div className="sm:hidden fixed bottom-3 left-1/2 -translate-x-1/2 z-[999]">
        <div className="flex items-center gap-2 bg-[#181818dd] px-2 py-1 rounded-full border-2 border-[#fff] shadow-md">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={link.label}
              className={`flex items-center justify-center w-8 h-8 rounded-full ${link.color} transition-transform duration-150 hover:scale-110 focus:scale-110`}
            >
              <span className="text-sm">{link.icon}</span>
            </a>
          ))}
        </div>
      </div>
    </>
  );
}
