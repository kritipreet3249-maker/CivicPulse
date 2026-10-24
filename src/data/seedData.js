import { STORAGE_KEYS, DEMO_USERS, CITY_AREA_COORDINATES } from '../constants/appConstants';
import { getStoredData, setStoredData, clearAllCivicPulseData } from '../utils/storage';

const createPhotoPlaceholder = (title, statusTag = 'Evidence', accent = '#87B89A') =>
  `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400" viewBox="0 0 600 400"><rect width="100%" height="100%" fill="%231E1E26"/><rect x="16" y="16" width="568" height="368" rx="12" fill="%23141419" stroke="${encodeURIComponent(accent)}" stroke-width="2" stroke-dasharray="6,4"/><circle cx="300" cy="180" r="48" fill="%232E2E3A"/><text x="300" y="195" font-family="sans-serif" font-size="36" text-anchor="middle" fill="${encodeURIComponent(accent)}">📸</text><text x="300" y="270" font-family="sans-serif" font-size="17" font-weight="600" text-anchor="middle" fill="%23E4E4EB">${encodeURIComponent(title)}</text><text x="300" y="300" font-family="sans-serif" font-size="13" text-anchor="middle" fill="${encodeURIComponent(accent)}">${encodeURIComponent(statusTag)}</text></svg>`;

