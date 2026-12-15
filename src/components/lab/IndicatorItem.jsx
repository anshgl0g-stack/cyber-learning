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

  return (
    <label
      className={`indicator-item ${status} ${disabled ? 'disabled' : ''} ${showResults ? 'pointer-events-none' : ''}`}
      role="listitem"
    >
      <input
        type="checkbox"
        checked={selected}
        onChange={(e) => !disabled && onChange(e.target.checked)}
        disabled={disabled || showResults}
        className="indicator-checkbox"
        id={`indicator-${indicator.id}`}
        aria-checked={selected}
      />
      <div className="indicator-content">
        <div className="indicator-title-row">
          <span className="indicator-title">{indicator.label}</span>
        </div>
        <span className="indicator-desc">{indicator.description}</span>
        {showResults && (
          <div className="indicator-status">
            {status === 'correct-selected' && (
              <>
                <svg className="w-4 h-4 text-[var(--clr-success)]" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span className="text-[var(--clr-success)]">اختيار صحيح</span>
              </>
            )}
            {status === 'correct-rejected' && (
              <>
                <svg className="w-4 h-4 text-[var(--clr-accent)]" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span className="text-[var(--clr-accent)]">رفض صحيح</span>
              </>
            )}
            {status === 'incorrect-selected' && (
              <>
                <svg className="w-4 h-4 text-[var(--clr-error)]" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
                <span className="text-[var(--clr-error)]">اختيار خاطئ</span>
              </>
            )}
            {status === 'missed' && (
              <>
                <svg className="w-4 h-4 text-[var(--clr-warning)]" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
                <span className="text-[var(--clr-warning)]">مؤشر فاتك</span>
              </>
            )}
          </div>
        )}
        {showResults && (
          <div className="indicator-explanation">
            <strong>الشرح:</strong> {indicator.explanation}
          </div>
        )}
      </div>
    </label>
  );
};

export default IndicatorItem;
