import { RotateCcw, Trash2, AlertCircle } from 'lucide-react';

function TrashView({ trash, onRestore, onEmptyTrash }) {
  return (
    <div className="max-w-4xl mx-auto mt-10">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-[32px] font-bold text-text-main dark:text-white tracking-tight mb-2">
            Trash
          </h1>
          <p className="text-text-muted">Deleted tasks are stored here. Restore or delete them permanently.</p>
        </div>
        {trash.length > 0 && (
          <button 
            onClick={onEmptyTrash}
            className="flex items-center gap-2 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors text-sm font-semibold"
          >
            <Trash2 size={16} /> Empty Trash
          </button>
        )}
      </div>

      {trash.length === 0 ? (
        <div className="border border-dashed border-gray-300 dark:border-gray-700 rounded-2xl p-16 flex flex-col items-center justify-center">
          <AlertCircle size={48} className="text-text-muted mb-4" />
          <h3 className="text-lg font-bold text-text-main dark:text-white mb-2">Trash is Empty</h3>
          <p className="text-sm text-text-muted text-center max-w-xs">
            Tasks you delete will appear here. You can restore them anytime.
          </p>
        </div>
      ) : (
        <div className="grid gap-4">
          {trash.map((task) => (
            <div key={task.id} className="card-base p-5 flex justify-between items-center">
              <div>
                <h3 className="text-[16px] font-bold text-text-main dark:text-white mb-1">
                  {task.title}
                </h3>
                <p className="text-sm text-text-muted">{task.description || 'No description'}</p>
              </div>
              <div className="flex items-center gap-2">
                <button 
                  onClick={() => onRestore(task.id)}
                  className="flex items-center gap-1.5 px-3 py-1.5 text-sm font-semibold text-blue-500 bg-blue-50 dark:bg-blue-900/20 rounded-lg hover:bg-blue-100 dark:hover:bg-blue-900/40 transition-colors"
                >
                  <RotateCcw size={16} /> Restore
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default TrashView;