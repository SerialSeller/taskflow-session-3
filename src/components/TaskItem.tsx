import React, { useState } from 'react';
import {
  Check,
  Trash2,
  Edit3,
  X,
  Save,
  Clock,
  CheckCircle2,
  Circle,
  ArrowUp,
  ArrowDown,
  Minus
} from 'lucide-react';
import type { Task, Priority } from '../types/task';

interface TaskItemProps {
  task: Task;
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
  onEdit?: (id: number, newTitle: string, newPriority: Priority) => void;
}

export const TaskItem: React.FC<TaskItemProps> = ({
  task,
  onToggle,
  onDelete,
  onEdit,
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(task.todo);
  const [editPriority, setEditPriority] = useState<Priority>(task.priority || 'medium');
  const [editError, setEditError] = useState<string | null>(null);

  const handleSaveEdit = () => {
    const trimmed = editTitle.trim();
    if (!trimmed) {
      setEditError('Title cannot be empty');
      return;
    }
    if (onEdit) {
      onEdit(task.id, trimmed, editPriority);
    }
    setIsEditing(false);
    setEditError(null);
  };

  const handleCancelEdit = () => {
    setEditTitle(task.todo);
    setEditPriority(task.priority || 'medium');
    setIsEditing(false);
    setEditError(null);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSaveEdit();
    } else if (e.key === 'Escape') {
      handleCancelEdit();
    }
  };

  const renderPriorityIcon = (p?: Priority) => {
    switch (p) {
      case 'high':
        return <ArrowUp size={12} className="priority-icon high" />;
      case 'low':
        return <ArrowDown size={12} className="priority-icon low" />;
      case 'medium':
      default:
        return <Minus size={12} className="priority-icon medium" />;
    }
  };

  return (
    <li
      className={`task-item ${task.completed ? 'task-completed' : 'task-pending'}`}
      data-testid={`task-item-${task.id}`}
    >
      {/* Checkbox / Toggle Control */}
      <button
        type="button"
        id={`toggle-task-${task.id}`}
        className={`task-checkbox-btn ${task.completed ? 'checked' : 'unchecked'}`}
        onClick={() => onToggle(task.id)}
        aria-label={task.completed ? `Mark "${task.todo}" as pending` : `Mark "${task.todo}" as completed`}
        title={task.completed ? 'Mark as pending' : 'Mark as completed'}
      >
        {task.completed ? (
          <CheckCircle2 size={20} className="check-icon checked" />
        ) : (
          <Circle size={20} className="check-icon unchecked" />
        )}
      </button>

      {/* Main Content Area */}
      <div className="task-content-area">
        {isEditing ? (
          <div className="task-edit-form">
            <input
              type="text"
              className={`task-edit-input ${editError ? 'input-error' : ''}`}
              value={editTitle}
              onChange={(e) => {
                setEditTitle(e.target.value);
                if (editError) setEditError(null);
              }}
              onKeyDown={handleKeyDown}
              autoFocus
              aria-label="Edit task title"
            />

            <select
              className="task-edit-priority"
              value={editPriority}
              onChange={(e) => setEditPriority(e.target.value as Priority)}
              aria-label="Edit priority"
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>

            <div className="task-edit-actions">
              <button
                type="button"
                className="btn-icon save-btn"
                onClick={handleSaveEdit}
                title="Save changes"
                aria-label="Save changes"
              >
                <Save size={16} />
              </button>
              <button
                type="button"
                className="btn-icon cancel-btn"
                onClick={handleCancelEdit}
                title="Cancel edit"
                aria-label="Cancel edit"
              >
                <X size={16} />
              </button>
            </div>
          </div>
        ) : (
          <div className="task-display-area">
            <span
              className="task-title-text"
              onClick={() => onToggle(task.id)}
              title="Click to toggle status"
            >
              {task.todo}
            </span>

            <div className="task-metadata-row">
              {/* Status Badge */}
              <span className={`status-badge ${task.completed ? 'badge-completed' : 'badge-pending'}`}>
                {task.completed ? (
                  <>
                    <Check size={11} /> Completed
                  </>
                ) : (
                  <>
                    <Clock size={11} /> Pending
                  </>
                )}
              </span>

              {/* Priority Badge */}
              {task.priority && (
                <span className={`priority-badge priority-${task.priority}`}>
                  {renderPriorityIcon(task.priority)}
                  <span className="priority-label">{task.priority.toUpperCase()}</span>
                </span>
              )}

              {/* Created Date / ID indicator */}
              {task.createdAt && (
                <span className="created-at-badge">
                  {task.createdAt}
                </span>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Task Actions: Edit & Delete Buttons */}
      {!isEditing && (
        <div className="task-actions-group">
          {onEdit && (
            <button
              type="button"
              id={`edit-task-btn-${task.id}`}
              className="btn-icon edit-action-btn"
              onClick={() => setIsEditing(true)}
              title="Edit task"
              aria-label={`Edit task "${task.todo}"`}
            >
              <Edit3 size={16} />
            </button>
          )}

          <button
            type="button"
            id={`delete-task-btn-${task.id}`}
            className="btn-icon delete-action-btn"
            onClick={() => onDelete(task.id)}
            title="Delete task"
            aria-label={`Delete task "${task.todo}"`}
          >
            <Trash2 size={16} />
          </button>
        </div>
      )}
    </li>
  );
};
