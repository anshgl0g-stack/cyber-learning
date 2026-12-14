import { Link } from 'react-router-dom';
import { useProgress } from '../../hooks/useProgress';
import Button from '../Button';
import Card, { CardContent } from '../Card';

const LessonHeader = ({
  lesson,
  learningPath,
  onBack,
  showBack = true,
}) => {
  const { isLessonComplete, getQuizScore } = useProgress();
  const isComplete = isLessonComplete(lesson.id);
  const quizScore = getQuizScore(lesson.id);

  return (
    <header className="lesson-header mb-8">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
        <div className="flex items-start gap-4">
          {showBack && onBack && (
            <Link
              to={onBack}
              className="flex-shrink-0 flex items-center gap-2 px-4 py-2 rounded-lg text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] hover:bg-[var(--color-bg-tertiary)] transition-colors"
              aria-label="العودة لمسار التعلم"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              <span className="hidden sm:inline">مسار التعلم</span>
            </Link>
          )}
          <div>
            <div className="flex items-center gap-3 mb-2">
              <span className="text-[var(--color-accent-primary)] text-lg font-medium">
                الدرس {lesson.order} من {learningPath.lessons.length}
              </span>
              {isComplete && (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--color-accent-success)]/20 text-[var(--color-accent-success)] text-sm font-medium">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  مكتمل
                </span>
              )}
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-[var(--color-text-primary)] leading-tight">
              {lesson.title}
            </h1>
            <p className="mt-2 text-[var(--color-text-secondary)] max-w-3xl">
              {lesson.description}
            </p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 flex-shrink-0">
          <div className="flex items-center gap-4 text-sm text-[var(--color-text-secondary)]">
            <span className="flex items-center gap-1.5">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              {lesson.duration}
            </span>
            {quizScore && (
              <span className="flex items-center gap-1.5">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 11a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span className="font-medium text-[var(--color-accent-primary)]">
                  نتيجة الاختبار: {quizScore.percentage}%
                </span>
              </span>
            )}
          </div>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {lesson.terminology.slice(0, 4).map((term, index) => (
          <span
            key={index}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[var(--color-bg-tertiary)] text-[var(--color-text-secondary)] text-sm border border-[var(--color-border-primary)]"
          >
            <span className="font-mono text-[var(--color-accent-primary)]">{term.en}</span>
            <span className="text-xs hidden sm:inline">{term.ar.split(' - ')[0]}</span>
          </span>
        ))}
        {lesson.terminology.length > 4 && (
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[var(--color-bg-tertiary)] text-[var(--color-text-muted)] text-sm border border-[var(--color-border-primary)]">
            +{lesson.terminology.length - 4} مصطلحات أخرى
          </span>
        )}
      </div>
    </header>
  );
};

export default LessonHeader;