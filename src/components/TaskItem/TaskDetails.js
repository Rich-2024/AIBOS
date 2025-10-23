import React, { useState } from 'react';

const TaskDetails = ({ task, categories, onUpdatePriority, onUpdateCategory, onUpdateDueDate, onUpdateNotes }) => {
  const [localNotes, setLocalNotes] = useState(task.notes || '');

  const handleNotesSave = () => {
    onUpdateNotes(task.id, localNotes);
  };

  return (
    <div className="task-details">
      <div className="detail-row">
        <label>Priority:</label>
        <select 
          value={task.priority} 
          onChange={(e) => onUpdatePriority(task.id, e.target.value)}
          className="priority-select"
        >
          <option value="low">Low 💤</option>
          <option value="medium">Medium ⚡</option>
          <option value="high">High 🔥</option>
        </select>
      </div>
      
      <div className="detail-row">
        <label>Category:</label>
        <select 
          value={task.category} 
          onChange={(e) => onUpdateCategory(task.id, e.target.value)}
          className="category-select"
        >
          {categories.map(cat => (
            <option key={cat} value={cat}>
              {cat.charAt(0).toUpperCase() + cat.slice(1)}
            </option>
          ))}
        </select>
      </div>
      
      <div className="detail-row">
        <label>Due Date:</label>
        <input
          type="date"
          value={task.dueDate || ''}
          onChange={(e) => onUpdateDueDate(task.id, e.target.value)}
          className="due-date-input"
        />
      </div>
      
      <div className="detail-row">
        <label>Notes:</label>
        <div className="notes-container">
          <textarea
            value={localNotes}
            onChange={(e) => setLocalNotes(e.target.value)}
            placeholder="Add notes..."
            className="notes-input"
            rows="3"
          />
          <button onClick={handleNotesSave} className="save-notes-button">
            Save Notes
          </button>
        </div>
      </div>
    </div>
  );
};

export default TaskDetails;