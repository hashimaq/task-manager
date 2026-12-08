import { Search, Moon, Sun } from 'lucide-react';

function Header({ isDark, toggleTheme }) {
  return (
    <header className="h-[80px] bg-sidebar-bg dark:bg-dark-sidebar flex items-center justify-between px-6 md:px-8 border-b border-gray-200 dark:border-gray-800 transition-colors sticky top-0 z-10">
      
      {/* SEARCH BAR */}
      <div className="flex items-center gap-3 w-full max-w-md bg-app-bg dark:bg-dark-app px-4 py-2.5 rounded-lg border border-transparent focus-within:border-primary/30 transition-all">
        <Search size={18} className="text-text-muted" />
        <input
          type="text"
          placeholder="Search tasks..."
          className="bg-transparent border-none outline-none text-sm w-full text-text-main dark:text-white placeholder:text-text-muted"
        />
      </div>

      {/* RIGHT SIDE (Theme + Profile) */}
      <div className="flex items-center gap-6 pl-4">
        <button 
          onClick={toggleTheme}
          className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 text-text-muted transition-colors"
        >
          {isDark ? <Sun size={20} /> : <Moon size={20} />}
        </button>

        {/* Profile Image + Info */}
        <div className="flex items-center gap-3 cursor-pointer">
          <img
            src="/hashim.jpg" // Tumhari photo public folder se load hogi
            alt="User avatar"
            className="w-10 h-10 rounded-full object-cover border-2 border-transparent hover:border-primary transition-all"
          />
          <div className="hidden md:flex flex-col min-w-0 pr-2">
            <span className="text-[14px] font-bold text-text-main dark:text-white leading-tight truncate">Hashim Qureshi</span>
            <span className="text-[12px] text-text-muted truncate">hashim.qureshi@extrav.co</span>
          </div>
        </div>
      </div>

    </header>
  );
}

export default Header;