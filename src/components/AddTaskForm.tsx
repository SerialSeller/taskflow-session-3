import React, { useState } from 'react';
import { Plus, AlertCircle, Tag } from 'lucide-react';
import type { Priority } from '../types/task';

interface AddTaskFormProps {
  onAddTask: (title: string, priority: Priority) => void;
}

export const AddTaskForm: React.FC<AddTaskFormProps> = ({ onAddTask }) => {
  const [title, setTitle] = useState('');
  const [priority, setPriority] = useState<Priority>('medium');
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedTitle = title.trim();

    if (!trimmedTitle) {
      setError('Task title cannot be empty.');
      return;
    }

    onAddTask(trimmedTitle, priority);
    setTitle('');
    setPriority('medium');
    setError(null);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setTitle(e.target.value);
    if (error && e.target.value.trim()) {
      setError(null);
    }
  };

  return (
    <section className="add-task-section" aria-label="Add New Task">
      <form className="add-task-form" onSubmit={handleSubmit} noValidate>
        <div className="form-row">
          <div className="input-group">
            <input
              type="text"
              id="new-task-input"
              className={`task-input ${error ? 'input-error' : ''}`}
              placeholder="What do you need to do today? e.g. Build React Component..."
              value={title}
              onChange={handleInputChange}
              aria-label="Task title"
              aria-invalid={!!error}
              aria-describedby={error ? 'add-task-error' : undefined}
            />

            {error && (
              <div className="form-error-message" id="add-task-error" role="alert">
                <AlertCircle size={14} />
                <span>{error}</span>
              </div>
            )}
          </div>

          <div className="form-actions-row">
            {/* Priority Selector (Bonus Feature) */}
            <div className="priority-select-wrapper" title="Select Priority">
              <Tag size={15} className="priority-select-icon" />
              <select
                id="task-priority-select"
                className={`priority-select priority-${priority}`}
                value={priority}
                onChange={(e) => setPriority(e.target.value as Priority)}
                aria-label="Task Priority"
              >
                <option value="low">Low Priority</option>
                <option value="medium">Medium Priority</option>
                <option value="high">High Priority</option>
              </select>
            </div>

            {/* Add Task Button */}
            <button
              type="submit"
              id="add-task-btn"
              className="btn btn-primary add-task-btn"
            >
              <Plus size={18} />
              <span>Add Task</span>
            </button>
          </div>
        </div>
      </form>
    </section>
  );
};
