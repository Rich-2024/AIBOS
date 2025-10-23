export const isTaskOverdue = (task) => {
  return !task.completed && task.dueDate && new Date(task.dueDate) < new Date();
};

export const getPriorityIcon = (priority) => {
  switch (priority) {
    case 'high': return '🔥';
    case 'medium': return '⚡';
    case 'low': return '💤';
    default: return '⚡';
  }
};

export const formatDueDate = (dueDate) => {
  if (!dueDate) return null;
  return new Date(dueDate).toLocaleDateString();
};

export const getTaskStats = (tasks) => {
  const total = tasks.length;
  const completed = tasks.filter(task => task.completed).length;
  const pending = total - completed;
  const highPriority = tasks.filter(task => 
    task.priority === 'high' && !task.completed
  ).length;
  const overdue = tasks.filter(task => isTaskOverdue(task)).length;

  return { total, completed, pending, highPriority, overdue };
};