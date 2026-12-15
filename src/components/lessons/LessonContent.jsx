import { forwardRef } from 'react';

const LessonContent = forwardRef(({
  lesson,
  className = '',
  ...props
}, ref) => {
  return (
    <div
      ref={ref}
      className={`lesson-content ${className}`}
      dir="rtl"
      {...props}
    >
      <div className="lesson-introduction">
        {lesson.introduction}
      </div>

      <section className="lesson-objectives" aria-labelledby="objectives-title">
        <h2 id="objectives-title" className="font-semibold text-[var(--clr-accent)] mb-4 flex items-center gap-2">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
          </svg>
          أهداف التعلم
        </h2>
        <ul className="space-y-2" role="list">
          {lesson.learningObjectives.map((objective, index) => (
            <li key={index} className="flex items-start gap-3">
              <span className="obj-number flex-shrink-0 w-6 h-6 rounded-full bg-[var(--clr-accent)] text-[var(--clr-bg)] text-xs font-bold flex items-center justify-center">
                {index + 1}
              </span>
              <span className="text-[var(--clr-text-sec)]">{objective}</span>
            </li>
          ))}
        </ul>
      </section>

      <div className="lesson-sections">
        {lesson.sections.map((section, sectionIndex) => (
          <section key={section.id} id={section.id} className="lesson-section">
            <header className="lesson-section-header">
              <span className="lesson-section-number">{sectionIndex + 1}</span>
              <h2>{section.title}</h2>
            </header>
            
            <div className="lesson-section-content" dangerouslySetInnerHTML={{ __html: section.content }} />
          </section>
        ))}
      </div>

      <section className="lesson-key-takeaways" aria-labelledby="takeaways-title">
        <h2 id="takeaways-title" className="font-semibold text-[var(--clr-text)] mb-4 flex items-center gap-2">
          <svg className="w-6 h-6 text-[var(--clr-accent)]" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          النقاط الرئيسية للاحتفاظ بها
        </h2>
        <ul className="space-y-3" role="list">
          {lesson.keyTakeaways.map((takeaway, index) => (
            <li key={index} className="flex items-start gap-3">
              <span className="kt-number flex-shrink-0 w-6 h-6 rounded-full bg-[var(--clr-accent-glow)] text-[var(--clr-accent)] text-xs font-bold flex items-center justify-center mt-1">
                {index + 1}
              </span>
              <span className="text-[var(--clr-text-sec)]">{takeaway}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="lesson-terminology" aria-labelledby="terminology-title">
        <h2 id="terminology-title" className="font-semibold text-[var(--clr-text)] mb-4 flex items-center gap-2">
          <svg className="w-6 h-6 text-[var(--clr-accent-sec)]" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
          المصطلحات التقنية المهمة
        </h2>
        <div className="terminology-grid">
          {lesson.terminology.map((term, index) => (
            <div key={index} className="term-card">
              <span className="term-en">{term.en}</span>
              <span className="term-ar">{term.ar}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
});

LessonContent.displayName = 'LessonContent';

export default LessonContent;
