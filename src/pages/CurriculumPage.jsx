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
  const {
    getCurriculumProgress,
    getCompletedCount,
    isLessonComplete,
    getLabResult
  } = useProgress();
  const curriculum = getCurriculumById(id);

  if (!curriculum) {
    navigate('/curricula');
    return null;
  }

  const progress = getCurriculumProgress(curriculum.id);
  const completedLessons = progress?.completedLessons || [];
  const totalLessons = curriculum.totalLessons;
  const pct = totalLessons > 0 ? Math.round((completedLessons.length / totalLessons) * 100) : 0;

  // Build ordered lesson list across all levels/modules
  const orderedLessons = [];
  curriculum.levels.forEach((level) => {
    level.modules.forEach((module) => {
      module.lessons.forEach((lessonId) => {
        const lesson = learningPath.lessons.find((l) => l.id === lessonId);
        if (lesson) {
          orderedLessons.push({ ...lesson, levelId: level.id, moduleId: module.id });
        }
      });
    });
  });

  // Lesson lookup by id and by order
  const lessonById = {};
  orderedLessons.forEach((l) => { lessonById[l.id] = l; });
  const lessonByOrder = {};
  orderedLessons.forEach((l) => { lessonByOrder[l.order] = l; });

  // Compute completion / availability per lesson (sequential unlocking)
  const lessonState = {};
  orderedLessons.forEach((lesson) => {
    const isComplete = completedLessons.includes(lesson.id);
    const prevLesson = lessonByOrder[lesson.order - 1];
    const prereqMet = !prevLesson || completedLessons.includes(prevLesson.id);
    const isAvailable = isComplete || prereqMet;
    lessonState[lesson.id] = { isComplete, isAvailable, isLocked: !isAvailable };
  });

  // Current level = first level not fully completed (or last if all completed)
  let currentLevelIndex = curriculum.levels.length - 1;
  curriculum.levels.forEach((level, idx) => {
    const levelLessons = level.modules.flatMap((m) => m.lessons);
    const allComplete = levelLessons.every((lid) => completedLessons.includes(lid));
    if (!allComplete && currentLevelIndex === curriculum.levels.length - 1) {
      currentLevelIndex = idx;
    }
  });

  // Current module within current level = first module not fully completed
  const currentLevel = curriculum.levels[currentLevelIndex];
  let currentModuleIndex = 0;
  currentLevel.modules.forEach((module, idx) => {
    const modLessons = module.lessons;
    const allComplete = modLessons.every((lid) => completedLessons.includes(lid));
    if (!allComplete && currentModuleIndex === 0) {
      currentModuleIndex = idx;
    }
  });

  // Next recommended lesson = first available not-completed lesson
  const nextRecommended = orderedLessons.find((l) => lessonState[l.id].isAvailable && !lessonState[l.id].isComplete);

  const isLevelComplete = (level) => {
    const lessons = level.modules.flatMap((m) => m.lessons);
    return lessons.every((lid) => completedLessons.includes(lid));
  };

  const isModuleComplete = (module) => {
    return module.lessons.every((lid) => completedLessons.includes(lid));
  };

  const levelUnlocked = (levelIndex) => {
    if (levelIndex === 0) return true;
    const prevLevel = curriculum.levels[levelIndex - 1];
    return isLevelComplete(prevLevel);
  };

  const moduleUnlocked = (levelIndex, moduleIndex) => {
    const level = curriculum.levels[levelIndex];
    if (!levelUnlocked(levelIndex)) return false;
    if (moduleIndex === 0) return true;
    const prevModule = level.modules[moduleIndex - 1];
    return isModuleComplete(prevModule);
  };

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
            <Button
              variant="primary"
              size="sm"
              onClick={() => nextRecommended && navigate(`/lesson/${nextRecommended.slug}`)}
            >
              {completedLessons.length > 0 ? 'متابعة التعلم' : 'ابدأ التعلم'}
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
            {completedLessons.length} من {totalLessons} درس مكتمل • {curriculum.estimatedHours ? curriculum.estimatedHours + ' ساعة estimate' : ''}
          </p>
        </div>

        {/* Current level focus */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-xl bg-[var(--clr-accent-glow)] flex items-center justify-center text-[var(--clr-accent)] font-bold">
              {currentLevel.order}
            </div>
            <div>
              <h3 className="text-xl font-semibold text-[var(--clr-text)]">
                {currentLevel.title}
              </h3>
              <p className="text-[var(--clr-text-muted)] text-sm">{currentLevel.description}</p>
            </div>
          </div>
          <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
            {currentLevel.modules.map((module, mi) => {
              const unlocked = moduleUnlocked(currentLevelIndex, mi);
              const complete = isModuleComplete(module);
              const modLessons = module.lessons;
              const modCompleted = modLessons.filter((lid) => completedLessons.includes(lid)).length;
              return (
                <Card
                  key={module.id}
                  hover={false}
                  className={`min-w-[260px] flex-shrink-0 p-4 ${!unlocked ? 'opacity-60 pointer-events-none' : ''}`}
                >
                  <div className="flex items-start justify-between mb-2">
                    <span className="text-[var(--fs-xs)] font-medium text-[var(--clr-text-muted)]">
                      الوحدة {module.order}
                    </span>
                    {complete && (
                      <span className="w-4 h-4 rounded-full bg-[var(--clr-success)] text-[var(--clr-bg)] flex items-center justify-center text-[var(--fs-xs)]">
                        ✓
                      </span>
                    )}
                  </div>
                  <h4 className="font-semibold text-[var(--clr-text)] mb-1 truncate">{module.title}</h4>
                  <p className="text-[var(--fs-xs)] text-[var(--clr-text-sec)] mb-2 line-clamp-2">{module.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-[var(--fs-xs)] font-medium">{modCompleted}/{modLessons}</span>
                    <div className="w-16 h-1 bg-[var(--clr-surface-elev)] rounded-full overflow-hidden">
                      <div
                        className="h-full bg-[var(--clr-accent)] rounded-full transition-all duration-500"
                        style={{ width: `${modLessons.length > 0 ? Math.round((modCompleted / modLessons.length) * 100) : 0}%` }}
                      />
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Levels and Modules (progressive disclosure) */}
        <div className="space-y-6">
          {curriculum.levels.map((level, levelIdx) => {
            const isCurrent = levelIdx === currentLevelIndex;
            const unlocked = levelUnlocked(levelIdx);
            const complete = isLevelComplete(level);

            return (
              <Card key={level.id} hover className={`${!unlocked ? 'opacity-70' : ''}`}>
                <div className="p-5">
                  {/* Level header - expandable */}
                  <div
                    className="flex items-center justify-between cursor-pointer select-none"
                    role="button"
                    tabIndex={0}
                    aria-expanded={isCurrent}
                    aria-label={`المستوى ${level.order}`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold shrink-0 ${
                        complete
                          ? 'bg-[var(--clr-success)] text-[var(--clr-bg)]'
                          : isCurrent
                          ? 'bg-[var(--clr-accent)] text-[var(--clr-bg)]'
                          : unlocked
                          ? 'bg-[var(--clr-surface-elev)] text-[var(--clr-text-sec)]'
                          : 'bg-[var(--clr-surface)] text-[var(--clr-text-muted)]'
                      }`}>
                        {complete ? '✓' : level.order}
                      </div>
                      <div>
                        <h4 className={`font-semibold text-lg ${complete ? 'text-[var(--clr-success)]' : isCurrent ? 'text-[var(--clr-accent)]' : unlocked ? 'text-[var(--clr-text)]' : 'text-[var(--clr-text-muted)]'}`}>
                          {level.title}
                        </h4>
                        <p className="text-[var(--fs-xs)] text-[var(--clr-text-muted)]">{level.description}</p>
                      </div>
                    </div>
                    <svg className={`w-5 h-5 shrink-0 transition-transform ${
                      isCurrent ? '' : 'rotate-90'
                    } text-[var(--clr-text-muted)]`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>

                  {isCurrent && (
                    <div className="mt-5 space-y-4" role="region" aria-label="أ unité المستوى الحالي">
                      {level.modules.map((module, moduleIdx) => {
                        const modUnlocked = moduleUnlocked(levelIdx, moduleIdx);
                        const modComplete = isModuleComplete(module);
                        const modLessons = module.lessons;
                        const modCompletedCount = modLessons.filter((lid) => completedLessons.includes(lid)).length;

                        return (
                          <Card key={module.id} hover className={`group ${modComplete ? 'border-[var(--clr-success)]/30' : ''}`}>
                            <div
                              className="cursor-pointer select-none p-3 rounded-lg transition-colors ${
                                modUnlocked ? 'hover:bg-[var(--clr-surface-elev)]' : 'bg-[var(--clr-surface)]'
                              }"
                              role="button"
                              tabIndex={0}
                              aria-expanded={moduleIdx === currentModuleIndex}
                              aria-label={`الوحدة ${module.order}`}
                            >
                              <div className="flex items-center justify-between mb-2">
                                <div className="flex items-center gap-2">
                                  <span className="text-[var(--fs-xs)] font-medium text-[var(--clr-text-muted)]">
                                    الوحدة {module.order}
                                  </span>
                                  {modComplete && (
                                    <span className="w-4 h-4 rounded-full bg-[var(--clr-success)] text-[var(--clr-bg)] flex items-center justify-center text-[var(--fs-xs)]">
                                      ✓
                                    </span>
                                  )}
                                  {!modUnlocked && (
                                    <span className="w-4 h-4 rounded-full bg-[var(--clr-border)] text-[var(--clr-text-muted)] flex items-center justify-center text-[var(--fs-xs)]">
                                      🔒
                                    </span>
                                  )}
                                </div>
                                <span className={`text-[var(--fs-xs)] font-medium ${
                                  modComplete ? 'text-[var(--clr-success)]' : modUnlocked ? 'text-[var(--clr-accent)]' : 'text-[var(--clr-text-muted)]'
                                }`}>
                                  {modCompletedCount}/{modLessons.length}
                                </span>
                              </div>
                              <h5 className={`font-semibold ${modUnlocked ? 'text-[var(--clr-text)]' : 'text-[var(--clr-text-muted)]'} truncate pr-4`}>
                                {module.title}
                              </h5>
                              <p className="text-[var(--fs-xs)] text-[var(--clr-text-muted)] line-clamp-1 mb-0">{module.description}</p>
                            </div>

                            {moduleIdx === currentModuleIndex && modUnlocked && (
                              <div className="mt-3 p-3 rounded-lg bg-[var(--clr-surface-elev)] border border-[var(--clr-border)]/50 space-y-2">
                                <h6 className="text-[var(--fs-xs)] font-semibold text-[var(--clr-text-sec)] uppercase tracking-wider mb-1">
                                  دروس الوحدة
                                </h6>
                                {modLessons.map((lessonId) => {
                                  const lesson = lessonById[lessonId];
                                  const state = lessonState[lessonId];
                                  const isComplete = state.isComplete;
                                  const isLocked = state.isLocked;
                                  return (
                                    <div
                                      key={lesson.id}
                                      className={`flex items-center gap-3 p-2 rounded-lg transition-colors ${
                                        isComplete
                                          ? 'bg-[var(--clr-success)]/10'
                                          : isLocked
                                          ? 'bg-[var(--clr-surface)] opacity-60'
                                          : 'hover:bg-[var(--clr-surface-elev)] cursor-pointer'
                                      } ${!isLocked && !isComplete ? 'cursor-pointer' : ''}`}
                                    >
                                      <span
                                        className={`w-6 h-6 rounded flex items-center justify-center text-[var(--fs-xs)] font-medium shrink-0 ${
                                          isComplete
                                            ? 'bg-[var(--clr-success)] text-[var(--clr-bg)]'
                                            : isLocked
                                            ? 'bg-[var(--clr-surface)] text-[var(--clr-text-muted)]'
                                            : 'bg-[var(--clr-accent)] text-[var(--clr-bg)]'
                                        }`}
                                        onClick={() => !isLocked && navigate(`/lesson/${lesson.slug}`)}
                                      >
                                        {isComplete ? (
                                          <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                          </svg>
                                        ) : isLocked ? (
                                          '🔒'
                                        ) : (
                                          lesson.lessonInModule
                                        )}
                                      </span>
                                      <span
                                        className={`truncate pr-2 text-sm ${
                                          isComplete ? 'text-[var(--clr-text-sec)]' : isLocked ? 'text-[var(--clr-text-muted)]' : 'text-[var(--clr-text)]'
                                        }`}
                                        onClick={() => !isLocked && navigate(`/lesson/${lesson.slug}`)}
                                      >
                                        {lesson.title}
                                      </span>
                                      {isLocked && (
                                        <span className="text-[var(--fs-xs)] text-[var(--clr-text-muted)]">
                                          مقفل — أنهِ الدرس السابق
                                        </span>
                                      )}
                                      {!isLocked && !isComplete && (
                                        <svg className="w-4 h-4 text-[var(--clr-accent)] shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12l7-7 7 7" />
                                        </svg>
                                      )}
                                    </div>
                                  );
                                })}
                                {module.labs.map((labId) => {
                                  const labResult = getLabResult(labId);
                                  const isComplete = !!labResult;
                                  return (
                                    <div key={labId} className="flex items-center gap-3 p-2 rounded-lg bg-[var(--clr-accent)]/10 text-[var(--clr-accent)] text-sm">
                                      <span className="w-6 h-6 rounded flex items-center justify-center text-[var(--fs-xs)] font-medium bg-[var(--clr-accent)] text-[var(--clr-bg)] shrink-0">
                                        🔬
                                      </span>
                                      <span className="truncate pr-2 text-sm">مختبر التحقيق في التصيد الإلكتروني</span>
                                      <span className="text-[var(--fs-xs)] font-medium">{labResult ? labResult.score + '%' : '—'}</span>
                                    </div>
                                  );
                                })}
                              </div>
                            )}
                          </Card>
                        );
                      })}
                    </div>
                  )}
                  {!isCurrent && complete && (
                    <div className="mt-3 p-3 rounded-lg bg-[var(--clr-success)]/10 border border-[var(--clr-success)]/20">
                      <p className="text-[var(--fs-xs)] text-[var(--clr-success)]">
                        تم إكمال هذا المستوى. يمكنك مراجعة دروسه في أي وقت.
                      </p>
                    </div>
                  )}
                  {!isCurrent && !unlocked && (
                    <div className="mt-3 p-3 rounded-lg bg-[var(--clr-surface)] border border-[var(--clr-border)]/50">
                      <p className="text-[var(--fs-xs)] text-[var(--clr-text-muted)]">
                        مقفل — أنهِ المستوى السابق لفتح هذا المستوى.
                      </p>
                    </div>
                  )}
                </div>
              </Card>
            );
          })}
        </div>

        {/* Learning objectives */}
        <div className="mt-10 p-6 rounded-xl bg-[var(--clr-accent-glow)] border border-[var(--clr-border)]">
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
