import { useState, useEffect } from 'react';
import { X } from 'lucide-react';

function TaskForm({ onClose, onSave, editingTask }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [priority, setPriority] = useState('Medium');

  // Edit ke liye purana data bharna
  useEffect(() => {
    if (editingTask) {
      setTitle(editingTask.title);
      setDescription(editingTask.description);
      setDueDate(editingTask.dueDate);
      setPriority(editingTask.priority);
    }
  }, [editingTask]);

  const handleSubmit = (e) => {
    e.preventDefault(); 
    if (!title.trim()) return; 

    const taskData = { title, description, dueDate, priority };

    // Naya task hai toh ID aur completed status do
    if (!editingTask) {
      taskData.id = Date.now().toString();
      taskData.completed = false;
    }

    onSave(taskData); 
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-card-bg dark:bg-dark-card w-full max-w-lg p-6 md:p-8 rounded-2xl shadow-2xl relative border border-gray-100 dark:border-gray-800">
        
        <button onClick={onClose} className="absolute top-5 right-5 text-text-muted hover:text-red-500 transition-colors">
          <X size={24} />
        </button>

        <h2 className="text-2xl font-bold text-text-main dark:text-white mb-6">
          {editingTask ? 'Edit Task' : 'Add New Task'}
        </h2>

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <div>
            <label className="block text-sm font-semibold text-text-main dark:text-gray-300 mb-2">Task Title *</label>
            <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} className="input-base" required />
          </div>
          <div>
            <label className="block text-sm font-semibold text-text-main dark:text-gray-300 mb-2">Description</label>
            <textarea value={description} onChange={(e) => setDescription(e.target.value)} className="input-base resize-none h-28" />
          </div>
          <div className="grid grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-semibold text-text-main dark:text-gray-300 mb-2">Due Date</label>
              <input type="date" value={dueDate} onChange={(e) => setDueDate(e.target.value)} className="input-base" />
            </div>
            <div>
              <label className="block text-sm font-semibold text-text-main dark:text-gray-300 mb-2">Priority</label>
              <select value={priority} onChange={(e) => setPriority(e.target.value)} className="input-base">
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
              </select>
            </div>
          </div>
          <div className="mt-6 flex justify-end gap-3 pt-4 border-t border-gray-100 dark:border-gray-800">
            <button type="button" onClick={onClose} className="px-5 py-2.5 rounded-xl font-medium text-text-muted hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">Cancel</button>
            <button type="submit" className="btn-primary">{editingTask ? 'Update Task' : 'Save Task'}</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default TaskForm;