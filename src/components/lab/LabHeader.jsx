import { Link } from 'react-router-dom';
import { labIndicators } from '../../data/labIndicators';

const LabHeader = () => {
  return (
    <header className="lab-header mb-8">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
        <div className="flex items-start gap-4">
          <Link
            to="/learning-path"
            className="flex-shrink-0 flex items-center gap-2 px-4 py-2 rounded-lg text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] hover:bg-[var(--color-bg-tertiary)] transition-colors"
            aria-label="العودة لمسار التعلم"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            <span className="hidden sm:inline">مسار التعلم</span>
          </Link>
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-[var(--color-text-primary)] leading-tight">
              مختبر التحقيق في رسائل التصيد الإلكتروني
            </h1>
            <p className="mt-2 text-[var(--color-text-secondary)] max-w-3xl">
              تدرب على تحليل رسائل البريد الإلكتروني المشبوهة وتحديد مؤشرات التصيد في بيئة آمنة تماماً
            </p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 flex-shrink-0">
          <div className="flex items-center gap-4 text-sm text-[var(--color-text-secondary)]">
            <span className="flex items-center gap-1.5">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              12 مؤشراً للتحقيق
            </span>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {labIndicators.slice(0, 4).map((indicator, index) => (
          <span
            key={index}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[var(--color-bg-tertiary)] text-[var(--color-text-secondary)] text-sm border border-[var(--color-border-primary)]"
          >
            <span className="font-mono text-[var(--color-accent-primary)]">{indicator.label}</span>
          </span>
        ))}
        {labIndicators.length > 4 && (
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[var(--color-bg-tertiary)] text-[var(--color-text-muted)] text-sm border border-[var(--color-border-primary)]">
            +{labIndicators.length - 4} مؤشرات أخرى
          </span>
        )}
      </div>
    </header>
  );
};

export default LabHeader;