export const INITIAL_COMPLAINTS = [
  {
    id: "CMP-2026-0001",
    title: "Large Pothole on Sector 12 Arterial Road",
    description: "A damaged section of asphalt road spanning roughly 1.5 meters has created severe vehicular hazards near the civic center junction.",
    category: "Road Damage",
    priority: "High",
    status: "In Progress",
    location: {
      address: "Crossway 4, near Civic Center Gate 2",
      area: "Sector 12 - Civic Center",
      city: "Metro City",
      coordinates: CITY_AREA_COORDINATES["Sector 12 - Civic Center"]
    },
    citizenId: "USR-101",
    citizenName: "Citizen User",
    citizenPhone: "+91 98765 43210",
    citizenEmail: "citizen@example.com",
    department: "Public Works",
    assignedTo: "Eng. Vikram Rao (Lead Engineer)",
    createdAt: "2026-10-09T08:30:00.000Z",
    updatedAt: "2026-10-11T14:15:00.000Z",
    dueDate: "2026-10-16T18:00:00.000Z",
    resolutionNote: "",
    upvotes: ["USR-101", "USR-102", "USR-104", "USR-105"],
    beforeImage: createPhotoPlaceholder("Sector 12 Road Surface Rupture", "Reported Condition", "#ECA1A6"),
    afterImage: null,
    timeline: [
      {
        id: "EVT-001",
        status: "Submitted",
        message: "Complaint submitted successfully by citizen.",
        updatedBy: "Citizen User",
        timestamp: "2026-10-09T08:30:00.000Z"
      },
      {
        id: "EVT-002",
        status: "Under Review",
        message: "Grievance verified and transferred to Public Works road maintenance unit.",
        updatedBy: "Municipal Administrator",
        timestamp: "2026-10-10T10:00:00.000Z"
      },
      {
        id: "EVT-003",
        status: "In Progress",
        message: "Asphalt patch crew dispatched under supervision of Eng. Vikram Rao.",
        updatedBy: "Municipal Administrator",
        timestamp: "2026-10-11T14:15:00.000Z"
      }
    ]
  },
  {
    id: "CMP-2026-0002",
    title: "Garbage Overflow at Community Park Bins",
    description: "Two primary secondary-collection trash bins have been overflowing for 48 hours, scattering debris across pedestrian walkways.",
    category: "Garbage & Sanitation",
    priority: "Medium",
    status: "Resolved",
    location: {
      address: "Greenway Park East Entrance, Sector 4",
      area: "Sector 4 - Central Core",
      city: "Metro City",
      coordinates: CITY_AREA_COORDINATES["Sector 4 - Central Core"]
    },
    citizenId: "USR-101",
    citizenName: "Citizen User",
    citizenPhone: "+91 98765 43210",
    citizenEmail: "citizen@example.com",
    department: "Sanitation",
    assignedTo: "Supervisor Rakesh Verma",
    createdAt: "2026-10-06T09:15:00.000Z",
    updatedAt: "2026-10-08T16:00:00.000Z",
    dueDate: "2026-10-10T18:00:00.000Z",
    resolutionNote: "Waste collection compactor deployed. Area cleared and disinfected with lime powder. Additional daily collection cycle scheduled.",
    upvotes: ["USR-101", "USR-103", "USR-106"],
    beforeImage: createPhotoPlaceholder("Park Bin Overflow Before Cleanup", "Before Intervention", "#ECA1A6"),
    afterImage: createPhotoPlaceholder("Sanitized Bin Bay After Waste Removal", "Resolution Proof", "#87B89A"),
    timeline: [
      {
        id: "EVT-101",
        status: "Submitted",
        message: "Sanitation grievance registered.",
        updatedBy: "Citizen User",
        timestamp: "2026-10-06T09:15:00.000Z"
      },
      {
        id: "EVT-102",
        status: "Under Review",
        message: "Assigned to Sector 4 Sanitation Squad.",
        updatedBy: "Municipal Administrator",
        timestamp: "2026-10-07T08:00:00.000Z"
      },
      {
        id: "EVT-103",
        status: "In Progress",
        message: "Sanitation truck and 4 sweepers deployed on-site.",
        updatedBy: "Municipal Administrator",
        timestamp: "2026-10-07T14:00:00.000Z"
      },
      {
        id: "EVT-104",
        status: "Resolved",
        message: "Sanitation work concluded satisfactorily.",
        updatedBy: "Supervisor Rakesh Verma",
        timestamp: "2026-10-08T16:00:00.000Z"
      }
    ]
  },
  {
    id: "CMP-2026-0003",
    title: "Broken Streetlight Array on Alley 9",
    description: "Three consecutive poles (P-104 through P-106) are completely blacked out, compromising security for evening commuters.",
    category: "Streetlight Failures",
    priority: "Medium",
    status: "Under Review",
    location: {
      address: "Alley 9 between Blocks B & C",
      area: "Sector 18 - Commercial Hub",
      city: "Metro City",
      coordinates: CITY_AREA_COORDINATES["Sector 18 - Commercial Hub"]
    },
    citizenId: "USR-101",
    citizenName: "Citizen User",
    citizenPhone: "+91 98765 43210",
    citizenEmail: "citizen@example.com",
    department: "Electrical Department",
    assignedTo: null,
    createdAt: "2026-10-12T11:45:00.000Z",
    updatedAt: "2026-10-12T16:20:00.000Z",
    dueDate: "2026-10-18T18:00:00.000Z",
    resolutionNote: "",
    upvotes: ["USR-102", "USR-103"],
    beforeImage: createPhotoPlaceholder("Dark Corridor Alley 9 Poles", "Reported Condition", "#D8B77A"),
    afterImage: null,
    timeline: [
      {
        id: "EVT-201",
        status: "Submitted",
        message: "Complaint logged for broken streetlights.",
        updatedBy: "Citizen User",
        timestamp: "2026-10-12T11:45:00.000Z"
      },
      {
        id: "EVT-202",
        status: "Under Review",
        message: "Electrical substation inspection team assigned.",
        updatedBy: "Municipal Administrator",
        timestamp: "2026-10-12T16:20:00.000Z"
      }
    ]
  },
  {
    id: "CMP-2026-0004",
    title: "Main Line Drinking Water Leakage",
    description: "High-pressure clean water supply valve leaking continuously onto public pavement, creating puddle and water wastage.",
    category: "Water Leakage",
    priority: "Urgent",
    status: "Submitted",
    location: {
      address: "Near Water Tank 3, Lakeview Ring",
      area: "Sector 31 - Lakeview Colony",
      city: "Metro City",
      coordinates: CITY_AREA_COORDINATES["Sector 31 - Lakeview Colony"]
    },
    citizenId: "USR-101",
    citizenName: "Citizen User",
    citizenPhone: "+91 98765 43210",
    citizenEmail: "citizen@example.com",
    department: "Water Supply",
    assignedTo: null,
    createdAt: "2026-10-13T07:15:00.000Z",
    updatedAt: "2026-10-13T07:15:00.000Z",
    dueDate: "2026-10-15T12:00:00.000Z",
    resolutionNote: "",
    upvotes: ["USR-101", "USR-104", "USR-105", "USR-106", "USR-107"],
    beforeImage: createPhotoPlaceholder("Pressurized Pipeline Leakage Pool", "Urgent Leakage", "#ECA1A6"),
    afterImage: null,
    timeline: [
      {
        id: "EVT-301",
        status: "Submitted",
        message: "Urgent water pipe leak grievance recorded.",
        updatedBy: "Citizen User",
        timestamp: "2026-10-13T07:15:00.000Z"
      }
    ]
  },
  {
    id: "CMP-2026-0005",
    title: "Collapsed Concrete Manhole Cover",
    description: "Heavy truck crushed an old stormwater cover leaving a 2-foot hole in the active pedestrian footpath.",
    category: "Sewage & Drainage",
    priority: "Urgent",
    status: "In Progress",
    location: {
      address: "Corner of Market Road and Lane 4",
      area: "Sector 12 - Civic Center",
      city: "Metro City",
      coordinates: CITY_AREA_COORDINATES["Sector 12 - Civic Center"]
    },
    citizenId: "USR-102",
    citizenName: "Aarav Sharma",
    citizenPhone: "+91 99887 76655",
    citizenEmail: "aarav.sharma@example.com",
    department: "Drainage Department",
    assignedTo: "Drainage Inspector K. Prasad",
    createdAt: "2026-10-07T14:20:00.000Z",
    updatedAt: "2026-10-09T09:00:00.000Z",
    dueDate: "2026-10-10T18:00:00.000Z", // Past due (Overdue)
    resolutionNote: "",
    upvotes: ["USR-102", "USR-103", "USR-105"],
    beforeImage: createPhotoPlaceholder("Exposed Footpath Manhole Void", "Critical Safety Risk", "#ECA1A6"),
    afterImage: null,
    timeline: [
      {
        id: "EVT-401",
        status: "Submitted",
        message: "Drainage emergency report submitted.",
        updatedBy: "Aarav Sharma",
        timestamp: "2026-10-07T14:20:00.000Z"
      },
      {
        id: "EVT-402",
        status: "Under Review",
        message: "Priority escalated due to pedestrian hazard.",
        updatedBy: "Municipal Administrator",
        timestamp: "2026-10-07T15:00:00.000Z"
      },
      {
        id: "EVT-403",
        status: "In Progress",
        message: "Barricades erected. Replacement reinforced concrete slab ordered.",
        updatedBy: "Drainage Inspector K. Prasad",
        timestamp: "2026-10-09T09:00:00.000Z"
      }
    ]
  },
  {
    id: "CMP-2026-0006",
    title: "Vandalized Public Bus Shelter Glass",
    description: "Shattered side-pane glass at municipal transit stop #14. Needs clearing and polycarbonate reinstallation.",
    category: "Public Infrastructure",
    priority: "Low",
    status: "Submitted",
    location: {
      address: "Bus Stop 14, Main Avenue",
      area: "Sector 24 - Green Valley",
      city: "Metro City",
      coordinates: CITY_AREA_COORDINATES["Sector 24 - Green Valley"]
    },
    citizenId: "USR-103",
    citizenName: "Neha Gupta",
    citizenPhone: "+91 97654 32109",
    citizenEmail: "neha.gupta@example.com",
    department: "Public Works",
    assignedTo: null,
    createdAt: "2026-10-11T16:40:00.000Z",
    updatedAt: "2026-10-11T16:40:00.000Z",
    dueDate: "2026-10-25T18:00:00.000Z",
    resolutionNote: "",
    upvotes: ["USR-103"],
    beforeImage: createPhotoPlaceholder("Shattered Transit Shelter Side Glass", "Vandalism Damage", "#91A8C9"),
    afterImage: null,
    timeline: [
      {
        id: "EVT-501",
        status: "Submitted",
        message: "Transit infrastructure grievance reported.",
        updatedBy: "Neha Gupta",
        timestamp: "2026-10-11T16:40:00.000Z"
      }
    ]
  }
];

