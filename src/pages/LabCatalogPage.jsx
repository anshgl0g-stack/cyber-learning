import { Link, useParams, useNavigate } from 'react-router-dom';
import { useProgress } from '../hooks/useProgress.jsx';
import { labCatalog, getAvailableLabs, getLabsByModule, getLabsByLevel } from '../data/labs/labCatalog';
import { learningPath } from '../data/learningPath';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import PageContainer from '../components/PageContainer';
import SectionHeader from '../components/SectionHeader';
import Card from '../components/Card';
import Button from '../components/Button';

const LabCatalogPage = () => {
  const navigate = useNavigate();
  const {
    getLabResult,
    getModuleProgress,
    getCurriculumProgress
  } = useProgress();
  const availableLabs = getAvailableLabs();
  const plannedLabs = labCatalog.filter((l) => l.status === 'planned');

  // Build ordered module list with labs
  const orderedModules = [];
  learningPath.levels.forEach((level) => {
    level.modules.forEach((module) => {
      const moduleLabs = getLabsByModule(module.id);
      if (moduleLabs.length > 0) {
        orderedModules.push({ ...module, levelId: level.id, levelOrder: level.order, labs: moduleLabs });
      }
    });
  });

  // Current level = first level with available labs not fully completed
  let currentLevelIndex = 0;
  const levelsWithLabs = [...new Set(orderedModules.map((m) => m.levelId))];
  levelsWithLabs.forEach((levelId, idx) => {
    const levelLabs = orderedModules.filter((m) => m.levelId === levelId).flatMap((m) => m.labs);
    const allComplete = levelLabs.every((lab) => !!getLabResult(lab.id));
    if (!allComplete && currentLevelIndex === 0) {
      currentLevelIndex = idx;
    }
  });

  const isLabComplete = (labId) => !!getLabResult(labId);
  const labResult = (labId) => getLabResult(labId);

  return (
    <>
      <Navbar />
      <PageContainer>
        <SectionHeader
          icon="🔬"
          title="المختبرات الأمنية"
          subtitle="انغمس في سيناريوهات أمنية تفاعلية وحلل تهديدات خيالية في بيئة آمنة تماماً. كل مختبر هو مهمة تعليمية مستقلة."
          action={
            <div className="flex gap-2">
              <Link to="/curricula">
                <Button variant="ghost" size="sm">
                  العودة للمناهج
                </Button>
              </Link>
            </div>
          }
        />

        {/* Available labs catalog */}
        <div className="space-y-8">
          {orderedModules.map((module) => {
            const moduleLabs = module.labs;
            const moduleCompleted = moduleLabs.filter((lab) => isLabComplete(lab.id)).length;
            const moduleComplete = moduleCompleted === moduleLabs.length;

            return (
              <Card key={module.id} hover className="group">
                <div className="p-5">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <span className="text-[var(--fs-xs)] font-medium text-[var(--clr-text-muted)]">
                        الوحدة {module.order} - {module.title}
                      </span>
                      {moduleComplete && (
                        <span className="w-4 h-4 rounded-full bg-[var(--clr-success)] text-[var(--clr-bg)] flex items-center justify-center text-[var(--fs-xs)]">
                          ✓
                        </span>
                      )}
                    </div>
                    <span className={`text-[var(--fs-xs)] font-medium ${
                      moduleComplete ? 'text-[var(--clr-success)]' : 'text-[var(--clr-accent)]'
                    }`}>
                      {moduleCompleted}/{moduleLabs.length}
                    </span>
                  </div>

                  <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                    {moduleLabs.map((lab) => {
                      const result = labResult(lab.id);
                      const isComplete = isLabComplete(lab.id);
                      const difficultyColor = lab.difficulty === 'مبتدئ'
                        ? 'bg-[var(--clr-success)]/20 text-[var(--clr-success)] border border-[var(--clr-success)]/30'
                        : lab.difficulty === 'متوسط'
                        ? 'bg-[var(--clr-warning)]/20 text-[var(--clr-warning)] border border-[var(--clr-warning)]/30'
                        : 'bg-[var(--clr-error)]/20 text-[var(--clr-error)] border border-[var(--clr-error)]/30';

                      return (
                        <Link
                          key={lab.id}
                          to={`/lab/${lab.id}`}
                          className="block"
                        >
                          <Card hover className="p-4 h-full flex flex-col">
                            <div className="flex items-start justify-between mb-3">
                              <div className="flex items-center gap-2">
                                <span className="text-xl">{lab.icon}</span>
                                <span className={`px-2 py-0.5 rounded text-[var(--fs-xs)] font-medium ${difficultyColor}`}>
                                  {lab.difficulty}
                                </span>
                              </div>
                              {isComplete && (
                                <span className="w-4 h-4 rounded-full bg-[var(--clr-success)] text-[var(--clr-bg)] flex items-center justify-center text-[var(--fs-xs)]">
                                  ✓
                                </span>
                              )}
                            </div>
                            <h4 className="font-semibold text-[var(--clr-text)] mb-1 group-hover:text-[var(--clr-accent)] transition-colors line-clamp-1">
                              {lab.title}
                            </h4>
                            <span className="text-[var(--fs-xs)] text-[var(--clr-text-muted)] mb-2 block line-clamp-1">
                              {lab.description}
                            </span>

                            <div className="flex items-center justify-between mb-3">
                              <span className="flex items-center gap-1 text-[var(--fs-xs)] text-[var(--clr-text-muted)]">
                                <span>⏱️</span>
                                <span>{lab.estimatedDuration}</span>
                              </span>
                              <span className="flex items-center gap-1 text-[var(--fs-xs)] text-[var(--clr-text-muted)]">
                                <span>📖</span>
                                <span>الدرس {learningPath.lessons.find((l) => l.id === lab.relatedLesson)?.lessonInModule || '—'}</span>
                              </span>
                            </div>

                            <div className="mt-auto pt-3 border-t border-[var(--clr-border)]">
                              <Button
                                variant={isComplete ? 'secondary' : 'primary'}
                                size="sm"
                                fullWidth
                                onClick={(e) => {
                                  e.preventDefault();
                                  navigate(`/lab/${lab.id}`);
                                }}
                              >
                                {isComplete ? 'مراجعة التحقيق' : result ? 'متابعة التحقيق' : 'ابدأ التحقيق'}
                              </Button>
                            </div>
                          </Card>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              </Card>
            );
          })}
        </div>

        {/* Planned labs notice (informational only, not interactive) */}
        {plannedLabs.length > 0 && (
          <div className="mt-8 p-5 rounded-xl bg-[var(--clr-surface)] border border-[var(--clr-border)]">
            <h4 className="font-semibold text-[var(--clr-text)] mb-3">المختبرات القادمة</h4>
            <p className="text-[var(--fs-xs)] text-[var(--clr-text-muted)] mb-3">
              المختبرات التالية قيد التطوير وستتوفر في إصدارات قادمة:
            </p>
            <div className="flex flex-wrap gap-2">
              {plannedLabs.map((lab) => (
                <span key={lab.id} className="px-2 py-1 rounded bg-[var(--clr-surface-elev)] text-[var(--fs-xs)] text-[var(--clr-text-muted)] border border-[var(--clr-border)]">
                  {lab.icon} {lab.title}
                </span>
              ))}
            </div>
          </div>
        )}
      </PageContainer>
      <Footer />
    </>
  );
};

export default LabCatalogPage;
