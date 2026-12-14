## src/index.css

```css
@import url("https://fonts.googleapis.com/css2?family=Quicksand:wght@400;500;600;700&display=swap");
@import "tailwindcss";

@custom-variant dark (&:where(.dark, .dark *));

/* Tailwind utilities read these defaults at runtime. */
@theme {
  --font-sans: 'Quicksand', system-ui, sans-serif;
  --color-page: #F4F6F8;
  --color-list: #EBECF0;
  --color-card: #FFFFFF;
  --color-panel: #FFFFFF;
  --color-line: #DFE1E6;
  --color-ink: #172B4D;
  --color-muted: #5E6C84;
  --color-accent: #0079BF;
  --color-hover: #172B4D0F;
  --color-success: #087653;
  --color-danger: #BE2C22;
  --color-warning: #935500;
  --color-violet: #6844B8;
  --color-scroll: #B7C1CC;
  --spacing-scroll: 6px;
  --shadow-list: 0 2px 5px #0000000D;
  --shadow-drag: 0 12px 28px #0003;
}

html {
  font-family: var(--font-sans);
  color-scheme: light;
}
html.dark {
  color-scheme: dark;
  --color-page: #1D2125;
  --color-list: #101204;
  --color-card: #22272B;
  --color-panel: #22272B;
  --color-line: #2C333A;
  --color-ink: #E4E9F1;
  --color-muted: #A6B1C2;
  --color-accent: #79B5FF;
  --color-hover: #A6B1C21F;
  --color-success: #62D9AC;
  --color-danger: #FF938B;
  --color-warning: #F6C467;
  --color-violet: #BBABFF;
  --color-scroll: #475569;
  --shadow-list: 0 3px 8px #0002;
  --shadow-drag: 0 14px 30px #0005;
}

@layer base {
  body {
    background-color: var(--color-page);
    color: var(--color-ink);
    font-size: 0.875rem;
    -webkit-font-smoothing: antialiased;
  }
  h1 {
    font-size: 1.5rem;
    font-weight: 700;
    letter-spacing: -0.025em;
  }
  button {
    cursor: pointer;
    transition: color 0.15s ease, background-color 0.15s ease;
  }
  button:disabled {
    opacity: 0.5;
    cursor: default;
  }
  :focus-visible {
    outline: 2px solid var(--color-accent);
    outline-offset: 2px;
  }
  svg {
    flex-shrink: 0;
  }
  ::-webkit-scrollbar {
    width: var(--spacing-scroll);
    height: var(--spacing-scroll);
  }
  ::-webkit-scrollbar-thumb {
    background: var(--color-scroll);
    border-radius: 20px;
  }
  @supports not selector(::-webkit-scrollbar) {
    * {
      scrollbar-width: thin;
      scrollbar-color: var(--color-scroll) transparent;
    }
  }
}

@layer components {
  .icon {
    display: grid;
    width: 2.25rem;
    height: 2.25rem;
    flex-shrink: 0;
    place-items: center;
    border-radius: 0.5rem;
    color: var(--color-muted);
  }
  .icon:hover {
    background-color: var(--color-hover);
    color: var(--color-ink);
  }
  .btn {
    display: inline-flex;
    flex-shrink: 0;
    align-items: center;
    justify-content: center;
    gap: 0.5rem;
    border-radius: 0.5rem;
    padding: 0.5rem 0.75rem;
    font-weight: 600;
  }
  .btn:hover {
    background-color: var(--color-hover);
  }
  .primary {
    background-color: var(--color-accent);
    color: #ffffff;
  }
  .primary:hover {
    background-color: color-mix(in srgb, var(--color-accent) 90%, transparent);
  }
  html.dark .primary {
    color: var(--color-page);
  }
  .field {
    display: block;
    width: 100%;
    min-width: 0;
    margin-top: 0.375rem;
    border-radius: 0.5rem;
    border: 1px solid var(--color-line);
    background-color: var(--color-page);
    padding: 0.625rem;
    font-size: 0.875rem;
    font-weight: 400;
    color: var(--color-ink);
  }
  .surface {
    border-radius: 1rem;
    border: 1px solid var(--color-line);
    background-color: var(--color-panel);
    box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);
  }
}
```

## src/App.jsx

