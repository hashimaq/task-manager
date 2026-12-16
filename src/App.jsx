import { useState, useLayoutEffect } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import TaskForm from './components/TaskForm';
import TaskDetailModal from './components/TaskDetailModal';
import HomeView from './components/HomeView';
import AnalyticsView from './components/AnalyticsView';
import TrashView from './components/TrashView';
import useTaskManager from './hooks/useTaskManager';

function App() {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [selectedTask, setSelectedTask] = useState(null);
  const [isDark, setIsDark] = useState(() => {
    try {
      return localStorage.getItem('theme') !== 'light';
    } catch {
      return true;
    }
  });
  const [activeTab, setActiveTab] = useState('home');
  const [defaultStatus, setDefaultStatus] = useState('todo');

  const {
    tasks, columns, visibleTasks, searchQuery, setSearchQuery,
    handleSaveTask, handleDeleteTask, handleMoveTask,
    trash, handleRestoreTask, handleEmptyTrash, handleAddColumn
  } = useTaskManager();

  useLayoutEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
    try {
      localStorage.setItem('theme', isDark ? 'dark' : 'light');
    } catch {
      // Keep the toggle usable when browser storage is disabled.
    }
  }, [isDark]);

  const handleEditClick = (task) => {
    setEditingTask(task);
    setIsFormOpen(true);
  };

  const handleCreateClick = (status) => {
    setEditingTask(null);
    setDefaultStatus(status || 'todo');
    setIsFormOpen(true);
  };

  const handleFormSave = (taskData) => {
    handleSaveTask(taskData, editingTask);
    setIsFormOpen(false);
    setEditingTask(null);
  };

  // Card click -> modal khule
  const handleCardClick = (task) => {
    setSelectedTask(task);
  };

  // Modal se edit click -> modal band, form khule
  const handleModalEdit = (task) => {
    setSelectedTask(null);
    handleEditClick(task);
  };

  // selectedTask ko latest tasks se sync rakho (agar edit/drag ho)
  const currentSelectedTask = selectedTask
    ? tasks.find(t => t.id === selectedTask.id) || selectedTask
    : null;

  return (
    <div className="flex h-dvh flex-col-reverse md:flex-row">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      <div className="flex min-h-0 min-w-0 flex-1 flex-col">
        <Header
          isDark={isDark} toggleTheme={() => setIsDark(current => !current)}
          searchQuery={searchQuery} setSearchQuery={setSearchQuery}
          activeTab={activeTab}
        />

        <main className="min-h-0 flex-1 overflow-auto p-4 sm:p-7">

          {activeTab === 'home' && (
            <HomeView
              columns={columns}
              visibleTasks={visibleTasks}
              onAddTask={handleCreateClick}
              onDeleteTask={handleDeleteTask}
              onToggleTask={(id) => {
                const task = tasks.find(t => t.id === id);
                const newStatus = task.status === 'done' ? 'todo' : 'done';
                handleMoveTask(id, newStatus);
              }}
              onEditTask={handleEditClick}
              onAddColumn={handleAddColumn}
              onMoveTask={handleMoveTask}
              onCardClick={handleCardClick}
            />
          )}

          {activeTab === 'analytics' && <AnalyticsView columns={columns} tasks={tasks} />}

          {activeTab === 'trash' && (
            <TrashView trash={trash} onRestore={handleRestoreTask} onEmptyTrash={handleEmptyTrash} />
          )}

          {isFormOpen && (
            <TaskForm
              onClose={() => { setIsFormOpen(false); setEditingTask(null); }}
              onSave={handleFormSave}
              editingTask={editingTask}
              columns={columns}
              defaultStatus={defaultStatus}
            />
          )}

          {currentSelectedTask && (
            <TaskDetailModal
              task={currentSelectedTask}
              columns={columns}
              onClose={() => setSelectedTask(null)}
              onEdit={handleModalEdit}
            />
          )}

        </main>
      </div>
    </div>
  );
}

export default App;