import { Home, Bell, MessageSquare, BarChart2, Settings, Trash2, LogOut, Aperture } from 'lucide-react';

function Sidebar({ activeTab, setActiveTab }) { // toggleTheme prop hata diya
  
  const handleDummyClick = (e, feature) => {
    e.preventDefault();
    alert(`${feature} is not part of the current assignment scope. Focus is on Task Management!`);
  };

  return (
    <aside className="hidden md:flex w-20 bg-sidebar-bg dark:bg-dark-sidebar flex-col items-center py-6 border-r border-gray-200 dark:border-gray-800 transition-colors h-screen sticky top-0 z-20">
      
      {/* LOGO */}
      <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center text-white mb-10 shadow-lg shadow-primary/40 cursor-pointer hover:scale-105 transition-transform" title="Taskboard">
        <Aperture size={28} strokeWidth={2.5} />
      </div>

      {/* MAIN NAVIGATION */}
      <nav className="flex flex-col gap-3 flex-1 w-full px-3">
        
        {/* 1. HOME */}
        <button 
          onClick={() => setActiveTab('home')}
          className={`w-full aspect-square rounded-xl flex items-center justify-center transition-colors ${activeTab === 'home' ? 'bg-primary text-white shadow-md' : 'text-text-muted hover:bg-primary-light hover:text-primary'}`} 
          title="Home"
        >
          <Home size={22} />
        </button>
        
        {/* 2. NOTIFICATIONS (Dummy) */}
        <button 
          onClick={(e) => handleDummyClick(e, 'Notifications')}
          className="w-full aspect-square rounded-xl flex items-center justify-center text-text-muted hover:bg-primary-light hover:text-primary transition-colors" 
          title="Notifications"
        >
          <Bell size={22} />
        </button>
        
        {/* 3. MESSAGES (Dummy) */}
        <button 
          onClick={(e) => handleDummyClick(e, 'Messages')}
          className="w-full aspect-square rounded-xl flex items-center justify-center text-text-muted hover:bg-primary-light hover:text-primary transition-colors" 
          title="Messages"
        >
          <MessageSquare size={22} />
        </button>
        
        {/* 4. ANALYTICS */}
        <button 
          onClick={() => setActiveTab('analytics')}
          className={`w-full aspect-square rounded-xl flex items-center justify-center transition-colors ${activeTab === 'analytics' ? 'bg-primary text-white shadow-md' : 'text-text-muted hover:bg-primary-light hover:text-primary'}`} 
          title="Analytics"
        >
          <BarChart2 size={22} />
        </button>
      </nav>

      {/* BOTTOM NAVIGATION */}
      <div className="flex flex-col gap-3 w-full px-3 mt-auto">
        
        {/* 5. SETTINGS (Ab toggle nahi karega, alert dega) */}
        <button 
          onClick={(e) => handleDummyClick(e, 'Settings')}
          className="w-full aspect-square rounded-xl flex items-center justify-center text-text-muted hover:bg-primary-light hover:text-primary transition-colors" 
          title="Settings"
        >
          <Settings size={22} />
        </button>
        
        {/* 6. TRASH */}
        <button 
          onClick={() => setActiveTab('trash')}
          className={`w-full aspect-square rounded-xl flex items-center justify-center transition-colors ${activeTab === 'trash' ? 'bg-primary text-white shadow-md' : 'text-text-muted hover:bg-primary-light hover:text-primary'}`} 
          title="Trash"
        >
          <Trash2 size={22} />
        </button>
        
        {/* 7. LOGOUT (Dummy) */}
        <button 
          onClick={(e) => handleDummyClick(e, 'Logout')}
          className="w-full aspect-square rounded-xl flex items-center justify-center text-text-muted hover:bg-red-100 hover:text-red-500 transition-colors" 
          title="Logout"
        >
          <LogOut size={22} />
        </button>
      </div>

    </aside>
  );
}

export default Sidebar;