```jsx
import { useState, useLayoutEffect } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import TaskForm from './components/TaskForm';
import HomeView from './components/HomeView';
import AnalyticsView from './components/AnalyticsView';
import TrashView from './components/TrashView';
import useTaskManager from './hooks/useTaskManager';

function App() {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [isDark, setIsDark] = useState(() => {
    try {
      return localStorage.getItem('theme') !== 'light';
    } catch {
      return true;
    }
  });
  const [activeTab, setActiveTab] = useState('home');
  const [defaultStatus, setDefaultStatus] = useState('todo');

  const {
    tasks, columns, visibleTasks, searchQuery, setSearchQuery,
    handleSaveTask, handleDeleteTask, handleMoveTask,
    trash, handleRestoreTask, handleEmptyTrash, handleAddColumn
  } = useTaskManager();

  useLayoutEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
    try {
      localStorage.setItem('theme', isDark ? 'dark' : 'light');
    } catch {
      // Keep the toggle usable when browser storage is disabled.
    }
  }, [isDark]);

  const handleEditClick = (task) => {
    setEditingTask(task);
    setIsFormOpen(true);
  };

  const handleCreateClick = (status) => {
    setEditingTask(null);
    setDefaultStatus(status || 'todo');
    setIsFormOpen(true);
  };

  const handleFormSave = (taskData) => {
    handleSaveTask(taskData, editingTask);
    setIsFormOpen(false);
    setEditingTask(null);
  };

  return (
    <div className="flex h-dvh flex-col-reverse md:flex-row">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      <div className="flex min-h-0 min-w-0 flex-1 flex-col">
        <Header
          isDark={isDark} toggleTheme={() => setIsDark(current => !current)}
          searchQuery={searchQuery} setSearchQuery={setSearchQuery}
          activeTab={activeTab}
        />

        <main className="min-h-0 flex-1 overflow-auto p-4 sm:p-7">

          {activeTab === 'home' && (
            <HomeView
              columns={columns}
              visibleTasks={visibleTasks}
              onAddTask={handleCreateClick}
              onDeleteTask={handleDeleteTask}
              onToggleTask={(id) => {
                const task = tasks.find(t => t.id === id);
                const newStatus = task.status === 'done' ? 'todo' : 'done';
                handleMoveTask(id, newStatus);
              }}
              onEditTask={handleEditClick}
              onAddColumn={handleAddColumn}
              onMoveTask={handleMoveTask}
            />
          )}

          {activeTab === 'analytics' && <AnalyticsView columns={columns} tasks={tasks} />}

          {activeTab === 'trash' && (
            <TrashView trash={trash} onRestore={handleRestoreTask} onEmptyTrash={handleEmptyTrash} />
          )}

          {isFormOpen && (
            <TaskForm
              onClose={() => { setIsFormOpen(false); setEditingTask(null); }}
              onSave={handleFormSave}
              editingTask={editingTask}
              columns={columns}
              defaultStatus={defaultStatus}
            />
          )}

        </main>
      </div>
    </div>
  );
}

export default App;
```

## src/components/Header.jsx

```jsx
import { Moon, Search, Sun } from 'lucide-react'

export default function Header({ isDark, toggleTheme, searchQuery, setSearchQuery, activeTab }) {
  const themeLabel = isDark ? 'Use light theme' : 'Use dark theme'

  return (
    <header className="flex h-16 shrink-0 items-center gap-3 border-b border-line bg-panel px-4 sm:px-7">
      <strong className="hidden text-lg tracking-tight sm:block">Taskboard</strong>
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
```

## src/components/HomeView.jsx

```jsx
import KanbanBoard from './KanbanBoard'

export default function HomeView({ visibleTasks, ...boardProps }) {
  return (
    <div className="flex h-full min-h-64 flex-col">
      <h1 className="mb-5 shrink-0 text-2xl font-bold tracking-tight">My board</h1>
      <div className="min-h-0 flex-1">
        <KanbanBoard {...boardProps} tasks={visibleTasks} />
      </div>
    </div>
  )
}
```

## src/components/KanbanBoard.jsx

