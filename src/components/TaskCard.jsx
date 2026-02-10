import './TaskCard.css';
import { formatDate } from '../../core/dateUtils.js';
import content from '../../content/en.json';

function TaskCard({ task, onClick }) {
  const priorityColors = {
    'urgent': 'var(--color-urgent)',
    'important': 'var(--color-important)',
    'nice-to-have': 'var(--color-nice-to-have)',
    'optional': 'var(--color-optional)'
  };

  const categoryIcons = {
    'exterior': '🏠',
    'interior': '🛋️',
    'systems': '⚙️',
    'appliances': '🔌',
    'vehicle': '🚗',
    'financial': '💰'
  };

  return (
    <div className="task-card" onClick={onClick}>
      <div className="task-card-header">
        <span className="task-category">
          {categoryIcons[task.category] || '📋'} {content.categories[task.category]}
        </span>
        <span
          className="task-priority"
          style={{ color: priorityColors[task.priorityCurrent] }}
        >
          {content.priorities[task.priorityCurrent]}
        </span>
      </div>

      <h3 className="task-name">{task.name}</h3>

      <p className="task-due-date">
        Due: {formatDate(task.dueDate)}
      </p>

      {task.estimatedTime && (
        <p className="task-time">
          ⏱️ {task.estimatedTime}
        </p>
      )}

      {task.riskFinancialMin && (
        <p className="task-risk">
          ⚠️ Risk: ${task.riskFinancialMin.toLocaleString()} - ${task.riskFinancialMax.toLocaleString()}
        </p>
      )}
    </div>
  );
}

export default TaskCard;
