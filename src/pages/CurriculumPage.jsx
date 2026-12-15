import { useParams, Link, useNavigate } from 'react-router-dom';
import { useProgress } from '../hooks/useProgress.jsx';
import { curricula, getCurriculumById } from '../data/curricula';
import { learningPath } from '../data/learningPath';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import PageContainer from '../components/PageContainer';
import SectionHeader from '../components/SectionHeader';
import Card from '../components/Card';
import Button from '../components/Button';

const CurriculumPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getCurriculumProgress, getCompletedCount, isLessonComplete, getLabResult } = useProgress();
  const curriculum = getCurriculumById(id);

  if (!curriculum) {
    navigate('/curricula');
    return null;
  }

  const progress = getCurriculumProgress(curriculum.id);
  const completedLessons = progress?.completedLessons || 0;
  const totalLessons = curriculum.totalLessons;
  const pct = totalLessons > 0 ? Math.round((completedLessons / totalLessons) * 100) : 0;

  const flattenLessons = () => {
    const lessons = [];
    curriculum.levels.forEach((level) => {
      level.modules.forEach((module) => {
        module.lessons.forEach((lessonId) => {
          const lesson = learningPath.lessons.find((l) => l.id === lessonId);
          if (lesson) lessons.push({ ...lesson, levelId: level.id, moduleId: module.id });
        });
      });
    });
    return lessons;
  };

  const allLessons = flattenLessons();

  return (
    <>
      <Navbar />
      <PageContainer>
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-8">
          <div>
            <Link to="/curricula" className="flex items-center gap-2 text-[var(--clr-text-sec)] hover:text-[var(--clr-text)] transition-colors mb-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              <span>العودة للمناهج</span>
            </Link>
            <SectionHeader
              icon={curriculum.icon}
              title={curriculum.title}
              subtitle={curriculum.description}
              className="mb-0"
            />
          </div>
          <div className="flex-shrink-0">
            <Button variant="primary" size="sm" onClick={() => navigate(`/lesson/${allLessons[0]?.slug}`)}>
              {pct > 0 ? 'متابعة التعلم' : 'ابدأ التعلم'}
            </Button>
          </div>
        </div>

        {/* Progress header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-3">
            <span className="text-[var(--clr-text-sec)]">تقدم المنهج</span>
            <span className="font-semibold text-[var(--clr-accent)]">{pct}%</span>
          </div>
          <div className="h-3 bg-[var(--clr-surface-elev)] rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-[var(--clr-accent)] to-[var(--clr-accent-sec)] rounded-full transition-all duration-500 ease-out"
              style={{ width: `${pct}%` }}
              role="progressbar"
              aria-valuenow={pct}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label="تقدم المنهج"
            />
          </div>
          <p className="mt-2 text-[var(--clr-text-muted)] text-sm">
            {completedLessons} من {totalLessons} درس مكتمل • {curriculum.estimatedHours ? curriculum.estimatedHours + ' ساعة estimate' : ''}
          </p>
        </div>

        {/* Levels and Modules */}
        <div className="space-y-8">
          {curriculum.levels.map((level) => (
            <div key={level.id} className="space-y-4">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-8 h-8 rounded-lg bg-[var(--clr-accent-glow)] flex items-center justify-center text-[var(--clr-accent)] font-bold">
                  {level.order}
                </div>
                <h3 className="text-xl font-semibold text-[var(--clr-text)]">{level.title}</h3>
                <p className="text-[var(--clr-text-muted)] text-sm">{level.description}</p>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {level.modules.map((module) => {
                  const moduleLessons = module.lessons.map((lid) => allLessons.find((l) => l.id === lid)).filter(Boolean);
                  const moduleLabs = module.labs;
                  const moduleCompleted = moduleLessons.filter((l) => isLessonComplete(l.id)).length;
                  const moduleTotal = moduleLessons.length + moduleLabs.length;
                  const modulePct = moduleTotal > 0 ? Math.round((moduleCompleted / moduleTotal) * 100) : 0;

                  return (
                    <Card key={module.id} hover className="group">
                      <div className="p-5">
                        <div className="flex items-start justify-between mb-3">
                          <div>
                            <span className="flex items-center gap-1 text-[var(--clr-text-muted)] text-[var(--fs-xs)]">
                              {module.order}
                            </span>
                            <h4 className="text-base font-semibold text-[var(--clr-text)] mb-1 group-hover:text-[var(--clr-accent)] transition-colors cursor-pointer">
                              {module.title}
                            </h4>
                            <p className="text-[var(--clr-text-sec)] text-xs line-clamp-2">{module.description}</p>
                          </div>
                          <span className={`text-[var(--fs-xs)] font-medium px-2 py-1 rounded ${
                            modulePct === 100 && moduleTotal > 0
                              ? 'bg-[var(--clr-success)]/20 text-[var(--clr-success)] border border-[var(--clr-success)]/30'
                              : modulePct > 0
                              ? 'bg-[var(--clr-accent)]/20 text-[var(--clr-accent)] border border-[var(--clr-accent)]/30'
                              : 'bg-[var(--clr-surface-elev)] text-[var(--clr-text-muted)] border border-[var(--clr-border)]'
                          }`}>
                            {modulePct}%
                          </span>
                        </div>

                        <div className="mb-3">
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-[var(--fs-xs)] text-[var(--clr-text-muted)]">محتوى الوحدة</span>
                            <span className="text-[var(--fs-xs)] font-medium text-[var(--clr-text)]">{moduleCompleted}/{moduleTotal}</span>
                          </div>
                          <div className="h-1 bg-[var(--clr-surface-elev)] rounded-full overflow-hidden">
                            <div
                              className="h-full bg-[var(--clr-accent)] rounded-full transition-all duration-500"
                              style={{ width: `${modulePct}%` }}
                            />
                          </div>
                        </div>

                        <div className="space-y-2">
                          {moduleLessons.map((lesson) => {
                            const isComplete = isLessonComplete(lesson.id);
                            return (
                              <Link
                                key={lesson.id}
                                to={`/lesson/${lesson.slug}`}
                                className="flex items-center gap-3 p-2.5 rounded-lg text-sm transition-colors ${
                                  isComplete
                                    ? 'bg-[var(--clr-success)]/10 text-[var(--clr-text-sec)]'
                                    : 'text-[var(--clr-text-sec)] hover:bg-[var(--clr-surface-elev)] hover:text-[var(--clr-text)]'
                                }"
                              >
                                <span className={`w-5 h-5 rounded flex items-center justify-center text-[var(--fs-xs)] font-medium shrink-0 ${
                                  isComplete ? 'bg-[var(--clr-success)] text-[var(--clr-bg)]' : 'bg-[var(--clr-surface)] text-[var(--clr-text-muted)]'
                                }`}>
                                  {isComplete ? (
                                    <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                    </svg>
                                  ) : (
                                    lesson.order
                                  )}
                                </span>
                                <span className="truncate pr-2">{lesson.title}</span>
                                {isComplete && (
                                  <svg className="w-3.5 h-3.5 text-[var(--clr-success)]" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                  </svg>
                                )}
                              </Link>
                            );
                          })}
                          {moduleLabs.map((labId) => {
                            const labResult = getLabResult(labId);
                            const isComplete = !!labResult;
                            return (
                              <div
                                key={labId}
                                className="flex items-center gap-3 p-2.5 rounded-lg bg-[var(--clr-accent)]/10 text-[var(--clr-accent)] text-sm"
                              >
                                <span className="w-5 h-5 rounded flex items-center justify-center text-[var(--fs-xs)] font-medium bg-[var(--clr-accent)] text-[var(--clr-bg)] shrink-0">
                                  🔬
                                </span>
                                <span className="truncate pr-2">مختبر التحقيق في التصيد الإلكتروني</span>
                                <span className="text-[var(--fs-xs)] font-medium">{labResult ? labResult.score + '%' : '—'}</span>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    </Card>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Learning objectives */}
        <div className="mt-12 p-6 rounded-xl bg-[var(--clr-accent-glow)] border border-[var(--clr-border)]">
          <h4 className="font-semibold text-[var(--clr-accent)] mb-3">أهداف التعلم</h4>
          <ul className="space-y-2 text-sm text-[var(--clr-text-sec)]">
            {curriculum.learningObjectives.map((obj, index) => (
              <li key={index} className="flex items-start gap-2">
                <span className="flex-shrink-0 mt-0.5 text-[var(--clr-accent)]">▹</span>
                {obj}
              </li>
            ))}
          </ul>
        </div>
      </PageContainer>
      <Footer />
    </>
  );
};

export default CurriculumPage;
