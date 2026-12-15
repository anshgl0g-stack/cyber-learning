import { Link } from 'react-router-dom';
import { useProgress } from '../hooks/useProgress.jsx';
import { learningPath } from '../data/learningPath';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import PageContainer from '../components/PageContainer';
import SectionHeader from '../components/SectionHeader';
import Card from '../components/Card';
import Button from '../components/Button';

const HomePage = () => {
  const { getOverallProgress, getCompletedCount, isLessonComplete } = useProgress();
  const overallProgress = getOverallProgress(learningPath.totalLessons);
  const completedCount = getCompletedCount();

  const orderedLessons = [...learningPath.lessons].sort((a, b) => a.order - b.order);
  const nextRecommended = orderedLessons.find((l) => !isLessonComplete(l.id));
  const currentLevel = nextRecommended ? Math.ceil(nextRecommended.order / 10) : 5;

  return (
    <>
      <Navbar />
      <PageContainer padded={false}>
        {/* Hero Section */}
        <section className="hero">
          <div className="hero-bg" />
          <div className="hero-glow hero-glow-1" />
          <div className="hero-glow hero-glow-2" />

          <div className="hero-content">
            <div className="hero-badge">
              <span className="hero-badge-dot" aria-hidden="true"></span>
              منصة عربية متخصصة في الأمن السيبراني
            </div>

            <h1>
              تعلم الأمن السيبراني<br />
              <span className="hero-gradient-text">من الأساسيات للاحتراف</span>
            </h1>

            <p className="mt-6">
              منصة تعليمية تفاعلية باللغة العربية تقدم مسارات تعلم منظمة، مختبرات عملية، واختبارات تقييمية
              لتمكينك من مهارات الحماية الرقمية والدفاع السيبراني.
            </p>

            <div className="hero-actions">
              <Link to="/learning-path">
                <Button variant="primary" size="lg" rightIcon={
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                }>
                  ابدأ التعلم مجاناً
                </Button>
              </Link>
              <Link to="/lab">
                <Button variant="outline" size="lg">
                  استكشف المختبر
                </Button>
              </Link>
            </div>

            <div className="hero-stats mt-10">
              <div className="hero-stat">
                <div className="hero-stat-value text-[var(--clr-accent)]">المستوى {currentLevel}</div>
                <div className="hero-stat-label">مستواك الحالي</div>
              </div>
              <div className="hero-stat">
                <div className="hero-stat-value text-[var(--clr-accent-sec)]">{learningPath.estimatedHours}h</div>
                <div className="hero-stat-label">ساعات محتوى</div>
              </div>
              <div className="hero-stat">
                <div className="hero-stat-value text-[var(--clr-success)]">{overallProgress}%</div>
                <div className="hero-stat-label">تقدمك الحالي</div>
              </div>
              <div className="hero-stat">
                <div className="hero-stat-value text-[var(--clr-warning)]">100%</div>
                <div className="hero-stat-label">مجاني ومفتوح</div>
              </div>
            </div>

            <div className="hero-scroll mt-8">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
              </svg>
            </div>
          </div>
        </section>

        {/* Learning Experience Section */}
        <section className="py-20 bg-[var(--clr-bg-secondary)] border-y border-[var(--clr-border)]">
          <PageContainer>
            <SectionHeader
              icon="🎯"
              title="تجربة تعلم متكاملة"
              subtitle="منهجية تعليمية منظمة تتبع دورة: تعلم → تدرب → اختبر → حسّن"
            />
            
            <div className="experience-grid">
              {[
                { icon: '📚', title: 'تعلم', desc: 'محتوى عربي منظم يغطي المفاهيم الأساسية والمتقدمة مع أمثلة عملية ومصطلحات تقنية مفسرة' },
                { icon: '🔬', title: 'تدرب', desc: 'مختبرات تفاعلية آمنة تحاكي سيناريوهات حقيقية بدون مخاطر على أنظمة حقيقية' },
                { icon: '📝', title: 'اختبر', desc: 'اختبارات تقييمية فورية مع شرح للإجابات الصحيحة والخاطئة لتعزيز الفهم' },
                { icon: '📈', title: 'حسّن', desc: 'تتبع تقدمك، حدد نقاط القوة والضعف، وكرر الدروس التي تحتاج مراجعة' }
              ].map((step, index) => (
                <Card key={index} hover className="experience-card">
                  <span className="experience-icon" aria-hidden="true">{step.icon}</span>
                  <h3>{step.title}</h3>
                  <p>{step.desc}</p>
                </Card>
              ))}
            </div>
          </PageContainer>
        </section>

        {/* Featured Learning Path — next recommended lesson */}
        <section className="py-20">
          <PageContainer>
            <SectionHeader
              icon="🛡️"
              title={learningPath.title}
              subtitle={learningPath.description}
              action={
                <Link to="/curriculum/cybersecurity-foundations">
                  <Button variant="outline">
                    عرض المسار الكامل
                  </Button>
                </Link>
              }
            />

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {nextRecommended ? (
                <Link to={`/lesson/${nextRecommended.slug}`}>
                  <Card hover className="lesson-card h-full">
                    <div className="lesson-card-header">
                      <div className="lesson-card-number">{nextRecommended.lessonInModule}</div>
                      <div className="lesson-card-info">
                        <h3>{nextRecommended.title}</h3>
                        <p>الدرس {nextRecommended.order} من {learningPath.totalLessons}</p>
                      </div>
                    </div>
                    <p className="lesson-card-desc">{nextRecommended.description}</p>
                    <div className="lesson-card-term-tags">
                      {nextRecommended.terminology.slice(0, 3).map((term, i) => (
                        <span key={i} className="px-2 py-1 rounded bg-[var(--clr-surface-elev)] text-[var(--clr-text-muted)] text-xs border border-[var(--clr-border)] font-mono direction-ltr">
                          {term.en}
                        </span>
                      ))}
                    </div>
                    <div className="lesson-card-footer">
                      <span className="lesson-card-duration">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        {nextRecommended.duration}
                      </span>
                      <span className="lesson-card-action">
                        ابدأ الدرس
                        <svg className="w-4 h-4 inline ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </span>
                    </div>
                  </Card>
                </Link>
              ) : (
                <Card className="h-full p-6 text-center">
                  <div className="text-2xl mb-3">🎉</div>
                  <h3 className="font-semibold text-[var(--clr-text)] mb-2">أكملت جميع دروس المسار!</h3>
                  <p className="text-[var(--clr-text-sec)] text-sm">
                    يمكنك مراجعة أي درس في أي وقت من صفحة المناهج.
                  </p>
                </Card>
              )}
            </div>

            <div className="text-center mt-10">
              <Link to="/curriculum/cybersecurity-foundations">
                <Button variant="primary" size="lg" rightIcon={
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                }>
                  استكشاف جميع المستويات
                </Button>
              </Link>
            </div>
          </PageContainer>
        </section>

        {/* Features Section */}
        <section className="py-20 bg-[var(--clr-bg-secondary)] border-y border-[var(--clr-border)]">
          <PageContainer>
            <SectionHeader
              icon="✨"
              title="لماذا Cyber Learning؟"
              subtitle="مصمم خصيصاً للمتعلمين العرب مع تركيز على الجودة والعملية"
            />
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { icon: '🇸🇦', title: 'عربي أولاً', desc: 'كل المحتوى والواجهة باللغة العربية مع دعم RTL كامل، مصطلحات تقنية إنجليزية مفسرة بالعربية' },
                { icon: '🔒', title: 'أمان تعليمي', desc: 'منصة دفاعية بحتة - لا أدوات هجوم، لا استغلال ثغرات حقيقية، لا جمع بيانات حساسة' },
                { icon: '💾', title: 'تقدم محلي', desc: 'حفظ التقدم في متصفحك (LocalStorage) - لا حسابات مطلوبة، لا بيانات ترسل لخوادم خارجية' },
                { icon: '📱', title: 'متجاوب بالكامل', desc: 'يعمل بسلاسة على الهاتف، الجهاز اللوحي، وسطح المكتب مع تجربة محسنة لكل شاشة' },
                { icon: '🎓', title: 'منهجية تعليمية', desc: 'أهداف تعلم واضحة، محتوى متدرج، أمثلة عملية، ملخصات رئيسية، ومصطلحات مرجعية' },
                { icon: '🆓', title: 'مجاني ومفتوح', desc: 'لا اشتراكات، لا دفع، كود مفتوح المصدر - التعليم حق للجميع' }
              ].map((feature, index) => (
                <Card key={index} hover className="group">
                  <div className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-[var(--clr-accent-glow)] flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">
                        {feature.icon}
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-[var(--clr-text)] mb-1">{feature.title}</h3>
                        <p className="text-[var(--clr-text-sec)] text-sm">{feature.desc}</p>
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </PageContainer>
        </section>

        {/* Cyber Lab Preview */}
        <section className="py-20">
          <PageContainer>
            <SectionHeader
              icon="🔬"
              title="مختبر التحقيق في التصيد الإلكتروني"
              subtitle="انغمس في سيناريو أمني تفاعلي وحلل رسالة بريد إلكتروني مشبوهة لتحديد مؤشرات التصيد"
            />

            <div className="lab-preview-card">
              <div className="lab-preview-content">
                <h3>هل يمكنك اكتشاف جميع مؤشرات التصيد؟</h3>
                <p>
                  في هذا المختبر التفاعلي، ستحصل على رسالة بريد إلكتروني خيالية تحتوي على مزيج من المؤشرات
                  المشبوهة والفخاخ التعليمية. هدفك هو تحديد المؤشرات الحقيقية بدقة وتجنب الفخاخ.
                </p>
                <div className="flex gap-3">
                  <Link to="/lab">
                    <Button variant="primary" size="lg">
                      ابدأ التحقيق
                    </Button>
                  </Link>
                  <Link to="/learning-path">
                    <Button variant="outline" size="lg">
                      تعلم الأساسيات أولاً
                    </Button>
                  </Link>
                </div>
              </div>
              <div className="lab-preview-visual" aria-hidden="true">
                <div className="absolute inset-0 flex items-center justify-center text-[var(--clr-accent)] opacity-20">
                  <svg className="w-32 h-32" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
              </div>
            </div>
          </PageContainer>
        </section>

        {/* CTA Section */}
        <section className="py-20">
          <PageContainer>
            <Card className="cta-card">
              <div className="cta-content">
                <h2>مستعد لبدء رحلتك في الأمن السيبراني؟</h2>
                <p>
                  انضم لآلاف المتعلمين واكتسب مهارات تحميك وتفتح لك آفاقاً مهنية جديدة. 
                  الدرس الأول ينتظرك.
                </p>
                <div className="cta-actions">
                  <Link to="/learning-path">
                    <Button variant="primary" size="lg" rightIcon={
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    }>
                      ابدأ الدرس الأول الآن
                    </Button>
                  </Link>
                  <Link to="/lab">
                    <Button variant="outline" size="lg">
                      جرب مختبر السايبر
                    </Button>
                  </Link>
                </div>
              </div>
            </Card>
          </PageContainer>
        </section>
      </PageContainer>
      <Footer />
    </>
  );
};

export default HomePage;
