import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { Calendar, Trash2, Edit, CheckCircle2, Circle, GripVertical } from 'lucide-react';

function TaskItem({ task, onDelete, onToggleComplete, onEdit, isDragDisabled }) {
  const {
    attributes, listeners, setNodeRef, transform, transition, isDragging
  } = useSortable({ id: task.id, disabled: isDragDisabled, animateLayoutChanges: () => ({ duration: 200, easing: 'ease' }) });

  const style = {
    transform: CSS.Transform.toString(transform), transition,
    zIndex: isDragging ? 50 : 'auto', opacity: isDragging ? 0.8 : 1, scale: isDragging ? 1.05 : 1,
  };

  const getPriorityStyles = (priority) => {
    switch (priority) {
      case 'High': return 'bg-[#FEE2E2] text-[#EF4444] dark:bg-[#7F1D1D]/40 dark:text-[#FCA5A5]';
      case 'Medium': return 'bg-[#FEF3C7] text-[#F59E0B] dark:bg-[#78350F]/40 dark:text-[#FCD34D]';
      case 'Low': return 'bg-[#D1FAE5] text-[#10B981] dark:bg-[#064E3B]/40 dark:text-[#6EE7B7]';
      default: return 'bg-gray-100 text-gray-600';
    }
  };

  return (
    <div ref={setNodeRef} style={style} className={`group card-base p-5 flex flex-col h-full min-h-[200px] transition-shadow ${task.completed ? 'opacity-60' : ''} ${isDragging ? 'shadow-2xl ring-2 ring-primary' : ''}`}>
      
      <div className="flex justify-between items-start mb-3 gap-3">
        <div className="flex items-start gap-3 flex-1 min-w-0">
          
          {!isDragDisabled && (
            <div {...attributes} {...listeners} className="cursor-grab active:cursor-grabbing mt-1 text-text-muted hover:text-primary p-1 -ml-1 rounded transition-colors">
              <GripVertical size={18} />
            </div>
          )}

          <button onClick={() => onToggleComplete(task.id)} className="mt-1 text-text-muted hover:text-primary transition-colors shrink-0">
            {task.completed ? <CheckCircle2 size={20} className="text-primary" /> : <Circle size={20} />}
          </button>
          
          <h3 className={`text-[16px] font-bold leading-snug break-words ${task.completed ? 'text-gray-400 line-through dark:text-gray-500' : 'text-text-main dark:text-white'}`}>
            {task.title}
          </h3>
        </div>

        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity shrink-0">
          <button onClick={() => onEdit(task)} className="p-1.5 text-text-muted hover:text-blue-500 rounded-md hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors" title="Edit">
            <Edit size={16} />
          </button>
          <button onClick={() => onDelete(task.id)} className="p-1.5 text-text-muted hover:text-red-500 rounded-md hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors" title="Delete">
            <Trash2 size={16} />
          </button>
        </div>
      </div>

      {/* Alignment fix: ml-12 se ml-8 kar diya */}
      <div className="flex items-center gap-2 text-[13px] text-text-muted mb-3 ml-8">
        <Calendar size={14} />
        <span>{task.dueDate || 'No date set'}</span>
      </div>

      <p className={`text-[14px] leading-relaxed line-clamp-2 flex-grow ml-8 mb-4 ${task.completed ? 'text-gray-400 line-through' : 'text-text-muted'}`}>
        {task.description || "No description provided."}
      </p>

      <div className="mt-auto ml-8">
        <span className={`px-3 py-1 rounded-full text-[11px] font-bold tracking-wider ${getPriorityStyles(task.priority)}`}>
          {task.priority}
        </span>
      </div>
    </div>
  );
}

export default TaskItem;