export const SCENARIO_BACKLOG_SURGE = [
  ...INITIAL_COMPLAINTS,
  {
    id: "CMP-2026-0007",
    title: "Severe Drainage Blockage and Sewage Backflow",
    description: "Raw sewage rising in street gutters across residential Block D after heavy rainfall.",
    category: "Sewage & Drainage",
    priority: "Urgent",
    status: "In Progress",
    location: {
      address: "Lane 6, Block D",
      area: "Sector 45 - Industrial Park",
      city: "Metro City",
      coordinates: CITY_AREA_COORDINATES["Sector 45 - Industrial Park"]
    },
    citizenId: "USR-104",
    citizenName: "Kunal Mehra",
    citizenPhone: "+91 91234 56789",
    citizenEmail: "kunal@example.com",
    department: "Drainage Department",
    assignedTo: "Drainage Inspector K. Prasad",
    createdAt: "2026-10-05T10:00:00.000Z",
    updatedAt: "2026-10-06T12:00:00.000Z",
    dueDate: "2026-10-08T18:00:00.000Z",
    resolutionNote: "",
    upvotes: ["USR-101", "USR-102", "USR-104"],
    beforeImage: createPhotoPlaceholder("Sewage Gutter Backflow", "Hazardous Overflow", "#ECA1A6"),
    afterImage: null,
    timeline: [
      { id: "EVT-701", status: "Submitted", message: "Emergency reported", updatedBy: "Kunal Mehra", timestamp: "2026-10-05T10:00:00.000Z" },
      { id: "EVT-702", status: "In Progress", message: "Suction tanker requested", updatedBy: "Municipal Admin", timestamp: "2026-10-06T12:00:00.000Z" }
    ]
  },
  {
    id: "CMP-2026-0008",
    title: "Sinkhole Formation near Primary School Gate",
    description: "Cavity forming on roadway directly outside Greenfield Convent School.",
    category: "Road Damage",
    priority: "Urgent",
    status: "Under Review",
    location: {
      address: "Ring Road School Gate 1",
      area: "Sector 4 - Central Core",
      city: "Metro City",
      coordinates: CITY_AREA_COORDINATES["Sector 4 - Central Core"]
    },
    citizenId: "USR-101",
    citizenName: "Citizen User",
    citizenPhone: "+91 98765 43210",
    citizenEmail: "citizen@example.com",
    department: "Public Works",
    assignedTo: null,
    createdAt: "2026-10-07T08:00:00.000Z",
    updatedAt: "2026-10-08T09:00:00.000Z",
    dueDate: "2026-10-10T12:00:00.000Z",
    resolutionNote: "",
    upvotes: ["USR-101", "USR-102", "USR-103", "USR-104", "USR-105", "USR-106"],
    beforeImage: createPhotoPlaceholder("Subsidence Hole Near School", "Structural Sinkhole", "#ECA1A6"),
    afterImage: null,
    timeline: [
      { id: "EVT-801", status: "Submitted", message: "Sinkhole hazard logged", updatedBy: "Citizen User", timestamp: "2026-10-07T08:00:00.000Z" }
    ]
  }
];

