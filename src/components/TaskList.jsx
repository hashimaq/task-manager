import { DndContext, closestCorners, KeyboardSensor, PointerSensor, useSensor, useSensors } from '@dnd-kit/core';
import { SortableContext, sortableKeyboardCoordinates, rectSortingStrategy } from '@dnd-kit/sortable';
import TaskItem from './TaskItem';

function TaskList({ tasks, onDelete, onToggleComplete, onEdit, onReorder, sortBy }) {
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  const handleDragEnd = (event) => {
    const { active, over } = event;
    console.log("Drag End:", active?.id, "Over:", over?.id); // DEBUG
    
    if (active && over && active.id !== over.id) {
      onReorder(active.id, over.id);
    }
  };

  const isDragDisabled = sortBy !== 'default';

  return (
    <DndContext 
      sensors={sensors} 
      collisionDetection={closestCorners} 
      onDragEnd={handleDragEnd}
    >
      <SortableContext 
        items={tasks.map(t => t.id)} 
        strategy={rectSortingStrategy}
        disabled={isDragDisabled}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {tasks.map((task) => (
            <TaskItem 
              key={task.id} 
              task={task} 
              onDelete={onDelete}
              onToggleComplete={onToggleComplete}
              onEdit={onEdit}
              isDragDisabled={isDragDisabled}
            />
          ))}
        </div>
      </SortableContext>
    </DndContext>
  );
}

export default TaskList;