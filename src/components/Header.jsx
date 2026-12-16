import { Moon, Search, Sun } from 'lucide-react'

export default function Header({ isDark, toggleTheme, searchQuery, setSearchQuery, activeTab }) {
  const themeLabel = isDark ? 'Use light theme' : 'Use dark theme'

  return (
    <header className="flex h-16 shrink-0 items-center gap-3 border-b border-line bg-panel px-4 sm:px-7">
      <strong className="hidden text-lg tracking-tight sm:block">Task Manager</strong>
      {activeTab === 'home' && (
        <label className="flex min-w-0 max-w-sm flex-1 items-center gap-2 rounded-lg border border-line bg-page px-3 text-muted focus-within:border-accent sm:ml-6">
          <Search size={16} />
          <input type="search" aria-label="Search cards" placeholder="Search cards" value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)} className="h-9 min-w-0 flex-1 text-ink outline-none" />
        </label>
      )}
      <button type="button" className="icon ml-auto hover:text-accent dark:hover:text-warning"
        onClick={toggleTheme} title={themeLabel} aria-label={themeLabel}>
        {isDark ? <Sun size={19} /> : <Moon size={19} />}
      </button>
      <img src="/hashim.jpg" alt="Hashim Qureshi" className="size-8 rounded-full object-cover ring-2 ring-line" />
      <span className="hidden font-medium lg:block">Hashim Qureshi</span>
    </header>
  )
}
