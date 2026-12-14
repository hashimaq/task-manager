import { ChartNoAxesCombined, Columns3, Layers, Trash2 } from 'lucide-react'

const links = [['home', 'Board', Columns3], ['analytics', 'Analytics', ChartNoAxesCombined], ['trash', 'Trash', Trash2]]

export default function Sidebar({ activeTab, setActiveTab }) {
  return (
    <nav aria-label="Workspace" className="flex shrink-0 justify-around border-line bg-panel p-2 max-md:border-t md:w-20 md:flex-col md:justify-start md:gap-3 md:border-r">
      <div className="mx-auto mb-5 mt-2 hidden size-10 place-items-center rounded-xl bg-linear-to-br from-blue-400 to-blue-700 text-white md:grid">
        <Layers />
      </div>
      {links.map(([id, label, Icon]) => (
        <button key={id} aria-current={activeTab === id ? 'page' : undefined}
          onClick={() => setActiveTab(id)}
          className="flex min-w-16 flex-col items-center gap-1 rounded-xl py-2 text-[11px] font-medium text-muted hover:bg-hover aria-current:bg-accent/15 aria-current:text-accent md:py-3">
          <Icon size={20} />{label}
        </button>
      ))}
    </nav>
  )
}
