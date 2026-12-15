import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useProgress } from '../hooks/useProgress.jsx';
import { curricula, getCurriculumById, getAvailableCurricula, getPlannedCurricula } from '../data/curricula';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import PageContainer from '../components/PageContainer';
import SectionHeader from '../components/SectionHeader';
import Card from '../components/Card';
import Button from '../components/Button';

const CurriculaPage = () => {
  const { getCurriculumProgress } = useProgress();
  const location = useLocation();
  const [view, setView] = useState('all');

  const available = getAvailableCurricula();
  const planned = getPlannedCurricula();

  return (
    <>
      <Navbar />
      <PageContainer>
        <SectionHeader
          icon="📚"
          title="المناهج التعليمية"
          subtitle="استكشف البرامج التعليمية المتاحة في الأمن السيبراني واختر المسار الذي يناسب أهدافك التعليمية."
          action={
            <div className="flex gap-2 mobile-only">
              <Button
                variant={view === 'all' ? 'primary' : 'outline'}
                size="sm"
                onClick={() => setView('all')}
              >
                الكل
              </Button>
              <Button
                variant={view === 'available' ? 'primary' : 'outline'}
                size="sm"
                onClick={() => setView('available')}
              >
                متاح
              </Button>
            </div>
          }
        />

        <div className="flex flex-wrap gap-3 mb-8">
          {[
            { id: 'all', label: 'الكل', count: curricula.length },
            { id: 'available', label: 'متاح', count: available.length },
            { id: 'planned', label: 'مخطط لها', count: planned.length }
          ].map((filter) => {
            const isActive = view === filter.id;
            const isClickable = filter.id !== 'planned' || filter.count > 0;
            return (
              <button
                key={filter.id}
                onClick={() => (isClickable ? setView(filter.id) : null)}
                disabled={!isClickable}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors border ${
                  isActive
                    ? 'bg-[var(--clr-accent)] text-[var(--clr-bg)] border-transparent'
                    : 'bg-[var(--clr-surface)] text-[var(--clr-text-sec)] border-[var(--clr-border)] hover:border-[var(--clr-border-hover)] hover:text-[var(--clr-text)]'
                }`}
              >
                {filter.label} ({filter.count})
              </button>
            );
          })}
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {(view === 'all' ? curricula : view === 'available' ? available : planned).map((curriculum) => {
            const progress = getCurriculumProgress(curriculum.id);
            const isAvailable = curriculum.status === 'available';
            const completedLessons = progress?.completedLessons || 0;
            const totalLessons = curriculum.totalLessons;
            const pct = totalLessons > 0 ? Math.round((completedLessons / totalLessons) * 100) : 0;

            return (
              <Card key={curriculum.id} hover className="group relative">
                <div className="p-6">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <span className="text-2xl">{curriculum.icon}</span>
                      {curriculum.status === 'planned' && (
                        <span className="px-2 py-0.5 rounded text-[var(--clr-text-muted)] text-[var(--fs-xs)] font-medium uppercase tracking-wider">
                          مخطط لها
                        </span>
                      )}
                    </div>
                    <span className={`text-xs font-semibold px-2 py-1 rounded ${
                      curriculum.difficulty === 'مبتدئ'
                        ? 'bg-[var(--clr-success)]/20 text-[var(--clr-success)] border border-[var(--clr-success)]/30'
                        : curriculum.difficulty === 'متوسط'
                        ? 'bg-[var(--clr-warning)]/20 text-[var(--clr-warning)] border border-[var(--clr-warning)]/30'
                        : 'bg-[var(--clr-error)]/20 text-[var(--clr-error)] border border-[var(--clr-error)]/30'
                    }`}>
                      {curriculum.difficulty}
                    </span>
                  </div>

                  <Link
                    to={isAvailable ? `/curriculum/${curriculum.id}` : '#'}
                    onClick={(e) => !isAvailable && e.preventDefault()}
                    className="block"
                  >
                    <h3 className="text-lg font-semibold text-[var(--clr-text)] mb-1 group-hover:text-[var(--clr-accent)] transition-colors">
                      {curriculum.title}
                    </h3>
                    <p className="text-[var(--clr-text-sec)] text-sm mb-4 line-clamp-2">{curriculum.description}</p>

                    <div className="flex flex-wrap gap-2 mb-4">
                      <span className="flex items-center gap-1 text-xs text-[var(--clr-text-muted)]">
                        <span className="font-mono">{curriculum.category}</span>
                      </span>
                      <span className="flex items-center gap-1 text-xs text-[var(--clr-text-muted)]">
                        <span>⏱️</span>
                        <span>{curriculum.estimatedHours ? curriculum.estimatedHours + ' ساعة' : '—'}</span>
                      </span>
                      <span className="flex items-center gap-1 text-xs text-[var(--clr-text-muted)]">
                        <span>📖</span>
                        <span>{curriculum.totalLessons} درس</span>
                      </span>
                    </div>

                    {curriculum.status === 'available' ? (
                      <>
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
                      </>
                    ) : (
                      <Button variant="ghost" size="sm" fullWidth disabled className="mt-2 opacity-60">
                        قادمة قريباً
                      </Button>
                    )}
                  </Link>
                </div>
              </Card>
            );
          })}
        </div>

        {view === 'planned' && planned.length === 0 && (
          <div className="text-center py-20">
            <div className="text-4xl mb-4">🚧</div>
            <h3 className="text-xl font-semibold text-[var(--clr-text)] mb-2">لا توجد مناهج مخطط لها حالياً</h3>
            <p className="text-[var(--clr-text-sec)]">سيتم إضافة برامج تعليمية جديدة قريباً.</p>
          </div>
        )}
      </PageContainer>
      <Footer />
    </>
  );
};

export default CurriculaPage;
