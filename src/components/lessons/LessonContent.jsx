import { forwardRef } from 'react';

const LessonContent = forwardRef(({
  lesson,
  className = '',
  ...props
}, ref) => {
  return (
    <div
      ref={ref}
      className={`
        prose prose-invert max-w-none
        text-[var(--color-text-secondary)]
        leading-relaxed
        ${className}
      `}
      dir="rtl"
      {...props}
    >
      <div className="lesson-introduction mb-10">
        {lesson.introduction}
      </div>

      <section className="learning-objectives mb-10 p-6 rounded-xl bg-[var(--color-accent-primary-light)] border border-[var(--color-accent-primary)]/30">
        <h2 className="flex items-center gap-2 text-[var(--color-accent-primary)] text-xl font-semibold mb-4">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
          </svg>
          أهداف التعلم
        </h2>
        <ul className="space-y-2" role="list">
          {lesson.learningObjectives.map((objective, index) => (
            <li key={index} className="flex items-start gap-3">
              <span className="flex-shrink-0 w-6 h-6 rounded-full bg-[var(--color-accent-primary)]/20 flex items-center justify-center text-[var(--color-accent-primary)] text-sm font-medium">
                {index + 1}
              </span>
              <span>{objective}</span>
            </li>
          ))}
        </ul>
      </section>

      <div className="lesson-sections space-y-10">
        {lesson.sections.map((section, sectionIndex) => (
          <section key={section.id} id={section.id} className="lesson-section">
            <header className="mb-6 pb-4 border-b border-[var(--color-border-primary)]">
              <h2 className="flex items-center gap-3 text-2xl font-bold text-[var(--color-text-primary)]">
                <span className="flex-shrink-0 w-8 h-8 rounded-lg bg-[var(--color-accent-primary-light)] flex items-center justify-center text-[var(--color-accent-primary)] font-mono text-sm">
                  {sectionIndex + 1}
                </span>
                {section.title}
              </h2>
            </header>
            
            <div 
              className="section-content"
              dangerouslySetInnerHTML={{ __html: section.content }}
            />
          </section>
        ))}
      </div>

      <section className="key-takeaways mt-12 p-6 rounded-xl bg-[var(--color-bg-tertiary)] border border-[var(--color-border-primary)]">
        <h2 className="flex items-center gap-2 text-[var(--color-text-primary)] text-xl font-semibold mb-4">
          <svg className="w-6 h-6 text-[var(--color-accent-primary)]" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          النقاط الرئيسية للاحتفاظ بها
        </h2>
        <ul className="space-y-3" role="list">
          {lesson.keyTakeaways.map((takeaway, index) => (
            <li key={index} className="flex items-start gap-3 p-3 rounded-lg bg-[var(--color-bg-card)] border border-[var(--color-border-primary)]">
              <span className="flex-shrink-0 w-6 h-6 rounded-full bg-[var(--color-accent-primary)]/20 flex items-center justify-center text-[var(--color-accent-primary)] text-sm font-medium">
                {index + 1}
              </span>
              <span className="text-[var(--color-text-secondary)]">{takeaway}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="terminology mt-10">
        <h2 className="flex items-center gap-2 text-[var(--color-text-primary)] text-xl font-semibold mb-4">
          <svg className="w-6 h-6 text-[var(--color-accent-secondary)]" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
          المصطلحات التقنية المهمة
        </h2>
        <div className="terminology-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {lesson.terminology.map((term, index) => (
            <div
              key={index}
              className="p-4 rounded-lg bg-[var(--color-bg-card)] border border-[var(--color-border-primary)] hover:border-[var(--color-border-secondary)] transition-colors"
            >
              <div className="font-mono text-[var(--color-accent-primary)] text-sm font-medium mb-2">
                {term.en}
              </div>
              <div className="text-[var(--color-text-secondary)] text-sm leading-relaxed">
                {term.ar}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
});

LessonContent.displayName = 'LessonContent';

export default LessonContent;