```jsx
import { Plus } from "lucide-react";
import { useState } from "react";
import {
  DndContext, DragOverlay, KeyboardSensor, PointerSensor,
  closestCorners, pointerWithin, useDroppable, useSensor, useSensors,
} from "@dnd-kit/core";
import { SortableContext, sortableKeyboardCoordinates, verticalListSortingStrategy } from "@dnd-kit/sortable";
import TaskItem, { TaskCard } from "./TaskItem";

const COLUMN_PREFIX = "column:";

// Only keyboard drags should fall back to the nearest list outside a target.
const collisionDetection = (args) => {
  const hits = pointerWithin(args);
  if (!args.pointerCoordinates) return closestCorners(args);
  const cards = hits.filter((h) => !String(h.id).startsWith(COLUMN_PREFIX));
  return cards.length ? cards : hits;
};

function Column({ column, tasks, onAddTask, onToggleTask, onEditTask, onDeleteTask }) {
  const { setNodeRef, isOver } = useDroppable({ id: COLUMN_PREFIX + column.id });

  return (
    <section
      ref={setNodeRef}
      className={`w-[280px] border border-line flex h-fit max-h-full self-start shrink-0 flex-col rounded-xl bg-list shadow-list transition-shadow ${
        isOver ? "ring-2 ring-accent/60" : ""
      }`}
    >
      <header className="flex items-center gap-2 px-4 pb-1 pt-4">
        <span className={`size-2 shrink-0 rounded-full ${column.id === "done" ? "bg-success" : column.id === "inprogress" ? "bg-warning" : column.id === "todo" ? "bg-accent" : "bg-violet"}`} />
        <h2 className="min-w-0 truncate text-sm font-bold text-ink">{column.title}</h2>
        <span className="ml-auto rounded-full bg-hover px-2 text-xs text-muted">{tasks.length}</span>
      </header>

      {/* min-h-0 lets only the card list scroll when the column gets tall */}
      <SortableContext items={tasks.map((t) => t.id)} strategy={verticalListSortingStrategy}>
        <ul className="m-0 flex min-h-0 list-none flex-col gap-2 overflow-y-auto p-2">
          {tasks.map((task) => (
            <TaskItem key={task.id} task={task} onToggle={onToggleTask} onEdit={onEditTask} onDelete={onDeleteTask} />
          ))}
        </ul>
      </SortableContext>

      <footer className="shrink-0 px-2 pb-2">
        <button
          type="button"
          onClick={() => onAddTask?.(column.id)}
          className="flex w-full items-center gap-2 rounded-lg px-2 py-2 text-sm font-medium text-muted transition-colors hover:bg-hover hover:text-ink"
        >
          <Plus size={16} /> Add a card
        </button>
      </footer>
    </section>
  );
}

function AddColumn({ onAddColumn }) {
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState("");

  const close = () => {
    setOpen(false);
    setTitle("");
  };

  const submit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    onAddColumn?.(title.trim());
    close();
  };

  if (!open) {
    return (
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="flex w-[280px] border border-line shrink-0 items-center gap-2 rounded-xl bg-list px-4 py-3 text-sm font-medium text-ink backdrop-blur transition-colors hover:bg-hover"
      >
        <Plus size={16} /> Add another list
      </button>
    );
  }

  return (
    <form onSubmit={submit} onKeyDown={(e) => e.key === "Escape" && close()} className="w-[280px] border border-line shrink-0 rounded-xl bg-list p-2 shadow-list">
      <input
        autoFocus
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Enter list name..."
        aria-label="List name"
        className="w-full rounded bg-card px-3 py-1.5 text-sm text-ink ring-1 ring-line placeholder:text-muted focus:outline-2 focus:outline-accent"
      />
      <div className="mt-2 flex gap-1">
        <button type="submit" className="rounded bg-accent px-3 py-1.5 text-sm font-medium text-white hover:bg-accent/90 dark:text-page">
          Add list
        </button>
        <button type="button" onClick={close} className="rounded px-3 py-1.5 text-sm hover:bg-hover">
          Cancel
        </button>
      </div>
    </form>
  );
}

export default function KanbanBoard({
  columns = [], tasks = [],
  onMoveTask, onAddTask, onAddColumn, onToggleTask, onEditTask, onDeleteTask,
}) {
  const [activeId, setActiveId] = useState(null);
  const activeTask = tasks.find((t) => t.id === activeId);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  const handleDragEnd = ({ active, over }) => {
    setActiveId(null);
    if (!over || active.id === over.id) return;

    const overId = String(over.id);
    const overColumn = overId.startsWith(COLUMN_PREFIX)
      ? columns.find((c) => COLUMN_PREFIX + c.id === overId)?.id
      : tasks.find((t) => t.id === over.id)?.status;

    if (overColumn === undefined) return;
    const overTaskId = overId.startsWith(COLUMN_PREFIX) ? null : over.id;
    onMoveTask?.(active.id, overColumn, overTaskId);
  };

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={collisionDetection}
      onDragStart={({ active }) => setActiveId(active.id)}
      onDragEnd={handleDragEnd}
      onDragCancel={() => setActiveId(null)}
    >
      {/* items-start = each column is only as tall as its content */}
      <div className="flex h-full items-start gap-4 overflow-x-auto overflow-y-hidden px-0.5 pb-3 pt-1">
        {columns.map((column) => (
          <Column
            key={column.id}
            column={column}
            tasks={tasks.filter((t) => t.status === column.id)}
            onAddTask={onAddTask}
            onToggleTask={onToggleTask}
            onEditTask={onEditTask}
            onDeleteTask={onDeleteTask}
          />
        ))}
        <AddColumn onAddColumn={onAddColumn} />
      </div>

      <DragOverlay>
        {activeTask && <TaskCard task={activeTask} className="rotate-3 cursor-grabbing shadow-drag" />}
      </DragOverlay>
    </DndContext>
  );
}
```

