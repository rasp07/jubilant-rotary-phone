/**
 * Task filtering and sorting logic
 * Pure functions - no side effects
 */

import { isOverdue, isDueWithinDays, getDaysUntil } from './dateUtils.js';

/**
 * Filter tasks by their due date urgency
 * @param {Array} tasks
 * @param {string} filter - 'overdue' | 'thisWeek' | 'thisMonth' | 'future' | 'all'
 * @returns {Array}
 */
export function filterTasksByUrgency(tasks, filter) {
  if (filter === 'all') return tasks;

  return tasks.filter(task => {
    if (!task.dueDate) return false;

    if (filter === 'overdue') {
      return isOverdue(task.dueDate);
    }

    if (filter === 'thisWeek') {
      return !isOverdue(task.dueDate) && isDueWithinDays(task.dueDate, 7);
    }

    if (filter === 'thisMonth') {
      return !isOverdue(task.dueDate) &&
             !isDueWithinDays(task.dueDate, 7) &&
             isDueWithinDays(task.dueDate, 30);
    }

    if (filter === 'future') {
      return !isDueWithinDays(task.dueDate, 30);
    }

    return true;
  });
}

/**
 * Filter tasks by category
 * @param {Array} tasks
 * @param {string} category
 * @returns {Array}
 */
export function filterTasksByCategory(tasks, category) {
  if (!category || category === 'all') return tasks;
  return tasks.filter(task => task.category === category);
}

/**
 * Filter tasks by priority
 * @param {Array} tasks
 * @param {string} priority
 * @returns {Array}
 */
export function filterTasksByPriority(tasks, priority) {
  if (!priority || priority === 'all') return tasks;
  return tasks.filter(task => task.priorityCurrent === priority);
}

/**
 * Sort tasks by urgency, priority, and due date
 * @param {Array} tasks
 * @returns {Array}
 */
export function sortTasks(tasks) {
  const priorityOrder = {
    'urgent': 0,
    'important': 1,
    'nice-to-have': 2,
    'optional': 3
  };

  return [...tasks].sort((a, b) => {
    // First sort by overdue status
    const aOverdue = isOverdue(a.dueDate);
    const bOverdue = isOverdue(b.dueDate);
    if (aOverdue && !bOverdue) return -1;
    if (!aOverdue && bOverdue) return 1;

    // Then by priority
    const aPriority = priorityOrder[a.priorityCurrent] || 999;
    const bPriority = priorityOrder[b.priorityCurrent] || 999;
    if (aPriority !== bPriority) return aPriority - bPriority;

    // Finally by due date (earliest first)
    const aDays = getDaysUntil(a.dueDate);
    const bDays = getDaysUntil(b.dueDate);
    return aDays - bDays;
  });
}

/**
 * Group tasks by urgency sections
 * @param {Array} tasks
 * @returns {Object}
 */
export function groupTasksByUrgency(tasks) {
  return {
    overdue: sortTasks(filterTasksByUrgency(tasks, 'overdue')),
    thisWeek: sortTasks(filterTasksByUrgency(tasks, 'thisWeek')),
    thisMonth: sortTasks(filterTasksByUrgency(tasks, 'thisMonth')),
    future: sortTasks(filterTasksByUrgency(tasks, 'future'))
  };
}

/**
 * Apply persona adjustments to tasks
 * @param {Array} tasks
 * @param {string} persona - 'moneySaver' | 'balanced' | 'valueMaximizer'
 * @returns {Array}
 */
export function applyPersonaFilter(tasks, persona) {
  if (persona === 'balanced') return tasks;

  return tasks.filter(task => {
    if (persona === 'moneySaver') {
      // Hide optional tasks for money saver
      return task.priorityBase !== 'optional';
    }

    // Value maximizer sees all tasks
    return true;
  });
}

/**
 * Filter tasks that apply to user's home features
 * @param {Array} tasks
 * @param {Object} homeFeatures
 * @returns {Array}
 */
export function filterTasksByHomeFeatures(tasks, homeFeatures) {
  return tasks.filter(task => {
    if (!task.requiresFeatures || task.requiresFeatures.length === 0) {
      return true; // No requirements, always applicable
    }

    // Check if user has all required features
    return task.requiresFeatures.every(feature => {
      // Convert feature name to camelCase key
      const featureKey = 'has' + feature.charAt(0).toUpperCase() +
                        feature.slice(1).replace(/-([a-z])/g, (g) => g[1].toUpperCase());
      return homeFeatures[featureKey] === true;
    });
  });
}
