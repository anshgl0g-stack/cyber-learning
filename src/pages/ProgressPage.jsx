import { useProgress } from '../hooks/useProgress.jsx';
import { learningPath } from '../data/learningPath';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import PageContainer from '../components/PageContainer';
import SectionHeader from '../components/SectionHeader';
import Card, { CardContent } from '../components/Card';
import Button from '../components/Button';

const ProgressPage = () => {
  const { progress, getOverallProgress, getCompletedCount, resetProgress } = useProgress();
  const overallProgress = getOverallProgress(learningPath.totalLessons);
  const completedCount = getCompletedCount();
  const completedLessons = progress.completedLessons;
  const quizScores = progress.quizScores;
  const labResults = progress.labResults;

  const handleReset = () => {
    if (window.confirm('هل أنت متأكد من رغبتك في إعادة تعيين كل التقدم؟ لا يمكن التراجع عن هذا الإجراء.')) {
      resetProgress();
    }
  };

  const phishingLab = labResults['phishing-investigation'];

  return (
    <>
      <Navbar />
      <PageContainer>
        <SectionHeader
          icon="📊"
          title="تقدمي في التعلم"
          subtitle="تتبع رحلتك التعليمية، راجع الدروس المكتملة، ونتائج الاختبارات"
        />

        <div className="progress-metrics">
          <div className="progress-metric">
            <div className="progress-metric-value text-[var(--clr-accent)]">{overallProgress}%</div>
            <div className="progress-metric-label">التقدم الكلي</div>
          </div>
          <div className="progress-metric">
            <div className="progress-metric-value text-[var(--clr-success)]">{completedCount}</div>
            <div className="progress-metric-label">دروس مكتملة</div>
            <div className="progress-metric-sub">من أصل {learningPath.totalLessons} درس</div>
          </div>
          <div className="progress-metric">
            <div className="progress-metric-value text-[var(--clr-accent-sec)]">{Object.keys(quizScores).length}</div>
            <div className="progress-metric-label">اختبارات مكتملة</div>
            {Object.keys(quizScores).length > 0 && (
              <div className="progress-metric-sub">
                متوسط: {Math.round(Object.values(quizScores).reduce((sum, q) => sum + q.percentage, 0) / Object.keys(quizScores).length)}%
              </div>
            )}
          </div>
          <div className="progress-metric">
            <div className="progress-metric-value text-[var(--clr-success)]">{phishingLab ? (phishingLab.bestScore || phishingLab.latestScore || 0) : 0}%</div>
            <div className="progress-metric-label">أفضل نتيجة مختبر</div>
            <div className="progress-metric-sub">
              {phishingLab ? `${phishingLab.attemptCount || 0} محاولة` : 'لم تجرب بعد'}
            </div>
          </div>
        </div>

        <div className="progress-grid">
          {/* Completed Lessons */}
          <Card className="progress-section">
            <div className="progress-section-header">
              <svg className="w-5 h-5 text-[var(--clr-success)]" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <h3>الدروس المكتملة ({completedCount})</h3>
            </div>
            <div className="progress-section-content">
              {completedCount === 0 ? (
                <div className="progress-empty">
                  <span className="progress-empty-icon">📚</span>
                  <p>لم تكمل أي درس بعد</p>
                  <p className="text-[var(--clr-text-muted)] text-sm">ابدأ بالتعلم من <a href="/learning-path" className="text-[var(--clr-accent)] underline">مسار التعلم</a></p>
                </div>
              ) : (
                <div className="space-y-3">
                  {learningPath.lessons
                    .filter(l => completedLessons.includes(l.id))
                    .map((lesson) => (
                      <div key={lesson.id} className="progress-item">
                        <div className="progress-item-icon" aria-hidden="true">
                          <svg className="w-5 h-5 text-[var(--clr-success)]" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                          </svg>
                        </div>
                        <div className="progress-item-info">
                          <h4>{lesson.title}</h4>
                          <p>الدرس {lesson.order} • {lesson.duration}</p>
                        </div>
                        {quizScores[lesson.id] && (
                          <span className="px-3 py-1 rounded-full bg-[var(--clr-accent)]/20 text-[var(--clr-accent)] text-sm font-medium">
                            {quizScores[lesson.id].percentage}% اختبار
                          </span>
                        )}
                      </div>
                    ))}
                </div>
              )}
            </div>
          </Card>

          {/* Quiz Scores */}
          <Card className="progress-section">
            <div className="progress-section-header">
              <svg className="w-5 h-5 text-[var(--clr-accent-sec)]" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              <h3>نتائج الاختبارات ({Object.keys(quizScores).length})</h3>
            </div>
            <div className="progress-section-content">
              {Object.keys(quizScores).length === 0 ? (
                <div className="progress-empty">
                  <span className="progress-empty-icon">📝</span>
                  <p>لم تكمل أي اختبار بعد</p>
                  <p className="text-[var(--clr-text-muted)] text-sm">الاختبارات تظهر بعد إكمال كل درس</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {Object.entries(quizScores).map(([lessonId, score]) => {
                    const lesson = learningPath.lessons.find(l => l.id === lessonId);
                    return (
                      <div key={lessonId} className="progress-item">
                        <div className="progress-item-info">
                          <h4>{lesson?.title || lessonId}</h4>
                          <p>{score.score}/{score.total} إجابات صحيحة</p>
                        </div>
                        <div className="text-right">
                          <p className={`text-2xl font-bold ${score.percentage >= 70 ? 'text-[var(--clr-success)]' : score.percentage >= 50 ? 'text-[var(--clr-warning)]' : 'text-[var(--clr-error)]'}`}>
                            {score.percentage}%
                          </p>
                          <p className="text-xs text-[var(--clr-text-muted)]">
                            {new Date(score.completedAt).toLocaleDateString('ar-SA')}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </Card>
        </div>

        {/* Lab Results */}
        {phishingLab && (
          <Card className="progress-section mb-8">
            <div className="progress-section-header">
              <svg className="w-5 h-5 text-[var(--clr-accent)]" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <h3>مختبر التصيد الإلكتروني</h3>
            </div>
            <div className="progress-section-content">
              <div className="progress-lab-grid">
                <div className="progress-lab-card">
                  <div className="progress-lab-value text-[var(--clr-accent)]">{phishingLab.bestScore || phishingLab.latestScore || 0}%</div>
                  <div className="progress-lab-label">أفضل نتيجة</div>
                </div>
                <div className="progress-lab-card">
                  <div className="progress-lab-value text-[var(--clr-accent-sec)]">{phishingLab.latestScore || 0}%</div>
                  <div className="progress-lab-label">آخر محاولة</div>
                </div>
                <div className="progress-lab-card">
                  <div className="progress-lab-value text-[var(--clr-text)]">{phishingLab.attemptCount || 0}</div>
                  <div className="progress-lab-label">عدد المحاولات</div>
                </div>
                <div className="progress-lab-card">
                  <div className="progress-lab-value text-[var(--clr-success)]">
                    {phishingLab.totalCorrect || (phishingLab.correctSuspicious || 0) + (phishingLab.rejectedTraps || 0)}
                  </div>
                  <div className="progress-lab-label">إجمالي التصنيفات الصحيحة</div>
                </div>
              </div>

              <div className="progress-detail-grid">
                <div className="progress-detail-card">
                  <p>مؤشرات مشبوهة مكتشفة</p>
                  <div className="value text-[var(--clr-success)]">{phishingLab.correctSuspicious || 0} / 8</div>
                </div>
                <div className="progress-detail-card">
                  <p>فخاخ تم رفضها بشكل صحيح</p>
                  <div className="value text-[var(--clr-accent)]">{phishingLab.rejectedTraps || 0} / 4</div>
                </div>
                <div className="progress-detail-card">
                  <p>مؤشرات مشبوهة فاتتك</p>
                  <div className="value text-[var(--clr-warning)]">{phishingLab.missedSuspicious || 0} / 8</div>
                </div>
                <div className="progress-detail-card">
                  <p>آخر محاولة</p>
                  <div className="value text-[var(--clr-text)]">
                    {phishingLab.completedAt ? new Date(phishingLab.completedAt).toLocaleDateString('ar-SA') : '—'}
                  </div>
                </div>
              </div>

              <div className="progress-note">
                <strong>ملاحظة:</strong> يمكنك إعادة محاولة المختبر من <a href="/lab" className="underline hover:text-[var(--clr-accent-hover)]">صفحة مختبر السايبر</a> لتحسين نتيجتك.
              </div>
            </div>
          </Card>
        )}

        {!phishingLab && (
          <Card className="progress-section mb-8">
            <div className="progress-section-header">
              <svg className="w-5 h-5 text-[var(--clr-accent)]" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <h3>نتائج المختبر (0)</h3>
            </div>
            <div className="progress-section-content">
              <div className="progress-empty">
                <span className="progress-empty-icon">🔬</span>
                <p>لم تكمل مختبر التصيد الإلكتروني بعد</p>
                <p className="text-[var(--clr-text-muted)] text-sm">جرب مهاراتك من <a href="/lab" className="text-[var(--clr-accent)] underline">صفحة المختبر</a></p>
              </div>
            </div>
          </Card>
        )}

        {/* Account Info */}
        <Card className="progress-account mb-8">
          <div className="progress-account-header">
            <svg className="w-5 h-5 text-[var(--clr-accent-sec)]" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
            <h3>معلومات الحساب</h3>
          </div>
          <div className="progress-account-content">
            <div className="progress-account-item">
              <p>بدء التعلم</p>
              <div className="value">{progress.startedAt ? new Date(progress.startedAt).toLocaleDateString('ar-SA') : '—'}</div>
            </div>
            <div className="progress-account-item">
              <p>آخر نشاط</p>
              <div className="value">{progress.lastActiveAt ? new Date(progress.lastActiveAt).toLocaleDateString('ar-SA') : '—'}</div>
            </div>
            <div className="progress-account-item">
              <p>التخزين</p>
              <div className="value">LocalStorage (المتصفح)</div>
            </div>
          </div>
        </Card>

        {/* Reset Progress */}
        <Card className="progress-reset">
          <div className="progress-reset-content">
            <div className="progress-reset-text">
              <h4>إعادة تعيين التقدم</h4>
              <p>سيؤدي هذا لحذف جميع الدروس المكتملة، نتائج الاختبارات، وتقدم المختبر. لا يمكن التراجع.</p>
            </div>
            <Button variant="danger" onClick={handleReset}>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
              إعادة تعيين كل التقدم
            </Button>
          </div>
        </Card>
      </PageContainer>
      <Footer />
    </>
  );
};

export default ProgressPage;
