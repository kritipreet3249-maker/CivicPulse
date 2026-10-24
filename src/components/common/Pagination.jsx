import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

const Pagination = ({
  currentPage = 1,
  totalItems = 0,
  pageSize = 5,
  onPageChange
}) => {
  const { t } = useLanguage();
  const totalPages = Math.ceil(totalItems / pageSize) || 1;

  if (totalPages <= 1) return null;

  const startItem = (currentPage - 1) * pageSize + 1;
  const endItem = Math.min(currentPage * pageSize, totalItems);

  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0.75rem 0',
      fontSize: '0.8125rem',
      color: 'var(--secondary-text)'
    }}>
      <span>
        {t('Showing')} <strong>{startItem}</strong> {t('to')} <strong>{endItem}</strong> {t('of')} <strong>{totalItems}</strong> {t('entries')}
      </span>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        <button
          type="button"
          className="btn btn-secondary btn-sm"
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage <= 1}
          aria-label={t('Previous page')}
        >
          <ChevronLeft size={14} /> {t('Previous')}
        </button>
        <span style={{ padding: '0 0.5rem', fontWeight: 500 }}>
          {currentPage} / {totalPages}
        </span>
        <button
          type="button"
          className="btn btn-secondary btn-sm"
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage >= totalPages}
          aria-label={t('Next page')}
        >
          {t('Next')} <ChevronRight size={14} />
        </button>
      </div>
    </div>
  );
};

export default Pagination;
