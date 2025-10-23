import React from 'react';

const QuickStats = ({ tasksLeft, highPriorityTasks, overdueTasks, completedTasks }) => {
  const stats = [
    { icon: '📝', count: tasksLeft, label: 'Pending' },
    { icon: '🔥', count: highPriorityTasks, label: 'High Priority' },
    { icon: '⏰', count: overdueTasks, label: 'Overdue' },
    { icon: '✅', count: completedTasks, label: 'Completed' }
  ];

  return (
    <div className="quick-stats">
      {stats.map((stat, index) => (
        <div key={index} className="stat-item">
          <span className="stat-icon">{stat.icon}</span>
          <span className="stat-count">{stat.count}</span>
          <span className="stat-label">{stat.label}</span>
        </div>
      ))}
    </div>
  );
};

export default QuickStats;