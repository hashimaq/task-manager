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
