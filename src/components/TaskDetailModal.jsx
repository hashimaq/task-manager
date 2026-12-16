import { X, Calendar, Clock, Flag, ListTodo, History } from 'lucide-react';

function TaskDetailModal({ task, columns, onClose, onEdit }) {
  if (!task) return null;

  const currentColumn = columns.find(col => col.id === task.status);

  const getPriorityStyles = (priority) => {
    switch (priority) {
      case 'High': return 'bg-red-500/15 text-red-400';
      case 'Medium': return 'bg-amber-500/15 text-amber-400';
      case 'Low': return 'bg-green-500/15 text-green-400';
      default: return 'bg-gray-500/15 text-gray-400';
    }
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return 'No date';
    const date = new Date(dateStr + 'T00:00:00');
    if (isNaN(date)) return 'No date';
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  return (
    <div
      className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-panel rounded-xl border border-line w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between p-5 border-b border-line">
          <div className="flex-1 min-w-0">
            <h2 className="text-xl font-bold text-ink break-words">{task.title}</h2>
          </div>
          <div className="flex items-center gap-2 ml-4">
            <button
              onClick={() => onEdit(task)}
              className="px-3 py-1.5 text-sm font-medium rounded-lg hover:bg-hover text-muted hover:text-ink transition-colors"
            >
              Edit
            </button>
            <button
              onClick={onClose}
              className="p-2 rounded-lg hover:bg-hover text-muted hover:text-ink transition-colors"
            >
              <X size={20} />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="p-5 flex flex-col md:flex-row gap-6">

          {/* Left Side: Task Details */}
          <div className="flex-1 flex flex-col gap-5">

            {/* Description */}
            <div>
              <h3 className="text-sm font-semibold text-muted mb-2">Description</h3>
              <p className="text-sm text-ink leading-relaxed whitespace-pre-wrap">
                {task.description || "No description provided."}
              </p>
            </div>

            {/* IMAGE: Agar task mein image hai toh dikhao */}
            {task.image && (
              <div>
                <h3 className="text-sm font-semibold text-muted mb-2">Attachment</h3>
                <div className="rounded-lg overflow-hidden border border-line">
                  <img
                    src={task.image}
                    alt={task.title}
                    className="w-full max-h-72 object-contain bg-black/20"
                  />
                </div>
              </div>
            )}

            {/* Metadata Grid */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <h3 className="text-sm font-semibold text-muted mb-2 flex items-center gap-1.5">
                  <ListTodo size={14} /> Status
                </h3>
                <span className="inline-block px-3 py-1 rounded-lg bg-accent/15 text-accent text-sm font-semibold">
                  {currentColumn?.title || task.status}
                </span>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-muted mb-2 flex items-center gap-1.5">
                  <Flag size={14} /> Priority
                </h3>
                <span className={`inline-block px-3 py-1 rounded-lg text-sm font-semibold ${getPriorityStyles(task.priority)}`}>
                  {task.priority}
                </span>
              </div>

              <div className="col-span-2">
                <h3 className="text-sm font-semibold text-muted mb-2 flex items-center gap-1.5">
                  <Calendar size={14} /> Due Date
                </h3>
                <p className="text-sm text-ink">{formatDate(task.dueDate)}</p>
              </div>
            </div>
          </div>

          {/* Right Side: Activity Log */}
          <div className="md:w-64 md:border-l md:border-line md:pl-6">
            <h3 className="text-sm font-semibold text-muted mb-3 flex items-center gap-1.5">
              <History size={14} /> Activity
            </h3>

            {task.activityLog && task.activityLog.length > 0 ? (
              <div className="flex flex-col gap-3 max-h-64 overflow-y-auto pr-1">
                {task.activityLog.map((log, index) => (
                  <div key={log.id || index} className="flex items-start gap-2 text-xs">
                    <div className="mt-1 w-1.5 h-1.5 rounded-full bg-accent shrink-0"></div>
                    <div>
                      <p className="text-ink">{log.action}</p>
                      <p className="text-muted flex items-center gap-1 mt-0.5">
                        <Clock size={10} /> {log.time}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-xs text-muted">No activity yet.</p>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}

export default TaskDetailModal;