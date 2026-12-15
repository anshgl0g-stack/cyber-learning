import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import PageContainer from '../components/PageContainer';
import LabHeader from '../components/lab/LabHeader';
import EmailSimulation from '../components/lab/EmailSimulation';
import InvestigationIndicators from '../components/lab/InvestigationIndicators';
import LabResults from '../components/lab/LabResults';
import { sampleEmail } from '../data/labIndicators';
import { useLabState } from '../hooks/useLabState';

const LabPage = () => {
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

  return (
    <>
      <Navbar />
      <PageContainer>
        <LabHeader />

        <div className="space-y-8">
          {/* Email Display */}
          <EmailSimulation email={sampleEmail} />

          {showResults ? (
            <LabResults
              score={results.score}
              totalCorrect={results.totalCorrect}
              totalIncorrect={results.totalIncorrect}
              correctSuspicious={results.correctSuspicious}
              missedSuspicious={results.missedSuspicious}
              rejectedTraps={results.rejectedTraps}
              attemptCount={attemptCount}
              bestScore={bestScore}
              onRetry={handleRetry}
              onBack={handleBack}
            />
          ) : (
            <>
              {/* Investigation Indicators */}
              <InvestigationIndicators
                selections={selections}
                onSelectionChange={handleSelectionChange}
                onSubmit={handleSubmit}
                submitted={submitted}
              />

              {/* Learning Notes */}
              <div className="indicators-intro">
                <h3 className="font-semibold text-[var(--clr-accent)] mb-3">💡 ملاحظات مهمة قبل الإرسال:</h3>
                <ul className="space-y-2 text-sm text-[var(--clr-text-sec)]">
                  <li>• راجع البريد الإلكتروني أعلاه بعناية — تحقق من المرسل، الروابط، النبرة، والطلبات</li>
                  <li>• من 12 مؤشراً: <strong className="text-[var(--clr-text)]">8 مؤشرات مشبوهة حقيقية</strong> و <strong className="text-[var(--clr-text)]">4 فخاخ تعليمية</strong></li>
                  <li>• الفخاخ تبدو مقنعة لكنها ليست مؤشرات تصيد (مثل: وجود HTTPS، شعار الشركة، ذكر الاسم)</li>
                  <li>• كلا الاختيار الصحيح والرفض الصحيح يساهمان في درجاتك</li>
                </ul>
              </div>

              {/* Next Steps */}
              <div className="text-center">
                <Link to="/learning-path">
                  <button className="px-6 py-3 rounded-lg bg-[var(--clr-surface)] text-[var(--clr-text-sec)] font-medium hover:bg-[var(--clr-surface-elev)] hover:text-[var(--clr-text)] border border-[var(--clr-border)] transition-colors">
                    العودة لمسار التعلم
                  </button>
                </Link>
              </div>
            </>
          )}
        </div>
      </PageContainer>
      <Footer />
    </>
  );
};

export default LabPage;
