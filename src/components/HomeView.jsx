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
