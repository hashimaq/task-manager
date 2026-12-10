import { Home, Bell, MessageSquare, BarChart2, Settings, Trash2, LogOut, Layers, X } from 'lucide-react';

function Sidebar({ activeTab, setActiveTab, isOpen, onClose }) {
  
  const handleTabClick = (tab) => {
    setActiveTab(tab);
    if (onClose) onClose(); // Mobile pe click karne ke baad menu band ho jaye
  };

  return (
    <>
      {/* Mobile Overlay (Peeche ka kaala parda) */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 md:hidden" 
          onClick={onClose}
        />
      )}

      {/* Sidebar Container */}
      <aside className={`
        fixed md:sticky top-0 left-0 h-screen w-20 bg-sidebar-bg dark:bg-dark-sidebar 
        flex flex-col items-center py-6 border-r border-gray-200 dark:border-gray-800 
        transition-transform duration-300 z-50
        ${isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
      `}>
        
        {/* Mobile Close Button (Sirf mobile pe dikhega) */}
        <button 
          onClick={onClose} 
          className="md:hidden absolute top-4 right-4 text-text-muted hover:text-red-500"
        >
          <X size={20} />
        </button>

        {/* LOGO */}
        <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white mb-10 shadow-lg shadow-primary/30 cursor-pointer hover:scale-105 transition-transform mt-4 md:mt-0" title="Taskboard">
          <Layers size={20} strokeWidth={2.5} />
        </div>

        {/* MAIN NAVIGATION */}
        <nav className="flex flex-col gap-3 flex-1 w-full px-3">
          <button onClick={() => handleTabClick('home')} className={`w-full aspect-square rounded-xl flex items-center justify-center transition-colors ${activeTab === 'home' ? 'bg-primary text-white shadow-md' : 'text-text-muted hover:bg-primary-light hover:text-primary'}`} title="Home">
            <Home size={22} />
          </button>
          <button onClick={() => handleTabClick('notifications')} className="w-full aspect-square rounded-xl flex items-center justify-center text-text-muted hover:bg-primary-light hover:text-primary transition-colors" title="Notifications">
            <Bell size={22} />
          </button>
          <button onClick={() => handleTabClick('messages')} className="w-full aspect-square rounded-xl flex items-center justify-center text-text-muted hover:bg-primary-light hover:text-primary transition-colors" title="Messages">
            <MessageSquare size={22} />
          </button>
          <button onClick={() => handleTabClick('analytics')} className={`w-full aspect-square rounded-xl flex items-center justify-center transition-colors ${activeTab === 'analytics' ? 'bg-primary text-white shadow-md' : 'text-text-muted hover:bg-primary-light hover:text-primary'}`} title="Analytics">
            <BarChart2 size={22} />
          </button>
        </nav>

        {/* BOTTOM NAVIGATION */}
        <div className="flex flex-col gap-3 w-full px-3 mt-auto">
          <button onClick={() => handleTabClick('settings')} className="w-full aspect-square rounded-xl flex items-center justify-center text-text-muted hover:bg-primary-light hover:text-primary transition-colors" title="Settings">
            <Settings size={22} />
          </button>
          <button onClick={() => handleTabClick('trash')} className={`w-full aspect-square rounded-xl flex items-center justify-center transition-colors ${activeTab === 'trash' ? 'bg-primary text-white shadow-md' : 'text-text-muted hover:bg-primary-light hover:text-primary'}`} title="Trash">
            <Trash2 size={22} />
          </button>
          <button className="w-full aspect-square rounded-xl flex items-center justify-center text-text-muted hover:bg-red-100 hover:text-red-500 transition-colors" title="Logout">
            <LogOut size={22} />
          </button>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;