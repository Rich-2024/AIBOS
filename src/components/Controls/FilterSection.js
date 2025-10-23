import React, { useState } from 'react';

const FilterSection = ({ 
  filter, 
  onFilterChange, 
  searchTerm, 
  onSearchChange, 
  categories, 
  onAddCategory, 
  onClearCompleted, 
  hasCompletedTasks 
}) => {
  const [newCategory, setNewCategory] = useState('');

  const handleAddCategory = () => {
    if (newCategory.trim()) {
      onAddCategory(newCategory);
      setNewCategory('');
    }
  };

  const filterButtons = [
    { key: 'all', label: 'All', icon: '📋' },
    { key: 'active', label: 'Active', icon: '⏳' },
    { key: 'completed', label: 'Completed', icon: '✅' },
    { key: 'high', label: 'High Priority', icon: '🔥' }
  ];

  return (
    <div className="controls-section">
      <div className="search-section">
        <input
          type="text"
          placeholder="Search tasks..."
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          className="search-input"
        />
      </div>

      <div className="filter-section">
        <div className="filter-buttons">
          {filterButtons.map(({ key, label, icon }) => (
            <button
              key={key}
              onClick={() => onFilterChange(key)}
              className={`filter-button ${filter === key ? 'filter-button-active' : ''}`}
            >
              <span className="filter-icon">{icon}</span>
              {label}
            </button>
          ))}
        </div>

        <div className="category-filter">
          <select 
            value={filter} 
            onChange={(e) => onFilterChange(e.target.value)}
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

        {hasCompletedTasks && (
          <button onClick={onClearCompleted} className="clear-button">
            🗑️ Clear Completed
          </button>
        )}
      </div>

      <div className="add-category-section">
        <input
          type="text"
          placeholder="Add new category..."
          value={newCategory}
          onChange={(e) => setNewCategory(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleAddCategory()}
          className="category-input"
        />
        <button onClick={handleAddCategory} className="add-category-button">
          Add Category
        </button>
      </div>
    </div>
  );
};

export default FilterSection;