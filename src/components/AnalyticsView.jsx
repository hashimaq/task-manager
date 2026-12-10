import { CheckCircle2, Clock, ListTodo, AlertTriangle } from 'lucide-react';

function AnalyticsView({ tasks }) {
  // Data Calculate karo
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(t => t.completed).length;
  const activeTasks = totalTasks - completedTasks;
  const highPriorityPending = tasks.filter(t => t.priority === 'High' && !t.completed).length;

  // Card banane ka helper
  const StatCard = ({ title, value, icon, colorClass }) => (
    <div className="card-base p-6 flex items-center gap-4">
      <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${colorClass}`}>
        {icon}
      </div>
      <div>
        <p className="text-sm font-medium text-text-muted">{title}</p>
        <h3 className="text-2xl font-bold text-text-main dark:text-white">{value}</h3>
      </div>
    </div>
  );

  return (
    <div className="max-w-4xl mx-auto mt-10">
      <h1 className="text-[32px] font-bold text-text-main dark:text-white tracking-tight mb-2">
        Task Analytics
      </h1>
      <p className="text-text-muted mb-8">A quick overview of your productivity.</p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <StatCard 
          title="Total Tasks" 
          value={totalTasks} 
          icon={<ListTodo size={24} />} 
          colorClass="bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400" 
        />
        <StatCard 
          title="Completed Tasks" 
          value={completedTasks} 
          icon={<CheckCircle2 size={24} />} 
          colorClass="bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400" 
        />
        <StatCard 
          title="Active Tasks" 
          value={activeTasks} 
          icon={<Clock size={24} />} 
          colorClass="bg-orange-100 text-orange-600 dark:bg-orange-900/30 dark:text-orange-400" 
        />
        <StatCard 
          title="High Priority Pending" 
          value={highPriorityPending} 
          icon={<AlertTriangle size={24} />} 
          colorClass="bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400" 
        />
      </div>
    </div>
  );
}

export default AnalyticsView;