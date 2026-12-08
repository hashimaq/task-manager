import { Home, Bell, MessageSquare, BarChart2, Settings, Trash2, LogOut, Aperture } from 'lucide-react';

function Sidebar() {
  return (
    <aside className="hidden md:flex w-20 bg-sidebar-bg dark:bg-dark-sidebar flex-col items-center py-6 border-r border-gray-200 dark:border-gray-800 transition-colors h-screen sticky top-0">
      
      {/* LOGO (Aperture use kiya hai jo perfectly clean hai) */}
      <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center text-white mb-10 shadow-lg shadow-primary/40 cursor-pointer hover:scale-105 transition-transform" title="Taskboard">
        <Aperture size={28} strokeWidth={2.5} />
      </div>

      <nav className="flex flex-col gap-3 flex-1 w-full px-3">
        <button className="w-full aspect-square rounded-xl flex items-center justify-center bg-primary text-white shadow-md transition-colors" title="Home">
          <Home size={22} />
        </button>
        <button className="w-full aspect-square rounded-xl flex items-center justify-center text-text-muted hover:bg-primary-light hover:text-primary transition-colors" title="Notifications">
          <Bell size={22} />
        </button>
        <button className="w-full aspect-square rounded-xl flex items-center justify-center text-text-muted hover:bg-primary-light hover:text-primary transition-colors" title="Messages">
          <MessageSquare size={22} />
        </button>
        <button className="w-full aspect-square rounded-xl flex items-center justify-center text-text-muted hover:bg-primary-light hover:text-primary transition-colors" title="Analytics">
          <BarChart2 size={22} />
        </button>
      </nav>

      <div className="flex flex-col gap-3 w-full px-3 mt-auto">
        <button className="w-full aspect-square rounded-xl flex items-center justify-center text-text-muted hover:bg-primary-light hover:text-primary transition-colors" title="Settings">
          <Settings size={22} />
        </button>
        <button className="w-full aspect-square rounded-xl flex items-center justify-center text-text-muted hover:bg-primary-light hover:text-primary transition-colors" title="Trash">
          <Trash2 size={22} />
        </button>
        <button className="w-full aspect-square rounded-xl flex items-center justify-center text-text-muted hover:bg-red-100 hover:text-red-500 transition-colors" title="Logout">
          <LogOut size={22} />
        </button>
      </div>

    </aside>
  );
}

export default Sidebar;