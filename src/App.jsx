import { useState, useEffect } from 'react'; 
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import TaskForm from './components/TaskForm'; 
import HomeView from './components/HomeView'; 
import useTaskManager from './hooks/useTaskManager'; 

function App() {
  const [isFormOpen, setIsFormOpen] = useState(false); 
  const [editingTask, setEditingTask] = useState(null); 
  const [isDark, setIsDark] = useState(true);
  const [activeTab, setActiveTab] = useState('home'); 

  const { 
    tasks, filter, setFilter, sortBy, setSortBy, visibleTasks,
    handleSaveTask, handleDeleteTask, handleToggleComplete,
    searchQuery, setSearchQuery 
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
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <div className="flex-1 flex flex-col min-w-0">
        <Header 
          isDark={isDark} 
          toggleTheme={() => setIsDark(!isDark)} 
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
        />
        
        <main className="flex-1 p-6 md:p-8 overflow-y-auto max-w-7xl mx-auto w-full">
          
          {activeTab === 'home' && (
            <HomeView 
              tasks={tasks}
              filter={filter} setFilter={setFilter}
              sortBy={sortBy} setSortBy={setSortBy}
              visibleTasks={visibleTasks}
              searchQuery={searchQuery}
              onCreateClick={() => { setEditingTask(null); setIsFormOpen(true); }}
              onDelete={handleDeleteTask}
              onToggleComplete={handleToggleComplete}
              onEdit={handleEditClick}
            />
          )}

          {activeTab === 'analytics' && (
            <div className="text-center h-[70vh] flex flex-col items-center justify-center">
               <h2 className="text-2xl font-bold dark:text-white">Analytics Coming Soon</h2>
               <button onClick={() => setActiveTab('home')} className="btn-primary mt-4">Go Back</button>
            </div>
          )}
          {activeTab === 'trash' && (
            <div className="text-center h-[70vh] flex flex-col items-center justify-center">
               <h2 className="text-2xl font-bold dark:text-white">Trash is Empty</h2>
               <button onClick={() => setActiveTab('home')} className="btn-primary mt-4">Go Back</button>
            </div>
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