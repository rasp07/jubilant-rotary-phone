import { useState } from 'react';
import './TaskModal.css';
import content from '../../content/en.json';
import { completeTask, snoozeTask } from '../../services/taskService.js';
import { formatDate, addDays } from '../../core/dateUtils.js';

function TaskModal({ task, onClose }) {
  const [showCompleteForm, setShowCompleteForm] = useState(false);
  const [completionData, setCompletionData] = useState({
    date: new Date().toISOString().split('T')[0],
    performedBy: 'Me',
    cost: '',
    notes: ''
  });

  const handleComplete = () => {
    setShowCompleteForm(true);
  };

  const handleSubmitComplete = (e) => {
    e.preventDefault();
    try {
      completeTask(task.instanceId, {
        date: completionData.date,
        performedBy: completionData.performedBy,
        cost: completionData.cost ? parseFloat(completionData.cost) : null,
        notes: completionData.notes
      });
      console.log('[TaskModal] Task completed:', task.name);
      onClose();
    } catch (error) {
      console.error('[TaskModal] Error completing task:', error);
      alert(content.messages.error);
    }
  };

  const handleSnooze = (days) => {
    try {
      const snoozeUntil = addDays(new Date(), days);
      snoozeTask(task.instanceId, snoozeUntil);
      console.log('[TaskModal] Task snoozed for', days, 'days');
      onClose();
    } catch (error) {
      console.error('[TaskModal] Error snoozing task:', error);
      alert(content.messages.error);
    }
  };

  if (showCompleteForm) {
    return (
      <div className="modal-overlay" onClick={onClose}>
        <div className="modal-content" onClick={(e) => e.stopPropagation()}>
          <div className="modal-header">
            <h2>{content.completeModal.title}</h2>
            <button className="close-btn" onClick={onClose}>×</button>
          </div>

          <form onSubmit={handleSubmitComplete} className="complete-form">
            <div className="form-group">
              <label>{content.completeModal.completionDate}</label>
              <input
                type="date"
                value={completionData.date}
                onChange={(e) => setCompletionData({ ...completionData, date: e.target.value })}
                required
              />
            </div>

            <div className="form-group">
              <label>{content.completeModal.performedBy}</label>
              <select
                value={completionData.performedBy}
                onChange={(e) => setCompletionData({ ...completionData, performedBy: e.target.value })}
              >
                <option>{content.completeModal.performedByMe}</option>
                <option>{content.completeModal.performedByPartner}</option>
                <option>{content.completeModal.performedByPro}</option>
                <option>{content.completeModal.performedByOther}</option>
              </select>
            </div>

            <div className="form-group">
              <label>{content.completeModal.cost}</label>
              <input
                type="number"
                step="0.01"
                placeholder="0.00"
                value={completionData.cost}
                onChange={(e) => setCompletionData({ ...completionData, cost: e.target.value })}
              />
            </div>

            <div className="form-group">
              <label>{content.completeModal.notes}</label>
              <textarea
                rows="3"
                placeholder="Any notes about this task..."
                value={completionData.notes}
                onChange={(e) => setCompletionData({ ...completionData, notes: e.target.value })}
              />
            </div>

            <div className="button-group">
              <button type="button" onClick={() => setShowCompleteForm(false)} className="btn-secondary">
                {content.actions.cancel}
              </button>
              <button type="submit" className="btn-primary">
                {content.actions.save}
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{task.name}</h2>
          <button className="close-btn" onClick={onClose}>×</button>
        </div>

        <div className="modal-body">
          <div className="task-meta">
            <span className="meta-item">📅 Due: {formatDate(task.dueDate)}</span>
            <span className="meta-item">🏷️ {content.categories[task.category]}</span>
            <span className="meta-item">⚡ {content.priorities[task.priorityCurrent]}</span>
          </div>

          <section>
            <h3>{content.taskDetail.description}</h3>
            <p>{task.description}</p>
          </section>

          {task.riskDescription && (
            <section className="risk-section">
              <h3>⚠️ {content.taskDetail.risk}</h3>
              <p>{task.riskDescription}</p>
              {task.riskFinancialMin && (
                <p className="risk-cost">
                  Potential cost: ${task.riskFinancialMin.toLocaleString()} - ${task.riskFinancialMax.toLocaleString()}
                </p>
              )}
            </section>
          )}

          {task.estimatedTime && (
            <section>
              <h3>⏱️ Estimated Time</h3>
              <p>{task.estimatedTime}</p>
            </section>
          )}

          {(task.costDiyMin || task.costProMin) && (
            <section>
              <h3>💰 {content.taskDetail.estimatedCost}</h3>
              {task.costDiyMin !== null && (
                <p>DIY: ${task.costDiyMin} - ${task.costDiyMax}</p>
              )}
              {task.costProMin !== null && (
                <p>Professional: ${task.costProMin} - ${task.costProMax}</p>
              )}
            </section>
          )}
        </div>

        <div className="modal-actions">
          <button className="btn-complete" onClick={handleComplete}>
            ✓ {content.actions.complete}
          </button>
          <div className="snooze-buttons">
            <button className="btn-snooze" onClick={() => handleSnooze(7)}>
              💤 1 week
            </button>
            <button className="btn-snooze" onClick={() => handleSnooze(30)}>
              💤 1 month
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default TaskModal;
