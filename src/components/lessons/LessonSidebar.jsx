import { Link, useLocation } from 'react-router-dom';
import { useProgress } from '../../hooks/useProgress';
import { learningPath } from '../../data/learningPath';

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
    }
  };

  return (
    <aside className="lesson-sidebar" aria-label="فهرس الدرس">
      <h3>محتوى الدرس</h3>
      
      <nav className="lesson-sections-nav" aria-label="أقسام الدرس">
        {lesson.sections.map((section, index) => {
          const isCompleted = completedSections.includes(section.id);
          return (
            <Link
              key={section.id}
              href={`#${section.id}`}
              onClick={(e) => {
                e.preventDefault();
                handleSectionClick(section.id);
              }}
              className={`lesson-section-link ${isCompleted ? 'lesson-section-link--completed' : ''}`}
              aria-current={location.hash === `#${section.id}` ? 'location' : undefined}
            >
              <span className={`lesson-section-number ${isCompleted ? 'lesson-section-number--completed' : 'lesson-section-number--pending'}`}>
                {isCompleted ? (
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                ) : (
                  index + 1
                )}
              </span>
              <span className="lesson-section-title">{section.title}</span>
            </Link>
          );
        })}
      </nav>

      <div className="lesson-path-list">
        <h4>الدرس في المسار</h4>
        <nav className="space-y-1" aria-label="دروس المسار">
          {learningPath.lessons.map((l, index) => {
            const lComplete = isLessonComplete(l.id);
            const isCurrent = l.id === lesson.id;
            return (
              <Link
                key={l.id}
                to={`/lesson/${l.slug}`}
                className={`lesson-path-link ${isCurrent ? 'lesson-path-link--current' : ''} ${lComplete && !isCurrent ? 'opacity-70' : ''}`}
                aria-current={isCurrent ? 'page' : undefined}
              >
                <span className={`flex-shrink-0 w-5 h-5 rounded flex items-center justify-center text-xs font-medium ${lComplete ? 'bg-[var(--clr-success)] text-[var(--clr-text)]' : isCurrent ? 'bg-[var(--clr-accent)] text-[var(--clr-bg)]' : 'bg-[var(--clr-surface)] text-[var(--clr-text-muted)]'}`}>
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
    </aside>
  );
};

export default LessonSidebar;
