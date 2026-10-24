/**
 * Safe LocalStorage Data Access Layer
 * Handles corrupt JSON, missing keys, browser quota exceptions, and immutable mutations.
 */

export const getStoredData = (key, fallback = null) => {
  try {
    const raw = localStorage.getItem(key);
    if (raw === null || raw === undefined || raw === '') {
      return fallback;
    }
    const parsed = JSON.parse(raw);
    return parsed !== null && parsed !== undefined ? parsed : fallback;
  } catch (error) {
    console.warn(`[CivicPulse Storage] Failed to read key "${key}":`, error);
    return fallback;
  }
};

export const setStoredData = (key, value) => {
  try {
    const serialized = JSON.stringify(value);
    localStorage.setItem(key, serialized);
    return true;
  } catch (error) {
    console.error(`[CivicPulse Storage] Failed to write key "${key}":`, error);
    return false;
  }
};

export const removeStoredData = (key) => {
  try {
    localStorage.removeItem(key);
    return true;
  } catch (error) {
    console.error(`[CivicPulse Storage] Failed to remove key "${key}":`, error);
    return false;
  }
};

export const clearAllCivicPulseData = () => {
  try {
    const keysToRemove = Object.keys(localStorage).filter(k => k.startsWith('civicpulse_'));
    keysToRemove.forEach(k => localStorage.removeItem(k));
    return true;
  } catch (error) {
    console.error('[CivicPulse Storage] Failed to clear application data:', error);
    return false;
  }
};
