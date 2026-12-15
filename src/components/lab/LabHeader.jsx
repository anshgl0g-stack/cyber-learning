import { Link } from 'react-router-dom';
import { labIndicators } from '../../data/labIndicators';

const LabHeader = () => {
  return (
    <header className="lab-header">
      <div className="lab-header-inner">
        <div className="lab-header-left">
          <Link
            to="/learning-path"
            className="lab-back"
            aria-label="العودة لمسار التعلم"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            <span>مسار التعلم</span>
          </Link>
          <div className="lab-title-group">
            <h1>مختبر التحقيق في رسائل التصيد الإلكتروني</h1>
            <p>تدرب على تحليل رسائل البريد الإلكتروني المشبوهة وتحديد مؤشرات التصيد في بيئة آمنة تماماً</p>
          </div>
        </div>

        <div className="lab-header-right">
          <div className="lab-stat">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span>12 مؤشراً للتحقيق</span>
          </div>
          <div className="lab-meta-tags">
            {labIndicators.slice(0, 4).map((indicator, index) => (
              <span key={index} className="lab-tag">
                <span className="font-mono text-[var(--clr-accent)]">{indicator.label}</span>
              </span>
            ))}
            {labIndicators.length > 4 && (
              <span className="lab-tag">+{labIndicators.length - 4} مؤشرات أخرى</span>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default LabHeader;
