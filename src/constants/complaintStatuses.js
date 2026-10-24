export const STATUSES = {
  SUBMITTED: 'Submitted',
  UNDER_REVIEW: 'Under Review',
  IN_PROGRESS: 'In Progress',
  RESOLVED: 'Resolved',
  REJECTED: 'Rejected'
};

export const STATUS_LIST = [
  STATUSES.SUBMITTED,
  STATUSES.UNDER_REVIEW,
  STATUSES.IN_PROGRESS,
  STATUSES.RESOLVED,
  STATUSES.REJECTED
];

export const STATUS_CONFIG = {
  [STATUSES.SUBMITTED]: {
    label: 'Submitted',
    color: '#64748B',
    bgColor: '#F1F5F9',
    borderColor: '#CBD5E1',
    description: 'Complaint recorded in municipal system and queued for preliminary review.'
  },
  [STATUSES.UNDER_REVIEW]: {
    label: 'Under Review',
    color: '#CA8A04',
    bgColor: '#FEF9C3',
    borderColor: '#FDE047',
    description: 'Complaint verified and assigned to the relevant department for inspection.'
  },
  [STATUSES.IN_PROGRESS]: {
    label: 'In Progress',
    color: '#EA580C',
    bgColor: '#FFEDD5',
    borderColor: '#FDBA74',
    description: 'Field officers and maintenance crew have initiated corrective work.'
  },
  [STATUSES.RESOLVED]: {
    label: 'Resolved',
    color: '#059669',
    bgColor: '#D1FAE5',
    borderColor: '#6EE7B7',
    description: 'Issue inspected and verified as fully resolved with completion documentation.'
  },
  [STATUSES.REJECTED]: {
    label: 'Rejected',
    color: '#B91C1C',
    bgColor: '#FEE2E2',
    borderColor: '#FCA5A5',
    description: 'Issue could not be processed due to jurisdictional, duplicate, or invalid criteria.'
  }
};

// Permissible administrative state transitions
export const ALLOWED_TRANSITIONS = {
  [STATUSES.SUBMITTED]: [STATUSES.UNDER_REVIEW, STATUSES.REJECTED],
  [STATUSES.UNDER_REVIEW]: [STATUSES.IN_PROGRESS, STATUSES.REJECTED],
  [STATUSES.IN_PROGRESS]: [STATUSES.RESOLVED, STATUSES.REJECTED],
  [STATUSES.RESOLVED]: [],
  [STATUSES.REJECTED]: []
};

// Check whether transition is valid
export const canTransitionStatus = (currentStatus, targetStatus) => {
  if (currentStatus === targetStatus) return true;
  const allowed = ALLOWED_TRANSITIONS[currentStatus] || [];
  return allowed.includes(targetStatus);
};
