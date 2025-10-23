import React, { useState, useEffect } from "react";
import './index.css';

function App() {
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState("");
  const [filter, setFilter] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [dragOverId, setDragOverId] = useState(null);
  const [newCategory, setNewCategory] = useState("");
  const [categories, setCategories] = useState(["work", "personal", "shopping", "health"]);

  // Load tasks and categories from localStorage on mount
  useEffect(() => {
    const savedTasks = localStorage.getItem("aibos-tasks");
    const savedCategories = localStorage.getItem("aibos-categories");
    
    if (savedTasks) {
      try {
        const parsedTasks = JSON.parse(savedTasks);
        setTasks(Array.isArray(parsedTasks) ? parsedTasks : []);
      } catch (error) {
        console.error("Error loading tasks:", error);
        setTasks([]);
      }
    }
    
    if (savedCategories) {
      setCategories(JSON.parse(savedCategories));
    }
  }, []);

  // Save tasks and categories to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem("aibos-tasks", JSON.stringify(tasks));
    localStorage.setItem("aibos-categories", JSON.stringify(categories));
  }, [tasks, categories]);

  // Add new task
  const addTask = () => {
    if (input.trim() === "") return;

    const newTask = {
      id: Date.now() + Math.random(),
      text: input.trim(),
      completed: false,
      createdAt: new Date().toISOString(),
      priority: "medium",
      category: "general",
      dueDate: null,
      notes: ""
    };

    setTasks([newTask, ...tasks]);
    setInput("");
  };

  // Delete task by id
  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  // Toggle completed state
  const toggleComplete = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  // Edit task text
  const editTask = (id, newText) => {
    if (newText.trim() === "") return;
    setTasks(
      tasks.map((task) => 
        task.id === id ? { ...task, text: newText.trim() } : task
      )
    );
    setEditingId(null);
  };

  // Clear completed tasks
  const clearCompleted = () => {
    setTasks(tasks.filter((task) => !task.completed));
  };

  // Update task priority
  const updatePriority = (id, priority) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, priority } : task
      )
    );
  };

  // Update task category
  const updateCategory = (id, category) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, category } : task
      )
    );
  };

  // Update due date
  const updateDueDate = (id, dueDate) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, dueDate } : task
      )
    );
  };

  // Update notes
  const updateNotes = (id, notes) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, notes } : task
      )
    );
  };

  // Add new category
  const addCategory = () => {
    if (newCategory.trim() && !categories.includes(newCategory.trim().toLowerCase())) {
      setCategories([...categories, newCategory.trim().toLowerCase()]);
      setNewCategory("");
    }
  };

  // Drag and drop handlers
  const handleDragStart = (e, id) => {
    e.dataTransfer.setData("text/plain", id.toString());
    e.currentTarget.classList.add("dragging");
  };

  const handleDragOver = (e, id) => {
    e.preventDefault();
    setDragOverId(id);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setDragOverId(null);
  };

  const handleDrop = (e, targetId) => {
    e.preventDefault();
    const sourceId = e.dataTransfer.getData("text/plain");
    
    if (sourceId !== targetId) {
      const sourceIndex = tasks.findIndex(task => task.id.toString() === sourceId);
      const targetIndex = tasks.findIndex(task => task.id.toString() === targetId);
      
      if (sourceIndex !== -1 && targetIndex !== -1) {
        const newTasks = [...tasks];
        const [movedTask] = newTasks.splice(sourceIndex, 1);
        newTasks.splice(targetIndex, 0, movedTask);
        setTasks(newTasks);
      }
    }
    
    setDragOverId(null);
    e.currentTarget.classList.remove("drag-over");
  };

  const handleDragEnd = (e) => {
    e.currentTarget.classList.remove("dragging");
    setDragOverId(null);
  };

  // Filter and search tasks
  const filteredTasks = tasks.filter((task) => {
    const matchesFilter = 
      filter === "all" ? true :
      filter === "active" ? !task.completed :
      filter === "completed" ? task.completed :
      filter === "high" ? task.priority === "high" :
      filter === task.category;
    
    const matchesSearch = task.text.toLowerCase().includes(searchTerm.toLowerCase());
    
    return matchesFilter && matchesSearch;
  });

  // Calculate tasks left
  const tasksLeft = tasks.filter((task) => !task.completed).length;

  // Get tasks by priority
  const highPriorityTasks = tasks.filter(task => task.priority === "high" && !task.completed).length;

  // Get overdue tasks
  const overdueTasks = tasks.filter(task => 
    !task.completed && 
    task.dueDate && 
    new Date(task.dueDate) < new Date()
  ).length;

  return (
    <div className="app-container">
      {/* Header */}
      <div className="header">
        <div className="logo">
          <div className="logo-icon"></div>
          <h1 className="title">AIBOS TODO</h1>
        </div>
        <p className="subtitle">Your Intelligent Task Manager</p>
      </div>

      {/* Quick Stats */}
      <div className="quick-stats">
        <div className="stat-item">
          <span className="stat-icon">📝</span>
          <span className="stat-count">{tasksLeft}</span>
          <span className="stat-label">Pending</span>
        </div>
        <div className="stat-item">
          <span className="stat-icon">🔥</span>
          <span className="stat-count">{highPriorityTasks}</span>
          <span className="stat-label">High Priority</span>
        </div>
        <div className="stat-item">
          <span className="stat-icon">⏰</span>
          <span className="stat-count">{overdueTasks}</span>
          <span className="stat-label">Overdue</span>
        </div>
        <div className="stat-item">
          <span className="stat-icon">✅</span>
          <span className="stat-count">{tasks.length - tasksLeft}</span>
          <span className="stat-label">Completed</span>
        </div>
      </div>

      {/* Input Section */}
      <div className="input-section">
        <div className="input-container">
          <input
            type="text"
            value={input}
            placeholder="What needs to be done? (Press Enter to add)"
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addTask()}
            className="task-input"
          />
          <button 
            onClick={addTask} 
            className="add-button"
            disabled={!input.trim()}
          >
            <span className="button-text">Add Task</span>
            <span className="button-icon">+</span>
          </button>
        </div>
      </div>

      {/* Search and Filter Section */}
      <div className="controls-section">
        <div className="search-section">
          <input
            type="text"
            placeholder="Search tasks..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>

        <div className="filter-section">
          <div className="filter-buttons">
            {[
              { key: "all", label: "All", icon: "📋" },
              { key: "active", label: "Active", icon: "⏳" },
              { key: "completed", label: "Completed", icon: "✅" },
              { key: "high", label: "High Priority", icon: "🔥" }
            ].map(({ key, label, icon }) => (
              <button
                key={key}
                onClick={() => setFilter(key)}
                className={`filter-button ${filter === key ? 'filter-button-active' : ''}`}
              >
                <span className="filter-icon">{icon}</span>
                {label}
              </button>
            ))}
          </div>

          {/* Category Filter */}
          <div className="category-filter">
            <select 
              value={filter} 
              onChange={(e) => setFilter(e.target.value)}
              className="category-select"
            >
              <option value="all">All Categories</option>
              {categories.map(category => (
                <option key={category} value={category}>
                  {category.charAt(0).toUpperCase() + category.slice(1)}
                </option>
              ))}
            </select>
          </div>

          {tasks.some(task => task.completed) && (
            <button
              onClick={clearCompleted}
              className="clear-button"
            >
              🗑️ Clear Completed
            </button>
          )}
        </div>

        {/* Add Category */}
        <div className="add-category-section">
          <input
            type="text"
            placeholder="Add new category..."
            value={newCategory}
            onChange={(e) => setNewCategory(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addCategory()}
            className="category-input"
          />
          <button onClick={addCategory} className="add-category-button">
            Add Category
          </button>
        </div>
      </div>

      {/* Task List */}
      <div className="task-list">
        {filteredTasks.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">📝</div>
            <h3 className="empty-title">
              {searchTerm ? "No tasks found" : "No tasks yet"}
            </h3>
            <p className="empty-text">
              {searchTerm 
                ? "Try adjusting your search terms" 
                : "Add your first task to get started!"}
            </p>
          </div>
        ) : (
          <div className="tasks-container">
            {filteredTasks.map((task, index) => (
              <TaskItem
                key={task.id}
                task={task}
                index={index}
                isEditing={editingId === task.id}
                isDragOver={dragOverId === task.id}
                onToggleComplete={toggleComplete}
                onEdit={editTask}
                onDelete={deleteTask}
                onStartEdit={() => setEditingId(task.id)}
                onCancelEdit={() => setEditingId(null)}
                onUpdatePriority={updatePriority}
                onUpdateCategory={updateCategory}
                onUpdateDueDate={updateDueDate}
                onUpdateNotes={updateNotes}
                onDragStart={handleDragStart}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                onDragEnd={handleDragEnd}
                categories={categories}
              />
            ))}
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="footer">
        <p className="footer-text">
          ✨ AIBOS TODO - Intelligent Task Management with Drag & Drop, Categories & More
        </p>
      </div>
    </div>
  );
}

// Enhanced Task Item Component
function TaskItem({ 
  task, 
  index,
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
}) {
  const [localText, setLocalText] = useState(task.text);
  const [showDetails, setShowDetails] = useState(false);
  const [localNotes, setLocalNotes] = useState(task.notes || "");

  const handleSave = () => {
    onEdit(task.id, localText);
  };

  const handleNotesSave = () => {
    onUpdateNotes(task.id, localNotes);
  };

  const isOverdue = task.dueDate && new Date(task.dueDate) < new Date() && !task.completed;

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
            
            {/* Task Metadata */}
            <div className="task-meta">
              <span className={`task-priority priority-${task.priority}`}>
                {task.priority === "high" ? "🔥" : task.priority === "medium" ? "⚡" : "💤"}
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

      {/* Task Details Panel */}
      {showDetails && (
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
              value={task.dueDate || ""}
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
      )}
    </div>
  );
}

export default App;