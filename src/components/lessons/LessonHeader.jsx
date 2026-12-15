import { Link } from 'react-router-dom';
import { useProgress } from '../../hooks/useProgress';
import Button from '../Button';
import Card from '../Card';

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
    <header className="lesson-header">
      <div className="lesson-header-inner">
        <div className="flex items-start gap-4">
          {showBack && onBack && (
            <Link
              to={onBack}
              className="lesson-back"
              aria-label="العودة لمسار التعلم"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              <span>مسار التعلم</span>
            </Link>
          )}
          <div>
            <div className="flex items-center gap-3 mb-2">
              <span className="text-[var(--clr-accent)] text-lg font-medium">
                الدرس {lesson.order} من {learningPath.lessons.length}
              </span>
              {isComplete && (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--clr-success)]/20 text-[var(--clr-success)] text-xs font-medium">
                  <svg className="w-4 h-4 text-[var(--clr-success)]" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  مكتمل
                </span>
              )}
            </div>
            <h1 className="text-[var(--clr-text)] leading-tight">{lesson.title}</h1>
            <p className="mt-2 text-[var(--clr-text-sec)] max-w-3xl">{lesson.description}</p>
          </div>
        </div>

        <div className="lesson-meta">
          <div className="lesson-meta-item direction-ltr">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span>{lesson.duration}</span>
          </div>
          {quizScore && (
            <div className="lesson-meta-item direction-ltr">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 11a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span className="font-medium text-[var(--clr-accent)]">نتيجة الاختبار: {quizScore.percentage}%</span>
            </div>
          )}
        </div>

        <div className="lesson-term-tags">
          {lesson.terminology.slice(0, 4).map((term, index) => (
            <span key={index} className="lesson-tag">
              <code>{term.en}</code>
              <span className="text-xs hidden sm:inline">{term.ar.split(' - ')[0]}</span>
            </span>
          ))}
          {lesson.terminology.length > 4 && (
            <span className="lesson-tag">+{lesson.terminology.length - 4} مصطلحات أخرى</span>
          )}
        </div>
      </div>
    </header>
  );
};

export default LessonHeader;
