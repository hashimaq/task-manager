import { Calendar, Trash2, Edit, CheckCircle2, Circle } from 'lucide-react';

function TaskItem({ task, onDelete, onToggleComplete, onEdit }) {
  const getPriorityStyles = (priority) => {
    switch (priority) {
      case 'High': return 'bg-[#FEE2E2] text-[#EF4444] dark:bg-[#7F1D1D]/40 dark:text-[#FCA5A5]';
      case 'Medium': return 'bg-[#FEF3C7] text-[#F59E0B] dark:bg-[#78350F]/40 dark:text-[#FCD34D]';
      case 'Low': return 'bg-[#D1FAE5] text-[#10B981] dark:bg-[#064E3B]/40 dark:text-[#6EE7B7]';
      default: return 'bg-gray-100 text-gray-600';
    }
  };

  return (
    // Yahan 'group' class add ki hai taake hover kaam kare
    <div className={`group card-base p-5 flex flex-col h-full min-h-[200px] transition-all duration-300 ${task.completed ? 'opacity-60' : ''}`}>
      
      {/* Top: Checkbox, Title, Edit/Delete Buttons */}
      <div className="flex justify-between items-start mb-3 gap-3">
        <div className="flex items-start gap-3 flex-1 min-w-0">
          {/* Checkbox */}
          <button onClick={() => onToggleComplete(task.id)} className="mt-1 text-text-muted hover:text-primary transition-colors shrink-0">
            {task.completed ? <CheckCircle2 size={20} className="text-primary" /> : <Circle size={20} />}
          </button>
          
          {/* Title */}
          <h3 className={`text-[15px] font-bold leading-snug break-words ${task.completed ? 'text-gray-400 line-through dark:text-gray-500' : 'text-text-main dark:text-white'}`}>
            {task.title}
          </h3>
        </div>

        {/* Edit & Delete Buttons (Hover pe dikhenge) */}
        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity shrink-0">
          <button onClick={() => onEdit(task)} className="p-1.5 text-text-muted hover:text-blue-500 rounded-md hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors" title="Edit">
            <Edit size={16} />
          </button>
          <button onClick={() => onDelete(task.id)} className="p-1.5 text-text-muted hover:text-red-500 rounded-md hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors" title="Delete">
            <Trash2 size={16} />
          </button>
        </div>
      </div>

      {/* Date */}
      <div className="flex items-center gap-1.5 text-[12px] text-text-muted mb-3 ml-8">
        <Calendar size={14} />
        <span>{task.dueDate || 'No date set'}</span>
      </div>

      {/* Priority Tag */}
      <div className="mb-3 ml-8">
        <span className={`px-2.5 py-1 rounded-full text-[11px] font-bold tracking-wider ${getPriorityStyles(task.priority)}`}>
          {task.priority}
        </span>
      </div>

      {/* Description */}
      <p className={`text-[13px] leading-relaxed line-clamp-2 flex-grow ml-8 ${task.completed ? 'text-gray-400 line-through' : 'text-text-muted'}`}>
        {task.description || "No description provided."}
      </p>
    </div>
  );
}

export default TaskItem;