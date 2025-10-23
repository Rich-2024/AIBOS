import React, { useState } from 'react';
import TaskDetails from './TaskDetails';
import { isTaskOverdue, getPriorityIcon } from '../../utils/taskUtils';

const TaskItem = ({
  task,
  isEditing,
  isDragOver,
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
  onDragEnd,
  categories
}) => {
  const [localText, setLocalText] = useState(task.text);
  const [showDetails, setShowDetails] = useState(false);

  const handleSave = () => {
    onEdit(task.id, localText);
  };

  const isOverdue = isTaskOverdue(task);

  return (
    <div 
      className={`task-item ${task.completed ? 'task-item-completed' : ''} ${isDragOver ? 'drag-over' : ''} priority-${task.priority}`}
      draggable
      onDragStart={(e) => onDragStart(e, task.id)}
      onDragOver={(e) => onDragOver(e, task.id)}
      onDragLeave={onDragLeave}
      onDrop={(e) => onDrop(e, task.id)}
      onDragEnd={onDragEnd}
    >
      <div className="task-drag-handle">⠿</div>
      
      <div className="task-content">
        <button
          onClick={() => onToggleComplete(task.id)}
          className={task.completed ? 'checkbox-completed' : 'checkbox'}
          title={task.completed ? "Mark as incomplete" : "Mark as complete"}
        >
          {task.completed && "✓"}
        </button>
        
        {isEditing ? (
          <div className="edit-container">
            <input
              type="text"
              value={localText}
              onChange={(e) => setLocalText(e.target.value)}
              onBlur={handleSave}
              onKeyDown={(e) => {
                if (e.key === "Enter") handleSave();
                if (e.key === "Escape") onCancelEdit();
              }}
              autoFocus
              className="edit-input"
            />
            <div className="edit-actions">
              <button onClick={handleSave} className="save-button">💾</button>
              <button onClick={onCancelEdit} className="cancel-button">❌</button>
            </div>
          </div>
        ) : (
          <div className="task-text-container">
            <span
              onDoubleClick={onStartEdit}
              className={`task-text ${task.completed ? 'task-text-completed' : ''}`}
              title="Double-click to edit"
            >
              {task.text}
            </span>
            
            <div className="task-meta">
              <span className={`task-priority priority-${task.priority}`}>
                {getPriorityIcon(task.priority)}
              </span>
              <span className="task-category">{task.category}</span>
              {task.dueDate && (
                <span className={`task-due ${isOverdue ? 'overdue' : ''}`}>
                  📅 {new Date(task.dueDate).toLocaleDateString()}
                </span>
              )}
              {task.notes && (
                <span className="task-has-notes" title="Has notes">📝</span>
              )}
            </div>
          </div>
        )}
      </div>

      <div className="task-actions">
        <button
          onClick={() => setShowDetails(!showDetails)}
          className="details-button"
          title="Show details"
        >
          {showDetails ? "▲" : "▼"}
        </button>
        
        {!isEditing && (
          <button
            onClick={onStartEdit}
            className="edit-button"
            title="Edit task"
          >
            ✏️
          </button>
        )}
        
        <button
          onClick={() => onDelete(task.id)}
          className="delete-button"
          title="Delete task"
        >
          🗑️
        </button>
      </div>

      {showDetails && (
        <TaskDetails
          task={task}
          categories={categories}
          onUpdatePriority={onUpdatePriority}
          onUpdateCategory={onUpdateCategory}
          onUpdateDueDate={onUpdateDueDate}
          onUpdateNotes={onUpdateNotes}
        />
      )}
    </div>
  );
};

export default TaskItem;