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
    <div className="lesson-completion mt-8 p-6 rounded-xl bg-[var(--color-bg-card)] border border-[var(--color-border-primary)]" aria-labelledby="completion-title">
      <h3 id="completion-title" className="flex items-center gap-2 text-[var(--color-text-primary)] text-lg font-semibold mb-4">
        <svg className="w-5 h-5 text-[var(--color-accent-primary)]" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        تقدم الدرس
      </h3>
      
      {isComplete ? (
        <div className="flex items-center gap-4 p-4 rounded-lg bg-[var(--color-accent-success)]/10 border border-[var(--color-accent-success)]/30">
          <div className="flex-shrink-0 w-12 h-12 rounded-full bg-[var(--color-accent-success)]/20 flex items-center justify-center">
            <svg className="w-6 h-6 text-[var(--color-accent-success)]" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
          </div>
          <div>
            <p className="font-medium text-[var(--color-accent-success)]">تم إنجاز هذا الدرس بنجاح!</p>
            <p className="text-sm text-[var(--color-text-secondary)] mt-1">يمكنك مراجعة المحتوى في أي وقت أو الانتقال للدرس التالي.</p>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={handleIncomplete}
            className="ml-auto"
          >
            إلغاء الإنجاز
          </Button>
        </div>
      ) : (
        <div className="flex items-center gap-4">
          <div className="flex-1">
            <p className="text-[var(--color-text-secondary)]">أكمل قراءة جميع أقسام الدرس ثم اضغط الزر أدناه لتسجيل تقدمك.</p>
            <p className="text-sm text-[var(--color-text-muted)] mt-1">سيظهر الدرس كمكتمل في مسار التعلم وسيتم حفظ تقدمك محلياً.</p>
          </div>
          <Button
            variant="primary"
            size="lg"
            onClick={handleComplete}
            leftIcon={
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
            }
          >
            ضع علامة مكتمل
          </Button>
        </div>
      )}
    </div>
  );
};

export default LessonCompletion;