import { Calendar, MoreVertical } from 'lucide-react';

function TaskItem({ task }) {
  const getPriorityStyles = (priority) => {
    switch (priority) {
      case 'High':
        return 'bg-[#FEE2E2] text-[#EF4444] dark:bg-[#7F1D1D]/40 dark:text-[#FCA5A5]';
      case 'Medium':
        return 'bg-[#FEF3C7] text-[#F59E0B] dark:bg-[#78350F]/40 dark:text-[#FCD34D]';
      case 'Low':
        return 'bg-[#D1FAE5] text-[#10B981] dark:bg-[#064E3B]/40 dark:text-[#6EE7B7]';
      default:
        return 'bg-gray-100 text-gray-600';
    }
  };

  return (
    <div className="card-base p-6 flex flex-col h-full min-h-[220px]">
      {/* Title & Menu */}
      <div className="flex justify-between items-start mb-2">
        <h3 className="text-[16px] font-bold text-text-main dark:text-white leading-snug pr-4">
          {task.title}
        </h3>
        <button className="text-text-muted hover:text-primary transition-colors mt-0.5">
          <MoreVertical size={18} />
        </button>
      </div>

      {/* Date Row */}
      <div className="flex items-center gap-1.5 text-[12px] text-text-muted mb-3">
        <Calendar size={14} />
        <span>{task.dueDate || 'No date set'}</span>
      </div>

      {/* Priority Tag - Template mein thoda date ke pass hota hai */}
      <div className="mb-4">
        <span className={`px-3 py-1 rounded-full text-[11px] font-bold tracking-wider ${getPriorityStyles(task.priority)}`}>
          {task.priority}
        </span>
      </div>

      {/* Description - Ye neeche aayegi aur space legi */}
      <p className="text-[13px] text-text-muted leading-relaxed line-clamp-3 flex-grow">
        {task.description || "No description provided."}
      </p>
    </div>
  );
}

export default TaskItem;