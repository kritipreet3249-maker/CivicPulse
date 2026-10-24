import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  MapPin,
  Layers,
  Filter,
  AlertCircle,
  CheckCircle,
  Clock,
  Eye,
  X,
  ThumbsUp,
  Maximize2,
  Navigation,
  ArrowRight
} from 'lucide-react';
import { useComplaints } from '../../context/ComplaintContext';
import { CITY_AREAS, CITY_AREA_COORDINATES } from '../../constants/appConstants';
import { calculateSLARemaining, maskCitizenName } from '../../utils/complaintUtils';
import StatusBadge from '../../components/common/StatusBadge';
import PriorityBadge from '../../components/common/PriorityBadge';

// Vector District Polygons for 740x460 schematic canvas
const DISTRICT_BOUNDS = [
  { name: 'Sector 4 - Central Core', path: 'M 140,50 L 360,50 L 340,210 L 140,200 Z', color: '#1B1B24' },
  { name: 'Sector 12 - Civic Center', path: 'M 360,50 L 560,50 L 530,200 L 340,210 Z', color: '#1E1E28' },
  { name: 'Sector 18 - Commercial Hub', path: 'M 560,50 L 720,70 L 690,260 L 530,200 Z', color: '#1B1B24' },
  { name: 'Sector 24 - Green Valley', path: 'M 40,200 L 250,210 L 230,420 L 40,380 Z', color: '#171720' },
  { name: 'Sector 31 - Lakeview Colony', path: 'M 250,210 L 480,210 L 470,420 L 230,420 Z', color: '#1C1C26' },
  { name: 'Sector 45 - Industrial Park', path: 'M 480,210 L 690,260 L 680,420 L 470,420 Z', color: '#181822' }
];

