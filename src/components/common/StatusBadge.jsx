import React from 'react';
import { Clock, Eye, Wrench, CheckCircle2, XCircle } from 'lucide-react';
import { STATUSES } from '../../constants/complaintStatuses';
import { useLanguage } from '../../context/LanguageContext';

const StatusBadge = ({ status, size = 'normal', showIcon = true }) => {
  const { t } = useLanguage();
  const getBadgeConfig = () => {
    switch (status) {
      case STATUSES.SUBMITTED:
        return {
          className: 'badge badge-submitted',
          icon: Clock,
          label: 'Submitted'
        };
      case STATUSES.UNDER_REVIEW:
        return {
          className: 'badge badge-review',
          icon: Eye,
          label: 'Under Review'
        };
      case STATUSES.IN_PROGRESS:
        return {
          className: 'badge badge-progress',
          icon: Wrench,
          label: 'In Progress'
        };
      case STATUSES.RESOLVED:
        return {
          className: 'badge badge-resolved',
          icon: CheckCircle2,
          label: 'Resolved'
        };
      case STATUSES.REJECTED:
        return {
          className: 'badge badge-rejected',
          icon: XCircle,
          label: 'Rejected'
        };
      default:
        return {
          className: 'badge badge-submitted',
          icon: Clock,
          label: status || 'Unknown'
        };
    }
  };

  const config = getBadgeConfig();
  const IconComponent = config.icon;
  const iconSize = size === 'large' ? 14 : 12;

  return (
    <span
      className={config.className}
      style={{
        fontSize: size === 'large' ? '0.8125rem' : '0.75rem',
        padding: size === 'large' ? '0.35rem 0.8rem' : '0.25rem 0.65rem'
      }}
      role="status"
      aria-label={`${t('Complaint status')}: ${t(config.label)}`}
    >
      {showIcon && <IconComponent size={iconSize} aria-hidden="true" />}
      <span>{t(config.label)}</span>
    </span>
  );
};

export default StatusBadge;
