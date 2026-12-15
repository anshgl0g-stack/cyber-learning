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
    { id: 'sender', label: 'مؤشرات المرسل', icon: '📧' },
    { id: 'psychological', label: 'التلاعب النفسي', icon: '🧠' },
    { id: 'technical', label: 'المؤشرات التقنية', icon: '🔧' },
    { id: 'content', label: 'محتوى الرسالة', icon: '📝' },
    { id: 'security', label: 'طلبات الأمان', icon: '🔒' }
  ];

  const handleCategoryToggle = (categoryId) => {
    setExpandedCategories(prev => ({
      ...prev,
      [categoryId]: !prev[categoryId]
    }));
  };

  const selectedCount = Object.values(selections).filter(Boolean).length;

  return (
    <div className="investigation-indicators">
      <div className="indicators-intro">
        <p>
          <strong>التعليمات:</strong> راجع البريد الإلكتروني أعلاه وحدد جميع المؤشرات التي تعتبرها مشبوهة. 
          من بين 12 مؤشراً، 8 مؤشرات مشبوهة صحيحة و 4 فخاخ تعليمية (ليست مؤشرات تصيد حقيقية). 
          اختر بحكمة — الاختيار الصحيح والرفض الصحيح يساهمان في نتيجتك.
        </p>
      </div>

      <div className="space-y-4" role="group" aria-label="مؤشرات التحقيق">
        {categories.map((category) => {
          const categoryIndicators = labIndicators.filter(ind => {
            const catMap = {
              sender: ['sender'],
              psychological: ['urgency', 'offer', 'name'],
              technical: ['link', 'attachment', 'https', 'domain_age'],
              content: ['grammar', 'logo', 'personal'],
              security: ['credentials']
            };
            return catMap[category.id].includes(ind.id);
          });
          const isExpanded = expandedCategories[category.id];
          
          return (
            <div key={category.id} className="indicator-category">
              <button
                type="button"
                onClick={() => handleCategoryToggle(category.id)}
                className="indicator-category-header"
                aria-expanded={isExpanded}
              >
                <span className="indicator-category-label">
                  {category.icon} {category.label}
                  <span className="indicator-category-count">({categoryIndicators.length})</span>
                </span>
                <svg className="indicator-category-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {isExpanded && (
                <div className="indicator-category-items" role="list">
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

        <div className="indicators-summary">
          <div className="indicators-count">
            <span className="indicators-count-label">المحدد:</span>
            <span className="indicators-count-value">{selectedCount} / {labIndicators.length}</span>
          </div>
          <button
            type="button"
            onClick={onSubmit}
            disabled={submitted || selectedCount === 0}
            className={`btn btn--primary btn-submit ${submitted || selectedCount === 0 ? 'disabled' : ''}`}
          >
            {submitted ? 'تم الإرسال' : 'إرسال التحقيق'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default InvestigationIndicators;
