import React from 'react';

const statusColors = {
  Pending: '#f59e0b',
  'In Progress': '#3b82f6',
  Completed: '#10b981',
};

const TaskCard = ({ task, onComplete, onDelete }) => {
  const date = new Date(task.createdAt).toLocaleDateString('en-IN', {
    day: 'numeric', month: 'short', year: 'numeric',
  });

  return (
    <div className={`task-card status-${task.status.replace(' ', '-').toLowerCase()}`}>
      <div className="task-card-header">
        <h3 className="task-title">{task.title}</h3>
        <span
          className="status-badge"
          style={{ backgroundColor: statusColors[task.status] + '22', color: statusColors[task.status] }}
        >
          {task.status}
        </span>
      </div>
      <p className="task-desc">{task.description}</p>
      <div className="task-footer">
        <span className="task-date">📅 {date}</span>
        <div className="task-actions">
          {task.status !== 'Completed' && (
            <button
              className="btn-complete"
              onClick={() => onComplete(task._id)}
              title="Mark as Completed"
            >
              ✓ Complete
            </button>
          )}
          <button
            className="btn-delete"
            onClick={() => onDelete(task._id)}
            title="Delete Task"
          >
            🗑 Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default TaskCard;
