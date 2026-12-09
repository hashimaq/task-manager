function FilterBar({ currentFilter, setFilter }) {
    const filters = ['All', 'Active', 'Completed'];
  
    return (
      <div className="flex items-center gap-2">
        {filters.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-4 py-2 text-sm font-semibold rounded-lg transition-all ${
              currentFilter === f
                ? 'bg-primary text-white shadow-md shadow-primary/20' 
                : 'text-text-muted hover:bg-gray-100 dark:hover:bg-gray-800' 
            }`}
          >
            {f}
          </button>
        ))}
      </div>
    );
  }
  
  export default FilterBar;