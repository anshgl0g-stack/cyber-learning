const LabResults = ({ 
  score, 
  totalCorrect, 
  totalIncorrect, 
  correctSuspicious, 
  missedSuspicious, 
  rejectedTraps, 
  attemptCount, 
  bestScore,
  onRetry,
  onBack
}) => {
  const getPerformanceMessage = (score) => {
    if (score >= 90) return {
      message: 'ممتاز! لديك قدرة قوية على اكتشاف مؤشرات التصيد.',
      className: 'text-[var(--color-accent-success)]'
    };
    if (score >= 75) return {
      message: 'جيد جدًا! تحتاج إلى مراجعة بعض التفاصيل.',
      className: 'text-[var(--color-accent-primary)]'
    };
    if (score >= 50) return {
      message: 'بداية جيدة، لكن هناك مؤشرات تحتاج إلى فهم أفضل.',
      className: 'text-[var(--color-accent-warning)]'
    };
    return {
      message: 'ننصحك بمراجعة الدرس الخاص بالتصيد الإلكتروني وإعادة المحاولة.',
      className: 'text-[var(--color-accent-danger)]'
    };
  };

  const performance = getPerformanceMessage(score);

  return (
    <div className="lab-results animate-slide-up">
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold text-[var(--color-text-primary)]">نتيجة التحقيق</h2>
          <span className={`text-xl font-bold ${performance.className}`}>{score}%</span>
        </div>
        <p className={`text-lg ${performance.className}`}>{performance.message}</p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div className="p-4 rounded-lg bg-[var(--color-bg-card)] border border-[var(--color-border-primary)] text-center">
          <div className="text-3xl font-bold text-[var(--color-accent-success)]">{totalCorrect}</div>
          <div className="text-sm text-[var(--color-text-secondary)]">تصنيف صحيح</div>
        </div>
        <div className="p-4 rounded-lg bg-[var(--color-bg-card)] border border-[var(--color-border-primary)] text-center">
          <div className="text-3xl font-bold text-[var(--color-accent-danger)]">{totalIncorrect}</div>
          <div className="text-sm text-[var(--color-text-secondary)]">تصنيف خاطئ</div>
        </div>
        <div className="p-4 rounded-lg bg-[var(--color-bg-card)] border border-[var(--color-border-primary)] text-center">
          <div className="text-3xl font-bold text-[var(--color-accent-primary)]">{correctSuspicious}</div>
          <div className="text-sm text-[var(--color-text-secondary)]">مؤشرات مشبوهة مكتشفة</div>
        </div>
        <div className="p-4 rounded-lg bg-[var(--color-bg-card)] border border-[var(--color-border-primary)] text-center">
          <div className="text-3xl font-bold text-[var(--color-accent-warning)]">{missedSuspicious}</div>
          <div className="text-sm text-[var(--color-text-secondary)]">مؤشرات مشبوهة فاتتك</div>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-4 mb-8">
        <div className="p-4 rounded-lg bg-[var(--color-bg-card)] border border-[var(--color-border-primary)] text-center">
          <div className="text-3xl font-bold text-[var(--color-accent-primary)]">{rejectedTraps}</div>
          <div className="text-sm text-[var(--color-text-secondary)]">فخاخ تم رفضها correctamente</div>
        </div>
        <div className="p-4 rounded-lg bg-[var(--color-bg-card)] border border-[var(--color-border-primary)] text-center">
          <div className="text-3xl font-bold text-[var(--color-text-muted)]">{attemptCount}</div>
          <div className="text-sm text-[var(--color-text-secondary)]">عدد المحاولات</div>
        </div>
      </div>

      <div className="mb-8 p-4 rounded-lg bg-[var(--color-accent-primary-light)] border border-[var(--color-accent-primary)]/30">
        <h3 className="font-semibold text-[var(--color-accent-primary)] mb-3">🔑 الدروس الرئيسية المستفادة:</h3>
        <ul className="space-y-2 text-sm text-[var(--color-text-secondary)]">
          <li>• تحقق دائماً من النطاق الفعلي للمرسل، وليس الاسم المعروض فقط</li>
          <li>• HTTPS والقفل الأخضر لا يضمنان شرعية الموقع</li>
          <li>• المهاجمون ينسخون الشعارات والتنسيقات بسهولة تامة</li>
          <li>• ذكر اسمك لا يثبت أن الرسالة من جهة موثوقة (Spear Phishing)</li>
          <li>• لا جهة شرعية تطلب كلمة مرور أو رمز OTP عبر البريد الإلكتروني</li>
          <li>• الإلحاح والتهديد بالإغلاق الفوري = مؤشر تصيد قوي</li>
        </ul>
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        <button
          onClick={onRetry}
          className="flex-1 px-6 py-3 rounded-lg bg-[var(--color-accent-primary)] text-[var(--color-text-inverse)] font-medium hover:bg-[var(--color-accent-primary-hover)] transition-colors"
        >
          إعادة المحاولة
        </button>
        <button
          onClick={onBack}
          className="flex-1 px-6 py-3 rounded-lg bg-[var(--color-bg-tertiary)] text-[var(--color-text-secondary)] font-medium hover:bg-[var(--color-bg-card-hover)] hover:text-[var(--color-text-primary)] border border-[var(--color-border-primary)] transition-colors"
        >
          العودة للمسار
        </button>
      </div>

      {bestScore > score && (
        <div className="mt-4 p-3 rounded-lg bg-[var(--color-accent-secondary-light)] border border-[var(--color-accent-secondary)]/30">
          <p className="text-sm text-[var(--color-accent-secondary)]">
            أفضل نتيجة لك: <strong>{bestScore}%</strong> — استمر في التحسن!
          </p>
        </div>
      )}
    </div>
  );
};

export default LabResults;