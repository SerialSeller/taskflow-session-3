import React from 'react';
import type { Task, FilterType, Priority } from '../types/task';
import { TaskItem } from './TaskItem';
import {
  Inbox,
  AlertTriangle,
  RefreshCw,
  CheckCircle,
  Clock
} from 'lucide-react';

interface TaskListProps {
  tasks: Task[];
  loading: boolean;
  error: string | null;
  currentFilter: FilterType;
  searchQuery: string;
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
  onEdit?: (id: number, newTitle: string, newPriority: Priority) => void;
  onRetry?: () => void;
}

export const TaskList: React.FC<TaskListProps> = ({
  tasks,
  loading,
  error,
  currentFilter,
  searchQuery,
  onToggle,
  onDelete,
  onEdit,
  onRetry,
}) => {
  // 1. Loading State (Requirement 10 + Skeleton Bonus)
  if (loading) {
    return (
      <div className="task-list-state-container loading-state" aria-live="polite">
        <div className="loading-indicator">
          <RefreshCw className="spinner-icon" size={24} />
          <p className="loading-text">Loading tasks...</p>
        </div>

        {/* Skeleton Loaders */}
        <div className="skeleton-list" aria-hidden="true">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="skeleton-item">
              <div className="skeleton-circle" />
              <div className="skeleton-content">
                <div className="skeleton-line-long" />
                <div className="skeleton-line-short" />
              </div>
              <div className="skeleton-action" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  // 2. Error State (Requirement 10)
  if (error) {
    return (
      <div className="task-list-state-container error-state" role="alert">
        <div className="state-icon-wrapper error-icon-bg">
          <AlertTriangle size={36} className="error-icon" />
        </div>
        <h3 className="state-title">Something went wrong while loading tasks</h3>
        <p className="state-description">{error}</p>
        {onRetry && (
          <button
            type="button"
            className="btn btn-primary retry-btn"
            onClick={onRetry}
          >
            <RefreshCw size={16} />
            <span>Try Again</span>
          </button>
        )}
      </div>
    );
  }

  // 3. Empty State (Requirement 8)
  if (tasks.length === 0) {
    let emptyTitle = 'No tasks found';
    let emptyDescription = 'Add a new task above to get started with your productivity journey!';
    let EmptyIcon = Inbox;

    if (searchQuery.trim()) {
      emptyTitle = 'No matching tasks';
      emptyDescription = `No tasks matched your search query "${searchQuery}".`;
    } else if (currentFilter === 'pending') {
      emptyTitle = 'No pending tasks';
      emptyDescription = 'Awesome! You have completed all your pending tasks.';
      EmptyIcon = CheckCircle;
    } else if (currentFilter === 'completed') {
      emptyTitle = 'No completed tasks yet';
      emptyDescription = 'Check off tasks as you finish them to see them in this list.';
      EmptyIcon = Clock;
    }

    return (
      <div className="task-list-state-container empty-state">
        <div className="state-icon-wrapper empty-icon-bg">
          <EmptyIcon size={40} className="empty-icon" />
        </div>
        <h3 className="state-title">{emptyTitle}</h3>
        <p className="state-description">{emptyDescription}</p>
      </div>
    );
  }

  // 4. Task List Rendering (Requirement 4, 5, 6)
  return (
    <div className="task-list-container">
      <div className="task-list-header">
        <span className="task-count-indicator">
          Showing {tasks.length} {tasks.length === 1 ? 'task' : 'tasks'}
        </span>
      </div>

      <ul className="task-items-list" aria-label="Tasks list">
        {tasks.map((task) => (
          <TaskItem
            key={task.id}
            task={task}
            onToggle={onToggle}
            onDelete={onDelete}
            onEdit={onEdit}
          />
        ))}
      </ul>
    </div>
  );
};
