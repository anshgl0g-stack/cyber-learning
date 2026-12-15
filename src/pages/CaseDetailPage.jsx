import { Link, useParams, useNavigate } from 'react-router-dom';
import { useProgress } from '../hooks/useProgress.jsx';
import { useLabState } from '../hooks/useLabState';
import { getCaseById } from '../data/cases/caseCatalog';
import { sampleEmail } from '../data/labIndicators';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import PageContainer from '../components/PageContainer';
import SectionHeader from '../components/SectionHeader';
import Card from '../components/Card';
import Button from '../components/Button';
import EmailSimulation from '../components/lab/EmailSimulation';
import InvestigationIndicators from '../components/lab/InvestigationIndicators';
import LabResults from '../components/lab/LabResults';

const CaseDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { setCaseProgress, getCaseProgress } = useProgress();
  const {
    selections,
    submitted,
    showResults,
    results,
    attemptCount,
    bestScore,
    handleSelectionChange,
    handleSubmit,
    handleRetry,
    handleBack,
    labIndicators
  } = useLabState();

  const caseItem = getCaseById(id);
  const caseProgress = getCaseProgress(id);
  const isCompleted = !!caseProgress?.completed;

  if (!caseItem) {
    navigate('/case-files');
    return null;
  }

  const handleCaseComplete = (score) => {
    setCaseProgress(id, {
      started: true,
      completed: true,
      score,
      completedAt: new Date().toISOString(),
      skillsGained: caseItem.skillsGained || []
    });
  };

  const handleLabRetry = () => {
    handleRetry();
  };

  return (
    <>
      <Navbar />
      <PageContainer>
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-8">
          <Link
            to="/case-files"
            className="flex items-center gap-2 text-[var(--clr-text-sec)] hover:text-[var(--clr-text)] transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            <span>العودة لملفات القضايا</span>
          </Link>
        </div>

        {/* Case Mission Header */}
        <Card className="p-6 mb-8 relative overflow-hidden">
          <div className="absolute inset-0 bg-[var(--clr-accent)]/5 pointer-events-none" />
          <div className="relative z-10 flex flex-col md:flex-row md:items-start gap-6">
            <div className="flex-shrink-0 w-16 h-16 rounded-2xl bg-gradient-to-br from-[var(--clr-accent)] to-[var(--clr-accent-sec)] flex items-center justify-center text-2xl">
              {caseItem.icon}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-3 mb-2">
                <span className="text-[var(--fs-xs)] font-mono text-[var(--clr-text-muted)]">{caseItem.caseId}</span>
                <span className={`px-2 py-0.5 rounded text-[var(--fs-xs)] font-medium ${
                  caseItem.difficulty === 'مبتدئ'
                    ? 'bg-[var(--clr-success)]/20 text-[var(--clr-success)] border border-[var(--clr-success)]/30'
                    : 'bg-[var(--clr-warning)]/20 text-[var(--clr-warning)] border border-[var(--clr-warning)]/30'
                }`}>
                  {caseItem.difficulty}
                </span>
                {isCompleted && (
                  <span className="px-2 py-0.5 rounded text-[var(--fs-xs)] font-medium bg-[var(--clr-success)]/20 text-[var(--clr-success)] border border-[var(--clr-success)]/30">
                    مكتملة ✓
                  </span>
                )}
              </div>
              <h1 className="text-2xl md:text-3xl font-bold text-[var(--clr-text)] mb-2">{caseItem.title}</h1>
              <p className="text-[var(--clr-text-sec)] text-base leading-relaxed">{caseItem.description}</p>
            </div>
          </div>

          {/* Mission info */}
          <div className="mt-6 pt-6 border-t border-[var(--clr-border)] grid md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="text-[var(--fs-xs)] text-[var(--clr-text-muted)] block mb-1">المدة المتوقعة</div>
              <div className="text-sm font-semibold text-[var(--clr-text)]">{caseItem.estimatedDuration}</div>
            </div>
            <div className="text-center">
              <div className="text-[var(--fs-xs)] text-[var(--clr-text-muted)] block mb-1">الفئة</div>
              <div className="text-sm font-semibold text-[var(--clr-text-sec)]">{caseItem.category}</div>
            </div>
            <div className="text-center">
              <div className="text-[var(--fs-xs)] text-[var(--clr-text-muted)] block mb-1">الأدلة</div>
              <div className="text-sm font-semibold text-[var(--clr-text-sec)]">{caseItem.evidence.length}</div>
            </div>
            <div className="text-center">
              <div className="text-[var(--fs-xs)] text-[var(--clr-text-muted)] block mb-1">الحالة</div>
              <div className={`text-sm font-semibold ${
                isCompleted ? 'text-[var(--clr-success)]' : 'text-[var(--clr-accent)]'
              }`}>
                {isCompleted ? 'مكتملة' : 'مفتوحة للتحقيق'}
              </div>
            </div>
          </div>
        </Card>

        {/* Case Content */}
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left: Briefing & Story */}
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <div className="p-6">
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-xl">📋</span>
                  <h3 className="font-semibold text-[var(--clr-text)]">ملخص التحقيق</h3>
                </div>
                <div className="space-y-3 text-[var(--clr-text-sec)] text-sm leading-relaxed">
                  {caseItem.story.split('\n').filter(Boolean).map((para, i) => (
                    <p key={i}>{para}</p>
                  ))}
                </div>
              </div>
            </Card>

            <Card>
              <div className="p-6">
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-xl">🎯</span>
                  <h3 className="font-semibold text-[var(--clr-text)]">أهداف التحقيق</h3>
                </div>
                <ul className="space-y-3" role="list">
                  {caseItem.objectives.map((objective, index) => (
                    <li key={index} className="flex items-start gap-3 p-3 rounded-lg bg-[var(--clr-surface)] border border-[var(--clr-border)]">
                      <span className={`flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-[var(--fs-xs)] font-bold shrink-0 ${
                        isCompleted ? 'bg-[var(--clr-success)] text-[var(--clr-bg)]' : 'bg-[var(--clr-accent)] text-[var(--clr-bg)]'
                      }`}>
                        {index + 1}
                      </span>
                      <span className="text-[var(--clr-text-sec)] text-sm">{objective}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Card>

            <Card>
              <div className="p-6">
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-xl">🔍</span>
                  <h3 className="font-semibold text-[var(--clr-text)]">الأدلة المتاحة</h3>
                </div>
                <div className="space-y-3" role="list">
                  {caseItem.evidence.map((evidence, index) => (
                    <div key={index} className="flex items-start gap-3 p-3 rounded-lg bg-[var(--clr-surface)] border border-[var(--clr-border)]">
                      <span className="flex-shrink-0 w-6 h-6 rounded-lg bg-[var(--clr-accent-glow)] flex items-center justify-center text-[var(--clr-accent)] shrink-0">
                        {index + 1}
                      </span>
                      <div>
                        <div className="text-sm font-semibold text-[var(--clr-text)]">{evidence.title}</div>
                        <div className="text-[var(--fs-xs)] text-[var(--clr-text-muted)]">{evidence.description}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Card>
          </div>

          {/* Right: Lab Investigation */}
          <div className="lg:col-span-1 space-y-6">
            <div className="sticky top-[var(--header-height)]">
              <Card>
                <div className="p-5">
                  <div className="flex items-center gap-2 mb-4">
                    <span className="text-xl">🔬</span>
                    <h3 className="font-semibold text-[var(--clr-text)]">التحقيق العملي</h3>
                  </div>
                  <p className="text-[var(--clr-text-sec)] text-sm mb-4 leading-relaxed">
                    حلل البريد الإلكتروني المشبوه أعلاه وحدد المؤشرات verdadera. ثم أرسل تحقيقك.
                  </p>

                  {!showResults ? (
                    <>
                      <EmailSimulation email={sampleEmail} />
                      <InvestigationIndicators
                        selections={selections}
                        onSelectionChange={handleSelectionChange}
                        onSubmit={handleSubmit}
                        submitted={submitted}
                      />
                    </>
                  ) : (
                    <LabResults
                      score={results.score}
                      totalCorrect={results.totalCorrect}
                      totalIncorrect={results.totalIncorrect}
                      correctSuspicious={results.correctSuspicious}
                      missedSuspicious={results.missedSuspicious}
                      rejectedTraps={results.rejectedTraps}
                      attemptCount={attemptCount}
                      bestScore={bestScore}
                      onRetry={handleLabRetry}
                      onBack={() => {
                        handleCaseComplete(results.score);
                        navigate('/case-files');
                      }}
                    />
                  )}
                </div>
              </Card>
            </div>
          </div>
        </div>

        {/* Case completion note */}
        {isCompleted && !showResults && (
          <Card className="mt-8 p-5 rounded-xl bg-[var(--clr-success)]/10 border border-[var(--clr-success)]/30">
            <div className="flex items-start gap-3">
              <span className="text-2xl shrink-0">✅</span>
              <div>
                <h4 className="font-semibold text-[var(--clr-success)]">تم إكمال التحقيق بنجاح</h4>
                <p className="text-[var(--clr-text-sec)] text-sm mt-1">
                  تمت إضافة هذه القضية إلى ملفك التقني وتحديث مهاراتك المكتسبة.
                </p>
              </div>
            </div>
          </Card>
        )}
      </PageContainer>
      <Footer />
    </>
  );
};

export default CaseDetailPage;
