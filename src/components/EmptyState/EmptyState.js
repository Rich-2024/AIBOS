import React from 'react';

const EmptyState = ({ filter, searchTerm }) => {
  const getEmptyStateContent = () => {
    if (searchTerm) {
      return {
        icon: '🔍',
        title: 'No tasks found',
        text: 'Try adjusting your search terms'
      };
    }

    switch (filter) {
      case 'active':
        return {
          icon: '⏳',
          title: 'No active tasks',
          text: 'All tasks are completed!'
        };
      case 'completed':
        return {
          icon: '✅',
          title: 'No completed tasks',
          text: 'Complete some tasks to see them here'
        };
      case 'high':
        return {
          icon: '🔥',
          title: 'No high priority tasks',
          text: 'Mark some tasks as high priority'
        };
      default:
        return {
          icon: '📝',
          title: 'No tasks yet',
          text: 'Add your first task to get started!'
        };
    }
  };

  const { icon, title, text } = getEmptyStateContent();

  return (
    <div className="empty-state">
      <div className="empty-icon">{icon}</div>
      <h3 className="empty-title">{title}</h3>
      <p className="empty-text">{text}</p>
    </div>
  );
};

export default EmptyState;