export const SCENARIO_RESOLUTION_SHOWCASE = [
  ...INITIAL_COMPLAINTS.map(c => {
    if (c.id === "CMP-2026-0001") {
      return {
        ...c,
        status: "Resolved",
        resolutionNote: "Bitumen hot-mix cold milling completed. Road leveled and reinforced with thermoplastic lane markings.",
        afterImage: createPhotoPlaceholder("Sector 12 Resurfaced Roadway", "Repaired & Leveled Asphalt", "#87B89A"),
        timeline: [
          ...c.timeline,
          {
            id: "EVT-004",
            status: "Resolved",
            message: "Road patch operation finished and inspected.",
            updatedBy: "Eng. Vikram Rao",
            timestamp: "2026-10-12T17:00:00.000Z"
          }
        ]
      };
    }
    if (c.id === "CMP-2026-0003") {
      return {
        ...c,
        status: "Resolved",
        resolutionNote: "Replaced 3 faulty sodium vapor fixtures with 80W energy-efficient LED luminaires and refreshed pole wiring.",
        afterImage: createPhotoPlaceholder("Alley 9 Bright LED Illumination", "Restored Night Lighting", "#87B89A"),
        timeline: [
          ...c.timeline,
          {
            id: "EVT-203",
            status: "Resolved",
            message: "Streetlight array restored and luminaire circuit tested.",
            updatedBy: "Lineman Suresh Goel",
            timestamp: "2026-10-13T18:00:00.000Z"
          }
        ]
      };
    }
    return c;
  })
];

export const DEMO_SCENARIOS = {
  STANDARD: {
    id: 'STANDARD',
    name: 'Standard Baseline',
    description: 'Balanced mix of pending, in-progress, and resolved complaints across 6 sectors.',
    data: INITIAL_COMPLAINTS
  },
  BACKLOG_SURGE: {
    id: 'BACKLOG_SURGE',
    name: 'Emergency Backlog Surge',
    description: 'Critical flood & sinkhole grievances exceeding SLAs. Triggers workload rebalancing alert.',
    data: SCENARIO_BACKLOG_SURGE
  },
  RESOLUTION_SHOWCASE: {
    id: 'RESOLUTION_SHOWCASE',
    name: 'Resolution Showcase',
    description: 'High completion rate with full Before & After municipal photo evidence proof.',
    data: SCENARIO_RESOLUTION_SHOWCASE
  }
};


