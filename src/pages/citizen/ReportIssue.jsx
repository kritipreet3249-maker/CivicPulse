import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  FileText,
  MapPin,
  Camera,
  AlertTriangle,
  CheckCircle2,
  X,
  ArrowRight,
  Building,
  Upload
} from 'lucide-react';
import {
  ISSUE_CATEGORIES,
  CATEGORY_DEPARTMENT_MAP,
  PRIORITIES,
  CITY_AREAS
} from '../../constants/appConstants';
import { useComplaints } from '../../context/ComplaintContext';
import { useLanguage } from '../../context/LanguageContext';

const ReportIssue = () => {
  const { createComplaint } = useComplaints();
  const { t } = useLanguage();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: '',
    category: ISSUE_CATEGORIES[0],
    description: '',
    address: '',
    area: CITY_AREAS[0],
    city: 'Metro City',
    priority: 'Medium',
    image: null
  });

  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submittedComplaint, setSubmittedComplaint] = useState(null);

  const selectedDepartment = CATEGORY_DEPARTMENT_MAP[formData.category] || 'Public Works';

  const validate = () => {
    const errs = {};
    const trimmedTitle = formData.title.trim();
    const trimmedDesc = formData.description.trim();
    const trimmedAddress = formData.address.trim();

    if (!trimmedTitle) {
      errs.title = 'Complaint title is required.';
    } else if (trimmedTitle.length < 5) {
      errs.title = 'Title must be at least 5 characters.';
    } else if (trimmedTitle.length > 100) {
      errs.title = 'Title cannot exceed 100 characters.';
    }

    if (!trimmedDesc) {
      errs.description = 'Detailed description is required.';
    } else if (trimmedDesc.length < 15) {
      errs.description = 'Please provide more details (at least 15 characters).';
    } else if (trimmedDesc.length > 1000) {
      errs.description = 'Description cannot exceed 1000 characters.';
    }

    if (!trimmedAddress) {
      errs.address = 'Street address or landmark is required.';
    } else if (trimmedAddress.length < 5) {
      errs.address = 'Address must be at least 5 characters.';
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // Safety check for file size (500KB max to avoid localStorage saturation)
    if (file.size > 500 * 1024) {
      setErrors(prev => ({ ...prev, image: 'Image size exceeds 500KB quota limit for offline storage.' }));
      return;
    }

    const reader = new FileReader();
    reader.onload = (uploadEvent) => {
      setFormData(prev => ({ ...prev, image: uploadEvent.target.result }));
      setErrors(prev => ({ ...prev, image: null }));
    };
    reader.readAsDataURL(file);
  };

  const attachDemoPhoto = () => {
    const demoSvg = `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="400" height="240" viewBox="0 0 400 240"><rect width="400" height="240" fill="%231E1E26"/><rect x="20" y="20" width="360" height="200" rx="8" fill="%23252532" stroke="%23ECA1A6" stroke-width="2" stroke-dasharray="4 4"/><circle cx="200" cy="95" r="30" fill="%23ECA1A6" fill-opacity="0.25"/><path d="M190 85h20v20h-20z" fill="%23ECA1A6"/><text x="200" y="145" fill="%23FFFFFF" font-family="sans-serif" font-size="13" font-weight="bold" text-anchor="middle">CivicFix Photo Evidence</text><text x="200" y="168" fill="%23A1A1AA" font-family="sans-serif" font-size="11" text-anchor="middle">Timestamp: ${new Date().toLocaleDateString()}</text></svg>`;
    setFormData(prev => ({ ...prev, image: demoSvg }));
    setErrors(prev => ({ ...prev, image: null }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (submitting) return;

    if (!validate()) {
      return;
    }

    setSubmitting(true);

    // Simulate minor delay for submission feedback
    setTimeout(() => {
      const res = createComplaint({
        title: formData.title,
        category: formData.category,
        description: formData.description,
        location: {
          address: formData.address,
          area: formData.area,
          city: formData.city
        },
        priority: formData.priority,
        image: formData.image
      });

      setSubmitting(false);

      if (res.success) {
        setSubmittedComplaint(res.complaint);
      } else {
        setErrors({ submit: res.error || 'Failed to submit complaint.' });
      }
    }, 400);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', maxWidth: '880px', margin: '0 auto', width: '100%' }}>
      {submittedComplaint ? (
          /* Submission Success Screen */
          <div className="card" style={{ padding: '3.5rem 2rem', textAlign: 'center' }}>
            <div style={{
              width: '64px',
              height: '64px',
              borderRadius: '50%',
              backgroundColor: 'var(--status-resolved-bg)',
              color: 'var(--status-resolved)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 1.5rem auto'
            }}>
              <CheckCircle2 size={36} />
            </div>

            <h2 style={{ fontSize: '1.75rem', marginBottom: '0.5rem' }}>{t('Complaint Submitted Successfully')}</h2>
            <p style={{ color: 'var(--secondary-text)', maxWidth: '520px', margin: '0 auto 1.5rem auto', fontSize: '0.95rem' }}>
              Your grievance has been registered in the municipal records and queued for initial administrative assessment.
            </p>

            <div style={{
              display: 'inline-block',
              backgroundColor: 'var(--subtle-surface)',
              border: '1px solid var(--borders)',
              borderRadius: 'var(--radius-sm)',
              padding: '1rem 2rem',
              marginBottom: '2rem'
            }}>
              <span style={{ fontSize: '0.75rem', color: 'var(--muted-text)', textTransform: 'uppercase', display: 'block' }}>
                Your Unique Complaint ID
              </span>
              <strong style={{ fontSize: '1.5rem', color: 'var(--primary-ink)', letterSpacing: '0.5px' }}>
                {submittedComplaint.id}
              </strong>
              <div style={{ fontSize: '0.8125rem', color: 'var(--secondary-text)', marginTop: '4px' }}>
                Assigned Department: <strong>{submittedComplaint.department}</strong>
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>
              <Link to={`/complaints/${submittedComplaint.id}`} className="btn">
                View Complaint & Timeline <ArrowRight size={15} />
              </Link>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => {
                  setSubmittedComplaint(null);
                  setFormData({
                    title: '',
                    category: ISSUE_CATEGORIES[0],
                    description: '',
                    address: '',
                    area: CITY_AREAS[0],
                    city: 'Metro City',
                    priority: 'Medium',
                    image: null
                  });
                }}
              >
                Submit Another Issue
              </button>
            </div>
          </div>
        ) : (
          /* Multi-Section Reporting Form */
          <form onSubmit={handleSubmit} noValidate>
            <div style={{ marginBottom: '1.5rem' }}>
              <h1 style={{ fontSize: '1.75rem', marginBottom: '0.25rem' }}>{t('Report a Civic Issue')}</h1>
              <p style={{ color: 'var(--secondary-text)', fontSize: '0.9rem' }}>
                Provide accurate location and damage specifications to expedite municipal triage.
              </p>
            </div>

            {errors.submit && (
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                padding: '0.75rem 1rem',
                backgroundColor: 'var(--status-rejected-bg)',
                color: 'var(--status-rejected)',
                borderRadius: 'var(--radius-sm)',
                marginBottom: '1.5rem',
                fontSize: '0.875rem'
              }}>
                <AlertTriangle size={16} />
                <span>{errors.submit}</span>
              </div>
            )}

            {/* Section 1: Issue Classification */}
            <div className="card" style={{ marginBottom: '1.5rem' }}>
              <div className="card-header">
                <h3 style={{ fontSize: '1.05rem', margin: 0, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <FileText size={18} /> 1. Issue Information
                </h3>
                <span style={{ fontSize: '0.75rem', color: 'var(--muted-text)' }}>{t('Required Fields *')}</span>
              </div>

              <div className="form-group">
                <label className="form-label">
                  <span>{t('Complaint Title *')}</span>
                  <span className="form-hint">{formData.title.length}/100</span>
                </label>
                <input
                  type="text"
                  className={`form-input ${errors.title ? 'is-error' : ''}`}
                  placeholder={t('e.g., Deep pothole near sector marketplace entrance')}
                  value={formData.title}
                  onChange={(e) => {
                    setFormData({ ...formData, title: e.target.value });
                    if (errors.title) setErrors({ ...errors, title: null });
                  }}
                  maxLength={100}
                />
                {errors.title && <span className="form-error-text">{errors.title}</span>}
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1rem' }}>
                <div className="form-group">
                  <label className="form-label">{t('Category')} *</label>
                  <select
                    className="form-select"
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  >
                    {ISSUE_CATEGORIES.map(cat => (
                      <option key={cat} value={cat}>{t(cat)}</option>
                    ))}
                  </select>
                  <span style={{ fontSize: '0.75rem', color: 'var(--muted-text)', marginTop: '4px', display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <Building size={12} /> {t('Auto-assigned to')}: <strong>{t(selectedDepartment)}</strong>
                  </span>
                </div>

                <div className="form-group">
                  <label className="form-label">{t('Priority Assessment')}</label>
                  <select
                    className="form-select"
                    value={formData.priority}
                    onChange={(e) => setFormData({ ...formData, priority: e.target.value })}
                  >
                    {PRIORITIES.map(pri => (
                      <option key={pri} value={pri}>{t(pri)}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="form-group" style={{ marginBottom: 0 }}>
                <label className="form-label">
                  <span>{t('Detailed Description *')}</span>
                  <span className="form-hint">{formData.description.length}/1000</span>
                </label>
                <textarea
                  className={`form-textarea ${errors.description ? 'is-error' : ''}`}
                  placeholder={t('Describe the problem, visible hazards, approximate dimensions, and how long the issue has persisted...')}
                  rows={4}
                  value={formData.description}
                  onChange={(e) => {
                    setFormData({ ...formData, description: e.target.value });
                    if (errors.description) setErrors({ ...errors, description: null });
                  }}
                  maxLength={1000}
                />
                {errors.description && <span className="form-error-text">{errors.description}</span>}
              </div>
            </div>

            {/* Section 2: Location Information */}
            <div className="card" style={{ marginBottom: '1.5rem' }}>
              <div className="card-header">
                <h3 style={{ fontSize: '1.05rem', margin: 0, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <MapPin size={18} /> 2. {t('Location & Address')}
                </h3>
              </div>

              <div className="form-group">
                <label className="form-label">{t('Street Address & Landmark *')}</label>
                <input
                  type="text"
                  className={`form-input ${errors.address ? 'is-error' : ''}`}
                  placeholder={t('e.g., Crossroad 4, in front of Community Hall Gate 1')}
                  value={formData.address}
                  onChange={(e) => {
                    setFormData({ ...formData, address: e.target.value });
                    if (errors.address) setErrors({ ...errors, address: null });
                  }}
                />
                {errors.address && <span className="form-error-text">{errors.address}</span>}
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem' }}>
                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label className="form-label">{t('Sector / Locality *')}</label>
                  <select
                    className="form-select"
                    value={formData.area}
                    onChange={(e) => setFormData({ ...formData, area: e.target.value })}
                  >
                    {CITY_AREAS.map(area => (
                      <option key={area} value={area}>{area}</option>
                    ))}
                  </select>
                </div>

                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label className="form-label">Municipality / City</label>
                  <input
                    type="text"
                    disabled
                    className="form-input"
                    value="Metro City"
                    style={{ backgroundColor: 'var(--subtle-surface)', color: 'var(--secondary-text)' }}
                  />
                </div>
              </div>
            </div>

            {/* Section 3: Evidence & Image Preview */}
            <div className="card" style={{ marginBottom: '2rem' }}>
              <div className="card-header">
                <h3 style={{ fontSize: '1.05rem', margin: 0, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Camera size={18} /> 3. Photographic Evidence (Optional)
                </h3>
                <span style={{ fontSize: '0.75rem', color: 'var(--muted-text)' }}>Local Preview Only</span>
              </div>

              {formData.image ? (
                <div style={{ position: 'relative', display: 'inline-block' }}>
                  <img
                    src={formData.image}
                    alt="Uploaded Evidence Preview"
                    style={{
                      maxWidth: '100%',
                      maxHeight: '260px',
                      borderRadius: 'var(--radius-sm)',
                      border: '1px solid var(--borders)',
                      objectFit: 'cover'
                    }}
                  />
                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, image: null })}
                    style={{
                      position: 'absolute',
                      top: '8px',
                      right: '8px',
                      backgroundColor: 'rgba(15, 23, 42, 0.85)',
                      color: '#FFFFFF',
                      border: 'none',
                      borderRadius: '50%',
                      width: '28px',
                      height: '28px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      cursor: 'pointer'
                    }}
                    aria-label="Remove image"
                  >
                    <X size={16} />
                  </button>
                </div>
              ) : (
                <div>
                  <label style={{
                    border: '1px dashed var(--borders)',
                    borderRadius: 'var(--radius-md)',
                    padding: '2rem',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    backgroundColor: 'var(--subtle-surface)',
                    transition: 'background-color var(--transition-fast)'
                  }}>
                    <Upload size={28} color="var(--muted-text)" style={{ marginBottom: '0.5rem' }} />
                    <span style={{ fontSize: '0.875rem', fontWeight: 500, color: 'var(--primary-ink)' }}>
                      Click to select photo or drag and drop
                    </span>
                    <span style={{ fontSize: '0.75rem', color: 'var(--muted-text)', marginTop: '2px' }}>
                      PNG, JPG or JPEG up to 500KB (localStorage quota guard)
                    </span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageChange}
                      style={{ display: 'none' }}
                    />
                  </label>
                  <div style={{ marginTop: '0.75rem', textAlign: 'center' }}>
                    <button
                      type="button"
                      onClick={attachDemoPhoto}
                      className="btn btn-secondary btn-sm"
                      style={{ fontSize: '0.75rem', padding: '0.35rem 0.75rem' }}
                    >
                      + Attach Mock Photo Proof
                    </button>
                  </div>
                </div>
              )}
              {errors.image && <span className="form-error-text">{errors.image}</span>}
            </div>

            {/* Actions */}
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem' }}>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => navigate('/dashboard')}
                disabled={submitting}
              >
                Cancel
              </button>
              <button
                type="submit"
                className="btn"
                disabled={submitting}
                style={{ minWidth: '160px' }}
              >
                {submitting ? 'Registering...' : 'Submit Complaint'}
              </button>
            </div>
          </form>
        )}
      </div>
  );
};

export default ReportIssue;
