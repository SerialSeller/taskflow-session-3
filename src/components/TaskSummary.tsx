import React from 'react';
import { ListTodo, CheckCircle2, Clock, TrendingUp } from 'lucide-react';

interface TaskSummaryProps {
  total: number;
  completed: number;
  remaining: number;
}

export const TaskSummary: React.FC<TaskSummaryProps> = ({ total, completed, remaining }) => {
  const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;

  return (
    <section className="task-summary" aria-label="Task Summary">
      <div className="summary-cards-grid">
        {/* Total Tasks Card */}
        <div className="summary-card total-card">
          <div className="summary-card-header">
            <span className="summary-card-label">Total Tasks</span>
            <div className="summary-card-icon-wrapper total-icon-bg">
              <ListTodo size={18} />
            </div>
          </div>
          <div className="summary-card-body">
            <span className="summary-card-value" id="summary-total-count">{total}</span>
            <span className="summary-card-subtext">All active & finished</span>
          </div>
        </div>

        {/* Completed Tasks Card */}
        <div className="summary-card completed-card">
          <div className="summary-card-header">
            <span className="summary-card-label">Completed</span>
            <div className="summary-card-icon-wrapper completed-icon-bg">
              <CheckCircle2 size={18} />
            </div>
          </div>
          <div className="summary-card-body">
            <span className="summary-card-value" id="summary-completed-count">{completed}</span>
            <span className="summary-card-subtext">
              {percentage}% completion rate
            </span>
          </div>
        </div>

        {/* Remaining Tasks Card */}
        <div className="summary-card remaining-card">
          <div className="summary-card-header">
            <span className="summary-card-label">Remaining</span>
            <div className="summary-card-icon-wrapper remaining-icon-bg">
              <Clock size={18} />
            </div>
          </div>
          <div className="summary-card-body">
            <span className="summary-card-value" id="summary-remaining-count">{remaining}</span>
            <span className="summary-card-subtext">Pending completion</span>
          </div>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="summary-progress-wrapper">
        <div className="progress-header">
          <span className="progress-label">
            <TrendingUp size={14} /> Overall Progress
          </span>
          <span className="progress-percentage">{percentage}%</span>
        </div>
        <div className="progress-track" role="progressbar" aria-valuenow={percentage} aria-valuemin={0} aria-valuemax={100}>
          <div
            className="progress-fill"
            style={{ width: `${percentage}%` }}
          />
        </div>
      </div>
    </section>
  );
};
