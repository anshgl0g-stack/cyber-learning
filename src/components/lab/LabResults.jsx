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
      className: 'text-[var(--clr-success)]'
    };
    if (score >= 75) return {
      message: 'جيد جدًا! تحتاج إلى مراجعة بعض التفاصيل.',
      className: 'text-[var(--clr-accent)]'
    };
    if (score >= 50) return {
      message: 'بداية جيدة، لكن هناك مؤشرات تحتاج إلى فهم أفضل.',
      className: 'text-[var(--clr-warning)]'
    };
    return {
      message: 'ننصحك بمراجعة الدرس الخاص بالتصيد الإلكتروني وإعادة المحاولة.',
      className: 'text-[var(--clr-error)]'
    };
  };

  const performance = getPerformanceMessage(score);

  return (
    <div className="lab-results">
      <div className="results-header">
        <div className="results-title-row">
          <h2>نتيجة التحقيق</h2>
          <span className={`results-score ${performance.className}`}>{score}%</span>
        </div>
        <p className={`results-message ${performance.className}`}>{performance.message}</p>
      </div>

      <div className="results-grid">
        <div className="results-card">
          <div className="results-card-value text-[var(--clr-success)]">{totalCorrect}</div>
          <div className="results-card-label">تصنيف صحيح</div>
        </div>
        <div className="results-card">
          <div className="results-card-value text-[var(--clr-error)]">{totalIncorrect}</div>
          <div className="results-card-label">تصنيف خاطئ</div>
        </div>
        <div className="results-card">
          <div className="results-card-value text-[var(--clr-accent)]">{correctSuspicious}</div>
          <div className="results-card-label">مؤشرات مشبوهة مكتشفة</div>
        </div>
        <div className="results-card">
          <div className="results-card-value text-[var(--clr-warning)]">{missedSuspicious}</div>
          <div className="results-card-label">مؤشرات مشبوهة فاتتك</div>
        </div>
      </div>

      <div className="results-details">
        <div className="results-card text-center">
          <div className="results-card-value text-[var(--clr-accent)]">{rejectedTraps}</div>
          <div className="results-card-label">فخاخ تم رفضها بشكل صحيح</div>
        </div>
        <div className="results-card text-center">
          <div className="results-card-value text-[var(--clr-text-sec)]">{attemptCount}</div>
          <div className="results-card-label">عدد المحاولات</div>
        </div>
      </div>

      <div className="results-lessons">
        <h3>🔑 الدروس الرئيسية المستفادة:</h3>
        <ul>
          <li>تحقق دائماً من النطاق الفعلي للمرسل، وليس الاسم المعروض فقط</li>
          <li>HTTPS والقفل الأخضر لا يضمنان شرعية الموقع</li>
          <li>المهاجمون ينسخون الشعارات والتنسيقات بسهولة تامة</li>
          <li>ذكر اسمك لا يثبت أن الرسالة من جهة موثوقة (تصيد موجه)</li>
          <li>لا جهة شرعية تطلب كلمة مرور أو رمز OTP عبر البريد الإلكتروني</li>
          <li>الإلحاح والتهديد بالإغلاق الفوري = مؤشر تصيد قوي</li>
        </ul>
      </div>

      <div className="results-actions">
        <button
          onClick={onRetry}
          className="btn btn--primary btn--lg w-full"
        >
          إعادة المحاولة
        </button>
        <button
          onClick={onBack}
          className="btn btn--secondary btn--lg w-full"
        >
          العودة للمسار
        </button>
      </div>

      {bestScore > score && (
        <div className="results-best">
          أفضل نتيجة لك: <strong>{bestScore}%</strong> — استمر في التحسن!
        </div>
      )}
    </div>
  );
};

export default LabResults;
