// Storage Keys required by specification
export const STORAGE_KEYS = {
  CURRENT_USER: 'civicpulse_current_user',
  AUTH_MIGRATION: 'civicpulse_auth_migration_v1',
  REGISTERED_USERS: 'civicpulse_registered_users',
  COMPLAINTS: 'civicpulse_complaints',
  NOTIFICATIONS: 'civicpulse_notifications',
  PREFERENCES: 'civicpulse_preferences',
  SETTINGS: 'civicpulse_settings',
  FEEDBACK: 'civicpulse_feedback',
  UPVOTES: 'civicpulse_upvotes',
  SAVED_FILTERS: 'civicpulse_saved_filters',
  REACT_ROADMAP_PROGRESS: 'civicpulse_react_roadmap_progress'
};

// Application Demo Users
export const DEMO_USERS = [
  {
    id: "USR-101",
    name: "Citizen User",
    email: "citizen@civicpulse.org",
    role: "citizen",
    department: null,
    avatarInitial: "C",
    phone: "+1 (555) 019-2831",
    joinedDate: "2026-01-15T08:00:00.000Z"
  },
  {
    id: "USR-201",
    name: "Municipal Administrator",
    email: "admin@civicpulse.org",
    role: "admin",
    department: "City Governance",
    avatarInitial: "A",
    phone: "+1 (555) 019-4820",
    joinedDate: "2025-06-01T08:00:00.000Z"
  }
];

// Issue Categories mapped to default municipal department
export const CATEGORY_DEPARTMENT_MAP = {
  "Road Damage": "Public Works",
  "Garbage & Sanitation": "Sanitation",
  "Streetlight Failures": "Electrical Department",
  "Water Leakage": "Water Supply",
  "Sewage & Drainage": "Drainage Department",
  "Public Infrastructure": "Public Works"
};

export const ISSUE_CATEGORIES = Object.keys(CATEGORY_DEPARTMENT_MAP);
export const CATEGORIES = ISSUE_CATEGORIES;

export const DEPARTMENTS = [
  "Public Works",
  "Sanitation",
  "Electrical Department",
  "Water Supply",
  "Drainage Department"
];

export const DEPARTMENT_STAFF_MEMBERS = {
  "Public Works": [
    "Eng. Ashish Bhatt (Lead Engineer)",
    "Officer Sanchi Bansal (Road Inspector)",
    "Crew Leader Manan Khandelwal"
  ],
  "Sanitation": [
    "Supervisor Rakesh Verma",
    "Inspector Meera Sen",
    "Unit Leader Sunil Das"
  ],
  "Electrical Department": [
    "Chief Tech Deepak Nair",
    "Field Lineman Suresh Goel",
    "Tech Pooja Deshmukh"
  ],
  "Water Supply": [
    "Hydrologist Dr. Alok Bose",
    "Valve Operator Ramesh Kumar",
    "Tech Sandhya Patel"
  ],
  "Drainage Department": [
    "Drainage Inspector K. Prasad",
    "Maintenance Supervisor Arvind Gill"
  ]
};

export const PRIORITIES = ["Low", "Medium", "High", "Urgent"];

export const CITY_AREAS = [
  "Sector 4 - Central Core",
  "Sector 12 - Civic Center",
  "Sector 18 - Commercial Hub",
  "Sector 24 - Green Valley",
  "Sector 31 - Lakeview Colony",
  "Sector 45 - Industrial Park"
];

export const CITY_AREA_COORDINATES = {
  "Sector 4 - Central Core": { x: 260, y: 150 },
  "Sector 12 - Civic Center": { x: 440, y: 130 },
  "Sector 18 - Commercial Hub": { x: 600, y: 210 },
  "Sector 24 - Green Valley": { x: 190, y: 310 },
  "Sector 31 - Lakeview Colony": { x: 380, y: 350 },
  "Sector 45 - Industrial Park": { x: 570, y: 330 }
};

export const SAMPLE_ANNOUNCEMENTS = [
  {
    id: "ANN-01",
    title: "Monsoon Drainage Readiness Drive",
    message: "Pre-monsoon desilting operations are underway in Sector 12 and 18. Expect temporary maintenance crews.",
    date: "2026-10-12T09:00:00.000Z",
    type: "info"
  },
  {
    id: "ANN-02",
    title: "Streetlight LED Transition",
    message: "Electrical Department is replacing conventional sodium lights with smart LEDs across Sector 4.",
    date: "2026-10-10T08:30:00.000Z",
    type: "maintenance"
  },
  {
    id: "ANN-03",
    title: "Scheduled Water Line Maintenance",
    message: "Sector 31 will experience reduced pressure between 14:00 and 17:00 on Thursday due to booster repair.",
    date: "2026-10-09T11:00:00.000Z",
    type: "advisory"
  }
];

export const MILESTONES = [
  {
    id: "first_report",
    title: "First Voice",
    description: "Submitted your first municipal complaint",
    icon: "Megaphone",
    threshold: 1,
    type: "reports"
  },
  {
    id: "active_citizen",
    title: "Civic Guardian",
    description: "Submitted 3 or more civic reports",
    icon: "Shield",
    threshold: 3,
    type: "reports"
  },
  {
    id: "community_supporter",
    title: "Community Ally",
    description: "Upvoted and supported 2 or more public issues",
    icon: "Heart",
    threshold: 2,
    type: "upvotes"
  },
  {
    id: "resolved_champion",
    title: "Resolution Champion",
    description: "Had at least one grievance verified and resolved",
    icon: "CheckCircle",
    threshold: 1,
    type: "resolved"
  }
];
