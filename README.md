# CivicPulse — Professional Citizen Grievance & Municipal Complaint Management Platform

CivicPulse is a centralized, digital civic grievance reporting, complaint tracking, and municipal issue management web application. Designed with a restrained, slate monochrome enterprise aesthetic, CivicPulse provides dedicated workspaces for **Citizens** and **Municipal Administrators**.

The platform is designed as an architectural front-end application that runs completely in the browser using React, Vite, and browser `localStorage` for complete persistence, without requiring any remote backend server, database, or external cloud API.

---

## 1. Feature Highlights

### Citizen Experience
- **Interactive Citizen Dashboard**: Personalized welcome greeting, live statistics (Total, Pending, In Progress, Resolved), resolution rate progress bar, quick notices, and recent submissions.
- **Structured Grievance Submission**: Multi-section filing form with character counts, validation, location inputs, priority ranking, and safe in-browser image attachment previews.
- **Auto-Department Classification**: Issues automatically mapped to municipal agencies (e.g., Road Damage → Public Works, Streetlight Failures → Electrical Department).
- **Searchable Grievance Dossier**: Full client-side search across ID, title, address, multi-filter by status, category, date, and sorting options.
- **Chronological Audit Trail**: Vertical event timeline tracking submission, administrative reviews, field team dispatch, and documented resolutions.
- **Citizen Permissions**: Edit or withdraw grievances while they remain in `Submitted` status.

### Municipal Administrator Experience
- **Executive Governance Overview**: 5 municipal KPI metrics (Total Issued, Awaiting Review, In Progress, Resolved, Overdue SLA).
- **Lightweight CSS-based Visualizations**: Category distribution, departmental workload distribution, and severity breakdown without third-party chart dependencies.
- **Triage & Operations Queue**: Review unassigned or urgent complaints with instant triage navigation.
- **Administrative Inspection & Reassignment**: Reassign municipal departments, dispatch field officers/crew leaders, and enforce controlled status progression.
- **Strict Resolution Policy**: Mandatory documentation note enforced before marking an issue as `Resolved`; mandatory justification note enforced for `Rejected`.

### Notification & Account Systems
- **In-App Notification Center**: Notification bell in global navigation with unread count badge, real-time simulated alert dispatch, mark-as-read, and deep links to complaint records.
- **Language Context API**: English, Hindi, and Punjabi selection persisted in browser `localStorage`, with translations for shared navigation and core citizen workflows.
- **1-Click Persona Switcher**: Instant switcher between Citizen (`USR-101`) and Municipal Administrator (`USR-201`).
- **Profile & Storage Controls**: Update user display details, toggle alert preferences, inspect storage diagnostics, and execute confirmation-backed "Reset Demo Data".

---

## 2. Technology Stack

- **Framework**: React.js 19 with Vite 8
- **Language**: JavaScript (ES Modules, JSX)
- **Routing**: React Router DOM v6/v7 (`BrowserRouter`, `Routes`, `Route`, `Navigate`)
- **Icons**: `lucide-react`
- **Persistence**: Native Web `localStorage` with error handling & default fallbacks
- **Styling**: Pure CSS3 with custom variables (`variables.css`), responsive Flexbox & CSS Grid, Poppins typography
- **Tooling**: Vite build system, Oxlint

---

## 3. Installation & Run Instructions

Ensure Node.js (v18+) and npm are installed.

```bash
# 1. Install dependencies
npm install

# 2. Start local development server
npm run dev

# 3. Build for production
npm run build
```

The application will be accessible at `http://localhost:5173/` (or the port specified by Vite).

---

## 4. Demo Accounts & Personas

The platform includes 2 preconfigured demonstration accounts accessible instantly from the Sign-In page (`/login`) or through the navigation profile dropdown:

| Persona | User ID | Email | Role | Scope |
| :--- | :--- | :--- | :--- | :--- |
| **Citizen User** | `USR-101` | `citizen@civicpulse.org` | `citizen` | Personal complaints only |
| **Municipal Administrator** | `USR-201` | `admin@civicpulse.org` | `admin` | City-wide grievance triage & all agencies |

---

## 5. LocalStorage Architecture & Keys

All persistence is managed through the safe data access layer (`src/utils/storage.js`).

The selected interface language is stored separately under `civicpulse_language` and is managed by `src/context/LanguageContext.jsx`.

| Storage Key | Type | Description |
| :--- | :--- | :--- |
| `civicpulse_current_user` | `Object` | Active session persona (id, name, email, and role). |
| `civicpulse_complaints` | `Array<Object>` | Complete dataset of all municipal complaints and timeline logs. |
| `civicpulse_notifications` | `Array<Object>` | Simulated in-app notifications with user scoping and read status. |
| `civicpulse_preferences` | `Object` | User interface and alert preferences. |
| `civicpulse_settings` | `Object` | System diagnostics and version metadata. |
| `civicpulse_feedback` | `Array<Object>` | Feedback messages submitted through the Contact & Support form. |

### Data Reset Instructions
To restore the platform to its clean initial demonstration seed state:
1. Navigate to **Profile** (`/profile`) or **Admin Settings** (`/admin/settings`).
2. Click **Reset Demo Data**.
3. Confirm the modal dialog. The application will wipe modified keys, restore the seed dataset, and reload.

