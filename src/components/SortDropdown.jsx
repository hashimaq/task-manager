function SortDropdown({ currentSort, setSort }) {
    return (
      <div className="flex items-center gap-3 bg-app-bg dark:bg-dark-card px-4 py-2 rounded-xl border border-gray-200 dark:border-gray-700 transition-colors">
        <span className="text-sm font-medium text-text-muted whitespace-nowrap">Sort by:</span>
        <select
          value={currentSort}
          onChange={(e) => setSort(e.target.value)}
          className="bg-transparent border-none text-sm font-bold text-text-main dark:text-white outline-none cursor-pointer"
        >
          <option value="default" className="dark:bg-dark-card">Default</option>
          <option value="dueDate" className="dark:bg-dark-card">Due Date</option>
          <option value="priority" className="dark:bg-dark-card">Priority</option>
        </select>
      </div>
    );
  }
  
  export default SortDropdown;