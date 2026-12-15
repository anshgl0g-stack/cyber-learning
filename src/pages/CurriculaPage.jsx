import { Link } from 'react-router-dom';
import { useProgress } from '../hooks/useProgress.jsx';
import { curricula, getCurriculumById, getAvailableCurricula } from '../data/curricula';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import PageContainer from '../components/PageContainer';
import SectionHeader from '../components/SectionHeader';
import Card from '../components/Card';
import Button from '../components/Button';

const CurriculaPage = () => {
  const { getCurriculumProgress } = useProgress();
  const available = getAvailableCurricula();

  return (
    <>
      <Navbar />
      <PageContainer>
        <SectionHeader
          icon="📚"
          title="المناهج التعليمية"
          subtitle="استكشف البرامج التعليمية المتاحة في الأمن السيبراني واختر المسار الذي يناسب أهدافك التعليمية."
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {available.map((curriculum) => {
            const progress = getCurriculumProgress(curriculum.id);
            const completedLessons = progress?.completedLessons || 0;
            const totalLessons = curriculum.totalLessons;
            const pct = totalLessons > 0 ? Math.round((completedLessons / totalLessons) * 100) : 0;

            return (
              <Card key={curriculum.id} hover className="group relative">
                <div className="p-6">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <span className="text-2xl">{curriculum.icon}</span>
                      <span className={`px-2 py-0.5 rounded text-[var(--fs-xs)] font-medium ${
                        curriculum.difficulty === 'مبتدئ'
                          ? 'bg-[var(--clr-success)]/20 text-[var(--clr-success)] border border-[var(--clr-success)]/30'
                          : curriculum.difficulty === 'متوسط'
                          ? 'bg-[var(--clr-warning)]/20 text-[var(--clr-warning)] border border-[var(--clr-warning)]/30'
                          : 'bg-[var(--clr-error)]/20 text-[var(--clr-error)] border border-[var(--clr-error)]/30'
                      }`}>
                        {curriculum.difficulty}
                      </span>
                    </div>
                    <span className="text-[var(--fs-xs)] font-mono text-[var(--clr-text-muted)]">{curriculum.id}</span>
                  </div>

                  <Link to={`/curriculum/${curriculum.id}`} className="block">
                    <h3 className="text-lg font-semibold text-[var(--clr-text)] mb-1 group-hover:text-[var(--clr-accent)] transition-colors">
                      {curriculum.title}
                    </h3>
                    <span className="block text-[var(--fs-xs)] text-[var(--clr-text-muted)] mb-3">{curriculum.category}</span>
                    <p className="text-[var(--clr-text-sec)] text-sm line-clamp-3 mb-4">{curriculum.description}</p>

                    <div className="flex flex-wrap gap-2 mb-4">
                      <span className="flex items-center gap-1 text-[var(--fs-xs)] text-[var(--clr-text-muted)]">
                        <span className="font-mono">{curriculum.category}</span>
                      </span>
                      <span className="flex items-center gap-1 text-[var(--fs-xs)] text-[var(--clr-text-muted)]">
                        <span>⏱️</span>
                        <span>{curriculum.estimatedHours ? curriculum.estimatedHours + ' ساعة' : '—'}</span>
                      </span>
                      <span className="flex items-center gap-1 text-[var(--fs-xs)] text-[var(--clr-text-muted)]">
                        <span>📖</span>
                        <span>{curriculum.totalLessons} درس</span>
                      </span>
                    </div>

                    <div className="mb-4">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs text-[var(--clr-text-muted)]">تقدمك</span>
                        <span className="text-xs font-medium text-[var(--clr-accent)]">{pct}%</span>
                      </div>
                      <div className="h-1.5 bg-[var(--clr-surface-elev)] rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-[var(--clr-accent)] to-[var(--clr-accent-sec)] rounded-full transition-all duration-500"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>

                    <Button variant="primary" size="sm" fullWidth className="mt-2">
                      {pct > 0 ? 'متابعة التعلم' : 'ابدأ التعلم'}
                    </Button>
                  </Link>
                </div>
              </Card>
            );
          })}
        </div>

        {available.length === 0 && (
          <div className="text-center py-20">
            <div className="text-4xl mb-4">📚</div>
            <h3 className="text-xl font-semibold text-[var(--clr-text)] mb-2">لا توجد مناهج متاحة حالياً</h3>
            <p className="text-[var(--clr-text-sec)]">سيتم إضافة البرامج التعليمية عند توفرها.</p>
          </div>
        )}
      </PageContainer>
      <Footer />
    </>
  );
};

export default CurriculaPage;
