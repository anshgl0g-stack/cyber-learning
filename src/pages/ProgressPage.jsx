import { useProgress } from '../hooks/useProgress.jsx';
import { learningPath } from '../data/learningPath';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import PageContainer from '../components/PageContainer';
import SectionHeader from '../components/SectionHeader';
import Card, { CardContent, CardHeader, CardTitle } from '../components/Card';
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

  // Get phishing lab result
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

        <div className="grid md:grid-cols-4 gap-6 mb-10">
          <Card hover className="text-center">
            <CardContent className="py-2">
              <div className="text-4xl md:text-5xl font-bold text-[var(--color-accent-primary)] mb-2">
                {overallProgress}%
              </div>
              <div className="text-[var(--color-text-secondary)]">التقدم الكلي</div>
              <div className="mt-4 h-2 bg-[var(--color-bg-tertiary)] rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-[var(--color-accent-primary)] to-[var(--color-accent-secondary)] rounded-full transition-all duration-500"
                  style={{ width: `${overallProgress}%` }}
                />
              </div>
            </CardContent>
          </Card>
          <Card hover className="text-center">
            <CardContent className="py-2">
              <div className="text-4xl md:text-5xl font-bold text-[var(--color-accent-success)] mb-2">
                {completedCount}
              </div>
              <div className="text-[var(--color-text-secondary)]">دروس مكتملة</div>
              <div className="text-sm text-[var(--color-text-muted)] mt-1">من أصل {learningPath.totalLessons} درس</div>
            </CardContent>
          </Card>
          <Card hover className="text-center">
            <CardContent className="py-2">
              <div className="text-4xl md:text-5xl font-bold text-[var(--color-accent-secondary)] mb-2">
                {Object.keys(quizScores).length}
              </div>
              <div className="text-[var(--color-text-secondary)]">اختبارات مكتملة</div>
              <div className="text-sm text-[var(--color-text-muted)] mt-1">
                {Object.keys(quizScores).length > 0 && (
                  <>
                    متوسط: {Math.round(Object.values(quizScores).reduce((sum, q) => sum + q.percentage, 0) / Object.keys(quizScores).length)}%
                  </>
                )}
              </div>
            </CardContent>
          </Card>
          <Card hover className="text-center">
            <CardContent className="py-2">
              <div className="text-4xl md:text-5xl font-bold text-[var(--color-accent-primary)] mb-2">
                {phishingLab ? phishingLab.bestScore || phishingLab.latestScore || 0 : 0}%
              </div>
              <div className="text-[var(--color-text-secondary)]">أفضل نتيجة مختبر</div>
              <div className="text-sm text-[var(--color-text-muted)] mt-1">
                {phishingLab ? `${phishingLab.attemptCount || 0} محاولة` : 'لم تجرب بعد'}
              </div>
            </CardContent          >
          </Card>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 mb-10">
          {/* Completed Lessons */}
          <Card>
            <CardHeader>
              <CardTitle>✅ الدروس المكتملة ({completedCount})</CardTitle>
            </CardHeader>
            <CardContent>
              {completedCount === 0 ? (
                <div className="text-center py-12">
                  <div className="text-4xl mb-3">📚</div>
                  <p className="text-[var(--color-text-secondary)] mb-4">لم تكمل أي درس بعد</p>
                  <p className="text-[var(--color-text-muted)] text-sm">ابدأ بالتعلم من <a href="/learning-path" className="text-[var(--color-accent-primary)] hover:underline">مسار التعلم</a></p>
                </div>
              ) : (
                <div className="space-y-3">
                  {learningPath.lessons
                    .filter(l => completedLessons.includes(l.id))
                    .map((lesson) => (
                      <div key={lesson.id} className="flex items-center gap-4 p-3 rounded-lg bg-[var(--color-bg-tertiary)] border border-[var(--color-border-primary)]">
                        <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-[var(--color-accent-success)]/20 flex items-center justify-center text-[var(--color-accent-success)]">
                          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                          </svg>
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-[var(--color-text-primary)] truncate">{lesson.title}</p>
                          <p className="text-sm text-[var(--color-text-muted)]">الدرس {lesson.order} • {lesson.duration}</p>
                        </div>
                        {quizScores[lesson.id] && (
                          <span className="px-3 py-1 rounded-full bg-[var(--color-accent-primary)]/20 text-[var(--color-accent-primary)] text-sm font-medium">
                            {quizScores[lesson.id].percentage}% اختبار
                          </span>
                        )}
                      </div>
                    ))}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Quiz Scores */}
          <Card>
            <CardHeader>
              <CardTitle>📝 نتائج الاختبارات ({Object.keys(quizScores).length})</CardTitle>
            </CardHeader>
            <CardContent>
              {Object.keys(quizScores).length === 0 ? (
                <div className="text-center py-12">
                  <div className="text-4xl mb-3">📝</div>
                  <p className="text-[var(--color-text-secondary)] mb-4">لم تكمل أي اختبار بعد</p>
                  <p className="text-[var(--color-text-muted)] text-sm">الاختبارات تظهر بعد إكمال كل درس</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {Object.entries(quizScores).map(([lessonId, score]) => {
                    const lesson = learningPath.lessons.find(l => l.id === lessonId);
                    return (
                      <div key={lessonId} className="flex items-center justify-between p-3 rounded-lg bg-[var(--color-bg-tertiary)] border border-[var(--color-border-primary)]">
                        <div>
                          <p className="font-medium text-[var(--color-text-primary)]">{lesson?.title || lessonId}</p>
                          <p className="text-sm text-[var(--color-text-muted)]">{score.score}/{score.total} إجابات صحيحة</p>
                        </div>
                        <div className="text-right">
                          <p className={`text-2xl font-bold ${score.percentage >= 70 ? 'text-[var(--color-accent-success)]' : score.percentage >= 50 ? 'text-[var(--color-accent-warning)]' : 'text-[var(--color-accent-danger)]'}`}>
                            {score.percentage}%
                          </p>
                          <p className="text-xs text-[var(--color-text-muted)]">
                            {new Date(score.completedAt).toLocaleDateString('ar-SA')}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Lab Results - Updated with real data */}
        {phishingLab && (
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>🔬 مختبر التصيد الإلكتروني</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="grid md:grid-cols-4 gap-4">
                  <div className="p-4 rounded-lg bg-[var(--color-bg-tertiary)] border border-[var(--color-border-primary)] text-center">
                    <div className="text-2xl font-bold text-[var(--color-accent-primary)]">{phishingLab.bestScore || phishingLab.latestScore || 0}%</div>
                    <div className="text-sm text-[var(--color-text-secondary)]">أفضل نتيجة</div>
                  </div>
                  <div className="p-4 rounded-lg bg-[var(--color-bg-tertiary)] border border-[var(--color-border-primary)] text-center">
                    <div className="text-2xl font-bold text-[var(--color-accent-secondary)]">{phishingLab.latestScore || 0}%</div>
                    <div className="text-sm text-[var(--color-text-secondary)]">آخر محاولة</div>
                  </div>
                  <div className="p-4 rounded-lg bg-[var(--color-bg-tertiary)] border border-[var(--color-border-primary)] text-center">
                    <div className="text-2xl font-bold text-[var(--color-text-primary)]">{phishingLab.attemptCount || 0}</div>
                    <div className="text-sm text-[var(--color-text-secondary)]">عدد المحاولات</div>
                  </div>
                  <div className="p-4 rounded-lg bg-[var(--color-bg-tertiary)] border border-[var(--color-border-primary)] text-center">
                    <div className="text-2xl font-bold text-[var(--color-accent-success)]">
                      {phishingLab.totalCorrect || (phishingLab.correctSuspicious || 0) + (phishingLab.rejectedTraps || 0)}
                    </div>
                    <div className="text-sm text-[var(--color-text-secondary)]">إجمالي التصنيفات الصحيحة</div>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="p-3 rounded-lg bg-[var(--color-bg-tertiary)] border border-[var(--color-border-primary)]">
                    <p className="text-sm text-[var(--color-text-muted)]">مؤشرات مشبوهة مكتشفة</p>
                    <p className="text-xl font-bold text-[var(--color-accent-success)]">{phishingLab.correctSuspicious || 0} / 8</p>
                  </div>
                  <div className="p-3 rounded-lg bg-[var(--color-bg-tertiary)] border border-[var(--color-border-primary)]">
                    <p className="text-sm text-[var(--color-text-muted)]">فخاخ تم رفضها correctamente</p>
                    <p className="text-xl font-bold text-[var(--color-accent-primary)]">{phishingLab.rejectedTraps || 0} / 4</p>
                  </div>
                  <div className="p-3 rounded-lg bg-[var(--color-bg-tertiary)] border border-[var(--color-border-primary)]">
                    <p className="text-sm text-[var(--color-text-muted)]">مؤشرات مشبوهة فاتتك</p>
                    <p className="text-xl font-bold text-[var(--color-accent-warning)]">{phishingLab.missedSuspicious || 0} / 8</p>
                  </div>
                  <div className="p-3 rounded-lg bg-[var(--color-bg-tertiary)] border border-[var(--color-border-primary)]">
                    <p className="text-sm text-[var(--color-text-muted)]">آخر محاولة</p>
                    <p className="text-base font-medium text-[var(--color-text-primary)]">
                      {phishingLab.completedAt ? new Date(phishingLab.completedAt).toLocaleDateString('ar-SA') : '—'}
                    </p>
                  </div>
                </div>

                <div className="mt-4 p-4 rounded-lg bg-[var(--color-accent-primary-light)] border border-[var(--color-accent-primary)]/30">
                  <p className="text-sm text-[var(--color-accent-primary)]">
                    <strong>ملاحظة:</strong> يمكنك إعادة محاولة المختبر من صفحة <a href="/lab" className="underline hover:text-[var(--color-accent-primary-hover)]">مختبر السايبر</a> لتحسين نتيجتك.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {!phishingLab && (
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>🔬 نتائج المختبر (0)</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center py-12">
                <div className="text-4xl mb-3">🔬</div>
                <p className="text-[var(--color-text-secondary)] mb-4">لم تكمل مختبر التصيد الإلكتروني بعد</p>
                <p className="text-[var(--color-text-muted)] text-sm">جرب مهاراتك من <a href="/lab" className="text-[var(--color-accent-primary)] hover:underline">صفحة المختبر</a></p>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Account Info */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>ℹ️ معلومات الحساب</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-6 text-center">
              <div className="p-4 rounded-lg bg-[var(--color-bg-tertiary)]">
                <p className="text-sm text-[var(--color-text-muted)] mb-1">بدء التعلم</p>
                <p className="font-medium text-[var(--color-text-primary)]">
                  {progress.startedAt ? new Date(progress.startedAt).toLocaleDateString('ar-SA') : '—'}
                </p>
              </div>
              <div className="p-4 rounded-lg bg-[var(--color-bg-tertiary)]">
                <p className="text-sm text-[var(--color-text-muted)] mb-1">آخر نشاط</p>
                <p className="font-medium text-[var(--color-text-primary)]">
                  {progress.lastActiveAt ? new Date(progress.lastActiveAt).toLocaleDateString('ar-SA') : '—'}
                </p>
              </div>
              <div className="p-4 rounded-lg bg-[var(--color-bg-tertiary)]">
                <p className="text-sm text-[var(--color-text-muted)] mb-1">التخزين</p>
                <p className="font-medium text-[var(--color-text-primary)]">LocalStorage (المتصفح)</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Reset Progress */}
        <Card className="border-[var(--color-accent-danger)]/30 bg-[var(--color-accent-danger)]/5">
          <CardContent className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 p-6">
            <div>
              <h3 className="font-semibold text-[var(--color-text-primary)] mb-1">إعادة تعيين التقدم</h3>
              <p className="text-[var(--color-text-secondary)] text-sm">
                سيؤدي هذا لحذف جميع الدروس المكتملة، نتائج الاختبارات، وتقدم المختبر. لا يمكن التراجع.
              </p>
            </div>
            <Button variant="danger" onClick={handleReset}>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
              إعادة تعيين كل التقدم
            </Button>
          </CardContent>
        </Card>
      </PageContainer>
      <Footer />
    </>
  );
};

export default ProgressPage;