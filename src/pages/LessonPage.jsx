import { useEffect, useState, useCallback } from 'react';
import { useParams, Link } from 'react-router-dom';
import { learningPath } from '../data/learningPath';
import { useProgress } from '../hooks/useProgress.jsx';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import PageContainer from '../components/PageContainer';
import LessonHeader from '../components/lessons/LessonHeader';
import LessonContent from '../components/lessons/LessonContent';
import LessonNavigation from '../components/lessons/LessonNavigation';
import LessonSidebar from '../components/lessons/LessonSidebar';
import LessonCompletion from '../components/lessons/LessonCompletion';
import Button from '../components/Button';

/* Lazy-load each lesson's content from its own file (code splitting).
   Opening one lesson loads only that lesson's file, never all 50. */
const lessonModules = import.meta.glob('../data/lessonsContent/*.js', { eager: false });
const lessonLoaders = {};
for (const key of Object.keys(lessonModules)) {
  const id = key.split('/').pop().replace(/\.js$/, '');
  lessonLoaders[id] = lessonModules[key];
}

/* Content cache: a lesson is never loaded twice in a session. */
const contentCache = new Map();
/* Promise cache: prevents duplicate requests for the same lesson. */
const promiseCache = new Map();

const loadLessonContent = async (id) => {
  if (contentCache.has(id)) return contentCache.get(id);
  if (promiseCache.has(id)) return promiseCache.get(id);

  const loader = lessonLoaders[id];
  if (!loader) throw new Error('محتوى الدرس غير متوفر حالياً');

  const loadPromise = (async () => {
    try {
      const mod = await loader();
      const content = mod.default;
      if (!content) throw new Error('محتوى الدرس غير متوفر حالياً');
      contentCache.set(id, content);
      return content;
    } finally {
      /* Remove from promise cache so a retry re-attempts the load. */
      promiseCache.delete(id);
    }
  })();

  promiseCache.set(id, loadPromise);
  return loadPromise;
};

const LessonPage = () => {
  const { slug } = useParams();
  const { isLoaded, isLessonComplete } = useProgress();
  const [lesson, setLesson] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadLesson = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const foundLesson = learningPath.lessons.find((l) => l.slug === slug);
      if (!foundLesson) {
        setError('الدرس غير موجود');
        setLesson(null);
        setLoading(false);
        return;
      }

      const lessonContent = await loadLessonContent(foundLesson.id);
      setLesson({ ...foundLesson, ...lessonContent });
      setError(null);
    } catch (err) {
      setError('فشل تحميل محتوى الدرس. يرجى إعادة المحاولة.');
      setLesson(null);
    } finally {
      setLoading(false);
    }
  }, [slug]);

  useEffect(() => {
    loadLesson();
  }, [loadLesson]);

  const handleRetry = () => {
    loadLesson();
  };

  const isComplete = lesson ? isLessonComplete(lesson.id) : false;
  const currentIndex = lesson
    ? learningPath.lessons.findIndex((l) => l.id === lesson.id)
    : -1;
  const prevLesson = currentIndex > 0 ? learningPath.lessons[currentIndex - 1] : null;
  const nextLesson =
    currentIndex >= 0 && currentIndex < learningPath.lessons.length - 1
      ? learningPath.lessons[currentIndex + 1]
      : null;

  if (loading || !isLoaded) {
    return (
      <>
        <Navbar />
        <PageContainer fullHeight className="flex items-center justify-center">
          <div className="flex flex-col items-center justify-center min-h-[300px] text-[var(--clr-text-sec)]">
            <svg
              className="animate-spin h-12 w-12 text-[var(--clr-accent)] mb-4"
              fill="none"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              />
            </svg>
            <p className="mt-4">جاري تحميل محتوى الدرس...</p>
          </div>
        </PageContainer>
        <Footer />
      </>
    );
  }

  if (error || !lesson) {
    return (
      <>
        <Navbar />
        <PageContainer fullHeight className="flex items-center justify-center">
          <div className="flex flex-col items-center justify-center min-h-[300px] text-center max-w-md w-full p-6">
            <div className="w-16 h-16 rounded-full bg-[var(--clr-error)]/20 flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-[var(--clr-error)]" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>
            <h2 className="text-xl font-semibold text-[var(--clr-text)] mb-2">
              تعذر تحميل الدرس
            </h2>
            <p className="text-[var(--clr-text-sec)] mb-6">{error}</p>
            <Button variant="primary" onClick={handleRetry}>
              إعادة المحاولة
            </Button>
          </div>
        </PageContainer>
        <Footer />
      </>
    );
  }

  useEffect(() => {
    if (lesson) {
      document.title = `${lesson.title} | Cyber Learning`;
    }
  }, [lesson]);

  return (
    <>
      <Navbar />
      <PageContainer padded={false}>
        <div className="py-8 md:py-12 lg:py-16">
          <div className="lesson-layout">
            <div className="lesson-main">
              <LessonHeader
                lesson={lesson}
                learningPath={learningPath}
                onBack="/curriculum/cybersecurity-foundations"
                showBack={true}
              />

              <LessonContent lesson={lesson} />

              <LessonCompletion
                lesson={lesson}
                isComplete={isComplete}
              />

              <LessonNavigation lesson={lesson} />
            </div>

            <div className="lesson-sidebar-wrap">
              <LessonSidebar lesson={lesson} />
            </div>
          </div>
        </div>
      </PageContainer>
      <Footer />
    </>
  );
};

export default LessonPage;
