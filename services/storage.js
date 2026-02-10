/**
 * LocalStorage service
 * Handles reading/writing to browser localStorage
 */

const STORAGE_KEYS = {
  USER_PROFILE: 'homeMaintenanceApp_userProfile',
  TASK_INSTANCES: 'homeMaintenanceApp_taskInstances',
  TASK_HISTORY: 'homeMaintenanceApp_taskHistory',
  ONBOARDING_COMPLETE: 'homeMaintenanceApp_onboardingComplete'
};

/**
 * Get item from localStorage
 * @param {string} key
 * @returns {any}
 */
export function getItem(key) {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : null;
  } catch (error) {
    console.error('Error reading from localStorage:', error);
    return null;
  }
}

/**
 * Set item in localStorage
 * @param {string} key
 * @param {any} value
 */
export function setItem(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.error('Error writing to localStorage:', error);
  }
}

/**
 * Remove item from localStorage
 * @param {string} key
 */
export function removeItem(key) {
  try {
    localStorage.removeItem(key);
  } catch (error) {
    console.error('Error removing from localStorage:', error);
  }
}

/**
 * Clear all app data from localStorage
 */
export function clearAllData() {
  Object.values(STORAGE_KEYS).forEach(key => {
    removeItem(key);
  });
}

// User Profile
export function getUserProfile() {
  return getItem(STORAGE_KEYS.USER_PROFILE);
}

export function setUserProfile(profile) {
  setItem(STORAGE_KEYS.USER_PROFILE, profile);
}

// Task Instances
export function getTaskInstances() {
  return getItem(STORAGE_KEYS.TASK_INSTANCES) || [];
}

export function setTaskInstances(instances) {
  setItem(STORAGE_KEYS.TASK_INSTANCES, instances);
}

// Task History
export function getTaskHistory() {
  return getItem(STORAGE_KEYS.TASK_HISTORY) || [];
}

export function setTaskHistory(history) {
  setItem(STORAGE_KEYS.TASK_HISTORY, history);
}

export function addToTaskHistory(historyEntry) {
  const history = getTaskHistory();
  history.unshift(historyEntry); // Add to beginning
  setTaskHistory(history);
}

// Onboarding
export function isOnboardingComplete() {
  return getItem(STORAGE_KEYS.ONBOARDING_COMPLETE) === true;
}

export function setOnboardingComplete(complete) {
  setItem(STORAGE_KEYS.ONBOARDING_COMPLETE, complete);
}
