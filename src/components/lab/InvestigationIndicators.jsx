import { useState } from 'react';
import { labIndicators } from '../../data/labIndicators';
import IndicatorItem from './IndicatorItem';

const InvestigationIndicators = ({ 
  selections, 
  onSelectionChange, 
  showResults = false, 
  onSubmit,
  submitted 
}) => {
  const [expandedCategories, setExpandedCategories] = useState({
    sender: true,
    psychological: true,
    technical: true,
    content: true,
    security: true
  });

  const categories = [
    { id: 'sender', label: '📧 مؤشرات المرسل', icons: ['sender'] },
    { id: 'psychological', label: '🧠 التلاعب النفسي', icons: ['urgency', 'offer', 'name'] },
    { id: 'technical', label: '🔧 المؤشرات التقنية', icons: ['link', 'attachment', 'https', 'domain_age'] },
    { id: 'content', label: '📝 محتوى الرسالة', icons: ['grammar', 'logo', 'personal'] },
    { id: 'security', label: '🔒 طلبات الأمان', icons: ['credentials'] }
  ];

  const handleCategoryToggle = (categoryId) => {
    setExpandedCategories(prev => ({
      ...prev,
      [categoryId]: !prev[categoryId]
    }));
  };

  return (
    <div className="investigation-indicators">
      <div className="mb-4 p-4 rounded-lg bg-[var(--color-accent-primary-light)] border border-[var(--color-accent-primary)]/30">
        <p className="text-[var(--color-accent-primary)] text-sm">
          <strong>التعليمات:</strong> راجع البريد الإلكتروني أعلاه وحدد جميع المؤشرات التي تعتبرها مشبوهة. 
          من بين 12 مؤشراً، 8 مؤشرات مشبوهة صحيحة و 4 فخاخ تعليمية (ليست مؤشرات تصيد حقيقية).
          اختر بحكمة — الاختيار الصحيح والخاطئ يؤثران على نتيجتك.
        </p>
      </div>

      <div className="space-y-4" role="group" aria-label="مؤشرات التحقيق">
        {categories.map((category) => {
          const categoryIndicators = labIndicators.filter(ind => category.icons.includes(ind.id));
          const isExpanded = expandedCategories[category.id];
          
          return (
            <div key={category.id} className="indicator-category">
              <button
                type="button"
                onClick={() => handleCategoryToggle(category.id)}
                className="w-full flex items-center justify-between p-3 rounded-lg bg-[var(--color-bg-tertiary)] border border-[var(--color-border-primary)] hover:border-[var(--color-border-secondary)] transition-colors text-right"
                aria-expanded={isExpanded}
              >
                <span className="font-medium text-[var(--color-text-primary)] flex items-center gap-2">
                  {category.label}
                  <span className="text-sm text-[var(--color-text-muted)]">({categoryIndicators.length})</span>
                </span>
                <svg 
                  className={`w-5 h-5 text-[var(--color-text-muted)] transition-transform ${isExpanded ? 'rotate-180' : ''}`}
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24" 
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {isExpanded && (
                <div className="space-y-2 mt-2 pr-4 border-r border-[var(--color-border-primary)]" role="list">
                  {categoryIndicators.map((indicator) => (
                    <IndicatorItem
                      key={indicator.id}
                      indicator={indicator}
                      selected={selections[indicator.id] || false}
                      onChange={(checked) => onSelectionChange(indicator.id, checked)}
                      showResults={showResults}
                      disabled={submitted}
                    />
                  ))}
                </div>
              )}
            </div>
          );
        })}

        <div className="mt-6 flex items-center justify-between p-4 rounded-lg bg-[var(--color-bg-card)] border border-[var(--color-border-primary)]">
          <div className="flex items-center gap-3">
            <span className="text-sm text-[var(--color-text-secondary)]">المحدد:</span>
            <span className="font-bold text-xl text-[var(--color-accent-primary)]">
              {Object.values(selections).filter(Boolean).length} / {labIndicators.length}
            </span>
          </div>
          <button
            type="button"
            onClick={onSubmit}
            disabled={submitted || Object.values(selections).filter(Boolean).length === 0}
            className="px-6 py-3 rounded-lg bg-[var(--color-accent-primary)] text-[var(--color-text-inverse)] font-medium hover:bg-[var(--color-accent-primary-hover)] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {submitted ? 'تم الإرسال' : 'إرسال التحقيق'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default InvestigationIndicators;