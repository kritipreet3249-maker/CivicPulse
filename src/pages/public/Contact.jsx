import React, { useState } from 'react';
import {
  HelpCircle,
  Send,
  Building,
  Phone,
  Mail,
  Clock,
  ChevronDown,
  ChevronUp,
  CheckCircle2
} from 'lucide-react';
import { STORAGE_KEYS } from '../../constants/appConstants';
import { getStoredData, setStoredData } from '../../utils/storage';
import StatusBadge from '../../components/common/StatusBadge';
import { STATUSES } from '../../constants/complaintStatuses';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    category: 'General Feedback',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);

  const faqs = [
    {
      q: "How do I submit a new civic complaint?",
      a: "Navigate to 'Report Issue' after logging into the citizen portal. Choose a problem category (e.g., Road Damage, Sanitation, Streetlight), enter the exact street address and sector, provide an objective description of the damage, and attach an optional photo preview. You will receive an immediate complaint ID (CMP-2026-XXXX)."
    },
    {
      q: "What do the different complaint statuses indicate?",
      a: "Statuses follow a strict sequence: 'Submitted' means your report is logged in the municipal database; 'Under Review' means an administrator verified the report and assigned the appropriate department; 'In Progress' indicates that field crews or repair staff have been dispatched; 'Resolved' confirms completed maintenance with documented notes; 'Rejected' occurs if the grievance falls outside municipal jurisdiction or has duplicate submissions."
    },
    {
      q: "Can I edit or withdraw my complaint after submission?",
      a: "Yes, citizens can edit basic details or withdraw a complaint while it remains in 'Submitted' status. Once a municipal official begins 'Under Review' or 'In Progress' work, changes must be processed through official administrative notes to protect audit integrity."
    },
    {
      q: "Where is my complaint data stored?",
      a: "All CivicPulse demo records are stored locally inside your browser's native localStorage. No external servers or cloud databases receive your inputs. You can restore fresh sample records anytime via the 'Reset Demo Data' button in your Profile."
    }
  ];

  const handleFeedbackSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      return;
    }

    const feedbackEntry = {
      id: `FDB-${Date.now()}`,
      ...formData,
      submittedAt: new Date().toISOString()
    };

    const existingFeedback = getStoredData(STORAGE_KEYS.FEEDBACK, []);
    setStoredData(STORAGE_KEYS.FEEDBACK, [feedbackEntry, ...existingFeedback]);

    setSubmitted(true);
    setFormData({ name: '', email: '', category: 'General Feedback', message: '' });
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <div className="container-main" style={{ padding: '3.5rem 1rem 5rem 1rem' }}>
      <div style={{ textAlign: 'center', maxWidth: '720px', margin: '0 auto 3.5rem auto' }}>
        <h1 style={{ fontSize: '2.25rem', marginBottom: '0.75rem' }}>Municipal Help & Contact Center</h1>
        <p style={{ color: 'var(--secondary-text)', fontSize: '1rem', lineHeight: 1.6 }}>
          Explore citizen guidelines, understand resolution timelines, or submit feedback to the CivicPulse demo coordination team.
        </p>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
        gap: '2.5rem',
        marginBottom: '4rem'
      }}>
        {/* Left Column: FAQs & Status Explanations */}
        <div>
          <h2 style={{ fontSize: '1.35rem', marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <HelpCircle size={20} /> Frequently Asked Questions
          </h2>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '2.5rem' }}>
            {faqs.map((faq, index) => {
              const isOpen = openFaq === index;
              return (
                <div key={index} className="card" style={{ padding: 0, overflow: 'hidden' }}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : index)}
                    style={{
                      width: '100%',
                      padding: '1rem 1.25rem',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      background: 'none',
                      border: 'none',
                      cursor: 'pointer',
                      textAlign: 'left',
                      fontWeight: 600,
                      fontSize: '0.9rem',
                      color: 'var(--primary-ink)'
                    }}
                  >
                    <span>{faq.q}</span>
                    {isOpen ? <ChevronUp size={16} color="var(--muted-text)" /> : <ChevronDown size={16} color="var(--muted-text)" />}
                  </button>
                  {isOpen && (
                    <div style={{
                      padding: '0 1.25rem 1.25rem 1.25rem',
                      fontSize: '0.875rem',
                      color: 'var(--secondary-text)',
                      lineHeight: 1.6,
                      borderTop: '1px solid var(--borders)',
                      paddingTop: '0.75rem'
                    }}>
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Status Reference Guide */}
          <div className="card">
            <h3 style={{ fontSize: '1.1rem', marginBottom: '1rem' }}>Standard Complaint Statuses</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
                <StatusBadge status={STATUSES.SUBMITTED} />
                <span style={{ fontSize: '0.8125rem', color: 'var(--secondary-text)' }}>
                  Stored in local queue; awaiting administrative inspection.
                </span>
              </div>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
                <StatusBadge status={STATUSES.UNDER_REVIEW} />
                <span style={{ fontSize: '0.8125rem', color: 'var(--secondary-text)' }}>
                  Assigned to responsible municipal department.
                </span>
              </div>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
                <StatusBadge status={STATUSES.IN_PROGRESS} />
                <span style={{ fontSize: '0.8125rem', color: 'var(--secondary-text)' }}>
                  On-site repair crew or field supervisor dispatched.
                </span>
              </div>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
                <StatusBadge status={STATUSES.RESOLVED} />
                <span style={{ fontSize: '0.8125rem', color: 'var(--secondary-text)' }}>
                  Work completed with mandatory resolution notes.
                </span>
              </div>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
                <StatusBadge status={STATUSES.REJECTED} />
                <span style={{ fontSize: '0.8125rem', color: 'var(--secondary-text)' }}>
                  Closed due to duplicate report or jurisdictional criteria.
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Contact Details & In-App Feedback Form */}
        <div>
          {/* Placeholder Contact Details */}
          <div className="card" style={{ marginBottom: '1.5rem' }}>
            <h3 style={{ fontSize: '1.15rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Building size={18} /> Demo Municipal Secretariat
            </h3>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.875rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <Building size={16} color="var(--muted-text)" />
                <span style={{ color: 'var(--secondary-text)' }}>Civic Center Complex, Metro City, 110001 (Placeholder)</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <Phone size={16} color="var(--muted-text)" />
                <span style={{ color: 'var(--secondary-text)' }}>Toll-Free Helpline: 1800-019-CIVIC (Demo Only)</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <Mail size={16} color="var(--muted-text)" />
                <span style={{ color: 'var(--secondary-text)' }}>support@civicpulse.org</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <Clock size={16} color="var(--muted-text)" />
                <span style={{ color: 'var(--secondary-text)' }}>Working Hours: Mon–Fri, 09:00 – 17:30 IST</span>
              </div>
            </div>
          </div>

          {/* Local-Only Feedback Form */}
          <div className="card">
            <h3 style={{ fontSize: '1.15rem', marginBottom: '0.5rem' }}>Local Portal Feedback</h3>
            <p style={{ fontSize: '0.8125rem', color: 'var(--muted-text)', marginBottom: '1.25rem' }}>
              Submissions are stored locally in your browser's storage (Key: <code>civicpulse_feedback</code>). No external emails or servers are contacted.
            </p>

            {submitted && (
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                padding: '0.75rem 1rem',
                backgroundColor: 'var(--status-resolved-bg)',
                color: 'var(--status-resolved)',
                borderRadius: 'var(--radius-sm)',
                fontSize: '0.8125rem',
                marginBottom: '1rem'
              }}>
                <CheckCircle2 size={16} />
                <span>Thank you! Your feedback has been saved locally in localStorage.</span>
              </div>
            )}

            <form onSubmit={handleFeedbackSubmit}>
              <div className="form-group">
                <label className="form-label">Full Name *</label>
                <input
                  type="text"
                  required
                  className="form-input"
                  placeholder="Citizen Name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Email Address *</label>
                <input
                  type="email"
                  required
                  className="form-input"
                  placeholder="name@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Feedback Category</label>
                <select
                  className="form-select"
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                >
                  <option value="General Feedback">General Feedback</option>
                  <option value="Complaint Workflow Query">Complaint Workflow Query</option>
                  <option value="Technical Suggestion">Technical Suggestion</option>
                  <option value="Municipal Department Inquiry">Municipal Department Inquiry</option>
                </select>
              </div>

              <div className="form-group" style={{ marginBottom: '1.5rem' }}>
                <label className="form-label">Message *</label>
                <textarea
                  required
                  rows={4}
                  className="form-textarea"
                  placeholder="Share your thoughts, suggestions, or grievance reporting experience..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                />
              </div>

              <button type="submit" className="btn" style={{ width: '100%' }}>
                <Send size={15} /> Save Feedback Locally
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
