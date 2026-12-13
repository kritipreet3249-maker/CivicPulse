import React, { createContext, useContext, useState, useCallback, useMemo } from 'react';
import { STORAGE_KEYS, CATEGORY_DEPARTMENT_MAP } from '../constants/appConstants';
import { STATUSES } from '../constants/complaintStatuses';
import { getStoredData, setStoredData } from '../utils/storage';
import { generateComplaintId, createTimelineEvent, calculateComplaintStats } from '../utils/complaintUtils';
import { addDays } from '../utils/dateUtils';
import { resetDemoData as seedReset, switchScenario, DEMO_SCENARIOS } from '../data/seedData';
import { useAuth } from './AuthContext';
import { useNotifications } from './NotificationContext';

const ComplaintContext = createContext(null);

export const ComplaintProvider = ({ children }) => {
  const { user } = useAuth();
  const { addNotification } = useNotifications();
  const [complaints, setComplaints] = useState(() => getStoredData(STORAGE_KEYS.COMPLAINTS, []));
  const [savedFilters, setSavedFilters] = useState(() => getStoredData(STORAGE_KEYS.SAVED_FILTERS, [
    { id: 'flt-1', name: 'Urgent Unresolved', status: 'All', priority: 'Urgent', category: 'All', department: 'All' },
    { id: 'flt-2', name: 'Road Infrastructure', status: 'All', priority: 'All', category: 'Road Damage', department: 'Public Works' }
  ]));
  const [activeScenario, setActiveScenario] = useState(() => {
    const settings = getStoredData(STORAGE_KEYS.SETTINGS, {});
    return settings.activeScenario || 'STANDARD';
  });

  // Citizen's personal complaints
  const citizenComplaints = useMemo(() => {
    if (!user) return [];
    return complaints.filter(c => c.citizenId === user.id);
  }, [complaints, user]);

  // Dynamic Statistics
  const overallStats = useMemo(() => calculateComplaintStats(complaints), [complaints]);
  const citizenStats = useMemo(() => calculateComplaintStats(citizenComplaints), [citizenComplaints]);

  // Get single complaint by ID
  const getComplaintById = useCallback((id) => {
    return complaints.find(c => c.id === id) || null;
  }, [complaints]);

  
  // Create new complaint
  const createComplaint = useCallback(async ({
    title,
    category,
    description,
    location,
    priority = 'Medium',
    image = null
  }) => {
    if (!user) return { success: false, error: 'User must be logged in.' };

    const newId = generateComplaintId(complaints);
    const assignedDepartment = CATEGORY_DEPARTMENT_MAP[category] || 'Public Works';
    const now = new Date().toISOString();
    const dueDate = addDays(now, priority === 'Urgent' ? 3 : priority === 'High' ? 5 : 7);

    const initialTimeline = [{
      id: `EVT-${Date.now()}-001`,
      status: STATUSES.SUBMITTED,
      message: 'Complaint submitted successfully.',
      updatedBy: user.name || 'Citizen User',
      timestamp: now
    }];

    const newComplaint = {
      id: newId,
      title: title.trim(),
      description: description.trim(),
      category,
      priority,
      status: STATUSES.SUBMITTED,
      location: {
        address: location.address.trim(),
        area: location.area || 'Metro City',
        city: location.city || 'Metro City'
      },
      citizenId: user.id,
      citizenName: user.name || 'Citizen User',
      department: assignedDepartment,
      assignedTo: null,
      createdAt: now,
      updatedAt: now,
      dueDate,
      resolutionNote: '',
      image: image || null,
      timeline: initialTimeline,
      upvotes: []
    };

    try {
      const response = await fetch('http://localhost:5000/api/complaints', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newComplaint)
      });

      const result = await response.json();

      if (!response.ok) {
        return { success: false, error: result.error || 'Submission failed.' };
      }

      const updated = [newComplaint, ...complaints];
      setComplaints(updated);
      setStoredData(STORAGE_KEYS.COMPLAINTS, updated);

      addNotification({
        recipientId: user.id,
        complaintId: newId,
        type: 'submitted',
        title: 'Complaint Registered',
        message: `Your grievance "${newComplaint.title}" has been registered as ${newId}.`
      });

      return { success: true, complaint: newComplaint };

    } catch (error) {
      console.error(error);
      return { success: false, error: 'Could not connect to backend.' };
    }
  }, [complaints, user, addNotification]);

  // Update Status & Administrative Records
  const updateComplaintStatus = useCallback((id, newStatus, {
    note = '',
    resolutionNote = '',
    staffName = null,
    department = null,
    actor = 'Municipal Official'
  } = {}) => {
    const existing = complaints.find(c => c.id === id);
    if (!existing) {
      return { success: false, error: 'Complaint not found.' };
    }

    const now = new Date().toISOString();
    let eventMessage = note.trim();
    if (!eventMessage) {
      if (newStatus === STATUSES.UNDER_REVIEW) eventMessage = `Complaint verified and assigned to ${department || existing.department}.`;
      else if (newStatus === STATUSES.IN_PROGRESS) eventMessage = `Field work initiated by ${staffName || existing.assignedTo || 'maintenance team'}.`;
      else if (newStatus === STATUSES.RESOLVED) eventMessage = resolutionNote.trim()
        ? `Issue verified as resolved: ${resolutionNote.trim()}`
        : 'Issue marked as resolved.';
      else eventMessage = `Status updated to ${newStatus}.`;
    }

    const newEvent = createTimelineEvent(newStatus, eventMessage, actor);

    const updatedList = complaints.map(c => {
      if (c.id === id) {
        return {
          ...c,
          status: newStatus,
          department: department || c.department,
          assignedTo: staffName !== null ? staffName : c.assignedTo,
          resolutionNote: newStatus === STATUSES.RESOLVED && resolutionNote.trim()
            ? resolutionNote.trim()
            : c.resolutionNote,
          updatedAt: now,
          timeline: [...(c.timeline || []), newEvent]
        };
      }
      return c;
    });

    setComplaints(updatedList);
    setStoredData(STORAGE_KEYS.COMPLAINTS, updatedList);

    // Notify citizen
    addNotification({
      recipientId: existing.citizenId,
      complaintId: id,
      type: 'status_update',
      title: `Status Update: ${newStatus}`,
      message: `Complaint ${id} status updated to ${newStatus}. ${eventMessage}`
    });

    return { success: true };
  }, [complaints, addNotification]);

  // Citizen withdraw complaint (only allowed if status is Submitted)
  const withdrawComplaint = useCallback((id, reason = 'Withdrawn by citizen') => {
    const existing = complaints.find(c => c.id === id);
    if (!existing) return { success: false, error: 'Complaint not found.' };

    if (existing.status !== STATUSES.SUBMITTED) {
      return { success: false, error: 'Only complaints in "Submitted" status can be withdrawn.' };
    }

    const now = new Date().toISOString();
    const event = createTimelineEvent(STATUSES.REJECTED, `Complaint withdrawn by citizen: ${reason}`, user?.name || 'Citizen');

    const updatedList = complaints.map(c => {
      if (c.id === id) {
        return {
          ...c,
          status: STATUSES.REJECTED,
          updatedAt: now,
          resolutionNote: `Withdrawn by citizen: ${reason}`,
          timeline: [...(c.timeline || []), event]
        };
      }
      return c;
    });

    setComplaints(updatedList);
    setStoredData(STORAGE_KEYS.COMPLAINTS, updatedList);

    return { success: true };
  }, [complaints, user]);

  // Citizen edit basic details (only if Submitted)
  const editComplaint = useCallback((id, { title, description, address }) => {
    const existing = complaints.find(c => c.id === id);
    if (!existing) return { success: false, error: 'Complaint not found.' };

    if (existing.status !== STATUSES.SUBMITTED) {
      return { success: false, error: 'Complaint cannot be edited after entering municipal review.' };
    }

    const now = new Date().toISOString();
    const event = createTimelineEvent(
      existing.status,
      'Complaint details updated by citizen.',
      user?.name || 'Citizen'
    );

    const updatedList = complaints.map(c => {
      if (c.id === id) {
        return {
          ...c,
          title: title ? title.trim() : c.title,
          description: description ? description.trim() : c.description,
          location: {
            ...c.location,
            address: address ? address.trim() : c.location.address
          },
          updatedAt: now,
          timeline: [...(c.timeline || []), event]
        };
      }
      return c;
    });

    setComplaints(updatedList);
    setStoredData(STORAGE_KEYS.COMPLAINTS, updatedList);

    return { success: true };
  }, [complaints, user]);

  // Toggle community upvote (1 per citizen identity)
  const toggleUpvoteComplaint = useCallback((complaintId) => {
    const voterId = user?.id || 'ANON_CITIZEN';
    const updatedList = complaints.map(c => {
      if (c.id === complaintId) {
        const currentUpvotes = Array.isArray(c.upvotes) ? [...c.upvotes] : [];
        const index = currentUpvotes.indexOf(voterId);
        if (index > -1) {
          // Remove upvote
          currentUpvotes.splice(index, 1);
        } else {
          // Add upvote
          currentUpvotes.push(voterId);
        }
        return {
          ...c,
          upvotes: currentUpvotes
        };
      }
      return c;
    });

    setComplaints(updatedList);
    setStoredData(STORAGE_KEYS.COMPLAINTS, updatedList);

    // Sync to upvote map
    const existingUpvotesMap = getStoredData(STORAGE_KEYS.UPVOTES, {});
    const target = updatedList.find(c => c.id === complaintId);
    if (target) {
      existingUpvotesMap[complaintId] = target.upvotes.length;
      setStoredData(STORAGE_KEYS.UPVOTES, existingUpvotesMap);
    }

    return true;
  }, [complaints, user]);

  // Department Workload Balancing / Reassignment
  const reassignDepartment = useCallback((complaintId, targetDept, reason = 'Workload rebalancing') => {
    const existing = complaints.find(c => c.id === complaintId);
    if (!existing) return { success: false, error: 'Complaint not found.' };

    const now = new Date().toISOString();
    const event = createTimelineEvent(
      existing.status,
      `Department transferred from ${existing.department || 'Unassigned'} to ${targetDept}. Reason: ${reason}`,
      user?.name || 'Administrator'
    );

    const updatedList = complaints.map(c => {
      if (c.id === complaintId) {
        return {
          ...c,
          department: targetDept,
          assignedTo: null,
          updatedAt: now,
          timeline: [...(c.timeline || []), event]
        };
      }
      return c;
    });

    setComplaints(updatedList);
    setStoredData(STORAGE_KEYS.COMPLAINTS, updatedList);

    addNotification({
      recipientId: existing.citizenId,
      complaintId,
      type: 'status_update',
      title: 'Department Reassigned',
      message: `Your grievance ${complaintId} has been transferred to ${targetDept} for faster processing.`
    });

    return { success: true };
  }, [complaints, user, addNotification]);

  // Resolve with Before/After photo evidence proof
  const resolveWithEvidence = useCallback((complaintId, { resolutionNote, afterImage, staffName = null }) => {
    const existing = complaints.find(c => c.id === complaintId);
    if (!existing) return { success: false, error: 'Complaint not found.' };

    if (!resolutionNote || !resolutionNote.trim()) {
      return { success: false, error: 'Resolution note is required.' };
    }

    const now = new Date().toISOString();
    const event = createTimelineEvent(
      STATUSES.RESOLVED,
      `Issue marked Resolved with photo verification. Note: ${resolutionNote.trim()}`,
      staffName || user?.name || 'Department Official'
    );

    const updatedList = complaints.map(c => {
      if (c.id === complaintId) {
        return {
          ...c,
          status: STATUSES.RESOLVED,
          resolutionNote: resolutionNote.trim(),
          afterImage: afterImage || c.afterImage,
          assignedTo: staffName || c.assignedTo,
          updatedAt: now,
          timeline: [...(c.timeline || []), event]
        };
      }
      return c;
    });

    setComplaints(updatedList);
    setStoredData(STORAGE_KEYS.COMPLAINTS, updatedList);

    addNotification({
      recipientId: existing.citizenId,
      complaintId,
      type: 'resolved',
      title: 'Resolution Verified',
      message: `Grievance ${complaintId} has been marked resolved with before/after inspection documentation.`
    });

    return { success: true };
  }, [complaints, user, addNotification]);

  // Demo Scenario Switcher
  const loadDemoScenario = useCallback((scenarioKey) => {
    const newData = switchScenario(scenarioKey);
    setComplaints(newData);
    setActiveScenario(scenarioKey);
    return true;
  }, []);

  // Saved Filters management
  const saveCustomFilter = useCallback((filterObj) => {
    const newFilter = {
      id: `FLT-${Date.now()}`,
      name: filterObj.name || `Filter ${savedFilters.length + 1}`,
      status: filterObj.status || 'All',
      category: filterObj.category || 'All',
      department: filterObj.department || 'All',
      priority: filterObj.priority || 'All'
    };
    const updated = [...savedFilters, newFilter];
    setSavedFilters(updated);
    setStoredData(STORAGE_KEYS.SAVED_FILTERS, updated);
    return newFilter;
  }, [savedFilters]);

  const deleteCustomFilter = useCallback((filterId) => {
    const updated = savedFilters.filter(f => f.id !== filterId);
    setSavedFilters(updated);
    setStoredData(STORAGE_KEYS.SAVED_FILTERS, updated);
    return true;
  }, [savedFilters]);

  // Reset all application demo data
  const resetAllData = useCallback(() => {
    seedReset();
    const refreshed = getStoredData(STORAGE_KEYS.COMPLAINTS, []);
    setComplaints(refreshed);
    setActiveScenario('STANDARD');
    return true;
  }, []);

  return (
    <ComplaintContext.Provider value={{
      complaints,
      citizenComplaints,
      overallStats,
      citizenStats,
      savedFilters,
      activeScenario,
      getComplaintById,
      createComplaint,
      updateComplaintStatus,
      withdrawComplaint,
      editComplaint,
      toggleUpvoteComplaint,
      reassignDepartment,
      resolveWithEvidence,
      loadDemoScenario,
      saveCustomFilter,
      deleteCustomFilter,
      resetAllData
    }}>
      {children}
    </ComplaintContext.Provider>
  );
};

export const useComplaints = () => {
  const context = useContext(ComplaintContext);
  if (!context) {
    throw new Error('useComplaints must be used within a ComplaintProvider');
  }
  return context;
};
