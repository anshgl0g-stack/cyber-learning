import { Link, useLocation } from 'react-router-dom';
import { useProgress } from '../../hooks/useProgress';
import { learningPath } from '../../data/learningPath';
import { lessonsContent } from '../../data/lessonsContent';

const LessonSidebar = ({ lesson }) => {
  const location = useLocation();
  const { isLessonComplete, getLessonProgress } = useProgress();
  const currentLessonIndex = learningPath.lessons.findIndex(l => l.id === lesson.id);
  const lessonProgress = getLessonProgress(lesson.id);
  const completedSections = lessonProgress.completedSections || [];
  
  const handleSectionClick = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      if (!completedSections.includes(sectionId)) {
        // Update progress via the context - we'd need a function for this
        // For now, just scroll
      }
    }
  };

  return (
    <aside className="lesson-sidebar hidden lg:block sticky top-24 max-h-[calc(100vh-8rem)] overflow-y-auto pr-6 border-r border-[var(--color-border-primary)]" aria-label="فهرس الدرس">
      <div className="sticky top-24">
        <h3 className="font-semibold text-[var(--color-text-primary)] mb-4 pb-3 border-b border-[var(--color-border-primary)]">
          محتوى الدرس
        </h3>
        
        <nav className="space-y-1" aria-label="أقسام الدرس">
          {lesson.sections.map((section, index) => {
            const isCompleted = completedSections.includes(section.id);
            const isCurrent = false; // Could be enhanced with scroll spy
            return (
              <Link
                key={section.id}
                href={`#${section.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleSectionClick(section.id);
                }}
                className={`
                  flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all duration-200
                  ${isCurrent 
                    ? 'bg-[var(--color-accent-primary-light)] text-[var(--color-accent-primary)]' 
                    : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] hover:bg-[var(--color-bg-tertiary)]'
                  }
                  ${isCompleted ? 'opacity-70' : ''}
                `}
                aria-current={isCurrent ? 'location' : undefined}
              >
                <span className={`
                  flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-xs font-medium
                  ${isCompleted 
                    ? 'bg-[var(--color-accent-success)] text-white' 
                    : isCurrent 
                      ? 'bg-[var(--color-accent-primary)] text-[var(--color-text-inverse)]' 
                      : 'bg-[var(--color-bg-tertiary)] text-[var(--color-text-muted)]'
                  }
                `}>
                  {isCompleted ? (
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                  ) : (
                    index + 1
                  )}
                </span>
                <span className="truncate pr-2">{section.title}</span>
              </Link>
            );
          })}
        </nav>

        <div className="mt-6 pt-4 border-t border-[var(--color-border-primary)]">
          <h4 className="font-medium text-[var(--color-text-secondary)] mb-3">الدرس في المسار</h4>
          <nav className="space-y-1" aria-label="دروس المسار">
            {learningPath.lessons.map((l, index) => {
              const lComplete = isLessonComplete(l.id);
              const isCurrent = l.id === lesson.id;
              return (
                <Link
                  key={l.id}
                  to={`/lesson/${l.slug}`}
                  className={`
                    flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-all duration-200
                    ${isCurrent
                      ? 'bg-[var(--color-accent-primary-light)] text-[var(--color-accent-primary)]'
                      : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] hover:bg-[var(--color-bg-tertiary)]'
                    }
                    ${lComplete && !isCurrent ? 'opacity-70' : ''}
                  `}
                  aria-current={isCurrent ? 'page' : undefined}
                >
                  <span className={`
                    flex-shrink-0 w-5 h-5 rounded flex items-center justify-center text-xs font-medium
                    ${lComplete
                      ? 'bg-[var(--color-accent-success)] text-white'
                      : isCurrent
                        ? 'bg-[var(--color-accent-primary)] text-[var(--color-text-inverse)]'
                        : 'bg-[var(--color-bg-tertiary)] text-[var(--color-text-muted)]'
                    }
                  `}>
                    {lComplete ? (
                      <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                    ) : (
                      index + 1
                    )}
                  </span>
                  <span className="truncate">{l.title}</span>
                </Link>
              );
            })}
          </nav>
        </div>
      </div>
    </aside>
  );
};

export default LessonSidebar;