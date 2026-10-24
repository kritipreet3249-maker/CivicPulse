import React from 'react';
import { useLanguage } from '../../context/LanguageContext';

const LanguageSelector = ({ className, style }) => {
  const { language, setLanguage, t } = useLanguage();

  return (
    <select
      value={language}
      onChange={(event) => setLanguage(event.target.value)}
      className={className}
      aria-label={t('Select language')}
      title={t('Select language')}
      style={{
        padding: '0.45rem 0.6rem',
        color: '#F0F0F5',
        backgroundColor: '#1E1E26',
        border: '1px solid #3A3A46',
        borderRadius: '999px',
        fontSize: '0.8rem',
        cursor: 'pointer',
        ...style
      }}
    >
      <option value="en">English</option>
      <option value="hi">हिन्दी</option>
      <option value="pa">ਪੰਜਾਬੀ</option>
    </select>
  );
};

export default LanguageSelector;
