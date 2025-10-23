import React, { useState } from 'react';

const TaskInput = ({ onAddTask }) => {
  const [input, setInput] = useState('');

  const handleAddTask = () => {
    if (input.trim()) {
      onAddTask(input);
      setInput('');
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleAddTask();
    }
  };

  return (
    <div className="input-section">
      <div className="input-container">
        <input
          type="text"
          value={input}
          placeholder="What needs to be done? (Press Enter to add)"
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          className="task-input"
        />
        <button 
          onClick={handleAddTask} 
          className="add-button"
          disabled={!input.trim()}
        >
          <span className="button-text">Add Task</span>
          <span className="button-icon">+</span>
        </button>
      </div>
    </div>
  );
};

export default TaskInput;