import { useContext } from 'react';
import { ThemeContext } from '../context/ThemeContext';
import { FaMagic } from 'react-icons/fa';

export default function ThemeSwitcher() {
  const { activeTheme, nextTheme } = useContext(ThemeContext);

  return (
    // Yahan 'items-center' ki jagah 'items-end' kar diya hai
    <div className="fixed right-6 bottom-10 z-[999] flex flex-col items-end gap-2">
      
      {/* Chhota text jo bata raha hai kaunsi theme active hai */}
      <div className="bg-black/50 text-white text-xs px-3 py-1 rounded-full backdrop-blur-md border border-white/10 capitalize tracking-wider font-semibold shadow-lg">
        {activeTheme} Mode
      </div>

      {/* Static Magic Button - No jumping animation */}
      <button
        onClick={nextTheme}
        className="w-14 h-14 bg-[var(--accent-color)] text-[var(--bg-color)] rounded-full flex items-center justify-center shadow-[0_0_20px_var(--accent-color)] transition-colors duration-300 cursor-pointer hover:opacity-90"
        title="Change Theme"
      >
        <FaMagic size={24} />
      </button>
    </div>
  );
}