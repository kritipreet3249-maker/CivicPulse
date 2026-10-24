import React from 'react';
import { AlertTriangle, AlertCircle, ArrowDown, ArrowUp } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

const PriorityBadge = ({ priority = 'Medium' }) => {
  const { t } = useLanguage();
  const getPriorityConfig = () => {
    switch (priority) {
      case 'Urgent':
        return {
          className: 'badge badge-priority-urgent',
          icon: AlertTriangle,
          label: 'Urgent'
        };
      case 'High':
        return {
          className: 'badge badge-priority-high',
          icon: ArrowUp,
          label: 'High'
        };
      case 'Medium':
        return {
          className: 'badge badge-priority-medium',
          icon: AlertCircle,
          label: 'Medium'
        };
      case 'Low':
      default:
        return {
          className: 'badge badge-priority-low',
          icon: ArrowDown,
          label: 'Low'
        };
    }
  };

  const config = getPriorityConfig();
  const Icon = config.icon;

  return (
    <span className={config.className} role="status" aria-label={`${t('Priority')}: ${t(config.label)}`}>
      <Icon size={11} aria-hidden="true" />
      <span>{t(config.label)}</span>
    </span>
  );
};

export default PriorityBadge;
