import TaskItem from './TaskItem';

function TaskList({ tasks }) {
  return (
    // Gap badha kar gap-6 kar diya hai
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
      {tasks.map((task) => (
        <TaskItem key={task.id} task={task} />
      ))}
    </div>
  );
}

export default TaskList;