import React from 'react';
import { Search, Trash2, CheckCheck, CircleDashed, Layers } from 'lucide-react';
import type { FilterType } from '../types/task';

interface TaskFiltersProps {
  currentFilter: FilterType;
  onFilterChange: (filter: FilterType) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  counts: {
    all: number;
    pending: number;
    completed: number;
  };
  onClearCompleted: () => void;
}

export const TaskFilters: React.FC<TaskFiltersProps> = ({
  currentFilter,
  onFilterChange,
  searchQuery,
  onSearchChange,
  counts,
  onClearCompleted,
}) => {
  return (
    <div className="task-controls-wrapper">
      {/* Search Input Bar (Bonus Challenge) */}
      <div className="search-bar-wrapper">
        <Search className="search-icon" size={16} />
        <input
          type="text"
          id="search-tasks-input"
          className="search-input"
          placeholder="Search tasks by title..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          aria-label="Search tasks"
        />
        {searchQuery && (
          <button
            type="button"
            className="search-clear-btn"
            onClick={() => onSearchChange('')}
            aria-label="Clear search query"
          >
            ×
          </button>
        )}
      </div>

      {/* Filter Tabs & Quick Action Buttons */}
      <div className="filters-and-actions">
        <div className="filter-tabs" role="tablist" aria-label="Task status filters">
          <button
            type="button"
            role="tab"
            id="filter-all-btn"
            aria-selected={currentFilter === 'all'}
            className={`filter-btn ${currentFilter === 'all' ? 'active' : ''}`}
            onClick={() => onFilterChange('all')}
          >
            <Layers size={14} />
            <span>All</span>
            <span className="filter-count-badge">{counts.all}</span>
          </button>

          <button
            type="button"
            role="tab"
            id="filter-pending-btn"
            aria-selected={currentFilter === 'pending'}
            className={`filter-btn ${currentFilter === 'pending' ? 'active' : ''}`}
            onClick={() => onFilterChange('pending')}
          >
            <CircleDashed size={14} />
            <span>Pending</span>
            <span className="filter-count-badge">{counts.pending}</span>
          </button>

          <button
            type="button"
            role="tab"
            id="filter-completed-btn"
            aria-selected={currentFilter === 'completed'}
            className={`filter-btn ${currentFilter === 'completed' ? 'active' : ''}`}
            onClick={() => onFilterChange('completed')}
          >
            <CheckCheck size={14} />
            <span>Completed</span>
            <span className="filter-count-badge">{counts.completed}</span>
          </button>
        </div>

        {/* Clear Completed Action (Bonus Challenge) */}
        {counts.completed > 0 && (
          <button
            type="button"
            id="clear-completed-btn"
            className="btn btn-secondary clear-completed-btn"
            onClick={onClearCompleted}
            title="Remove all completed tasks"
          >
            <Trash2 size={14} />
            <span>Clear Completed ({counts.completed})</span>
          </button>
        )}
      </div>
    </div>
  );
};