## src/components/TaskItem.jsx

```jsx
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
  // Interpret date-only values in local time to keep the selected day.
  const date = new Date(/^\d{4}-\d{2}-\d{2}$/.test(value) ? value + 'T00:00:00' : value)
  if (Number.isNaN(date.getTime())) return 'No date'
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
}

export function TaskCard({ task, onToggle, onEdit, onDelete, handle, className = '' }) {
  const done = task.status === 'done'
  const priority = task.priority || 'Medium'

  return (
    <article className={['group rounded-lg border border-line bg-card p-3 shadow-sm transition-colors',
      'hover:border-accent/55 dark:hover:border-muted/60', done && 'opacity-60', className].filter(Boolean).join(' ')}>
      <div className="flex items-start gap-1.5">
        <button {...handle} aria-label={'Drag ' + task.title}
          className="-ml-1 grid h-5 w-4 shrink-0 touch-none cursor-grab place-items-center text-muted hover:text-ink active:cursor-grabbing">
          <GripVertical size={16} />
        </button>
        <button role="checkbox" aria-checked={done} aria-label={'Complete ' + task.title}
          onClick={() => onToggle(task.id)} className="grid size-5 shrink-0 place-items-center text-muted hover:text-success aria-checked:text-success">
          {done ? <CheckCircle2 size={17} /> : <Circle size={17} />}
        </button>
        <button onClick={() => onEdit(task)} className={'min-w-0 flex-1 text-left text-sm font-semibold wrap-anywhere ' + (done ? 'line-through' : '')}>
          {task.title}
        </button>
        <div className="-mt-1 -mr-1 flex transition-opacity pointer-fine:pointer-events-none pointer-fine:opacity-0 group-hover:pointer-events-auto group-hover:opacity-100 group-focus-within:pointer-events-auto group-focus-within:opacity-100">
          <button aria-label="Edit card" onClick={() => onEdit(task)} className="icon size-7 hover:text-accent"><Pencil size={14} /></button>
          <button aria-label="Delete card" onClick={() => onDelete(task.id)} className="icon size-7 hover:text-danger"><Trash2 size={14} /></button>
        </div>
      </div>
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
```

## src/components/TaskForm.jsx

```jsx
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
```

## src/components/AnalyticsView.jsx

```jsx
import { CircleCheck, Flag, Layers, Timer } from 'lucide-react'

export default function AnalyticsView({ tasks, columns }) {
  const active = tasks.filter(task => task.status !== 'done')
  const completed = tasks.length - active.length
  const high = active.filter(task => task.priority?.toLowerCase() === 'high').length
  const stats = [
    ['Total Tasks', tasks.length, Layers, 'text-accent'],
    ['Completed', completed, CircleCheck, 'text-success'],
    ['Active', active.length, Timer, 'text-violet'],
    ['High Priority Pending', high, Flag, 'text-danger'],
  ]
  const percent = count => Math.round(count * 100 / (tasks.length || 1))

  return (
    <section className="mx-auto max-w-6xl">
      <h1>Analytics</h1>
      <p className="mt-1 text-muted">An overview of your board</p>
      <div className="my-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
        {stats.map(([label, count, Icon, color]) => (
          <div key={label} className={'surface flex flex-col items-start p-4 sm:p-6 ' + color}>
            <span className="rounded-xl bg-current/10 p-2.5"><Icon size={21} /></span>
            <h2 className="mt-5 mb-2 text-sm font-medium text-muted">{label}</h2>
            <strong className="mt-auto text-3xl font-semibold text-ink">{count}</strong>
          </div>
        ))}
      </div>
      <div className="surface p-5 sm:p-7">
        <h2 className="text-lg font-semibold">Cards by list</h2>
        <p className="mt-1 text-muted">{percent(completed)}% of all cards completed</p>
        {columns.map(column => {
          const count = tasks.filter(task => task.status === column.id).length
          return (
            <div key={column.id} className="mt-6">
              <div className="mb-2 flex justify-between gap-3 wrap-anywhere">{column.title}<strong>{count}</strong></div>
              <div className="h-2 overflow-hidden rounded-full bg-line">
                <div className={'h-full rounded-full ' + (column.id === 'done' ? 'bg-success' : 'bg-accent')} style={{ width: percent(count) + '%' }} />
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
```

