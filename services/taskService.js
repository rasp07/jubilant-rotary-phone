/**
 * Task Service
 * Business logic for task management
 */

import tasksData from '../content/tasks.json';
import { calculateDueDate } from '../core/dateUtils.js';
import { filterTasksByHomeFeatures, applyPersonaFilter } from '../core/taskFilters.js';
import {
  getTaskInstances,
  setTaskInstances,
  addToTaskHistory,
  getUserProfile
} from './storage.js';

/**
 * Initialize tasks for a new user based on their profile
 * @param {Object} userProfile
 * @returns {Array} Task instances
 */
export function initializeTasksForUser(userProfile) {
  let applicableTasks = [...tasksData];

  // Filter by home features
  applicableTasks = filterTasksByHomeFeatures(applicableTasks, userProfile.homeFeatures || {});

  // Filter by persona
  applicableTasks = applyPersonaFilter(applicableTasks, userProfile.persona || 'balanced');

  // Filter out vehicle tasks if no vehicles
  if (!userProfile.vehicleCount || userProfile.vehicleCount === 0) {
    applicableTasks = applicableTasks.filter(task => !task.vehicleOnly);
  }

  // Create task instances with calculated due dates
  const taskInstances = applicableTasks.map(task => ({
    instanceId: generateId(),
    taskId: task.id,
    name: task.name,
    category: task.category,
    subcategory: task.subcategory,
    description: task.description,
    frequencyType: task.frequencyType,
    frequencyInterval: task.frequencyInterval,
    seasons: task.seasons,
    priorityBase: task.priorityBase,
    priorityCurrent: task.priorityBase,
    riskDescription: task.riskDescription,
    riskFinancialMin: task.riskFinancialMin,
    riskFinancialMax: task.riskFinancialMax,
    estimatedTime: task.estimatedTime,
    costDiyMin: task.costDiyMin,
    costDiyMax: task.costDiyMax,
    costProMin: task.costProMin,
    costProMax: task.costProMax,
    status: 'active',
    dueDate: calculateDueDate(task).toISOString(),
    snoozeCount: 0,
    snoozeUntil: null,
    hiddenReason: null,
    lastCompletedDate: null,
    nextDueDate: null,
    createdAt: new Date().toISOString()
  }));

  setTaskInstances(taskInstances);
  return taskInstances;
}

/**
 * Get all active task instances
 * @returns {Array}
 */
export function getActiveTasks() {
  const instances = getTaskInstances();
  return instances.filter(task => task.status === 'active' && !task.snoozeUntil);
}

/**
 * Get task instance by ID
 * @param {string} instanceId
 * @returns {Object|null}
 */
export function getTaskById(instanceId) {
  const instances = getTaskInstances();
  return instances.find(task => task.instanceId === instanceId) || null;
}

/**
 * Mark task as complete
 * @param {string} instanceId
 * @param {Object} completionData - { date, performedBy, cost, notes }
 * @returns {Object} Updated task instance
 */
export function completeTask(instanceId, completionData) {
  const instances = getTaskInstances();
  const taskIndex = instances.findIndex(t => t.instanceId === instanceId);

  if (taskIndex === -1) {
    throw new Error('Task not found');
  }

  const task = instances[taskIndex];

  // Add to history
  addToTaskHistory({
    historyId: generateId(),
    instanceId: task.instanceId,
    taskId: task.taskId,
    name: task.name,
    category: task.category,
    completedDate: completionData.date || new Date().toISOString(),
    performedBy: completionData.performedBy,
    cost: completionData.cost || null,
    notes: completionData.notes || '',
    createdAt: new Date().toISOString()
  });

  // Calculate next due date
  const completedDate = new Date(completionData.date || new Date());
  const nextDue = calculateDueDate(task, completedDate);

  // Update task instance
  task.lastCompletedDate = completedDate.toISOString();
  task.dueDate = nextDue.toISOString();
  task.snoozeCount = 0; // Reset snooze count on completion

  instances[taskIndex] = task;
  setTaskInstances(instances);

  return task;
}

/**
 * Snooze a task
 * @param {string} instanceId
 * @param {Date|string} snoozeUntil
 * @returns {Object} Updated task instance
 */
export function snoozeTask(instanceId, snoozeUntil) {
  const instances = getTaskInstances();
  const taskIndex = instances.findIndex(t => t.instanceId === instanceId);

  if (taskIndex === -1) {
    throw new Error('Task not found');
  }

  const task = instances[taskIndex];
  task.snoozeUntil = new Date(snoozeUntil).toISOString();
  task.snoozeCount = (task.snoozeCount || 0) + 1;

  // Escalate priority if snoozed 3+ times
  if (task.snoozeCount >= 3) {
    task.priorityCurrent = escalatePriority(task.priorityCurrent);
  }

  instances[taskIndex] = task;
  setTaskInstances(instances);

  return task;
}

/**
 * Hide a task (mark as not applicable)
 * @param {string} instanceId
 * @param {string} reason
 * @returns {Object} Updated task instance
 */
export function hideTask(instanceId, reason) {
  const instances = getTaskInstances();
  const taskIndex = instances.findIndex(t => t.instanceId === instanceId);

  if (taskIndex === -1) {
    throw new Error('Task not found');
  }

  const task = instances[taskIndex];
  task.status = 'hidden';
  task.hiddenReason = reason;

  instances[taskIndex] = task;
  setTaskInstances(instances);

  return task;
}

/**
 * Reactivate a hidden task
 * @param {string} instanceId
 * @returns {Object} Updated task instance
 */
export function reactivateTask(instanceId) {
  const instances = getTaskInstances();
  const taskIndex = instances.findIndex(t => t.instanceId === instanceId);

  if (taskIndex === -1) {
    throw new Error('Task not found');
  }

  const task = instances[taskIndex];
  task.status = 'active';
  task.hiddenReason = null;

  instances[taskIndex] = task;
  setTaskInstances(instances);

  return task;
}

/**
 * Escalate task priority
 * @param {string} currentPriority
 * @returns {string}
 */
function escalatePriority(currentPriority) {
  const escalation = {
    'optional': 'nice-to-have',
    'nice-to-have': 'important',
    'important': 'urgent',
    'urgent': 'urgent' // Stays urgent
  };
  return escalation[currentPriority] || currentPriority;
}

/**
 * Generate a unique ID
 * @returns {string}
 */
function generateId() {
  return 'id-' + Date.now() + '-' + Math.random().toString(36).substr(2, 9);
}
