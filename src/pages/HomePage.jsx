import { Link } from 'react-router-dom';
import { useProgress } from '../hooks/useProgress.jsx';
import { learningPath } from '../data/learningPath';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import PageContainer from '../components/PageContainer';
import SectionHeader from '../components/SectionHeader';
import Card, { CardContent } from '../components/Card';
import Button from '../components/Button';

const HomePage = () => {
  const { getOverallProgress, getCompletedCount } = useProgress();
  const overallProgress = getOverallProgress(learningPath.totalLessons);
  const completedCount = getCompletedCount();

  return (
    <>
      <Navbar />
      <PageContainer padded={false}>
        {/* Hero Section */}
        <section className="relative min-h-[90vh] flex items-center justify-center pt-[var(--header-height)] overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-bg-primary)] via-[var(--color-bg-secondary)] to-[var(--color-bg-primary)]" aria-hidden="true" />
          <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-5" aria-hidden="true" />
          <div className="absolute top-1/4 right-1/4 w-96 h-96 rounded-full bg-[var(--color-accent-primary)]/10 blur-3xl animate-pulse" aria-hidden="true" />
          <div className="absolute bottom-1/4 left-1/4 w-96 h-96 rounded-full bg-[var(--color-accent-secondary)]/10 blur-3xl animate-pulse" style={{ animationDelay: '1s' }} aria-hidden="true" />
          
          <div className="relative container px-6 py-20">
            <div className="max-w-4xl mx-auto text-center animate-slide-up">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--color-accent-primary)]/10 text-[var(--color-accent-primary)] text-sm font-medium mb-6">
                <span className="relative">
                  <span className="absolute inset-0 rounded-full bg-[var(--color-accent-primary)] animate-pulse opacity-20" aria-hidden="true" />
                  <span className="relative">جديد</span>
                </span>
                منصة عربية متخصصة في الأمن السيبراني
              </div>
              
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[var(--color-text-primary)] leading-tight mb-6">
                تعلم الأمن السيبراني
                <br />
                <span className="bg-gradient-to-r from-[var(--color-accent-primary)] to-[var(--color-accent-secondary)] bg-clip-text text-transparent">
                  من الأساسيات للاحتراف
                </span>
              </h1>
              
              <p className="text-lg md:text-xl text-[var(--color-text-secondary)] max-w-2xl mx-auto mb-10 leading-relaxed">
                منصة تعليمية تفاعلية باللغة العربية تقدم مسارات تعلم منظمة، مختبرات عملية، واختبارات تقييمية 
                لتمكينك من مهارات الحماية الرقمية والدفاع السيبراني.
              </p>
              
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
                <Link to="/learning-path">
                  <Button variant="primary" size="lg" rightIcon={
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  }>
                    ابدأ التعلم مجاناً
                  </Button>
                </Link>
                <Link to="/learning-path">
                  <Button variant="outline" size="lg">
                    استكشاف المسار
                  </Button>
                </Link>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto">
                <div className="text-center p-4 rounded-xl bg-[var(--color-bg-card)] border border-[var(--color-border-primary)]">
                  <div className="text-3xl font-bold text-[var(--color-accent-primary)] mb-1">{learningPath.totalLessons}</div>
                  <div className="text-sm text-[var(--color-text-secondary)]">درس تفاعلي</div>
                </div>
                <div className="text-center p-4 rounded-xl bg-[var(--color-bg-card)] border border-[var(--color-border-primary)]">
                  <div className="text-3xl font-bold text-[var(--color-accent-secondary)] mb-1">{learningPath.estimatedHours}h</div>
                  <div className="text-sm text-[var(--color-text-secondary)]">ساعات محتوى</div>
                </div>
                <div className="text-center p-4 rounded-xl bg-[var(--color-bg-card)] border border-[var(--color-border-primary)]">
                  <div className="text-3xl font-bold text-[var(--color-accent-success)] mb-1">{overallProgress}%</div>
                  <div className="text-sm text-[var(--color-text-secondary)]">تقدمك</div>
                </div>
                <div className="text-center p-4 rounded-xl bg-[var(--color-bg-card)] border border-[var(--color-border-primary)]">
                  <div className="text-3xl font-bold text-[var(--color-accent-warning)] mb-1">100%</div>
                  <div className="text-sm text-[var(--color-text-secondary)]">مجاني</div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce" aria-hidden="true">
            <svg className="w-6 h-6 text-[var(--color-text-muted)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </div>
        </section>

        {/* Learning Experience Section */}
        <section className="py-20 bg-[var(--color-bg-secondary)] border-y border-[var(--color-border-primary)]">
          <PageContainer>
            <SectionHeader
              icon="🎯"
              title="تجربة تعلم متكاملة"
              subtitle="منهجية تعلم منظمة تتبع دورة: تعلم → تدرب → اختبر → حسّن"
            />
            
            <div className="grid md:grid-cols-4 gap-6">
              {[
                { icon: '📚', title: 'تعلم', desc: 'محتوى عربي منظم يغطي المفاهيم الأساسية والمتقدمة مع أمثلة عملية ومصطلحات تقنية مفسرة' },
                { icon: '🔬', title: 'تدرب', desc: 'مختبرات تفاعلية آمنة تحاكي سيناريوهات حقيقية بدون مخاطر على أنظمة حقيقية' },
                { icon: '📝', title: 'اختبر', desc: 'اختبارات تقييمية فورية مع شرح للإجابات الصحيحة والخاطئة لتعزيز الفهم' },
                { icon: '📈', title: 'حسّن', desc: 'تتبع تقدمك، حدد نقاط القوة والضعف، وكرر الدروس التي تحتاج مراجعة' }
              ].map((step, index) => (
                <Card key={index} hover className="h-full text-center p-6">
                  <CardContent>
                    <div className="text-4xl mb-4">{step.icon}</div>
                    <h3 className="text-xl font-semibold text-[var(--color-text-primary)] mb-2">{step.title}</h3>
                    <p className="text-[var(--color-text-secondary)]">{step.desc}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </PageContainer>
        </section>

        {/* Featured Learning Path */}
        <section className="py-20">
          <PageContainer>
            <SectionHeader
              icon="🛡️"
              title={learningPath.title}
              subtitle={learningPath.description}
              action={
                <Link to="/learning-path">
                  <Button variant="outline">
                    عرض المسار الكامل
                  </Button>
                </Link>
              }
            />

            <div className="grid md:grid-cols-3 gap-6">
              {learningPath.lessons.map((lesson, index) => (
                <Link key={lesson.id} to={`/lesson/${lesson.slug}`}>
                  <Card hover className="h-full group">
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4 mb-4">
                        <div className="flex-shrink-0 w-14 h-14 rounded-xl bg-gradient-to-br from-[var(--color-accent-primary)] to-[var(--color-accent-secondary)] flex items-center justify-center text-2xl">
                          {index + 1}
                        </div>
                        <div>
                          <h3 className="text-lg font-semibold text-[var(--color-text-primary)] group-hover:text-[var(--color-accent-primary)] transition-colors">
                            {lesson.title}
                          </h3>
                          <p className="text-sm text-[var(--color-text-muted)] mt-1">الدرس {lesson.order} من {learningPath.totalLessons}</p>
                        </div>
                      </div>
                      
                      <p className="text-[var(--color-text-secondary)] text-sm mb-4 line-clamp-2">{lesson.description}</p>
                      
                      <div className="flex flex-wrap gap-2 mb-4">
                        {lesson.terminology.slice(0, 3).map((term, i) => (
                          <span key={i} className="px-2 py-1 rounded bg-[var(--color-bg-tertiary)] text-[var(--color-text-muted)] text-xs border border-[var(--color-border-primary)] font-mono">
                            {term.en}
                          </span>
                        ))}
                        {lesson.terminology.length > 3 && (
                          <span className="px-2 py-1 rounded bg-[var(--color-bg-tertiary)] text-[var(--color-text-muted)] text-xs border border-[var(--color-border-primary)]">
                            +{lesson.terminology.length - 3}
                          </span>
                        )}
                      </div>
                      
                      <div className="flex items-center justify-between pt-4 border-t border-[var(--color-border-primary)]">
                        <span className="text-sm text-[var(--color-text-muted)] flex items-center gap-1">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                          {lesson.duration}
                        </span>
                        <span className="text-sm font-medium text-[var(--color-accent-primary)] group-hover:underline">
                          ابدأ الدرس
                          <svg className="w-4 h-4 inline ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                          </svg>
                        </span>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>

            <div className="text-center mt-10">
              <Link to="/learning-path">
                <Button variant="primary" size="lg" rightIcon={
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                }>
                  عرض المسار الكامل ({learningPath.totalLessons} دروس)
                </Button>
              </Link>
            </div>
          </PageContainer>
        </section>

        {/* Features Section */}
        <section className="py-20 bg-[var(--color-bg-secondary)] border-y border-[var(--color-border-primary)]">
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
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-[var(--color-accent-primary-light)] flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">
                        {feature.icon}
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-[var(--color-text-primary)] mb-1">{feature.title}</h3>
                        <p className="text-[var(--color-text-secondary)] text-sm">{feature.desc}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </PageContainer>
        </section>

        {/* CTA Section */}
        <section className="py-20">
          <PageContainer>
            <Card className="relative overflow-hidden bg-gradient-to-r from-[var(--color-accent-primary)]/10 to-[var(--color-accent-secondary)]/10 border-[var(--color-accent-primary)]/30">
              <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-5" aria-hidden="true" />
              <CardContent className="relative p-8 md:p-12 text-center">
                <div className="max-w-2xl mx-auto">
                  <h2 className="text-3xl md:text-4xl font-bold text-[var(--color-text-primary)] mb-4">
                    مستعد لبدء رحلتك في الأمن السيبراني؟
                  </h2>
                  <p className="text-[var(--color-text-secondary)] text-lg mb-8">
                    انضم لآلاف المتعلمين واكتسب مهارات تحميك وتفتح لك آفاقاً مهنية جديدة. 
                    الدرس الأول ينتظرك.
                  </p>
                  <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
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
              </CardContent>
            </Card>
          </PageContainer>
        </section>
      </PageContainer>
      <Footer />
    </>
  );
};

export default HomePage;