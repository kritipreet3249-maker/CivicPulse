/**
 * Date & Time Utility Functions
 */

export const formatDate = (isoString) => {
  if (!isoString) return '—';
  try {
    const d = new Date(isoString);
    if (isNaN(d.getTime())) return '—';
    return d.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  } catch {
    return '—';
  }
};

export const formatDateTime = (isoString) => {
  if (!isoString) return '—';
  try {
    const d = new Date(isoString);
    if (isNaN(d.getTime())) return '—';
    return d.toLocaleString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  } catch {
    return '—';
  }
};

export const formatRelativeTime = (isoString) => {
  if (!isoString) return '—';
  try {
    const d = new Date(isoString);
    if (isNaN(d.getTime())) return '—';
    const now = new Date();
    const diffSec = Math.floor((now.getTime() - d.getTime()) / 1000);

    if (diffSec < 60) return 'Just now';
    if (diffSec < 3600) return `${Math.floor(diffSec / 60)}m ago`;
    if (diffSec < 86400) return `${Math.floor(diffSec / 3600)}h ago`;
    const days = Math.floor(diffSec / 86400);
    if (days < 7) return `${days}d ago`;
    return formatDate(isoString);
  } catch {
    return '—';
  }
};

export const isOverdue = (dueDate, status) => {
  if (!dueDate) return false;
  if (status === 'Resolved' || status === 'Rejected') return false;
  try {
    const due = new Date(dueDate).getTime();
    const now = new Date().getTime();
    return now > due;
  } catch {
    return false;
  }
};

export const addDays = (startDate, days = 7) => {
  const d = startDate ? new Date(startDate) : new Date();
  d.setDate(d.getDate() + days);
  return d.toISOString();
};
