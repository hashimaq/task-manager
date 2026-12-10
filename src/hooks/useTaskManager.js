import { useState } from 'react';
import useLocalStorage from './useLocalStorage';
import { filterTasks, sortTasks } from '../utils/taskHelpers';

function useTaskManager() {
  const [tasks, setTasks] = useLocalStorage('task-manager-tasks', []); 
  const [trash, setTrash] = useLocalStorage('task-manager-trash', []); // Nayi state
  const [filter, setFilter] = useState('All');
  const [sortBy, setSortBy] = useState('default');
  const [searchQuery, setSearchQuery] = useState(''); 

  const handleSaveTask = (taskData, editingTask) => {
    if (editingTask) {
      setTasks(tasks.map((t) => (t.id === editingTask.id ? { ...t, ...taskData } : t)));
    } else {
      setTasks([...tasks, taskData]);
    }
  };

  // DELETE: Task ko Trash mein bhejo
  const handleDeleteTask = (id) => {
    if (window.confirm("Move this task to trash?")) {
      const taskToDelete = tasks.find(t => t.id === id);
      if (taskToDelete) {
        setTrash([taskToDelete, ...trash]); // Trash mein daalo
        setTasks(tasks.filter((t) => t.id !== id)); // Original list se hatao
      }
    }
  };

  // RESTORE: Trash se wapas laao
  const handleRestoreTask = (id) => {
    const taskToRestore = trash.find(t => t.id === id);
    if (taskToRestore) {
      setTasks([...tasks, taskToRestore]); // Wapas tasks mein
      setTrash(trash.filter(t => t.id !== id)); // Trash se hatao
    }
  };

  // EMPTY TRASH: Permanently delete
  const handleEmptyTrash = () => {
    if (window.confirm("Permanently delete all trash? This cannot be undone.")) {
      setTrash([]);
    }
  };

  const handleToggleComplete = (id) => {
    setTasks(tasks.map((t) => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const handleReorderTasks = (activeId, overId) => {
    const oldIndex = tasks.findIndex((t) => t.id === activeId);
    const newIndex = tasks.findIndex((t) => t.id === overId);

    if (oldIndex !== -1 && newIndex !== -1) {
      const newTasks = [...tasks];
      const [movedTask] = newTasks.splice(oldIndex, 1);
      newTasks.splice(newIndex, 0, movedTask);
      setTasks(newTasks);
    }
  };

  let processedTasks = filterTasks(tasks, filter);
  if (searchQuery) {
    processedTasks = processedTasks.filter(task => task.title.toLowerCase().includes(searchQuery.toLowerCase()));
  }
  const visibleTasks = sortTasks(processedTasks, sortBy);

  return {
    tasks, filter, setFilter, sortBy, setSortBy, visibleTasks,
    handleSaveTask, handleDeleteTask, handleToggleComplete,
    searchQuery, setSearchQuery, handleReorderTasks,
    trash, handleRestoreTask, handleEmptyTrash // Naye returns
  };
}

export default useTaskManager;