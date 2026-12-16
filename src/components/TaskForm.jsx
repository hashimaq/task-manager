import { useEffect, useRef, useState } from 'react'
import { X, ImagePlus, Trash2 } from 'lucide-react'

export default function TaskForm({ onClose, onSave, editingTask, columns, defaultStatus }) {
  const dialog = useRef(null)
  const task = editingTask || {}
  const [image, setImage] = useState(task.image || null)

  useEffect(() => {
    const node = dialog.current
    node.showModal()
    node.querySelector('input')?.focus()
    return () => node.close()
  }, [])

  // Image select hone pe Base64 mein convert karo
  function handleImageChange(event) {
    const file = event.target.files?.[0]
    if (!file) return

    // File size check (max 2MB)
    if (file.size > 2 * 1024 * 1024) {
      alert('Image is too large. Please choose an image under 2MB.')
      event.target.value = ''
      return
    }

    const reader = new FileReader()
    reader.onloadend = () => {
      setImage(reader.result) // Base64 string
    }
    reader.readAsDataURL(file)
  }

  function submit(event) {
    event.preventDefault()
    const data = Object.fromEntries(new FormData(event.currentTarget))
    data.title = data.title.trim()
    if (!data.title) return
    data.image = image // Image ko data mein add karo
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

        {/* IMAGE UPLOAD SECTION */}
        <div>
          <span className="block mb-1.5">Attachment</span>

          {image ? (
            // Preview agar image selected hai
            <div className="relative rounded-lg overflow-hidden border border-line">
              <img src={image} alt="Task attachment" className="w-full h-32 object-cover" />
              <button
                type="button"
                onClick={() => setImage(null)}
                className="absolute top-2 right-2 p-1.5 rounded-lg bg-black/60 text-white hover:bg-red-500 transition-colors"
                aria-label="Remove image"
              >
                <Trash2 size={14} />
              </button>
            </div>
          ) : (
            // Upload button agar image nahi hai
            <label className="flex items-center justify-center gap-2 w-full rounded-lg border-2 border-dashed border-line py-3 cursor-pointer text-muted hover:border-accent hover:text-accent transition-colors">
              <ImagePlus size={18} />
              <span className="text-sm font-medium">Click to attach image</span>
              <input
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                className="hidden"
              />
            </label>
          )}
        </div>

        <footer className="mt-2 flex justify-end gap-2 border-t border-line pt-4 text-sm">
          <button type="button" onClick={onClose} className="btn">Cancel</button>
          <button className="btn primary">{editingTask ? 'Save changes' : 'Add card'}</button>
        </footer>
      </form>
    </dialog>
  )
}