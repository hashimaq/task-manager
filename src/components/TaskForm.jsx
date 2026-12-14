import { useEffect, useRef } from 'react'
import { X } from 'lucide-react'

export default function TaskForm({ onClose, onSave, editingTask, columns, defaultStatus }) {
  const dialog = useRef(null)
  const task = editingTask || {}

  useEffect(() => {
    const node = dialog.current
    node.showModal()
    node.querySelector('input').focus()
    return () => node.close()
  }, [])

  function submit(event) {
    event.preventDefault()
    const data = Object.fromEntries(new FormData(event.currentTarget))
    data.title = data.title.trim()
    if (!data.title) return
    onSave(editingTask ? data : { ...data, id: Date.now().toString(), activityLog: [] })
  }

  return (
    <dialog ref={dialog} onCancel={onClose} aria-labelledby="form-title"
      className="surface m-auto max-h-[90dvh] w-[min(30rem,92vw)] p-5 text-ink backdrop:bg-black/60 backdrop:backdrop-blur-sm sm:p-7">
      <form onSubmit={submit} className="grid gap-4 text-xs font-semibold text-muted">
        <div className="flex items-center justify-between">
          <h2 id="form-title" className="text-xl text-ink">{editingTask ? 'Edit card' : 'Add a card'}</h2>
          <button type="button" className="icon" aria-label="Close" onClick={onClose}><X size={20} /></button>
        </div>
        <label>Title<input name="title" required pattern=".*\S.*" defaultValue={task.title} className="field" /></label>
        <label>Description<textarea name="description" rows={4} defaultValue={task.description} className="field resize-y" /></label>
        <div className="grid gap-4 sm:grid-cols-2">
          <label>Due date<input type="date" name="dueDate" defaultValue={task.dueDate ?? task.date} className="field" /></label>
          <label>Priority
            <select name="priority" defaultValue={task.priority || 'Medium'} className="field">
              <option>Low</option><option>Medium</option><option>High</option>
            </select>
          </label>
        </div>
        <label>List
          <select name="status" defaultValue={task.status || defaultStatus} className="field">
            {columns.map(column => <option key={column.id} value={column.id}>{column.title}</option>)}
          </select>
        </label>
        <footer className="mt-2 flex justify-end gap-2 border-t border-line pt-4 text-sm">
          <button type="button" onClick={onClose} className="btn">Cancel</button>
          <button className="btn primary">{editingTask ? 'Save changes' : 'Add card'}</button>
        </footer>
      </form>
    </dialog>
  )
}
