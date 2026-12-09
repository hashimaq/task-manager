import { useState } from 'react';
import useLocalStorage from './useLocalStorage';
import { filterTasks, sortTasks } from '../utils/taskHelpers';

function useTaskManager() {
  const [tasks, setTasks] = useLocalStorage('task-manager-tasks', []); 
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

  const handleDeleteTask = (id) => {
    if (window.confirm("Are you sure?")) {
      setTasks(tasks.filter((t) => t.id !== id));
    }
  };

  const handleToggleComplete = (id) => {
    setTasks(tasks.map((t) => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  let processedTasks = filterTasks(tasks, filter);
  
  if (searchQuery) {
    processedTasks = processedTasks.filter(task => 
      task.title.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }
  
  const visibleTasks = sortTasks(processedTasks, sortBy);

  return {
    tasks, filter, setFilter, sortBy, setSortBy, visibleTasks,
    handleSaveTask, handleDeleteTask, handleToggleComplete,
    searchQuery, setSearchQuery 
  };
}

export default useTaskManager;