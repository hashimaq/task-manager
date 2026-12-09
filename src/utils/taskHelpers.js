export const filterTasks = (tasks, filter) => {
    switch (filter) {
      case 'Active': return tasks.filter(task => !task.completed);
      case 'Completed': return tasks.filter(task => task.completed);
      case 'All':
      default: return tasks;
    }
  };
  
  export const sortTasks = (tasks, sortBy) => {
    const sortedTasks = [...tasks];
    if (sortBy === 'dueDate') {
      return sortedTasks.sort((a, b) => {
        if (!a.dueDate) return 1;
        if (!b.dueDate) return -1;
        return new Date(a.dueDate) - new Date(b.dueDate);
      });
    }
    if (sortBy === 'priority') {
      const priorityWeight = { 'High': 1, 'Medium': 2, 'Low': 3 };
      return sortedTasks.sort((a, b) => priorityWeight[a.priority] - priorityWeight[b.priority]);
    }
    return sortedTasks;
  };