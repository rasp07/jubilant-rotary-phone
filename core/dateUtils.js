/**
 * Date utility functions
 * Pure functions for date calculations - no side effects
 */

/**
 * Format a date for display
 * @param {Date|string} date
 * @returns {string}
 */
export function formatDate(date) {
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });
}

/**
 * Get current date at midnight (for consistent comparisons)
 * @returns {Date}
 */
export function getToday() {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return today;
}

/**
 * Check if date is in the past
 * @param {Date|string} date
 * @returns {boolean}
 */
export function isOverdue(date) {
  const today = getToday();
  const dueDate = new Date(date);
  dueDate.setHours(0, 0, 0, 0);
  return dueDate < today;
}

/**
 * Check if date is within next N days
 * @param {Date|string} date
 * @param {number} days
 * @returns {boolean}
 */
export function isDueWithinDays(date, days) {
  const today = getToday();
  const dueDate = new Date(date);
  dueDate.setHours(0, 0, 0, 0);
  const targetDate = new Date(today);
  targetDate.setDate(targetDate.getDate() + days);
  return dueDate <= targetDate && dueDate >= today;
}

/**
 * Get current season
 * @returns {string} 'spring' | 'summer' | 'fall' | 'winter'
 */
export function getCurrentSeason() {
  const month = new Date().getMonth() + 1; // 1-12
  if (month >= 3 && month <= 5) return 'spring';
  if (month >= 6 && month <= 8) return 'summer';
  if (month >= 9 && month <= 11) return 'fall';
  return 'winter';
}

/**
 * Calculate due date for a task based on frequency
 * @param {Object} task - Task with frequency info
 * @param {Date} lastCompletedDate - Last time task was completed
 * @returns {Date}
 */
export function calculateDueDate(task, lastCompletedDate = null) {
  const baseDate = lastCompletedDate ? new Date(lastCompletedDate) : getToday();

  if (task.frequencyType === 'monthly') {
    const dueDate = new Date(baseDate);
    dueDate.setMonth(dueDate.getMonth() + (task.frequencyInterval || 1));
    return dueDate;
  }

  if (task.frequencyType === 'quarterly') {
    const dueDate = new Date(baseDate);
    dueDate.setMonth(dueDate.getMonth() + 3);
    return dueDate;
  }

  if (task.frequencyType === 'annual') {
    const dueDate = new Date(baseDate);
    dueDate.setFullYear(dueDate.getFullYear() + (task.frequencyInterval || 1));
    return dueDate;
  }

  if (task.frequencyType === 'multi-year') {
    const dueDate = new Date(baseDate);
    dueDate.setFullYear(dueDate.getFullYear() + task.frequencyInterval);
    return dueDate;
  }

  if (task.frequencyType === 'seasonal') {
    // For seasonal tasks, calculate next occurrence of that season
    return getNextSeasonalDate(task.seasons || []);
  }

  // Default: 30 days from now
  const dueDate = new Date(baseDate);
  dueDate.setDate(dueDate.getDate() + 30);
  return dueDate;
}

/**
 * Get next date for seasonal task
 * @param {string[]} seasons
 * @returns {Date}
 */
function getNextSeasonalDate(seasons) {
  if (seasons.length === 0) return getToday();

  const currentSeason = getCurrentSeason();
  const seasonMonths = {
    spring: 3,  // March
    summer: 6,  // June
    fall: 9,    // September
    winter: 12  // December
  };

  const currentMonth = new Date().getMonth() + 1;

  // Find next season in the list
  for (const season of seasons) {
    const seasonMonth = seasonMonths[season];
    if (seasonMonth > currentMonth) {
      const dueDate = new Date();
      dueDate.setMonth(seasonMonth - 1); // 0-indexed
      dueDate.setDate(1);
      return dueDate;
    }
  }

  // If no season found this year, use first season next year
  const firstSeason = seasons[0];
  const dueDate = new Date();
  dueDate.setFullYear(dueDate.getFullYear() + 1);
  dueDate.setMonth(seasonMonths[firstSeason] - 1);
  dueDate.setDate(1);
  return dueDate;
}

/**
 * Add days to a date
 * @param {Date} date
 * @param {number} days
 * @returns {Date}
 */
export function addDays(date, days) {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  return result;
}

/**
 * Get days until date
 * @param {Date|string} date
 * @returns {number}
 */
export function getDaysUntil(date) {
  const today = getToday();
  const targetDate = new Date(date);
  targetDate.setHours(0, 0, 0, 0);
  const diffTime = targetDate - today;
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return diffDays;
}
