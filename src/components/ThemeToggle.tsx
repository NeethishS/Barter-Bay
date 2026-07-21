import { Moon, Sun } from 'lucide-react';
import { useTheme } from './ThemeContext';

export default function ThemeToggle() {
  const { isDark, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className="fixed top-6 right-6 z-50 p-3 bg-white/10 hover:bg-white/20 dark:bg-gray-800/50 dark:hover:bg-gray-700/50 backdrop-blur-lg border border-white/20 dark:border-gray-600/30 rounded-full transition-all duration-300 hover:scale-110 group"
      aria-label="Toggle theme"
    >
      {isDark ? (
        <Sun size={20} className="text-yellow-400 group-hover:rotate-180 transition-transform duration-500" />
      ) : (
        <Moon size={20} className="text-blue-300 group-hover:rotate-12 transition-transform duration-300" />
      )}
    </button>
  );
}