---

## 6. Complaint Lifecycle & State Machine

Every complaint follows a structured municipal lifecycle:

```
[Submitted] ───────────────► [Under Review] ───────────────► [In Progress] ───────────────► [Resolved]
     │                             │                              │
     ▼                             ▼                              ▼
 [Rejected / Withdrawn]        [Rejected]                     [Rejected]
```

- **Submitted**: Citizen reports issue; queued for review. Citizen can edit or withdraw.
- **Under Review**: Administrator verifies complaint and assigns department.
- **In Progress**: An administrator assigns field crew; repairs are initiated.
- **Resolved**: Work verified complete. **Requires mandatory resolution note.**
- **Rejected**: Invalid/duplicate/out-of-jurisdiction issue. **Requires mandatory explanatory note.**

Each transition automatically appends a timestamped timeline event and dispatches a notification to the affected citizen.

---

## 7. Folder Structure

```
src/
├── components/
│   ├── common/             # Reusable UI primitives
│   │   ├── ConfirmDialog.jsx
│   │   ├── EmptyState.jsx
│   │   ├── Pagination.jsx
│   │   ├── PriorityBadge.jsx
│   │   ├── StatCard.jsx
│   │   ├── StatusBadge.jsx
│   │   └── Toast.jsx
│   └── layout/             # Shared layout shell
│       ├── AppLayout.jsx
│       ├── Footer.jsx
│       ├── Navbar.jsx
│       └── Sidebar.jsx
├── constants/
│   ├── appConstants.js     # Demo users, departments, categories, SLA rules
│   └── complaintStatuses.js# Status tokens, colors, transitions
├── context/
│   ├── AuthContext.jsx     # Persona session management
│   ├── ComplaintContext.jsx# Grievance lifecycle & state machine
│   └── NotificationContext.jsx # In-app notification center
├── data/
│   └── seedData.js         # Realistic initial complaints & seed initializer
├── pages/
│   ├── public/             # Landing, Demo Login, Contact, 404, 403
│   │   ├── AccessDenied.jsx
│   │   ├── Contact.jsx
│   │   ├── LandingPage.jsx
│   │   ├── Login.jsx
│   │   └── NotFound.jsx
│   ├── citizen/            # Citizen workspace
│   │   ├── CitizenDashboard.jsx
│   │   ├── ComplaintDetail.jsx
│   │   ├── MyComplaints.jsx
│   │   ├── Profile.jsx
│   │   └── ReportIssue.jsx
│   ├── admin/              # Municipal Administrator workspace
│   │   ├── AdminComplaintDetail.jsx
│   │   ├── AdminComplaints.jsx
│   │   ├── AdminDashboard.jsx
│   │   └── AdminSettings.jsx
├── routes/
│   ├── AppRoutes.jsx       # Route registry
│   └── ProtectedRoute.jsx  # Role-guarding wrapper
├── styles/
│   └── variables.css       # Slate monochrome design tokens
├── utils/
│   ├── complaintUtils.js   # ID generation, calculations, filtering
│   ├── dateUtils.js        # Formatting & SLA overdue detection
│   └── storage.js          # Safe localStorage access layer
├── App.jsx                 # Provider wrappers & app entry
├── index.css               # Global styles & responsive rules
└── main.jsx                # DOM mounting & BrowserRouter
```

---

## 8. Manual Verification Checklist

- [x] **Authentication & Switcher**: Switching between Citizen and Admin updates routes, navigation links, and permissions immediately.
- [x] **Citizen Reporting**: Submitting a grievance validates required fields, auto-assigns the department, generates a unique `CMP-2026-XXXX` ID, creates an initial timeline log, and records an in-app notification.
- [x] **Complaint Tracking**: My Complaints displays only the logged-in citizen's complaints, supports instant search, status filtering, category filtering, and sorting.
- [x] **Audit Timelines**: Grievance details display a visual progress bar and vertical chronological timeline of all recorded actions and notes.
- [x] **Admin Triage**: Administrators can view all city-wide records, reassign departments, dispatch staff, and transition statuses with required notes.
- [x] **Notifications**: Bell indicator updates unread count dynamically and displays alert history with links to complaints.
- [x] **Data Persistence**: Browser refresh maintains all state and sessions.
- [x] **Data Reset**: Reset action cleanly restores default seed data.
- [x] **Responsiveness**: Layout adapts cleanly from mobile viewports (320px–768px) to desktop viewports (1024px+).

---

## 9. Known & Security Limitations

- **Client-Side Simulation**: Because CivicPulse has no remote backend or database, authentication is a simulated demonstration. Client-side role checks cannot be cryptographically secured against browser Developer Tools inspection or direct localStorage manipulation.
- **In-Memory Image Previews**: Photographic attachments use browser `FileReader` data URLs capped at 1.5MB to respect local storage capacity. In a production setting with a backend, images would be uploaded to cloud object storage (e.g., S3/GCS).
- **Simulated Notifications**: Notifications are in-app UI records and do not send real emails or SMS messages.
