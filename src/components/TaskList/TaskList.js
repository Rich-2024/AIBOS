import React from 'react';
import TaskItem from '../TaskItem';
import EmptyState from '../EmptyState';

const TaskList = ({ 
  tasks, 
  filter, 
  searchTerm, 
  editingId, 
  dragOverId,
  categories,
  onToggleComplete,
  onEdit,
  onDelete,
  onStartEdit,
  onCancelEdit,
  onUpdatePriority,
  onUpdateCategory,
  onUpdateDueDate,
  onUpdateNotes,
  onDragStart,
  onDragOver,
  onDragLeave,
  onDrop,
  onDragEnd
}) => {
  if (tasks.length === 0) {
    return <EmptyState filter={filter} searchTerm={searchTerm} />;
  }

  return (
    <div className="task-list">
      <div className="tasks-container">
        {tasks.map((task) => (
          <TaskItem
            key={task.id}
            task={task}
            isEditing={editingId === task.id}
            isDragOver={dragOverId === task.id}
            onToggleComplete={onToggleComplete}
            onEdit={onEdit}
            onDelete={onDelete}
            onStartEdit={() => onStartEdit(task.id)}
            onCancelEdit={onCancelEdit}
            onUpdatePriority={onUpdatePriority}
            onUpdateCategory={onUpdateCategory}
            onUpdateDueDate={onUpdateDueDate}
            onUpdateNotes={onUpdateNotes}
            onDragStart={onDragStart}
            onDragOver={onDragOver}
            onDragLeave={onDragLeave}
            onDrop={onDrop}
            onDragEnd={onDragEnd}
            categories={categories}
          />
        ))}
      </div>
    </div>
  );
};

export default TaskList;