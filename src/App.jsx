import { useState, useEffect } from 'react'; 
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import TaskForm from './components/TaskForm'; 
import TaskList from './components/TaskList'; // 1. TaskList import kiya

function App() {
  // Tasks ki state
  const [tasks, setTasks] = useState([]); 
  
  // Form open/close ki state
  const [isFormOpen, setIsFormOpen] = useState(false); 
  
  // Theme ki state (Default: Dark mode on)
  const [isDark, setIsDark] = useState(true);

  // Theme toggle logic
  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  // Naya task add karne ka function
  const handleAddTask = (newTask) => {
    setTasks([...tasks, newTask]); 
    setIsFormOpen(false); 
  };

  return (
    <div className="flex min-h-screen bg-app-bg dark:bg-dark-app transition-colors relative">
      
      {/* Left Sidebar */}
      <Sidebar />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        
        {/* Top Header */}
        <Header isDark={isDark} toggleTheme={() => setIsDark(!isDark)} />
        
        {/* Dashboard Content */}
        <main className="flex-1 p-6 md:p-8 overflow-y-auto max-w-7xl mx-auto w-full">
          
          {/* Page Title & Create Button */}
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4 mt-2">
            <div>
              <h1 className="text-[32px] font-bold text-text-main dark:text-white tracking-tight leading-none">
                Welcome Back, Hashim
              </h1>
              <p className="text-[14px] text-text-muted mt-2">
                You have <span className="text-primary font-semibold">{tasks.length} tasks</span> in your list today.
              </p>
            </div>
            
            {/* Create Task Button */}
            <button 
              onClick={() => setIsFormOpen(true)}
              className="btn-primary flex items-center justify-center gap-2 px-6 py-2.5 w-full md:w-auto"
            >
              <span className="text-xl leading-none font-bold">+</span> Create Task
            </button>
          </div>

          {/* Conditionally render Task Form (Modal) */}
          {isFormOpen && (
            <TaskForm 
              onClose={() => setIsFormOpen(false)} 
              onSave={handleAddTask} 
            />
          )}

          {/* Task List Area */}
          <div className="mt-4">
             {tasks.length === 0 ? (
               /* Empty State: Agar koi task nahi hai */
               <div className="border border-dashed border-gray-300 dark:border-gray-700 rounded-2xl p-16 flex flex-col items-center justify-center bg-transparent">
                  <h3 className="text-lg font-bold text-text-main dark:text-white mb-2">No tasks yet</h3>
                  <p className="text-sm text-text-muted text-center max-w-xs">
                    Click on "Create Task" to add your first task and get started.
                  </p>
               </div>
             ) : (
               /* Agar tasks hain, toh TaskList dikhao */
               <TaskList tasks={tasks} />
             )}
          </div>

        </main>
      </div>
    </div>
  );
}

export default App;