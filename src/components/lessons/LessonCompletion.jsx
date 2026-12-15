import { useProgress } from '../../hooks/useProgress';
import Button from '../Button';

const LessonCompletion = ({ lesson, onComplete, onIncomplete, isComplete }) => {
  const { markLessonComplete, markLessonIncomplete } = useProgress();

  const handleComplete = () => {
    markLessonComplete(lesson.id);
    onComplete?.();
  };

  const handleIncomplete = () => {
    markLessonIncomplete(lesson.id);
    onIncomplete?.();
  };

  return (
    <div className="lesson-completion" aria-labelledby="completion-title">
      <h3 id="completion-title" className="font-semibold text-[var(--clr-text)] mb-4 flex items-center gap-2">
        <svg className="w-5 h-5 text-[var(--clr-accent)]" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        تقدم الدرس
      </h3>
      
      {isComplete ? (
        <div className="lesson-complete-state">
          <div className="lesson-complete-icon" aria-hidden="true">
            <svg className="w-6 h-6 text-[var(--clr-success)]" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
          </div>
          <div className="lesson-complete-text">
            <h4>تم إنجاز هذا الدرس بنجاح!</h4>
            <p>يمكنك مراجعة المحتوى في أي وقت أو الانتقال للدرس التالي.</p>
          </div>
          <Button variant="ghost" size="sm" onClick={handleIncomplete}>
            إلغاء الإنجاز
          </Button>
        </div>
      ) : (
        <div className="lesson-incomplete-state">
          <div className="lesson-incomplete-text">
            <p>أكمل قراءة جميع أقسام الدرس ثم اضغط الزر أدناه لتسجيل تقدمك.</p>
            <p className="text-xs text-[var(--clr-text-muted)]">سيظهر الدرس كمكتمل في مسار التعلم وسيتم حفظ تقدمك محلياً.</p>
          </div>
          <Button variant="primary" size="lg" onClick={handleComplete}>
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            ضع علامة مكتمل
          </Button>
        </div>
      )}
    </div>
  );
};

export default LessonCompletion;