export const INITIAL_NOTIFICATIONS = [
  {
    id: "NTF-001",
    recipientId: "USR-101",
    complaintId: "CMP-2026-0001",
    type: "status_update",
    title: "Status Update: In Progress",
    message: "Your complaint 'CMP-2026-0001' is now In Progress by Public Works.",
    createdAt: "2026-10-11T14:15:00.000Z",
    read: false
  },
  {
    id: "NTF-002",
    recipientId: "USR-101",
    complaintId: "CMP-2026-0002",
    type: "resolved",
    title: "Issue Resolved",
    message: "Complaint 'CMP-2026-0002' (Garbage Overflow) has been marked as Resolved.",
    createdAt: "2026-10-08T16:00:00.000Z",
    read: true
  },
  {
    id: "NTF-003",
    recipientId: "USR-101",
    complaintId: "CMP-2026-0003",
    type: "under_review",
    title: "Assigned for Review",
    message: "Complaint 'CMP-2026-0003' is Under Review by Electrical Department.",
    createdAt: "2026-10-12T16:20:00.000Z",
    read: false
  }
];

export const INITIAL_PREFERENCES = {
  emailAlerts: true,
  smsAlerts: false,
  compactView: false,
  autoRefresh: true,
  reducedMotion: false
};

export const INITIAL_SETTINGS = {
  demoMode: true,
  activeScenario: 'STANDARD',
  systemName: "CivicPulse Municipal Management",
  version: "2.0.0",
  lastResetAt: new Date().toISOString()
};

/**
 * Initialize seed data only when localStorage keys are absent
 */
export const initializeSeedData = () => {
  if (!getStoredData(STORAGE_KEYS.COMPLAINTS)) {
    setStoredData(STORAGE_KEYS.COMPLAINTS, INITIAL_COMPLAINTS);
  }

  if (!getStoredData(STORAGE_KEYS.NOTIFICATIONS)) {
    setStoredData(STORAGE_KEYS.NOTIFICATIONS, INITIAL_NOTIFICATIONS);
  }

  if (!getStoredData(STORAGE_KEYS.PREFERENCES)) {
    setStoredData(STORAGE_KEYS.PREFERENCES, INITIAL_PREFERENCES);
  }

  if (!getStoredData(STORAGE_KEYS.SETTINGS)) {
    setStoredData(STORAGE_KEYS.SETTINGS, INITIAL_SETTINGS);
  }

  // If no user is logged in, default to Citizen User for immediate out-of-the-box demo usability
  if (!getStoredData(STORAGE_KEYS.CURRENT_USER)) {
    setStoredData(STORAGE_KEYS.CURRENT_USER, DEMO_USERS[0]);
  }
};

/**
 * Switch scenario datasets in-place
 */
export const switchScenario = (scenarioKey) => {
  const scenario = DEMO_SCENARIOS[scenarioKey] || DEMO_SCENARIOS.STANDARD;
  setStoredData(STORAGE_KEYS.COMPLAINTS, scenario.data);
  const settings = getStoredData(STORAGE_KEYS.SETTINGS, INITIAL_SETTINGS);
  setStoredData(STORAGE_KEYS.SETTINGS, {
    ...settings,
    activeScenario: scenario.id
  });
  return scenario.data;
};

/**
 * Reset Demo Data restores initial clean seed data
 */
export const resetDemoData = () => {
  clearAllCivicPulseData();
  setStoredData(STORAGE_KEYS.COMPLAINTS, INITIAL_COMPLAINTS);
  setStoredData(STORAGE_KEYS.NOTIFICATIONS, INITIAL_NOTIFICATIONS);
  setStoredData(STORAGE_KEYS.PREFERENCES, INITIAL_PREFERENCES);
  setStoredData(STORAGE_KEYS.SETTINGS, {
    ...INITIAL_SETTINGS,
    activeScenario: 'STANDARD',
    lastResetAt: new Date().toISOString()
  });
  setStoredData(STORAGE_KEYS.CURRENT_USER, DEMO_USERS[0]);
  return true;
};
