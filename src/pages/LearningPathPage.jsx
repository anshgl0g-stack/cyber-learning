import { Link } from 'react-router-dom';
import { useProgress } from '../hooks/useProgress.jsx';
import { learningPath } from '../data/learningPath';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import PageContainer from '../components/PageContainer';
import SectionHeader from '../components/SectionHeader';
import Card, { CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '../components/Card';
import Button from '../components/Button';

const LearningPathPage = () => {
  const { getOverallProgress, getCompletedCount, isLessonComplete } = useProgress();
  const overallProgress = getOverallProgress(learningPath.totalLessons);
  const completedCount = getCompletedCount();

  return (
    <>
      <Navbar />
      <PageContainer>
        <SectionHeader
          icon="🛡️"
          title={learningPath.title}
          subtitle={learningPath.description}
          className="mb-12"
        />

        <div className="grid md:grid-cols-3 gap-6 mb-10">
          <Card hover className="text-center">
            <CardContent className="py-2">
              <div className="text-4xl md:text-5xl font-bold text-[var(--color-accent-primary)] mb-2">
                {learningPath.totalLessons}
              </div>
              <div className="text-[var(--color-text-secondary)]">إجمالي الدروس</div>
            </CardContent>
          </Card>
          <Card hover className="text-center">
            <CardContent className="py-2">
              <div className="text-4xl md:text-5xl font-bold text-[var(--color-accent-secondary)] mb-2">
                {completedCount}
              </div>
              <div className="text-[var(--color-text-secondary)]">دروس مكتملة</div>
            </CardContent>
          </Card>
          <Card hover className="text-center">
            <CardContent className="py-2">
              <div className="text-4xl md:text-5xl font-bold text-[var(--color-accent-success)] mb-2">
                {overallProgress}%
              </div>
              <div className="text-[var(--color-text-secondary)]">التقدم الكلي</div>
            </CardContent>
          </Card>
        </div>

        <div className="mb-8">
          <div className="flex items-center justify-between mb-3">
            <span className="text-[var(--color-text-secondary)]">تقدم المسار</span>
            <span className="font-semibold text-[var(--color-accent-primary)]">{overallProgress}%</span>
          </div>
          <div className="h-3 bg-[var(--color-bg-tertiary)] rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-[var(--color-accent-primary)] to-[var(--color-accent-secondary)] rounded-full transition-all duration-500 ease-out"
              style={{ width: `${overallProgress}%` }}
              role="progressbar"
              aria-valuenow={overallProgress}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label="تقدم مسار التعلم"
            />
          </div>
        </div>

        <div className="space-y-6">
          {learningPath.lessons.map((lesson, index) => {
            const lessonComplete = isLessonComplete(lesson.id);
            const isFirstIncomplete = !lessonComplete && learningPath.lessons.slice(0, index).every(l => isLessonComplete(l.id));
            
            return (
              <Link
                key={lesson.id}
                to={`/lesson/${lesson.slug}`}
                className="block"
              >
                <Card
                  hover
                  className={`
                    relative overflow-hidden
                    ${isFirstIncomplete ? 'ring-2 ring-[var(--color-accent-primary)]/50' : ''}
                    ${lessonComplete ? 'opacity-80' : ''}
                  `}
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-[var(--color-accent-primary)]/5 via-transparent to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300" aria-hidden="true" />
                  
                  <div className="relative flex flex-col md:flex-row md:items-center gap-6 p-6">
                    <div className="flex-shrink-0 w-16 h-16 md:w-20 md:h-20 rounded-xl flex items-center justify-center text-3xl md:text-4xl bg-gradient-to-br from-[var(--color-accent-primary)] to-[var(--color-accent-secondary)]">
                      {lessonComplete ? (
                        <svg className="w-8 h-8 md:w-10 md:h-10 text-[var(--color-text-inverse)]" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                      ) : (
                        index + 1
                      )}
                    </div>
                    
                    <div className="flex-1 min-w-0 text-right">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-xl font-semibold text-[var(--color-text-primary)]">{lesson.title}</h3>
                        {lessonComplete && (
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[var(--color-accent-success)]/20 text-[var(--color-accent-success)] text-sm font-medium">
                            <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                            </svg>
                            مكتمل
                          </span>
                        )}
                        {isFirstIncomplete && !lessonComplete && (
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[var(--color-accent-primary)]/20 text-[var(--color-accent-primary)] text-sm font-medium animate-pulse">
                            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            التالي
                          </span>
                        )}
                      </div>
                      <p className="text-[var(--color-text-secondary)] mb-3">{lesson.description}</p>
                      <div className="flex flex-wrap gap-2">
                        {lesson.terminology.slice(0, 3).map((term, i) => (
                          <span key={i} className="px-2.5 py-1 rounded-lg bg-[var(--color-bg-tertiary)] text-[var(--color-text-muted)] text-xs border border-[var(--color-border-primary)] font-mono">
                            {term.en}
                          </span>
                        ))}
                        {lesson.terminology.length > 3 && (
                          <span className="px-2.5 py-1 rounded-lg bg-[var(--color-bg-tertiary)] text-[var(--color-text-muted)] text-xs border border-[var(--color-border-primary)]">
                            +{lesson.terminology.length - 3} مصطلح
                          </span>
                        )}
                      </div>
                    </div>
                    
                    <div className="flex-shrink-0 flex flex-col items-end gap-3 text-left md:text-right">
                      <div className="text-sm text-[var(--color-text-muted)]">
                        <span className="font-medium text-[var(--color-text-secondary)]">{lesson.duration}</span>
                        <span className="mx-1">•</span>
                        <span>الدرس {lesson.order}</span>
                      </div>
                      <Button
                        variant={lessonComplete ? 'secondary' : 'primary'}
                        size="sm"
                        className="w-full md:w-auto"
                        rightIcon={
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                          </svg>
                        }
                      >
                        {lessonComplete ? 'مراجعة' : 'ابدأ التعلم'}
                      </Button>
                    </div>
                  </div>
                </Card>
              </Link>
            );
          })}
        </div>

        <div className="mt-12 text-center">
          <Link to="/lab">
            <Button variant="outline" size="lg" rightIcon={
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
              </svg>
            }>
              الانتقال لمختبر السايبر
            </Button>
          </Link>
        </div>
      </PageContainer>
      <Footer />
    </>
  );
};

export default LearningPathPage;