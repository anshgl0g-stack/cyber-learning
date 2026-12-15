import { Link, useNavigate } from 'react-router-dom';
import { useProgress } from '../hooks/useProgress.jsx';
import { caseCatalog, getAvailableCases, getPlannedCases } from '../data/cases/caseCatalog';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import PageContainer from '../components/PageContainer';
import SectionHeader from '../components/SectionHeader';
import Card from '../components/Card';
import Button from '../components/Button';

const CaseFilesPage = () => {
  const { getCaseProgress } = useProgress();
  const navigate = useNavigate();

  const available = getAvailableCases();
  const planned = getPlannedCases();

  return (
    <>
      <Navbar />
      <PageContainer>
        <SectionHeader
          icon="📁"
          title="ملفات القضايا"
          subtitle="اختر تحقيقاً أمنياً أبتدائياً، راجع الأدلة، وقدم结论ك. كل قضية هي مهمة تعليمية قائمة على السيناريو."
          action={
            <div className="flex gap-2 mobile-only">
              <Button variant="outline" size="sm">
                كل القضايا
              </Button>
              <Button variant="outline" size="sm">
                متاح
              </Button>
            </div>
          }
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {available.map((caseItem) => {
            const progress = getCaseProgress(caseItem.id);
            const isCompleted = !!progress?.completed;
            const isInProgress = !!progress?.started && !isCompleted;

            return (
              <Card key={caseItem.id} hover className="group case-card relative">
                <div className="p-6">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <span className="text-3xl">{caseItem.icon}</span>
                      <span className={`px-2 py-0.5 rounded text-[var(--fs-xs)] font-medium ${
                        caseItem.difficulty === 'مبتدئ'
                          ? 'bg-[var(--clr-success)]/20 text-[var(--clr-success)] border border-[var(--clr-success)]/30'
                          : 'bg-[var(--clr-warning)]/20 text-[var(--clr-warning)] border border-[var(--clr-warning)]/30'
                      }`}>
                        {caseItem.difficulty}
                      </span>
                    </div>
                    <span className="text-[var(--fs-xs)] font-mono text-[var(--clr-text-muted)]">{caseItem.caseId}</span>
                  </div>

                  <Link to={`/case-files/${caseItem.id}`} className="block">
                    <h3 className="text-lg font-semibold text-[var(--clr-text)] mb-1 group-hover:text-[var(--clr-accent)] transition-colors">
                      {caseItem.title}
                    </h3>
                    <span className="block text-[var(--fs-xs)] text-[var(--clr-text-muted)] mb-3">{caseItem.category}</span>
                    <p className="text-[var(--clr-text-sec)] text-sm line-clamp-3 mb-4">{caseItem.description}</p>

                    <div className="flex flex-wrap gap-2 mb-4">
                      <span className="flex items-center gap-1 text-[var(--fs-xs)] text-[var(--clr-text-muted)]">
                        <span>⏱️</span>
                        <span>{caseItem.estimatedDuration}</span>
                      </span>
                      <span className="flex items-center gap-1 text-[var(--fs-xs)] text-[var(--clr-text-muted)]">
                        <span>🎯</span>
                        <span>{caseItem.requiredSkills.length} مهارة مطلوبة</span>
                      </span>
                    </div>

                    <div className="mb-4">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-[var(--fs-xs)] text-[var(--clr-text-muted)]">حالة القضية</span>
                        <span className={`text-[var(--fs-xs)] font-medium ${
                          isCompleted ? 'text-[var(--clr-success)]' : isInProgress ? 'text-[var(--clr-accent)]' : 'text-[var(--clr-text-muted)]'
                        }`}>
                          {isCompleted ? 'مكتملة' : isInProgress ? 'قيد التحقيق' : 'متاحة للبدء'}
                        </span>
                      </div>
                    </div>

                    <Button
                      variant="primary"
                      size="sm"
                      fullWidth
                      onClick={() => navigate(`/case-files/${caseItem.id}`)}
                    >
                      {isCompleted ? 'مراجعة التحقيق' : isInProgress ? 'متابعة التحقيق' : 'بدء التحقيق'}
                    </Button>
                  </Link>
                </div>
              </Card>
            );
          })}
        </div>

        {planned.length > 0 && (
          <div className="mt-8">
            <h3 className="text-lg font-semibold text-[var(--clr-text)] mb-4">القضايا القادمة</h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {planned.map((caseItem) => (
                <Card key={caseItem.id} className="opacity-70 pointer-events-none">
                  <div className="p-5 text-center">
                    <span className="text-2xl">{caseItem.icon}</span>
                    <h4 className="text-base font-semibold text-[var(--clr-text-muted)] mt-3">{caseItem.title}</h4>
                    <p className="text-[var(--fs-xs)] text-[var(--clr-text-muted)] mt-2">{caseItem.category}</p>
                    <span className="inline-flex items-center gap-1 mt-3 px-2 py-1 rounded text-[var(--fs-xs)] font-medium border border-[var(--clr-border)] text-[var(--clr-text-muted)]">
                      قادمة قريباً
                    </span>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        )}
      </PageContainer>
      <Footer />
    </>
  );
};

export default CaseFilesPage;
