import { Link } from 'react-router-dom';
import { useProgress } from '../hooks/useProgress.jsx';
import { learningPath } from '../data/learningPath';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import PageContainer from '../components/PageContainer';
import SectionHeader from '../components/SectionHeader';
import Card from '../components/Card';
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
          className="path-header"
        />

        <div className="path-metrics">
          <div className="path-metric">
            <div className="path-metric-value text-[var(--clr-accent)]">{learningPath.totalLessons}</div>
            <div className="path-metric-label">إجمالي الدروس</div>
          </div>
          <div className="path-metric">
            <div className="path-metric-value text-[var(--clr-success)]">{completedCount}</div>
            <div className="path-metric-label">دروس مكتملة</div>
          </div>
          <div className="path-metric">
            <div className="path-metric-value text-[var(--clr-accent-sec)]">{overallProgress}%</div>
            <div className="path-metric-label">التقدم الكلي</div>
          </div>
        </div>

        <div className="path-progress">
          <div className="path-progress-header">
            <span className="path-progress-label">تقدم المسار</span>
            <span className="path-progress-value">{overallProgress}%</span>
          </div>
          <div className="path-progress-bar">
            <div
              className="path-progress-fill"
              style={{ width: `${overallProgress}%` }}
              role="progressbar"
              aria-valuenow={overallProgress}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label="تقدم مسار التعلم"
            />
          </div>
        </div>

        <div className="path-lessons">
          {learningPath.lessons.map((lesson, index) => {
            const lessonComplete = isLessonComplete(lesson.id);
            const isFirstIncomplete = !lessonComplete && learningPath.lessons.slice(0, index).every(l => isLessonComplete(l.id));
            
            return (
              <Link
                key={lesson.id}
                to={`/lesson/${lesson.slug}`}
                className="block"
              >
                <Card hover className="path-lesson">
                  <div className={`path-lesson-number ${lessonComplete ? 'path-lesson-number--complete' : ''}`}>
                    {lessonComplete ? (
                      <svg className="w-8 h-8 text-[var(--clr-bg)]" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                    ) : (
                      index + 1
                    )}
                  </div>
                  
                  <div className="path-lesson-content">
                    <h3>{lesson.title}</h3>
                    <p>{lesson.description}</p>
                    <div className="path-lesson-term-tags">
                      {lesson.terminology.slice(0, 3).map((term, i) => (
                        <span key={i} className="px-2 py-1 rounded bg-[var(--clr-surface-elev)] text-[var(--clr-text-muted)] text-xs border border-[var(--clr-border)] font-mono direction-ltr">
                          {term.en}
                        </span>
                      ))}
                      {lesson.terminology.length > 3 && (
                        <span className="px-2 py-1 rounded bg-[var(--clr-surface-elev)] text-[var(--clr-text-muted)] text-xs border border-[var(--clr-border)]">
                          +{lesson.terminology.length - 3} مصطلح
                        </span>
                      )}
                    </div>
                    <div className="path-lesson-meta">
                      <span>{lesson.duration}</span>
                      <span className="mx-1">•</span>
                      <span>الدرس {lesson.order}</span>
                    </div>
                  </div>
                  
                  <div className="path-lesson-actions">
                    <span className={`path-lesson-badge ${lessonComplete ? 'path-lesson-badge--complete' : 'path-lesson-badge--next'}`}>
                      {lessonComplete ? 'مكتمل' : isFirstIncomplete ? 'التالي' : 'مغلق'}
                    </span>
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
                </Card>
              </Link>
            );
          })}
        </div>

        <div className="path-cta">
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
