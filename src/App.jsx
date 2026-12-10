import { useState, useEffect } from 'react'; 
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import TaskForm from './components/TaskForm'; 
import HomeView from './components/HomeView'; 
import AnalyticsView from './components/AnalyticsView';
import TrashView from './components/TrashView';
import useTaskManager from './hooks/useTaskManager'; 

function App() {
  const [isFormOpen, setIsFormOpen] = useState(false); 
  const [editingTask, setEditingTask] = useState(null); 
  const [isDark, setIsDark] = useState(true);
  const [activeTab, setActiveTab] = useState('home'); 
  
  // Mobile Sidebar State
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const { 
    tasks, filter, setFilter, sortBy, setSortBy, visibleTasks,
    handleSaveTask, handleDeleteTask, handleToggleComplete,
    searchQuery, setSearchQuery, handleReorderTasks,
    trash, handleRestoreTask, handleEmptyTrash
  } = useTaskManager();

  useEffect(() => {
    if (isDark) document.documentElement.classList.add('dark');
    else document.documentElement.classList.remove('dark');
  }, [isDark]);

  const handleEditClick = (task) => {
    setEditingTask(task); 
    setIsFormOpen(true); 
  };

  const handleFormSave = (taskData) => {
    handleSaveTask(taskData, editingTask);
    setIsFormOpen(false);
    setEditingTask(null);
  };

  return (
    <div className="flex min-h-screen bg-app-bg dark:bg-dark-app transition-colors relative">
      
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        isOpen={isSidebarOpen} 
        onClose={() => setIsSidebarOpen(false)} 
      />
      
      <div className="flex-1 flex flex-col min-w-0">
        <Header 
          isDark={isDark} toggleTheme={() => setIsDark(!isDark)} 
          searchQuery={searchQuery} setSearchQuery={setSearchQuery}
          onMenuClick={() => setIsSidebarOpen(true)} // Hamburger click
        />
        
        <main className="flex-1 p-4 md:p-8 overflow-y-auto max-w-7xl mx-auto w-full">
          
          {activeTab === 'home' && (
            <HomeView 
              tasks={tasks} filter={filter} setFilter={setFilter} sortBy={sortBy} setSortBy={setSortBy}
              visibleTasks={visibleTasks} searchQuery={searchQuery}
              onCreateClick={() => { setEditingTask(null); setIsFormOpen(true); }}
              onDelete={handleDeleteTask} onToggleComplete={handleToggleComplete} onEdit={handleEditClick}
              onReorder={handleReorderTasks}
            />
          )}

          {activeTab === 'analytics' && (
            <AnalyticsView tasks={tasks} />
          )}
          
          {activeTab === 'trash' && (
            <TrashView 
              trash={trash} 
              onRestore={handleRestoreTask} 
              onEmptyTrash={handleEmptyTrash} 
            />
          )}

          {isFormOpen && (
            <TaskForm 
              onClose={() => { setIsFormOpen(false); setEditingTask(null); }} 
              onSave={handleFormSave} 
              editingTask={editingTask} 
            />
          )}

        </main>
      </div>
    </div>
  );
}

export default App;