import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  Search,
  X,
  Download,
  Bookmark,
  BookmarkPlus,
  Trash2,
  Clock,
  ThumbsUp,
  Filter,
  CheckCircle2
} from 'lucide-react';
import StatusBadge from '../../components/common/StatusBadge';
import PriorityBadge from '../../components/common/PriorityBadge';
import EmptyState from '../../components/common/EmptyState';
import Pagination from '../../components/common/Pagination';
import { useComplaints } from '../../context/ComplaintContext';
import { ISSUE_CATEGORIES, DEPARTMENTS, PRIORITIES } from '../../constants/appConstants';
import { STATUS_LIST, STATUSES } from '../../constants/complaintStatuses';
import { filterAndSortComplaints, calculateSLARemaining, exportComplaintsToCSV } from '../../utils/complaintUtils';
import { formatDate } from '../../utils/dateUtils';

const PAGE_SIZE = 7;

const AdminComplaints = () => {
  const { complaints, savedFilters, saveCustomFilter, deleteCustomFilter, updateComplaintStatus } = useComplaints();

  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [departmentFilter, setDepartmentFilter] = useState('All');
  const [priorityFilter, setPriorityFilter] = useState('All');
  const [sortBy, setSortBy] = useState('newest');
  const [currentPage, setCurrentPage] = useState(1);
  const [newFilterName, setNewFilterName] = useState('');
  const [showSaveFilterModal, setShowSaveFilterModal] = useState(false);

  const filteredList = useMemo(() => {
    return filterAndSortComplaints(complaints, {
      searchTerm,
      statusFilter,
      categoryFilter,
      departmentFilter,
      priorityFilter,
      sortBy
    });
  }, [complaints, searchTerm, statusFilter, categoryFilter, departmentFilter, priorityFilter, sortBy]);

  const paginatedList = useMemo(() => {
    const start = (currentPage - 1) * PAGE_SIZE;
    return filteredList.slice(start, start + PAGE_SIZE);
  }, [filteredList, currentPage]);

  const hasActiveFilters =
    searchTerm !== '' ||
    statusFilter !== 'All' ||
    categoryFilter !== 'All' ||
    departmentFilter !== 'All' ||
    priorityFilter !== 'All';

  const resetFilters = () => {
    setSearchTerm('');
    setStatusFilter('All');
    setCategoryFilter('All');
    setDepartmentFilter('All');
    setPriorityFilter('All');
    setSortBy('newest');
    setCurrentPage(1);
  };

  const applySavedFilter = (flt) => {
    setStatusFilter(flt.status || 'All');
    setCategoryFilter(flt.category || 'All');
    setDepartmentFilter(flt.department || 'All');
    setPriorityFilter(flt.priority || 'All');
    setCurrentPage(1);
  };

  const handleSaveFilterSubmit = (e) => {
    e.preventDefault();
    if (!newFilterName.trim()) return;
    saveCustomFilter({
      name: newFilterName.trim(),
      status: statusFilter,
      category: categoryFilter,
      department: departmentFilter,
      priority: priorityFilter
    });
    setNewFilterName('');
    setShowSaveFilterModal(false);
  };

  const handleResolve = (complaint) => {
    updateComplaintStatus(complaint.id, STATUSES.RESOLVED, {
      resolutionNote: 'Marked resolved by administrator from the complaints list.'
    });
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      {/* Header */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '1rem'
      }}>
        <div>
          <h1 style={{ fontSize: '1.65rem', fontWeight: 700, color: '#FFFFFF', margin: '0 0 4px 0', letterSpacing: '-0.02em' }}>
            Municipal Grievance Central
          </h1>
          <p style={{ color: '#8E8E9A', fontSize: '0.85rem', margin: 0 }}>
            Inspect, classify, assign departments, and track resolution workflows across all municipal records.
          </p>
        </div>

        <div style={{ display: 'flex', gap: '0.65rem' }}>
          <button
            onClick={() => exportComplaintsToCSV(filteredList, 'civicpulse_filtered_records.csv')}
            className="btn btn-primary"
            style={{ display: 'flex', alignItems: 'center', gap: '6px' }}
          >
            <Download size={15} />
            <span>Export CSV ({filteredList.length})</span>
          </button>
        </div>
      </div>

      {/* Feature I: Saved Filters Quick Bar */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
        <span style={{ fontSize: '0.75rem', color: '#8E8E9A', display: 'flex', alignItems: 'center', gap: '4px' }}>
          <Bookmark size={13} color="#ECA1A6" /> Saved Filters:
        </span>
        {savedFilters.map((flt) => (
          <div
            key={flt.id}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '4px',
              padding: '2px 8px',
              borderRadius: '999px',
              backgroundColor: '#1E1E26',
              border: '1px solid #2E2E3A',
              fontSize: '0.75rem'
            }}
          >
            <button
              onClick={() => applySavedFilter(flt)}
              style={{
                background: 'none',
                border: 'none',
                color: '#E4E4EB',
                cursor: 'pointer',
                fontWeight: 500,
                padding: 0
              }}
            >
              {flt.name}
            </button>
            <button
              onClick={() => deleteCustomFilter(flt.id)}
              style={{
                background: 'none',
                border: 'none',
                color: '#656573',
                cursor: 'pointer',
                padding: '0 2px'
              }}
              title="Delete filter preset"
            >
              <X size={11} />
            </button>
          </div>
        ))}

        <button
          onClick={() => setShowSaveFilterModal(true)}
          className="btn btn-ghost btn-sm"
          style={{ fontSize: '0.72rem', color: '#ECA1A6', padding: '2px 8px' }}
        >
          <BookmarkPlus size={13} style={{ display: 'inline', marginRight: '3px' }} />
          Save Current Filter
        </button>
      </div>

      {/* Multi-Criteria Filter Bar */}
      <div className="card" style={{ padding: '1rem 1.25rem', backgroundColor: '#1E1E26', border: '1px solid #2E2E3A', borderRadius: '14px' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))',
          gap: '0.75rem',
          alignItems: 'center'
        }}>
          {/* Search Box */}
          <div style={{ position: 'relative' }}>
            <Search
              size={15}
              color="#8E8E9A"
              style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)' }}
            />
            <input
              type="text"
              placeholder="Search ID, title, citizen..."
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setCurrentPage(1);
              }}
              style={{
                width: '100%',
                padding: '0.5rem 0.75rem 0.5rem 2.2rem',
                backgroundColor: '#16161D',
                border: '1px solid #2A2A36',
                borderRadius: '8px',
                color: '#E4E4EB',
                fontSize: '0.82rem',
                outline: 'none'
              }}
            />
          </div>

          {/* Status Filter */}
          <select
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value);
              setCurrentPage(1);
            }}
            style={{
              padding: '0.5rem 0.75rem',
              backgroundColor: '#16161D',
              border: '1px solid #2A2A36',
              borderRadius: '8px',
              color: '#E4E4EB',
              fontSize: '0.82rem',
              outline: 'none',
              cursor: 'pointer'
            }}
          >
            <option value="All">All Statuses</option>
            {STATUS_LIST.map(st => (
              <option key={st} value={st}>{st}</option>
            ))}
          </select>

          {/* Category Filter */}
          <select
            value={categoryFilter}
            onChange={(e) => {
              setCategoryFilter(e.target.value);
              setCurrentPage(1);
            }}
            style={{
              padding: '0.5rem 0.75rem',
              backgroundColor: '#16161D',
              border: '1px solid #2A2A36',
              borderRadius: '8px',
              color: '#E4E4EB',
              fontSize: '0.82rem',
              outline: 'none',
              cursor: 'pointer'
            }}
          >
            <option value="All">All Categories</option>
            {ISSUE_CATEGORIES.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>

          {/* Department Filter */}
          <select
            value={departmentFilter}
            onChange={(e) => {
              setDepartmentFilter(e.target.value);
              setCurrentPage(1);
            }}
            style={{
              padding: '0.5rem 0.75rem',
              backgroundColor: '#16161D',
              border: '1px solid #2A2A36',
              borderRadius: '8px',
              color: '#E4E4EB',
              fontSize: '0.82rem',
              outline: 'none',
              cursor: 'pointer'
            }}
          >
            <option value="All">All Departments</option>
            {DEPARTMENTS.map(dept => (
              <option key={dept} value={dept}>{dept}</option>
            ))}
          </select>

          {/* Priority Filter */}
          <select
            value={priorityFilter}
            onChange={(e) => {
              setPriorityFilter(e.target.value);
              setCurrentPage(1);
            }}
            style={{
              padding: '0.5rem 0.75rem',
              backgroundColor: '#16161D',
              border: '1px solid #2A2A36',
              borderRadius: '8px',
              color: '#E4E4EB',
              fontSize: '0.82rem',
              outline: 'none',
              cursor: 'pointer'
            }}
          >
            <option value="All">All Priorities</option>
            {PRIORITIES.map(p => (
              <option key={p} value={p}>{p}</option>
            ))}
          </select>

          {/* Sort By */}
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            style={{
              padding: '0.5rem 0.75rem',
              backgroundColor: '#16161D',
              border: '1px solid #2A2A36',
              borderRadius: '8px',
              color: '#ECA1A6',
              fontWeight: 600,
              fontSize: '0.82rem',
              outline: 'none',
              cursor: 'pointer'
            }}
          >
            <option value="newest">Sort: Newest</option>
            <option value="oldest">Sort: Oldest</option>
            <option value="lastUpdated">Sort: Updated</option>
          </select>
        </div>

        {hasActiveFilters && (
          <div style={{ marginTop: '0.75rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.75rem', color: '#8E8E9A' }}>
            <span>Showing {filteredList.length} of {complaints.length} records</span>
            <button
              onClick={resetFilters}
              style={{ background: 'none', border: 'none', color: '#ECA1A6', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '3px' }}
            >
              <X size={12} /> Clear all filters
            </button>
          </div>
        )}
      </div>

      {/* Complaints Table */}
      <div className="card" style={{ padding: '1.5rem', backgroundColor: '#1E1E26', border: '1px solid #2E2E3A', borderRadius: '16px' }}>
        {filteredList.length === 0 ? (
          <EmptyState
            title="No Matching Complaints"
            description="No municipal grievances match your selected search terms and filters."
            actionLabel="Reset Filters"
            onAction={resetFilters}
          />
        ) : (
          <>
            <div className="table-responsive">
              <table className="table" style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid #2E2E3A', textAlign: 'left', color: '#8E8E9A', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                    <th style={{ padding: '0.65rem 0.75rem' }}>ID</th>
                    <th style={{ padding: '0.65rem 0.75rem' }}>Citizen</th>
                    <th style={{ padding: '0.65rem 0.75rem' }}>Issue & Category</th>
                    <th style={{ padding: '0.65rem 0.75rem' }}>Department & Assignee</th>
                    <th style={{ padding: '0.65rem 0.75rem' }}>Priority</th>
                    <th style={{ padding: '0.65rem 0.75rem' }}>Status</th>
                    <th style={{ padding: '0.65rem 0.75rem' }}>SLA Target</th>
                    <th style={{ padding: '0.65rem 0.75rem' }}>Endorsements</th>
                    <th style={{ padding: '0.65rem 0.75rem', textAlign: 'right' }}>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {paginatedList.map((c) => {
                    const sla = calculateSLARemaining(c.dueDate, c.status);
                    const votes = Array.isArray(c.upvotes) ? c.upvotes.length : 0;
                    return (
                      <tr key={c.id} style={{ borderBottom: '1px solid #262633', fontSize: '0.85rem' }}>
                        <td style={{ padding: '0.75rem' }}>
                          <span className="id-chip">{c.id}</span>
                        </td>
                        <td style={{ padding: '0.75rem', color: '#C8C8D4' }}>{c.citizenName}</td>
                        <td style={{ padding: '0.75rem' }}>
                          <div style={{ fontWeight: 600, maxWidth: '200px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', color: '#FFFFFF' }}>
                            {c.title}
                          </div>
                          <small style={{ color: '#8E8E9A' }}>{c.category}</small>
                        </td>
                        <td style={{ padding: '0.75rem' }}>
                          <div style={{ fontSize: '0.82rem', color: '#E4E4EB' }}>{c.department || 'Unassigned'}</div>
                          <small style={{ color: '#8E8E9A' }}>{c.assignedTo || 'No crew lead assigned'}</small>
                        </td>
                        <td style={{ padding: '0.75rem' }}>
                          <PriorityBadge priority={c.priority} />
                        </td>
                        <td style={{ padding: '0.75rem' }}>
                          <StatusBadge status={c.status} />
                        </td>
                        <td style={{ padding: '0.75rem' }}>
                          <span style={{
                            fontSize: '0.75rem',
                            fontWeight: 600,
                            color: sla.isOverdue ? '#ECA1A6' : '#C8C8D4'
                          }}>
                            {sla.label}
                          </span>
                        </td>
                        <td style={{ padding: '0.75rem' }}>
                          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '3px', color: '#ECA1A6', fontSize: '0.78rem', fontWeight: 600 }}>
                            <ThumbsUp size={12} /> {votes}
                          </span>
                        </td>
                        <td style={{ padding: '0.75rem', textAlign: 'right' }}>
                          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.5rem' }}>
                            <button
                              type="button"
                              onClick={() => handleResolve(c)}
                              className="btn btn-primary btn-sm"
                              disabled={c.status === STATUSES.RESOLVED}
                              style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}
                            >
                              <CheckCircle2 size={14} />
                              {c.status === STATUSES.RESOLVED ? 'Resolved' : 'Resolve'}
                            </button>
                            <Link
                              to={`/admin/complaints/${c.id}`}
                              className="btn btn-secondary btn-sm"
                              style={{ textDecoration: 'none' }}
                            >
                              Inspect & Triage
                            </Link>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            <Pagination
              currentPage={currentPage}
              totalItems={filteredList.length}
              pageSize={PAGE_SIZE}
              onPageChange={(page) => setCurrentPage(page)}
            />
          </>
        )}
      </div>

      {/* Save Filter Modal */}
      {showSaveFilterModal && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 1000,
            backgroundColor: 'rgba(10, 10, 14, 0.75)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1rem'
          }}
          onClick={() => setShowSaveFilterModal(false)}
        >
          <div
            className="card"
            style={{
              width: '100%',
              maxWidth: '420px',
              backgroundColor: '#1E1E26',
              border: '1px solid #2E2E3A',
              borderRadius: '16px',
              padding: '1.5rem'
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <h3 style={{ margin: '0 0 0.5rem 0', fontSize: '1.1rem', color: '#FFFFFF' }}>
              Save Custom Filter Preset
            </h3>
            <p style={{ margin: '0 0 1rem 0', fontSize: '0.8rem', color: '#8E8E9A' }}>
              Save your current search criteria ({statusFilter}, {categoryFilter}, {departmentFilter}) for 1-click access.
            </p>

            <form onSubmit={handleSaveFilterSubmit}>
              <div style={{ marginBottom: '1.25rem' }}>
                <label style={{ display: 'block', fontSize: '0.78rem', color: '#C8C8D4', marginBottom: '4px' }}>
                  Filter Preset Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Critical Water Issues"
                  value={newFilterName}
                  onChange={(e) => setNewFilterName(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '0.5rem 0.75rem',
                    backgroundColor: '#16161D',
                    border: '1px solid #2A2A36',
                    borderRadius: '8px',
                    color: '#FFFFFF',
                    fontSize: '0.85rem',
                    outline: 'none'
                  }}
                />
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.5rem' }}>
                <button
                  type="button"
                  onClick={() => setShowSaveFilterModal(false)}
                  className="btn btn-secondary btn-sm"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="btn btn-primary btn-sm"
                >
                  Save Preset
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminComplaints;
