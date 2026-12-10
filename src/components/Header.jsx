import { Search, Moon, Sun, Menu } from 'lucide-react';

function Header({ isDark, toggleTheme, searchQuery, setSearchQuery, onMenuClick }) {
  return (
    <header className="h-[80px] bg-sidebar-bg dark:bg-dark-sidebar flex items-center justify-between px-4 md:px-8 border-b border-gray-200 dark:border-gray-800 transition-colors sticky top-0 z-30">
      
      {/* Left Side (Menu + Search) */}
      <div className="flex items-center gap-3 w-full max-w-md">
        {/* Hamburger Menu */}
        <button onClick={onMenuClick} className="md:hidden p-2 -ml-2 text-text-muted hover:text-primary">
          <Menu size={24} />
        </button>

        {/* Search Bar */}
        <div className="flex items-center gap-3 w-full bg-gray-100 dark:bg-[#2A2A35] px-3 md:px-4 py-2.5 rounded-lg border border-transparent focus-within:border-primary/50 transition-all">
          <Search size={18} className="text-text-muted shrink-0" />
          <input
            type="text"
            placeholder="Search..."
            value={searchQuery} 
            onChange={(e) => setSearchQuery(e.target.value)} 
            className="bg-transparent border-none outline-none text-sm w-full text-text-main dark:text-white placeholder:text-text-muted"
          />
        </div>
      </div>

      {/* Right Side (Theme + Profile) */}
      <div className="flex items-center gap-3 md:gap-6 pl-4">
        
        {/* Theme Toggle */}
        <button onClick={toggleTheme} className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 text-text-muted transition-colors shrink-0">
          {isDark ? <Sun size={20} /> : <Moon size={20} />}
        </button>

        {/* Profile Section */}
        <div className="flex items-center gap-3 cursor-pointer">
          
          {/* Profile Image (Ye mobile pe bhi dikhegi) */}
          <img 
            src="/hashim.jpg" 
            alt="User avatar" 
            className="w-9 h-9 md:w-10 md:h-10 rounded-full object-cover border-2 border-transparent hover:border-primary transition-all shrink-0" 
          />
          
          {/* Naam aur Email (Ye sirf desktop pe dikhenge: hidden md:flex) */}
          <div className="hidden md:flex flex-col min-w-0 pr-2">
            <span className="text-[14px] font-bold text-text-main dark:text-white leading-tight truncate">Hashim Qureshi</span>
            <span className="text-[12px] text-text-muted truncate">hashim.qureshi@extravis.co</span>
          </div>

        </div>
      </div>

    </header>
  );
}

export default Header;