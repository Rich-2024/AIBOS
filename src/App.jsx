import React from 'react';
import { useTasks } from './hooks';
import { useDragAndDrop } from './hooks';
import Header from './components/Header';
import TaskInput from './components/TaskInput';
import Controls from './components/Controls';
import TaskList from './components/TaskList';
import './index.css';

function App() {
  const {
    // State
    tasks,
    filteredTasks,
    filter,
    searchTerm,
    editingId,
    categories,
    
    // Setters
    setFilter,
    setSearchTerm,
    setEditingId,
    
    // Actions
    addTask,
    deleteTask,
    toggleComplete,
    editTask,
    updatePriority,
    updateCategory,
    updateDueDate,
    updateNotes,
    clearCompleted,
    addCategory,
    
    // Statistics
    tasksLeft,
    highPriorityTasks,
    overdueTasks,
    totalTasks
  } = useTasks();

  const {
    dragOverId,
    handleDragStart,
    handleDragOver,
    handleDragLeave,
    handleDrop,
    handleDragEnd
  } = useDragAndDrop(tasks, (newTasks) => {
    // This would need to be integrated with the useTasks hook
    // For now, we'll use a simple approach
    // In a real app, you might want to merge these hooks
  });

  const controlsProps = {
    filter,
    onFilterChange: setFilter,
    searchTerm,
    onSearchChange: setSearchTerm,
    categories,
    onAddCategory: addCategory,
    onClearCompleted: clearCompleted,
    hasCompletedTasks: tasks.some(task => task.completed),
    tasksLeft,
    highPriorityTasks,
    overdueTasks,
    totalTasks
  };

  const taskListProps = {
    tasks: filteredTasks,
    filter,
    searchTerm,
    editingId,
    dragOverId,
    categories,
    onToggleComplete: toggleComplete,
    onEdit: editTask,
    onDelete: deleteTask,
    onStartEdit: setEditingId,
    onCancelEdit: () => setEditingId(null),
    onUpdatePriority: updatePriority,
    onUpdateCategory: updateCategory,
    onUpdateDueDate: updateDueDate,
    onUpdateNotes: updateNotes,
    onDragStart: handleDragStart,
    onDragOver: handleDragOver,
    onDragLeave: handleDragLeave,
    onDrop: handleDrop,
    onDragEnd: handleDragEnd
  };

  return (
    <div className="app-container">
      <Header />
      <Controls {...controlsProps} />
      <TaskInput onAddTask={addTask} />
      <TaskList {...taskListProps} />
      
      <div className="footer">
        <p className="footer-text">
          ✨ AIBOS TODO - Intelligent Task Management with Drag & Drop, Categories & More
        </p>
      </div>
    </div>
  );
}

export default App;