const CityMap = () => {
  const { complaints, toggleUpvoteComplaint } = useComplaints();
  const [selectedStatus, setSelectedStatus] = useState('All');
  const [selectedSector, setSelectedSector] = useState('All');
  const [activeComplaint, setActiveComplaint] = useState(null);
  const [hoveredSector, setHoveredSector] = useState(null);

  // Filter complaints for map view
  const filteredComplaints = useMemo(() => {
    return complaints.filter((c) => {
      const matchStatus =
        selectedStatus === 'All'
          ? true
          : selectedStatus === 'Overdue'
          ? calculateSLARemaining(c.dueDate, c.status).isOverdue
          : c.status === selectedStatus;

      const matchSector =
        selectedSector === 'All' || (c.location?.area && c.location.area === selectedSector);

      return matchStatus && matchSector;
    });
  }, [complaints, selectedStatus, selectedSector]);

  // Locality Density Metrics
  const localityDensity = useMemo(() => {
    return CITY_AREAS.map((area) => {
      const areaComplaints = complaints.filter((c) => c.location?.area === area);
      const total = areaComplaints.length;
      const active = areaComplaints.filter((c) => c.status !== 'Resolved' && c.status !== 'Rejected').length;
      const resolved = areaComplaints.filter((c) => c.status === 'Resolved').length;
      const overdue = areaComplaints.filter((c) => calculateSLARemaining(c.dueDate, c.status).isOverdue).length;

      let densityLevel = 'Low';
      let densityColor = '#87B89A';
      if (active >= 4 || overdue >= 2) {
        densityLevel = 'Critical';
        densityColor = '#ECA1A6';
      } else if (active >= 2) {
        densityLevel = 'Moderate';
        densityColor = '#D8B77A';
      }

      return {
        area,
        total,
        active,
        resolved,
        overdue,
        rate: total > 0 ? Math.round((resolved / total) * 100) : 0,
        densityLevel,
        densityColor
      };
    });
  }, [complaints]);

  // Compute jittered coordinates for each complaint pin
  const pins = useMemo(() => {
    return filteredComplaints.map((c, index) => {
      const baseCoord = CITY_AREA_COORDINATES[c.location?.area] || { x: 370, y: 230 };
      // Deterministic deterministic offset based on ID hash
      const idCode = c.id.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
      const offsetX = ((idCode % 7) - 3) * 16;
      const offsetY = (((idCode * 3) % 7) - 3) * 14;
      const sla = calculateSLARemaining(c.dueDate, c.status);

      let pinColor = '#91A8C9';
      if (sla.isOverdue) pinColor = '#ECA1A6';
      else if (c.status === 'Resolved') pinColor = '#87B89A';
      else if (c.status === 'Submitted') pinColor = '#D8B77A';
      else if (c.status === 'In Progress') pinColor = '#91A8C9';

      return {
        ...c,
        pinX: Math.max(40, Math.min(700, baseCoord.x + offsetX)),
        pinY: Math.max(50, Math.min(410, baseCoord.y + offsetY)),
        pinColor,
        isOverdue: sla.isOverdue
      };
    });
  }, [filteredComplaints]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
      {/* Page Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h2 style={{ fontSize: '1.4rem', fontWeight: 700, color: '#FFFFFF', margin: 0, letterSpacing: '-0.02em' }}>
            City Schematic Issue Map & Density Matrix
          </h2>
          <p style={{ margin: '4px 0 0 0', fontSize: '0.85rem', color: '#8E8E9A' }}>
            Interactive geospatial overview of municipal grievances across all 6 administrative sectors.
          </p>
        </div>

        {/* Filter Controls */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
          {/* Status Filter */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', backgroundColor: '#1E1E26', padding: '0.35rem 0.75rem', borderRadius: '8px', border: '1px solid #2E2E3A' }}>
            <Filter size={14} color="#8E8E9A" />
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              style={{
                backgroundColor: 'transparent',
                border: 'none',
                color: '#E4E4EB',
                fontSize: '0.8rem',
                outline: 'none',
                cursor: 'pointer'
              }}
            >
              <option value="All">All Statuses</option>
              <option value="Submitted">Submitted</option>
              <option value="Under Review">Under Review</option>
              <option value="In Progress">In Progress</option>
              <option value="Resolved">Resolved</option>
              <option value="Overdue">Overdue SLA</option>
            </select>
          </div>

          {/* Sector Filter */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', backgroundColor: '#1E1E26', padding: '0.35rem 0.75rem', borderRadius: '8px', border: '1px solid #2E2E3A' }}>
            <Layers size={14} color="#8E8E9A" />
            <select
              value={selectedSector}
              onChange={(e) => setSelectedSector(e.target.value)}
              style={{
                backgroundColor: 'transparent',
                border: 'none',
                color: '#E4E4EB',
                fontSize: '0.8rem',
                outline: 'none',
                cursor: 'pointer'
              }}
            >
              <option value="All">All 6 Sectors</option>
              {CITY_AREAS.map((a) => (
                <option key={a} value={a}>{a}</option>
              ))}
            </select>
          </div>

          {(selectedStatus !== 'All' || selectedSector !== 'All') && (
            <button
              onClick={() => {
                setSelectedStatus('All');
                setSelectedSector('All');
              }}
              className="btn btn-ghost btn-sm"
              style={{ fontSize: '0.78rem', color: '#ECA1A6' }}
            >
              Reset Filters
            </button>
          )}
        </div>
      </div>

      {/* Main Grid: Interactive Map + Inspector Sidecard */}
      <div style={{ display: 'grid', gridTemplateColumns: activeComplaint ? '1fr 340px' : '1fr', gap: '1.5rem', alignItems: 'start' }}>
        {/* Schematic SVG Canvas Card */}
        <div className="card" style={{ padding: '1rem', backgroundColor: '#181820', border: '1px solid #262632', borderRadius: '16px', position: 'relative' }}>
          {/* Map Legend */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '0.5rem 0.75rem 1rem 0.75rem',
            borderBottom: '1px solid #23232F',
            flexWrap: 'wrap',
            gap: '0.5rem',
            fontSize: '0.75rem'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#8E8E9A' }}>
              <Navigation size={15} color="#ECA1A6" />
              <span style={{ fontWeight: 600, color: '#FFFFFF' }}>Metro City Schematic Vector Grid</span>
              <span>• Showing {pins.length} localized grievances</span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '5px', color: '#D8B77A' }}>
                <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#D8B77A' }} />
                <span>Submitted</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '5px', color: '#91A8C9' }}>
                <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#91A8C9' }} />
                <span>In Progress</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '5px', color: '#87B89A' }}>
                <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#87B89A' }} />
                <span>Resolved</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '5px', color: '#ECA1A6' }}>
                <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#ECA1A6' }} />
                <span>Overdue Alert</span>
              </div>
            </div>
          </div>

          {/* SVG Map Canvas */}
          <div style={{ position: 'relative', width: '100%', overflow: 'hidden', borderRadius: '12px', marginTop: '0.75rem' }}>
            <svg
              viewBox="0 0 740 460"
              style={{
                width: '100%',
                height: 'auto',
                display: 'block',
                backgroundColor: '#121217',
                borderRadius: '12px'
              }}
            >
              <defs>
                {/* Subtle Grid Pattern */}
                <pattern id="grid" width="30" height="30" patternUnits="userSpaceOnUse">
                  <path d="M 30 0 L 0 0 0 30" fill="none" stroke="#1E1E28" strokeWidth="0.8" />
                </pattern>
                {/* Glow Filter */}
                <filter id="pin-glow" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="3" result="blur" />
                  <feComposite in="SourceGraphic" in2="blur" operator="over" />
                </filter>
              </defs>

              {/* Background Grid */}
              <rect width="740" height="460" fill="url(#grid)" />

              {/* Stylized Sector Districts */}
              {DISTRICT_BOUNDS.map((district) => {
                const isHovered = hoveredSector === district.name;
                const isFilterActive = selectedSector === 'All' || selectedSector === district.name;
                return (
                  <path
                    key={district.name}
                    d={district.path}
                    fill={district.color}
                    fillOpacity={isFilterActive ? (isHovered ? 0.95 : 0.6) : 0.25}
                    stroke={isHovered ? '#ECA1A6' : '#2A2A3A'}
                    strokeWidth={isHovered ? 2 : 1.2}
                    strokeDasharray={isHovered ? 'none' : '4,3'}
                    onMouseEnter={() => setHoveredSector(district.name)}
                    onMouseLeave={() => setHoveredSector(null)}
                    onClick={() => setSelectedSector(selectedSector === district.name ? 'All' : district.name)}
                    style={{ cursor: 'pointer', transition: 'all 0.2s ease' }}
                  />
                );
              })}

              {/* Transit Arteries / Roads */}
              <path
                d="M 60,390 Q 250,220 400,200 T 700,90"
                fill="none"
                stroke="#2B2B3C"
                strokeWidth="4"
                strokeLinecap="round"
              />
              <path
                d="M 250,70 L 370,200 L 480,410"
                fill="none"
                stroke="#2B2B3C"
                strokeWidth="3"
                strokeDasharray="6,4"
              />
              <path
                d="M 40,210 Q 350,230 680,240"
                fill="none"
                stroke="#232332"
                strokeWidth="2.5"
              />

              {/* District Labels */}
              {Object.entries(CITY_AREA_COORDINATES).map(([area, coord]) => (
                <g key={area} transform={`translate(${coord.x}, ${coord.y - 25})`} style={{ pointerEvents: 'none' }}>
                  <rect
                    x="-65"
                    y="-12"
                    width="130"
                    height="20"
                    rx="5"
                    fill="#15151C"
                    fillOpacity="0.85"
                    stroke="#2A2A38"
                    strokeWidth="0.8"
                  />
                  <text
                    textAnchor="middle"
                    fill="#A0A0B2"
                    fontSize="9.5"
                    fontWeight="600"
                    fontFamily="sans-serif"
                    y="2"
                  >
                    {area.split(' - ')[0]}
                  </text>
                </g>
              ))}

              {/* Complaint Pins */}
              {pins.map((pin) => {
                const isSelected = activeComplaint?.id === pin.id;
                return (
                  <g
                    key={pin.id}
                    transform={`translate(${pin.pinX}, ${pin.pinY})`}
                    onClick={() => setActiveComplaint(pin)}
                    style={{ cursor: 'pointer' }}
                  >
                    {/* Pulsing ring if overdue or selected */}
                    {(pin.isOverdue || isSelected) && (
                      <circle
                        r={isSelected ? 16 : 12}
                        fill="none"
                        stroke={pin.pinColor}
                        strokeWidth="1.5"
                        opacity="0.6"
                        strokeDasharray="3,3"
                      />
                    )}

                    {/* Pin body */}
                    <circle
                      r={isSelected ? 9 : 7}
                      fill={pin.pinColor}
                      stroke="#141419"
                      strokeWidth="2"
                      filter="url(#pin-glow)"
                    />

                    {/* Tiny Center dot */}
                    <circle r="2.5" fill="#141419" />
                  </g>
                );
              })}
            </svg>
          </div>

          <div style={{ marginTop: '0.75rem', fontSize: '0.72rem', color: '#8E8E9A', textAlign: 'center' }}>
            Tip: Click any district region to isolate its issues, or click an individual map pin to inspect complete details.
          </div>
        </div>

        {/* Selected Complaint Detail Inspector Slide-Card */}
        {activeComplaint && (
          <div
            className="card"
            style={{
              padding: '1.25rem',
              backgroundColor: '#1E1E26',
              border: '1px solid #2E2E3A',
              borderRadius: '16px',
              display: 'flex',
              flexDirection: 'column',
              gap: '1rem',
              boxShadow: '0 12px 32px rgba(0, 0, 0, 0.4)'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span className="id-chip">{activeComplaint.id}</span>
              <button
                onClick={() => setActiveComplaint(null)}
                className="btn btn-ghost"
                style={{ padding: '4px', color: '#8E8E9A' }}
              >
                <X size={16} />
              </button>
            </div>

            <div>
              <h4 style={{ margin: '0 0 6px 0', fontSize: '0.95rem', fontWeight: 600, color: '#FFFFFF', lineHeight: 1.3 }}>
                {activeComplaint.title}
              </h4>
              <p style={{ margin: 0, fontSize: '0.78rem', color: '#8E8E9A', lineHeight: 1.4 }}>
                {activeComplaint.description}
              </p>
            </div>

            {/* Evidence photo preview if present */}
            {(activeComplaint.beforeImage || activeComplaint.afterImage) && (
              <div style={{ borderRadius: '10px', overflow: 'hidden', border: '1px solid #2E2E3A' }}>
                <img
                  src={activeComplaint.afterImage || activeComplaint.beforeImage}
                  alt="Inspection Evidence"
                  style={{ width: '100%', height: '140px', objectFit: 'cover', display: 'block' }}
                />
                <div style={{
                  padding: '4px 8px',
                  backgroundColor: '#16161D',
                  fontSize: '0.6875rem',
                  color: activeComplaint.afterImage ? '#87B89A' : '#ECA1A6',
                  fontWeight: 600
                }}>
                  {activeComplaint.afterImage ? '✓ Resolution Verified Photo' : '⚠ Reported Photo Evidence'}
                </div>
              </div>
            )}

            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
              <StatusBadge status={activeComplaint.status} />
              <PriorityBadge priority={activeComplaint.priority} />
            </div>

            <div style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '0.5rem',
              padding: '0.75rem',
              backgroundColor: '#16161D',
              borderRadius: '10px',
              fontSize: '0.75rem'
            }}>
              <div>
                <span style={{ color: '#8E8E9A' }}>Sector: </span>
                <strong style={{ color: '#E4E4EB' }}>{activeComplaint.location?.area || 'Metro City'}</strong>
              </div>
              <div>
                <span style={{ color: '#8E8E9A' }}>Department: </span>
                <strong style={{ color: '#E4E4EB' }}>{activeComplaint.department || 'Unassigned'}</strong>
              </div>
              <div>
                <span style={{ color: '#8E8E9A' }}>Reported By: </span>
                <span style={{ color: '#C8C8D4' }}>{maskCitizenName(activeComplaint.citizenName)}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: '4px', borderTop: '1px solid #262633' }}>
                <span style={{ color: '#8E8E9A' }}>Community Endorsements:</span>
                <span style={{ fontWeight: 700, color: '#ECA1A6' }}>
                  {Array.isArray(activeComplaint.upvotes) ? activeComplaint.upvotes.length : 0} votes
                </span>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <button
                onClick={() => toggleUpvoteComplaint(activeComplaint.id)}
                className="btn btn-secondary btn-sm"
                style={{ flex: 1, justifyContent: 'center', gap: '4px' }}
              >
                <ThumbsUp size={13} color="#ECA1A6" />
                <span>Endorse</span>
              </button>
              <Link
                to={`/complaints/${activeComplaint.id}`}
                className="btn btn-primary btn-sm"
                style={{ flex: 1, justifyContent: 'center', textDecoration: 'none' }}
              >
                <span>Full Audit</span>
                <ArrowRight size={13} />
              </Link>
            </div>
          </div>
        )}
      </div>

      {/* Feature B: Locality Density Matrix Heatmap */}
      <div className="card" style={{ padding: '1.5rem', backgroundColor: '#1E1E26', border: '1px solid #2E2E3A', borderRadius: '16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem', flexWrap: 'wrap', gap: '0.5rem' }}>
          <div>
            <h3 style={{ margin: 0, fontSize: '1.05rem', fontWeight: 600, color: '#FFFFFF' }}>
              Locality Density & SLA Matrix
            </h3>
            <p style={{ margin: '2px 0 0 0', fontSize: '0.78rem', color: '#8E8E9A' }}>
              Hyperlocal issue distribution, active backlog ratios, and compliance by municipal sector.
            </p>
          </div>
          <span style={{ fontSize: '0.75rem', color: '#8E8E9A' }}>
            Refreshes automatically from incident logs
          </span>
        </div>

        <div className="table-responsive">
          <table className="table" style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid #2E2E3A', textAlign: 'left', color: '#8E8E9A', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                <th style={{ padding: '0.65rem 0.75rem' }}>Administrative Sector</th>
                <th style={{ padding: '0.65rem 0.75rem' }}>Total Filed</th>
                <th style={{ padding: '0.65rem 0.75rem' }}>Active Backlog</th>
                <th style={{ padding: '0.65rem 0.75rem' }}>Resolved</th>
                <th style={{ padding: '0.65rem 0.75rem' }}>Overdue SLAs</th>
                <th style={{ padding: '0.65rem 0.75rem' }}>Resolution Rate</th>
                <th style={{ padding: '0.65rem 0.75rem' }}>Density Rating</th>
                <th style={{ padding: '0.65rem 0.75rem', textAlign: 'right' }}>Action</th>
              </tr>
            </thead>
            <tbody>
              {localityDensity.map((row) => (
                <tr
                  key={row.area}
                  style={{
                    borderBottom: '1px solid #262633',
                    fontSize: '0.85rem',
                    backgroundColor: selectedSector === row.area ? 'rgba(236, 161, 166, 0.06)' : 'transparent'
                  }}
                >
                  <td style={{ padding: '0.75rem', fontWeight: 600, color: '#FFFFFF' }}>
                    {row.area}
                  </td>
                  <td style={{ padding: '0.75rem', color: '#C8C8D4' }}>{row.total}</td>
                  <td style={{ padding: '0.75rem', color: '#91A8C9', fontWeight: 600 }}>{row.active}</td>
                  <td style={{ padding: '0.75rem', color: '#87B89A', fontWeight: 600 }}>{row.resolved}</td>
                  <td style={{ padding: '0.75rem' }}>
                    {row.overdue > 0 ? (
                      <span style={{ color: '#ECA1A6', fontWeight: 700 }}>{row.overdue} overdue</span>
                    ) : (
                      <span style={{ color: '#8E8E9A' }}>0</span>
                    )}
                  </td>
                  <td style={{ padding: '0.75rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <div style={{ width: '60px', height: '6px', borderRadius: '3px', backgroundColor: '#2E2E3A', overflow: 'hidden' }}>
                        <div style={{ width: `${row.rate}%`, height: '100%', backgroundColor: '#87B89A' }} />
                      </div>
                      <span style={{ fontSize: '0.75rem', color: '#8E8E9A' }}>{row.rate}%</span>
                    </div>
                  </td>
                  <td style={{ padding: '0.75rem' }}>
                    <span style={{
                      display: 'inline-block',
                      padding: '2px 8px',
                      borderRadius: '999px',
                      fontSize: '0.7rem',
                      fontWeight: 600,
                      backgroundColor: `${row.densityColor}20`,
                      color: row.densityColor,
                      border: `1px solid ${row.densityColor}50`
                    }}>
                      {row.densityLevel}
                    </span>
                  </td>
                  <td style={{ padding: '0.75rem', textAlign: 'right' }}>
                    <button
                      onClick={() => setSelectedSector(selectedSector === row.area ? 'All' : row.area)}
                      className="btn btn-ghost btn-sm"
                      style={{ fontSize: '0.75rem', color: selectedSector === row.area ? '#ECA1A6' : '#8E8E9A' }}
                    >
                      {selectedSector === row.area ? 'Viewing' : 'Inspect'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default CityMap;
