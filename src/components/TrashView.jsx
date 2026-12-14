import { RotateCcw, Trash2 } from 'lucide-react'

export default function TrashView({ trash, onRestore, onEmptyTrash }) {
  return (
    <section className="mx-auto max-w-4xl">
      <header className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1>Trash</h1>
          <p className="mt-1 text-muted">{trash.length} deleted {trash.length === 1 ? 'card' : 'cards'}</p>
        </div>
        <button className="btn bg-red-700 text-white enabled:hover:bg-red-600" disabled={!trash.length} onClick={onEmptyTrash}>
          <Trash2 size={16} />Empty Trash
        </button>
      </header>
      <div className="surface divide-y divide-line">
        {!trash.length && (
          <div className="py-16 text-center text-muted">
            <Trash2 className="mx-auto mb-4" size={32} />Trash is empty
          </div>
        )}
        {trash.map(task => (
          <article key={task.id} className="flex items-center justify-between gap-4 p-4 sm:p-6">
            <div className="min-w-0 wrap-anywhere">
              <h2 className="font-semibold">{task.title}</h2>
              {task.description && <p className="mt-1 line-clamp-2 text-muted">{task.description}</p>}
            </div>
            <button className="btn bg-accent/10 text-accent" onClick={() => onRestore(task.id)}>
              <RotateCcw size={15} />Restore
            </button>
          </article>
        ))}
      </div>
    </section>
  )
}
