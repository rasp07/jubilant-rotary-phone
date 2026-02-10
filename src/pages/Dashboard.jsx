import { useState, useEffect } from 'react';
import './Dashboard.css';
import content from '../../content/en.json';
import { getActiveTasks } from '../../services/taskService.js';
import { groupTasksByUrgency } from '../../core/taskFilters.js';
import TaskCard from '../components/TaskCard.jsx';
import TaskModal from '../components/TaskModal.jsx';
import DashboardHeader from '../components/DashboardHeader.jsx';

function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [groupedTasks, setGroupedTasks] = useState({});
  const [selectedTask, setSelectedTask] = useState(null);

  useEffect(() => {
    loadTasks();
  }, []);

  const loadTasks = () => {
    const activeTasks = getActiveTasks();
    const grouped = groupTasksByUrgency(activeTasks);
    setTasks(activeTasks);
    setGroupedTasks(grouped);
    console.log('[Dashboard] Loaded', activeTasks.length, 'active tasks');
  };

  const handleTaskClick = (task) => {
    setSelectedTask(task);
  };

  const handleCloseModal = () => {
    setSelectedTask(null);
    loadTasks(); // Reload tasks after modal closes (in case task was completed)
  };

  const handlePersonaChange = () => {
    // Reload tasks when persona changes
    loadTasks();
  };

  return (
    <div className="dashboard">
      <DashboardHeader
        taskCount={tasks.length}
        onPersonaChange={handlePersonaChange}
      />

      {tasks.length === 0 && (
        <div className="empty-state">
          <p>{content.dashboard.emptyAll}</p>
        </div>
      )}

      {groupedTasks.overdue && groupedTasks.overdue.length > 0 && (
        <section className="task-section overdue">
          <h2>{content.dashboard.sectionOverdue}</h2>
          <div className="task-grid">
            {groupedTasks.overdue.map(task => (
              <TaskCard
                key={task.instanceId}
                task={task}
                onClick={() => handleTaskClick(task)}
              />
            ))}
          </div>
        </section>
      )}

      {groupedTasks.thisWeek && groupedTasks.thisWeek.length > 0 && (
        <section className="task-section this-week">
          <h2>{content.dashboard.sectionThisWeek}</h2>
          <div className="task-grid">
            {groupedTasks.thisWeek.map(task => (
              <TaskCard
                key={task.instanceId}
                task={task}
                onClick={() => handleTaskClick(task)}
              />
            ))}
          </div>
        </section>
      )}

      {groupedTasks.thisMonth && groupedTasks.thisMonth.length > 0 && (
        <section className="task-section this-month">
          <h2>{content.dashboard.sectionThisMonth}</h2>
          <div className="task-grid">
            {groupedTasks.thisMonth.map(task => (
              <TaskCard
                key={task.instanceId}
                task={task}
                onClick={() => handleTaskClick(task)}
              />
            ))}
          </div>
        </section>
      )}

      {groupedTasks.future && groupedTasks.future.length > 0 && (
        <section className="task-section future">
          <h2>{content.dashboard.sectionFuture}</h2>
          <div className="task-grid">
            {groupedTasks.future.slice(0, 6).map(task => (
              <TaskCard
                key={task.instanceId}
                task={task}
                onClick={() => handleTaskClick(task)}
              />
            ))}
          </div>
          {groupedTasks.future.length > 6 && (
            <p className="more-tasks">
              + {groupedTasks.future.length - 6} more future tasks
            </p>
          )}
        </section>
      )}

      {selectedTask && (
        <TaskModal
          task={selectedTask}
          onClose={handleCloseModal}
        />
      )}
    </div>
  );
}

export default Dashboard;
