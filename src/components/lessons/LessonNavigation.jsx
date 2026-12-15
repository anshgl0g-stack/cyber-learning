import { Link } from 'react-router-dom';
import { useProgress } from '../../hooks/useProgress';
import Button from '../Button';
import { learningPath } from '../../data/learningPath';

const LessonNavigation = ({ lesson }) => {
  const { isLessonComplete } = useProgress();
  const isComplete = isLessonComplete(lesson.id);
  
  const currentIndex = learningPath.lessons.findIndex(l => l.id === lesson.id);
  const prevLesson = currentIndex > 0 ? learningPath.lessons[currentIndex - 1] : null;
  const nextLesson = currentIndex < learningPath.lessons.length - 1 ? learningPath.lessons[currentIndex + 1] : null;
  const isLastLesson = currentIndex === learningPath.lessons.length - 1;

  return (
    <nav className="lesson-navigation" aria-label="تنقل الدرس">
      <div className="lesson-nav-inner">
        <div className="lesson-nav-prev-next">
          {prevLesson && (
            <Link
              to={`/lesson/${prevLesson.slug}`}
              className="lesson-nav-link"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              <div className="flex flex-col">
                <span className="text-xs text-[var(--clr-text-muted)]">الدرس السابق</span>
                <span className="font-medium">{prevLesson.title}</span>
              </div>
            </Link>
          )}

          <Link
            to="/learning-path"
            className="lesson-nav-link"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            <span className="hidden sm:inline">مسار التعلم</span>
          </Link>

          {nextLesson && (
            <Link
              to={`/lesson/${nextLesson.slug}`}
              className="lesson-nav-link lesson-nav-link--secondary"
            >
              <div className="flex flex-col">
                <span className="text-xs text-[var(--clr-bg)]/80">الدرس التالي</span>
                <span className="font-medium">{nextLesson.title}</span>
              </div>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          )}

          {isLastLesson && (
            <Link
              to="/lab"
              className="lesson-nav-link lesson-nav-link--primary"
            >
              <div className="flex flex-col">
                <span className="text-xs text-[var(--clr-bg)]/80">التالي</span>
                <span className="font-medium">مختبر السايبر</span>
              </div>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          )}
        </div>

        <div className="lesson-nav-meta">
          <div className="flex items-center gap-1.5">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span>الدرس {lesson.order} من {learningPath.lessons.length}</span>
          </div>
          <div className="flex items-center gap-1.5 mt-2 sm:mt-0">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span>مدة تقديرية: {lesson.duration}</span>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default LessonNavigation;
