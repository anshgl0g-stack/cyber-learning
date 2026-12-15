import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { learningPath } from '../data/learningPath';
import { lessonsContent } from '../data/lessonsContent';
import { useProgress } from '../hooks/useProgress.jsx';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import PageContainer from '../components/PageContainer';
import LessonHeader from '../components/lessons/LessonHeader';
import LessonContent from '../components/lessons/LessonContent';
import LessonNavigation from '../components/lessons/LessonNavigation';
import LessonSidebar from '../components/lessons/LessonSidebar';
import LessonCompletion from '../components/lessons/LessonCompletion';

const LessonPage = () => {
  const { slug } = useParams();
  const { isLoaded, isLessonComplete } = useProgress();
  const [lesson, setLesson] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const foundLesson = learningPath.lessons.find(l => l.slug === slug);
    const lessonContent = foundLesson ? lessonsContent[foundLesson.id] : null;
    
    if (foundLesson && lessonContent) {
      setLesson({ ...foundLesson, ...lessonContent });
      setError(null);
    } else {
      setError('الدرس غير موجود');
      setLesson(null);
    }
    setLoading(false);
  }, [slug]);

  useEffect(() => {
    if (lesson) {
      document.title = `${lesson.title} | Cyber Learning`;
    }
  }, [lesson]);

  if (loading || !isLoaded) {
    return (
      <>
        <Navbar />
        <PageContainer fullHeight className="flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-4 border-[var(--clr-border)] border-t-[var(--clr-accent)] mx-auto mb-4" aria-label="جاري التحميل" />
            <p className="text-[var(--clr-text-sec)]">جاري تحميل الدرس...</p>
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
          <Card className="max-w-md w-full text-center p-8">
            <div className="w-16 h-16 rounded-full bg-[var(--clr-error)]/20 flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-[var(--clr-error)]" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>
            <h2 className="text-xl font-semibold text-[var(--clr-text)] mb-2">الدرس غير موجود</h2>
            <p className="text-[var(--clr-text-sec)] mb-6">عذراً، لا يمكن العثور على الدرس المطلوب. قد يكون الرابط غير صحيح أو تمت إزالة الدرس.</p>
            <Link to="/learning-path">
              <button className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[var(--clr-accent)] text-[var(--clr-bg)] hover:bg-[#10c19e] transition-colors">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                </svg>
                العودة لمسار التعلم
              </button>
            </Link>
          </Card>
        </PageContainer>
        <Footer />
      </>
    );
  }

  const isComplete = isLessonComplete(lesson.id);
  const currentIndex = learningPath.lessons.findIndex(l => l.id === lesson.id);
  const prevLesson = currentIndex > 0 ? learningPath.lessons[currentIndex - 1] : null;
  const nextLesson = currentIndex < learningPath.lessons.length - 1 ? learningPath.lessons[currentIndex + 1] : null;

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
                onBack="/learning-path"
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
