import { useState } from 'react';
import useLocalStorage from './useLocalStorage';

function useTaskManager() {
  const [columns, setColumns] = useLocalStorage('task-manager-columns', [
    { id: 'todo', title: 'To Do' },
    { id: 'inprogress', title: 'In Progress' },
    { id: 'done', title: 'Done' }
  ]);

  const [searchQuery, setSearchQuery] = useState('');

  // Normalize before the storage hook's first persistence effect.
  const migrate = records => records.map(task => ({
    ...task,
    status: task.status || columns[0].id,
    priority: ['High', 'Medium', 'Low'].find(level =>
      level.toLowerCase() === task.priority?.toLowerCase()
    ) || 'Medium',
  }));
  const [tasks, setTasks] = useLocalStorage('task-manager-tasks', [], migrate);
  const [trash, setTrash] = useLocalStorage('task-manager-trash', [], migrate);

  const handleAddColumn = (title) => {
    const newColumn = { id: Date.now().toString(), title };
    setColumns([...columns, newColumn]);
  };

  const handleDeleteTask = (id) => {
    if (window.confirm("Move this task to trash?")) {
      const taskToDelete = tasks.find(t => t.id === id);
      if (taskToDelete) {
        setTrash([taskToDelete, ...trash]);
        setTasks(tasks.filter((t) => t.id !== id));
      }
    }
  };

  const handleSaveTask = (taskData, editingTask) => {
    if (editingTask) {
      setTasks(tasks.map((t) => (t.id === editingTask.id ? { ...t, ...taskData } : t)));
    } else {
      setTasks([...tasks, taskData]);
    }
  };

  const handleMoveTask = (taskId, newStatus, overTaskId = null) => {
    const source = tasks.findIndex(task => task.id === taskId);
    if (source < 0 || taskId === overTaskId) return;

    const next = [...tasks];
    const [task] = next.splice(source, 1);
    const changed = task.status !== newStatus;
    const moved = changed ? {
      ...task,
      status: newStatus,
      activityLog: [...(task.activityLog || []), {
        id: Date.now().toString(),
        action: 'Moved to ' + newStatus,
        time: new Date().toLocaleTimeString(),
      }],
    } : task;

    // Within a list use the target's original index. Across lists insert before it.
    const target = (changed ? next : tasks).findIndex(item => item.id === overTaskId);
    next.splice(target < 0 ? next.length : target, 0, moved);
    setTasks(next);
  };

  const handleRestoreTask = (id) => {
    const taskToRestore = trash.find(t => t.id === id);
    if (taskToRestore) {
      setTasks([...tasks, taskToRestore]);
      setTrash(trash.filter(t => t.id !== id));
    }
  };

  const handleEmptyTrash = () => {
    if (window.confirm("Permanently delete all trash?")) setTrash([]);
  };

  const query = searchQuery.trim().toLowerCase();
  const visibleTasks = tasks.filter(task => task.title.toLowerCase().includes(query));

  return {
    tasks, columns, visibleTasks, searchQuery, setSearchQuery,
    handleSaveTask, handleDeleteTask, handleMoveTask,
    trash, handleRestoreTask, handleEmptyTrash, handleAddColumn
  };
}

export default useTaskManager;