## src/components/TrashView.jsx

```jsx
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
```

## src/components/Sidebar.jsx

```jsx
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
```

## src/hooks/useTaskManager.js

```js
import { useState } from 'react';
import useLocalStorage from './useLocalStorage';

function useTaskManager() {
  const [columns, setColumns] = useLocalStorage('task-manager-columns', [
    { id: 'todo', title: 'To Do' },
    { id: 'inprogress', title: 'In Progress' },
    { id: 'done', title: 'Done' }
  ]);

  const [searchQuery, setSearchQuery] = useState('');

  // Normalize before the storage hook's first persistence effect.
  const migrate = records => records.map(task => ({
    ...task,
    status: task.status || columns[0].id,
    priority: ['High', 'Medium', 'Low'].find(level =>
      level.toLowerCase() === task.priority?.toLowerCase()
    ) || 'Medium',
  }));
  const [tasks, setTasks] = useLocalStorage('task-manager-tasks', [], migrate);
  const [trash, setTrash] = useLocalStorage('task-manager-trash', [], migrate);

  const handleAddColumn = (title) => {
    const newColumn = { id: Date.now().toString(), title };
    setColumns([...columns, newColumn]);
  };

  const handleDeleteTask = (id) => {
    if (window.confirm("Move this task to trash?")) {
      const taskToDelete = tasks.find(t => t.id === id);
      if (taskToDelete) {
        setTrash([taskToDelete, ...trash]);
        setTasks(tasks.filter((t) => t.id !== id));
      }
    }
  };

  const handleSaveTask = (taskData, editingTask) => {
    if (editingTask) {
      setTasks(tasks.map((t) => (t.id === editingTask.id ? { ...t, ...taskData } : t)));
    } else {
      setTasks([...tasks, taskData]);
    }
  };

  const handleMoveTask = (taskId, newStatus, overTaskId = null) => {
    const source = tasks.findIndex(task => task.id === taskId);
    if (source < 0 || taskId === overTaskId) return;

    const next = [...tasks];
    const [task] = next.splice(source, 1);
    const changed = task.status !== newStatus;
    const moved = changed ? {
      ...task,
      status: newStatus,
      activityLog: [...(task.activityLog || []), {
        id: Date.now().toString(),
        action: 'Moved to ' + newStatus,
        time: new Date().toLocaleTimeString(),
      }],
    } : task;

    // Within a list use the target's original index. Across lists insert before it.
    const target = (changed ? next : tasks).findIndex(item => item.id === overTaskId);
    next.splice(target < 0 ? next.length : target, 0, moved);
    setTasks(next);
  };

  const handleRestoreTask = (id) => {
    const taskToRestore = trash.find(t => t.id === id);
    if (taskToRestore) {
      setTasks([...tasks, taskToRestore]);
      setTrash(trash.filter(t => t.id !== id));
    }
  };

  const handleEmptyTrash = () => {
    if (window.confirm("Permanently delete all trash?")) setTrash([]);
  };

  const query = searchQuery.trim().toLowerCase();
  const visibleTasks = tasks.filter(task => task.title.toLowerCase().includes(query));

  return {
    tasks, columns, visibleTasks, searchQuery, setSearchQuery,
    handleSaveTask, handleDeleteTask, handleMoveTask,
    trash, handleRestoreTask, handleEmptyTrash, handleAddColumn
  };
}

export default useTaskManager;
```

## src/hooks/useLocalStorage.js

```js
import { useState, useEffect } from 'react';

function useLocalStorage(key, initialValue, migrate) {
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      const value = item ? JSON.parse(item) : initialValue;
      return migrate ? migrate(value) : value;
    } catch (error) {
      console.log(error);
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(storedValue));
    } catch (error) {
      console.log(error);
    }
  }, [key, storedValue]);

  return [storedValue, setStoredValue];
}

export default useLocalStorage;
```

## index.html

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Taskboard - Task Manager</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>
```
