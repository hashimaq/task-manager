import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { Calendar, CheckCircle2, Circle, GripVertical, Pencil, Trash2 } from 'lucide-react'

const priorities = {
  High: 'bg-danger/15 text-danger',
  Medium: 'bg-warning/15 text-warning',
  Low: 'bg-success/15 text-success',
}

function formatDate(value) {
  if (!value) return 'No date'
  const date = new Date(/^\d{4}-\d{2}-\d{2}$/.test(value) ? value + 'T00:00:00' : value)
  if (Number.isNaN(date.getTime())) return 'No date'
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
}

export function TaskCard({ task, onToggle, onEdit, onDelete, onCardClick, handle, className = '' }) {
  const done = task.status === 'done'
  const priority = task.priority || 'Medium'

  return (
    <article
      onClick={() => onCardClick && onCardClick(task)}
      className={['group cursor-pointer rounded-lg border border-line bg-card p-3 shadow-sm transition-colors',
        'hover:border-accent/55 dark:hover:border-muted/60', done && 'opacity-60', className].filter(Boolean).join(' ')}>
      <div className="flex items-start gap-1.5">
        <button {...handle} aria-label={'Drag ' + task.title}
          onClick={(e) => e.stopPropagation()}
          className="-ml-1 grid h-5 w-4 shrink-0 touch-none cursor-grab place-items-center text-muted hover:text-ink active:cursor-grabbing">
          <GripVertical size={16} />
        </button>
        <button role="checkbox" aria-checked={done} aria-label={'Complete ' + task.title}
          onClick={(e) => { e.stopPropagation(); onToggle(task.id) }}
          className="grid size-5 shrink-0 place-items-center text-muted hover:text-success aria-checked:text-success">
          {done ? <CheckCircle2 size={17} /> : <Circle size={17} />}
        </button>
        <button onClick={(e) => { e.stopPropagation(); onEdit(task) }}
          className={'min-w-0 flex-1 text-left text-sm font-semibold wrap-anywhere ' + (done ? 'line-through' : '')}>
          {task.title}
        </button>
        <div className="-mt-1 -mr-1 flex transition-opacity pointer-fine:pointer-events-none pointer-fine:opacity-0 group-hover:pointer-events-auto group-hover:opacity-100 group-focus-within:pointer-events-auto group-focus-within:opacity-100">
          <button aria-label="Edit card" onClick={(e) => { e.stopPropagation(); onEdit(task) }} className="icon size-7 hover:text-accent"><Pencil size={14} /></button>
          <button aria-label="Delete card" onClick={(e) => { e.stopPropagation(); onDelete(task.id) }} className="icon size-7 hover:text-danger"><Trash2 size={14} /></button>
        </div>
      </div>

      {/* IMAGE THUMBNAIL: Agar task mein image hai toh dikhao */}
      {task.image && (
        <div className="mt-2.5 rounded-md overflow-hidden border border-line">
          <img 
            src={task.image} 
            alt={task.title}
            className="w-full h-24 object-cover"
            onClick={(e) => { e.stopPropagation(); onCardClick && onCardClick(task) }}
          />
        </div>
      )}

      <div className="mt-2.5 flex items-center justify-between gap-2 text-xs font-medium">
        <span className="flex items-center gap-1.5 text-muted">
          <Calendar size={14} />{formatDate(task.dueDate ?? task.date)}
        </span>
        <span className={'rounded-full px-2 py-0.5 font-bold ' + priorities[priority]}>{priority}</span>
      </div>
    </article>
  )
}

export default function TaskItem(props) {
  const { attributes, listeners, setNodeRef, setActivatorNodeRef, transform, transition, isDragging } =
    useSortable({ id: props.task.id })

  return (
    <li ref={setNodeRef} className="shrink-0" style={{ transform: CSS.Transform.toString(transform), transition, opacity: isDragging ? 0.3 : 1 }}>
      <TaskCard {...props} handle={{ ...attributes, ...listeners, ref: setActivatorNodeRef }} />
    </li>
  )
}