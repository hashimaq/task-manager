import FilterBar from './FilterBar';
import SortDropdown from './SortDropdown';
import TaskList from './TaskList';

function HomeView({ 
  tasks, filter, setFilter, sortBy, setSortBy, 
  visibleTasks, searchQuery, onCreateClick, onDelete, onToggleComplete, onEdit, onReorder 
}) {
  return (
    <>
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4 mt-2">
        <div>
          <h1 className="text-[24px] md:text-[32px] font-bold text-text-main dark:text-white tracking-tight leading-none">
            Welcome, Hashim
          </h1>
          <p className="text-[13px] md:text-[14px] text-text-muted mt-2">
            You have <span className="text-primary font-semibold">{tasks.length} tasks</span> in your list today.
          </p>
        </div>
        <button onClick={onCreateClick} className="btn-primary flex items-center justify-center gap-2 px-6 py-2.5 w-full md:w-auto text-sm">
          <span className="text-xl leading-none font-bold">+</span> Create Task
        </button>
      </div>

      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
        <FilterBar currentFilter={filter} setFilter={setFilter} />
        <SortDropdown currentSort={sortBy} setSort={setSortBy} />
      </div>

      <div className="mt-4">
        {visibleTasks.length === 0 ? (
          <div className="border border-dashed border-gray-300 dark:border-gray-700 rounded-2xl p-10 md:p-16 flex flex-col items-center justify-center bg-transparent">
              <h3 className="text-lg font-bold text-text-main dark:text-white mb-2">No tasks found</h3>
              <p className="text-sm text-text-muted text-center max-w-xs">
                {searchQuery ? `No results for "${searchQuery}"` : filter === 'All' ? "Click 'Create Task' to add one." : `No ${filter.toLowerCase()} tasks.`}
              </p>
          </div>
        ) : (
          <TaskList 
            tasks={visibleTasks} 
            onDelete={onDelete} 
            onToggleComplete={onToggleComplete} 
            onEdit={onEdit} 
            onReorder={onReorder}
            sortBy={sortBy}
          />
        )}
      </div>
    </>
  );
}

export default HomeView;