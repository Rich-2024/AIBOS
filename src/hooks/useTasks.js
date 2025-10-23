import { useState, useCallback } from 'react';
import { useTasksPersistance } from './useLocalStorage';

export const useTasks = () => {
  const { tasks, setTasks, categories, setCategories } = useTasksPersistance();
  const [filter, setFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [editingId, setEditingId] = useState(null);

  // Task CRUD Operations
  const addTask = useCallback((text) => {
    if (!text.trim()) return;

    const newTask = {
      id: Date.now() + Math.random(),
      text: text.trim(),
      completed: false,
      createdAt: new Date().toISOString(),
      priority: 'medium',
      category: 'general',
      dueDate: null,
      notes: ''
    };

    setTasks(prev => [newTask, ...prev]);
  }, [setTasks]);

  const deleteTask = useCallback((id) => {
    setTasks(prev => prev.filter(task => task.id !== id));
  }, [setTasks]);

  const toggleComplete = useCallback((id) => {
    setTasks(prev => prev.map(task =>
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  }, [setTasks]);

  const editTask = useCallback((id, newText) => {
    if (!newText.trim()) return;
    setTasks(prev => prev.map(task =>
      task.id === id ? { ...task, text: newText.trim() } : task
    ));
    setEditingId(null);
  }, [setTasks]);

  const updatePriority = useCallback((id, priority) => {
    setTasks(prev => prev.map(task =>
      task.id === id ? { ...task, priority } : task
    ));
  }, [setTasks]);

  const updateCategory = useCallback((id, category) => {
    setTasks(prev => prev.map(task =>
      task.id === id ? { ...task, category } : task
    ));
  }, [setTasks]);

  const updateDueDate = useCallback((id, dueDate) => {
    setTasks(prev => prev.map(task =>
      task.id === id ? { ...task, dueDate } : task
    ));
  }, [setTasks]);

  const updateNotes = useCallback((id, notes) => {
    setTasks(prev => prev.map(task =>
      task.id === id ? { ...task, notes } : task
    ));
  }, [setTasks]);

  const clearCompleted = useCallback(() => {
    setTasks(prev => prev.filter(task => !task.completed));
  }, [setTasks]);

  // Category Management
  const addCategory = useCallback((categoryName) => {
    const normalizedCategory = categoryName.trim().toLowerCase();
    if (normalizedCategory && !categories.includes(normalizedCategory)) {
      setCategories(prev => [...prev, normalizedCategory]);
    }
  }, [categories, setCategories]);

  // Task Filtering and Search
  const filteredTasks = tasks.filter((task) => {
    const matchesFilter = 
      filter === 'all' ? true :
      filter === 'active' ? !task.completed :
      filter === 'completed' ? task.completed :
      filter === 'high' ? task.priority === 'high' :
      filter === task.category;
    
    const matchesSearch = task.text.toLowerCase().includes(searchTerm.toLowerCase());
    
    return matchesFilter && matchesSearch;
  });

  // Statistics
  const tasksLeft = tasks.filter(task => !task.completed).length;
  const highPriorityTasks = tasks.filter(task => 
    task.priority === 'high' && !task.completed
  ).length;
  const overdueTasks = tasks.filter(task => 
    !task.completed && 
    task.dueDate && 
    new Date(task.dueDate) < new Date()
  ).length;

  return {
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
    totalTasks: tasks.length
  };
};