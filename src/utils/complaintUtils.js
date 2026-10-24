import { isOverdue } from './dateUtils';

/**
 * Generate unique complaint ID in format CMP-2026-XXXX
 */
export const generateComplaintId = (existingComplaints = []) => {
  const year = new Date().getFullYear();
  const existingIds = new Set(existingComplaints.map(c => c.id));
  
  // Try sequential search first
  for (let i = 1; i <= 9999; i++) {
    const candidate = `CMP-${year}-${String(i).padStart(4, '0')}`;
    if (!existingIds.has(candidate)) {
      return candidate;
    }
  }

  // Fallback random
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `CMP-${year}-${rand}`;
};

/**
 * Create consistent timeline event
 */
export const createTimelineEvent = (status, message, updatedBy = 'System') => {
  return {
    id: `EVT-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    status,
    message,
    updatedBy,
    timestamp: new Date().toISOString()
  };
};

/**
 * Calculate comprehensive complaint metrics
 */
export const calculateComplaintStats = (complaints = []) => {
  const total = complaints.length;
  const submitted = complaints.filter(c => c.status === 'Submitted').length;
  const underReview = complaints.filter(c => c.status === 'Under Review').length;
  const inProgress = complaints.filter(c => c.status === 'In Progress').length;
  const resolved = complaints.filter(c => c.status === 'Resolved').length;
  const rejected = complaints.filter(c => c.status === 'Rejected').length;
  const pending = submitted + underReview;
  const overdue = complaints.filter(c => isOverdue(c.dueDate, c.status)).length;

  // Breakdown by category
  const byCategory = {};
  complaints.forEach(c => {
    byCategory[c.category] = (byCategory[c.category] || 0) + 1;
  });

  // Breakdown by department
  const byDepartment = {};
  complaints.forEach(c => {
    const dept = c.department || 'Unassigned';
    byDepartment[dept] = (byDepartment[dept] || 0) + 1;
  });

  // Breakdown by status
  const byStatus = {
    'Submitted': submitted,
    'Under Review': underReview,
    'In Progress': inProgress,
    'Resolved': resolved,
    'Rejected': rejected
  };

  const resolutionRate = total > 0 ? Math.round((resolved / total) * 100) : 0;

  return {
    total,
    submitted,
    underReview,
    inProgress,
    resolved,
    rejected,
    pending,
    overdue,
    resolutionRate,
    byCategory,
    byDepartment,
    byStatus
  };
};

/**
 * Multi-criteria filter and sorter
 */
export const filterAndSortComplaints = (complaints = [], {
  searchTerm = '',
  statusFilter = 'All',
  categoryFilter = 'All',
  departmentFilter = 'All',
  priorityFilter = 'All',
  sortBy = 'newest' // 'newest' | 'oldest' | 'lastUpdated'
} = {}) => {
  const query = searchTerm.trim().toLowerCase();

  const filtered = complaints.filter(c => {
    // Search query matches ID, title, description, address, or citizen
    const matchesQuery = !query || 
      (c.id && c.id.toLowerCase().includes(query)) ||
      (c.title && c.title.toLowerCase().includes(query)) ||
      (c.description && c.description.toLowerCase().includes(query)) ||
      (c.location?.address && c.location.address.toLowerCase().includes(query)) ||
      (c.citizenName && c.citizenName.toLowerCase().includes(query));

    const matchesStatus = statusFilter === 'All' || c.status === statusFilter;
    const matchesCategory = categoryFilter === 'All' || c.category === categoryFilter;
    const matchesDept = departmentFilter === 'All' || c.department === departmentFilter;
    const matchesPriority = priorityFilter === 'All' || c.priority === priorityFilter;

    return matchesQuery && matchesStatus && matchesCategory && matchesDept && matchesPriority;
  });

  return filtered.sort((a, b) => {
    if (sortBy === 'oldest') {
      return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
    }
    if (sortBy === 'lastUpdated') {
      return new Date(b.updatedAt || b.createdAt).getTime() - new Date(a.updatedAt || a.createdAt).getTime();
    }
    // Default: newest first
    return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
  });
};

/**
 * SLA countdown calculation with urgency classification
 */
export const calculateSLARemaining = (dueDate, status) => {
  if (!dueDate || status === 'Resolved' || status === 'Rejected') {
    return {
      isClosed: true,
      isOverdue: false,
      hoursRemaining: 0,
      daysRemaining: 0,
      label: status === 'Resolved' ? 'Resolved within SLA' : 'Closed',
      urgencyLevel: 'resolved'
    };
  }

  const due = new Date(dueDate).getTime();
  const now = Date.now();
  const diffMs = due - now;
  const hours = Math.round(diffMs / (1000 * 60 * 60));
  const days = Math.floor(hours / 24);

  if (diffMs <= 0) {
    const overdueHours = Math.abs(hours);
    const overdueDays = Math.floor(overdueHours / 24);
    const label = overdueDays > 0 ? `Overdue by ${overdueDays}d` : `Overdue by ${overdueHours}h`;
    return {
      isClosed: false,
      isOverdue: true,
      hoursRemaining: hours,
      daysRemaining: days,
      label,
      urgencyLevel: 'critical' // Overdue
    };
  }

  if (hours <= 24) {
    return {
      isClosed: false,
      isOverdue: false,
      hoursRemaining: hours,
      daysRemaining: 0,
      label: `${hours}h remaining`,
      urgencyLevel: 'urgent' // Expiring soon
    };
  }

  if (days <= 3) {
    return {
      isClosed: false,
      isOverdue: false,
      hoursRemaining: hours,
      daysRemaining: days,
      label: `${days}d remaining`,
      urgencyLevel: 'warning'
    };
  }

  return {
    isClosed: false,
    isOverdue: false,
    hoursRemaining: hours,
    daysRemaining: days,
    label: `${days}d remaining`,
    urgencyLevel: 'normal'
  };
};

/**
 * Mask PII for public display
 */
export const maskCitizenName = (name = '') => {
  if (!name) return 'Anonymous Citizen';
  const parts = name.trim().split(' ');
  return parts
    .map(p => (p.length > 1 ? `${p[0]}${'*'.repeat(Math.min(p.length - 1, 3))}` : p))
    .join(' ');
};

export const maskCitizenContact = (contact = '') => {
  if (!contact) return 'Confidential';
  if (contact.includes('@')) {
    const [user, domain] = contact.split('@');
    const maskedUser = user.length > 2 ? `${user[0]}***${user[user.length - 1]}` : '***';
    return `${maskedUser}@${domain}`;
  }
  // Phone mask
  const clean = contact.replace(/\s+/g, '');
  if (clean.length > 5) {
    return `${clean.slice(0, 3)}****${clean.slice(-2)}`;
  }
  return 'Protected';
};

/**
 * Citizen Milestone and Badge Evaluation
 */
export const calculateCitizenMilestones = (complaints = [], upvotesMap = {}) => {
  const count = complaints.length;
  const resolvedCount = complaints.filter(c => c.status === 'Resolved').length;

  let totalUpvotes = 0;
  complaints.forEach(c => {
    const votes = upvotesMap[c.id] || (Array.isArray(c.upvotes) ? c.upvotes.length : 0);
    totalUpvotes += votes;
  });

  const distinctAreas = new Set(complaints.map(c => c.location?.area).filter(Boolean));

  return [
    {
      id: 'first_step',
      title: 'First Voice',
      description: 'Submitted your first municipal grievance',
      icon: 'Megaphone',
      unlocked: count >= 1,
      progress: Math.min(count, 1),
      max: 1
    },
    {
      id: 'active_reporter',
      title: 'Civic Guardian',
      description: 'Filed 3 or more civic reports',
      icon: 'ShieldCheck',
      unlocked: count >= 3,
      progress: Math.min(count, 3),
      max: 3
    },
    {
      id: 'problem_solver',
      title: 'Impact Champion',
      description: 'Saw at least 1 issue successfully resolved',
      icon: 'Award',
      unlocked: resolvedCount >= 1,
      progress: Math.min(resolvedCount, 1),
      max: 1
    },
    {
      id: 'community_leader',
      title: 'Community Voice',
      description: 'Received 5+ total community endorsements/upvotes',
      icon: 'ThumbsUp',
      unlocked: totalUpvotes >= 5,
      progress: Math.min(totalUpvotes, 5),
      max: 5
    },
    {
      id: 'city_scout',
      title: 'Metro Watcher',
      description: 'Reported issues in 2 or more distinct city sectors',
      icon: 'MapPin',
      unlocked: distinctAreas.size >= 2,
      progress: Math.min(distinctAreas.size, 2),
      max: 2
    }
  ];
};

/**
 * Export complaint records to RFC-compliant CSV
 */
export const exportComplaintsToCSV = (complaintsList = [], filename = 'civicpulse_grievances.csv') => {
  if (!complaintsList.length) {
    alert('No complaint records available to export.');
    return;
  }

  const headers = [
    'Complaint ID',
    'Title',
    'Category',
    'Priority',
    'Status',
    'Department',
    'Assigned To',
    'Area',
    'Address',
    'Citizen Name',
    'Created At',
    'Updated At',
    'Due Date',
    'Resolution Summary'
  ];

  const escapeCSV = (val) => {
    if (val === null || val === undefined) return '""';
    const str = String(val).replace(/"/g, '""');
    return `"${str}"`;
  };

  const rows = complaintsList.map(c => [
    escapeCSV(c.id),
    escapeCSV(c.title),
    escapeCSV(c.category),
    escapeCSV(c.priority),
    escapeCSV(c.status),
    escapeCSV(c.department || 'Unassigned'),
    escapeCSV(c.assignedTo || 'Unassigned'),
    escapeCSV(c.location?.area || ''),
    escapeCSV(c.location?.address || ''),
    escapeCSV(c.citizenName || ''),
    escapeCSV(c.createdAt || ''),
    escapeCSV(c.updatedAt || ''),
    escapeCSV(c.dueDate || ''),
    escapeCSV(c.resolutionNote || '')
  ].join(','));

  const csvContent = '\uFEFF' + [headers.join(','), ...rows].join('\r\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.setAttribute('href', url);
  link.setAttribute('download', filename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};
