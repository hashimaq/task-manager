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
