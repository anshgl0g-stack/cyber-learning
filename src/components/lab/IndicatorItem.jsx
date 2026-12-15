const IndicatorItem = ({ 
  indicator, 
  selected, 
  onChange, 
  showResults, 
  disabled 
}) => {
  const isCorrect = indicator.correct;
  const userSelected = selected;
  
  let status = 'neutral';
  if (showResults) {
    if (userSelected && isCorrect) status = 'correct-selected';
    else if (!userSelected && !isCorrect) status = 'correct-rejected';
    else if (userSelected && !isCorrect) status = 'incorrect-selected';
    else if (!userSelected && isCorrect) status = 'missed';
  }

  const statusStyles = {
    neutral: 'bg-[var(--color-bg-tertiary)] border-[var(--color-border-primary)] hover:border-[var(--color-border-secondary)]',
    'correct-selected': 'bg-[var(--color-accent-success)]/10 border-[var(--color-accent-success)] ring-1 ring-[var(--color-accent-success)]/30',
    'correct-rejected': 'bg-[var(--color-accent-primary)]/10 border-[var(--color-accent-primary)] ring-1 ring-[var(--color-accent-primary)]/30',
    'incorrect-selected': 'bg-[var(--color-accent-danger)]/10 border-[var(--color-accent-danger)] ring-1 ring-[var(--color-accent-danger)]/30',
    'missed': 'bg-[var(--color-accent-warning)]/10 border-[var(--color-accent-warning)] ring-1 ring-[var(--color-accent-warning)]/30',
  };

  const statusIcons = {
    neutral: null,
    'correct-selected': (
      <svg className="w-5 h-5 text-[var(--color-accent-success)] flex-shrink-0" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
      </svg>
    ),
    'correct-rejected': (
      <svg className="w-5 h-5 text-[var(--color-accent-primary)] flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    'incorrect-selected': (
      <svg className="w-5 h-5 text-[var(--color-accent-danger)] flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
      </svg>
    ),
    'missed': (
      <svg className="w-5 h-5 text-[var(--color-accent-warning)] flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
      </svg>
    ),
  };

  const statusLabels = {
    neutral: null,
    'correct-selected': <span className="text-xs font-medium text-[var(--color-accent-success)]">✓ اختيار صحيح</span>,
    'correct-rejected': <span className="text-xs font-medium text-[var(--color-accent-primary)]">✓ رفض صحيح</span>,
    'incorrect-selected': <span className="text-xs font-medium text-[var(--color-accent-danger)]">✗ اختيار خاطئ</span>,
    'missed': <span className="text-xs font-medium text-[var(--color-accent-warning)]">⚠ مؤشر فاتك</span>,
  };

  return (
    <label className={`indicator-item flex items-start gap-4 p-4 rounded-lg border transition-all duration-200 cursor-pointer ${statusStyles[status]} ${disabled ? 'opacity-70 cursor-not-allowed' : ''}`} role="listitem">
      <input
        type="checkbox"
        checked={selected}
        onChange={(e) => !disabled && onChange(e.target.checked)}
        disabled={disabled || showResults}
        className="mt-1 w-5 h-5 rounded border-[var(--color-border-primary)] text-[var(--color-accent-primary)] focus:ring-[var(--color-accent-primary)] cursor-pointer"
        id={`indicator-${indicator.id}`}
        aria-checked={selected}
      />
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2">
          <span className="font-medium text-[var(--color-text-primary)] block mb-1 pr-2">{indicator.label}</span>
          {statusIcons[status] && (
            <div className="flex-shrink-0" aria-hidden="true">
              {statusIcons[status]}
            </div>
          )}
        </div>
        <span className="text-sm text-[var(--color-text-secondary)] block mb-2">{indicator.description}</span>
        {showResults && statusLabels[status] && (
          <div className="mt-2 flex items-center gap-2">
            {statusLabels[status]}
          </div>
        )}
        {showResults && (
          <div className="mt-3 p-3 rounded-md bg-[var(--color-bg-secondary)] border border-[var(--color-border-primary)] text-sm text-[var(--color-text-secondary)]">
            <strong className="text-[var(--color-text-primary)]">الشرح:</strong> {indicator.explanation}
          </div>
        )}
      </div>
    </label>
  );
};

export default IndicatorItem;