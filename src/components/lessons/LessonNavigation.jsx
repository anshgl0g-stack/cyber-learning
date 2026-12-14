import { Link } from 'react-router-dom';
import { useProgress } from '../../hooks/useProgress';
import Button from '../Button';
import { learningPath } from '../../data/learningPath';

const LessonNavigation = ({ lesson }) => {
  const { isLessonComplete, markLessonComplete, markLessonIncomplete } = useProgress();
  const isComplete = isLessonComplete(lesson.id);
  
  const currentIndex = learningPath.lessons.findIndex(l => l.id === lesson.id);
  const prevLesson = currentIndex > 0 ? learningPath.lessons[currentIndex - 1] : null;
  const nextLesson = currentIndex < learningPath.lessons.length - 1 ? learningPath.lessons[currentIndex + 1] : null;
  const isLastLesson = currentIndex === learningPath.lessons.length - 1;

  const handleCompleteToggle = () => {
    if (isComplete) {
      markLessonIncomplete(lesson.id);
    } else {
      markLessonComplete(lesson.id);
    }
  };

  return (
    <nav className="lesson-navigation mt-12 pt-8 border-t border-[var(--color-border-primary)]" aria-label="تنقل الدرس">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
        <div className="flex flex-col md:flex-row items-start md:items-center gap-4 flex-1">
          {prevLesson && (
            <Link
              to={`/lesson/${prevLesson.slug}`}
              className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[var(--color-bg-tertiary)] text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] hover:bg-[var(--color-bg-card-hover)] border border-[var(--color-border-primary)] transition-all duration-200"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              <div className="hidden sm:block text-right">
                <span className="block text-xs text-[var(--color-text-muted)]">الدرس السابق</span>
                <span className="font-medium">{prevLesson.title}</span>
              </div>
            </Link>
          )}

          <Link
            to="/learning-path"
            className="flex items-center gap-2 px-4 py-2.5 rounded-lg text-[var(--color-text-secondary)] hover:text-[var(--color-accent-primary)] transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            <span className="hidden sm:inline">مسار التعلم</span>
          </Link>
        </div>

        <div className="flex items-center gap-3 flex-wrap">
          <Button
            variant={isComplete ? 'secondary' : 'primary'}
            onClick={handleCompleteToggle}
            leftIcon={isComplete ? (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
            )}
          >
            {isComplete ? 'تم الإنجاز' : 'أكمل الدرس'}
          </Button>

          {nextLesson && (
            <Link
              to={`/lesson/${nextLesson.slug}`}
              className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[var(--color-accent-primary)] text-[var(--color-text-inverse)] hover:bg-[var(--color-accent-primary-hover)] border border-transparent transition-all duration-200"
            >
              <div className="hidden sm:block text-left">
                <span className="block text-xs text-[var(--color-text-inverse)]/80">الدرس التالي</span>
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
              className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[var(--color-accent-secondary)] text-white hover:bg-[var(--color-accent-secondary-hover)] border border-transparent transition-all duration-200"
            >
              <div className="hidden sm:block text-left">
                <span className="block text-xs text-white/80">التالي</span>
                <span className="font-medium">مختبر السايبر</span>
              </div>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          )}
        </div>
      </div>

      <div className="mt-6 flex items-center justify-center gap-4 text-sm text-[var(--color-text-muted)]">
        <span className="flex items-center gap-1.5">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          الدرس {lesson.order} من {learningPath.lessons.length}
        </span>
        <span className="flex items-center gap-1.5">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          مدة تقديرية: {lesson.duration}
        </span>
      </div>
    </nav>
  );
};

export default LessonNavigation;