import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useProgress } from '../hooks/useProgress.jsx';
import { skillTree, getAllSkills, getSkillById } from '../data/skills/skillTree';
import { learningPath } from '../data/learningPath';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import PageContainer from '../components/PageContainer';
import SectionHeader from '../components/SectionHeader';
import Card from '../components/Card';
import Button from '../components/Button';

const SkillTreePage = () => {
  const { isLessonComplete, getLabResult } = useProgress();
  const navigate = useNavigate();
  const [selectedSkillId, setSelectedSkillId] = useState(null);
  const [expandedBranches, setExpandedBranches] = useState({});

  const allSkills = getAllSkills();

  const getSkillState = (skill) => {
    let completed = false;
    if (skill.lessonId) {
      completed = isLessonComplete(skill.lessonId);
    } else if (skill.labId) {
      completed = !!getLabResult(skill.labId);
    }

    const prereqsMet = skill.prerequisite.every((pid) => {
      const pSkill = getSkillById(pid);
      if (!pSkill) return false;
      if (pSkill.lessonId) return isLessonComplete(pSkill.lessonId);
      if (pSkill.labId) return !!getLabResult(pSkill.labId);
      return false;
    });

    if (completed) return 'completed';
    if (prereqsMet) return 'available';
    return 'locked';
  };

  const handleSkillClick = (skill) => {
    const state = getSkillState(skill);
    if (state === 'locked') return;
    setSelectedSkillId(skill.id);
    if (skill.lessonId) {
      navigate(`/lesson/${skill.lessonId}`);
    } else if (skill.labId) {
      navigate('/lab');
    }
  };

  const getPrereqTitles = (skill) => {
    return skill.prerequisite
      .map((pid) => getSkillById(pid)?.title)
      .filter(Boolean);
  };

  return (
    <>
      <Navbar />
      <PageContainer>
        <SectionHeader
          icon={skillTree.icon}
          title={skillTree.title}
          subtitle={skillTree.description}
          action={
            <div className="flex gap-2 mobile-only">
              <Button variant="outline" size="sm">
                جميع المهارات
              </Button>
            </div>
          }
        />

        {/* Skill detail panel (mobile) */}
        {selectedSkillId && (
          <div className="fixed inset-0 z-[var(--z-modal-backdrop)] bg-black/60 backdrop-blur-sm" aria-hidden="true" />
        )}
        {selectedSkillId && (
          <div className="fixed inset-0 z-[var(--z-modal)] flex flex-col lg:hidden">
            <div className="flex-1 bg-[var(--clr-surface)] border-t border-[var(--clr-border)] p-6 shadow-xl">
              <button
                onClick={() => setSelectedSkillId(null)}
                className="mb-4 text-[var(--clr-text-sec)] hover:text-[var(--clr-text)] transition-colors"
              >
                ← إغلاق
              </button>
              <Card className="p-5">
                <div className="flex items-start gap-3 mb-3">
                  <span className="text-2xl shrink-0">{getSkillById(selectedSkillId)?.icon}</span>
                  <div>
                    <h3 className="text-lg font-semibold text-[var(--clr-text)]">{getSkillById(selectedSkillId)?.title}</h3>
                    <span className="text-[var(--clr-text-muted)] text-[var(--fs-xs)] mt-1 block">{getSkillById(selectedSkillId)?.category}</span>
                  </div>
                </div>
                <p className="text-[var(--clr-text-sec)] mb-4">{getSkillById(selectedSkillId)?.description}</p>
                <div className="flex gap-2">
                  <Button variant="primary" fullWidth onClick={() => {
                    const skill = getSkillById(selectedSkillId);
                    if (skill?.lessonId) navigate(`/lesson/${skill.lessonId}`);
                    if (skill?.labId) navigate('/lab');
                  }}>
                    فتح المحتوى
                  </Button>
                  <Button variant="outline" fullWidth onClick={() => setSelectedSkillId(null)}>
                    إلغاء
                  </Button>
                </div>
              </Card>
            </div>
          </div>
        )}

        <div className="space-y-8">
          {skillTree.branches.map((branch) => {
            const isExpanded = expandedBranches[branch.id] !== false;
            const branchSkills = branch.skills.map((s) => ({ ...s, state: getSkillState(s) }));

            return (
              <Card key={branch.id} hover className="group relative branch-card">
                <div className="p-5">
                  <div className="flex items-center justify-between mb-4 cursor-pointer" onClick={() => setExpandedBranches((prev) => ({ ...prev, [branch.id]: !isExpanded }))}>
                    <div className="flex items-center gap-2">
                      <span className="text-2xl">{branch.icon}</span>
                      <h3 className="text-lg font-semibold text-[var(--clr-text)]">{branch.title}</h3>
                    </div>
                    <svg className={`w-5 h-5 text-[var(--clr-text-muted)] transition-transform ${isExpanded ? '' : 'rotate-90'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>

                  {isExpanded && (
                    <div className="space-y-3">
                      {branchSkills.map((skill) => {
                        const state = skill.state;
                        const isAvailable = state === 'available' || state === 'completed';
                        const isLocked = state === 'locked';
                        const prereqTitles = getPrereqTitles(skill);

                        return (
                          <div
                            key={skill.id}
                            className="skill-node relative group cursor-pointer"
                            onClick={() => handleSkillClick(skill)}
                            role="button"
                            tabIndex={isLocked ? -1 : 0}
                            onKeyDown={(e) => e.key === 'Enter' && handleSkillClick(skill)}
                          >
                            {/* Connector line from prerequisite */}
                            {skill.prerequisite.length > 0 && (
                              <div className="absolute -left-3 top-3 w-1 h-[20px] bg-[var(--clr-border)]" />
                            )}

                            <div className={`flex items-center gap-3 p-3 rounded-lg border transition-all ${
                              state === 'completed'
                                ? 'bg-[var(--clr-success)]/20 border-[var(--clr-success)]/50 text-[var(--clr-success)]'
                                : state === 'available'
                                ? 'bg-[var(--clr-accent)]/10 border-[var(--clr-accent)]/50 text-[var(--clr-accent)] hover:bg-[var(--clr-accent)]/20 hover:border-[var(--clr-accent)]'
                                : 'bg-[var(--clr-surface)] border-[var(--clr-border)] text-[var(--clr-text-muted)] hover:border-[var(--clr-border-hover)]'
                            }`}>
                              <div className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${
                                state === 'completed'
                                  ? 'bg-[var(--clr-success)] text-[var(--clr-bg)]'
                                  : state === 'available'
                                  ? 'bg-[var(--clr-accent)] text-[var(--clr-bg)]'
                                  : 'bg-[var(--clr-surface-elev)] text-[var(--clr-text-muted)]'
                              }`}>
                                {state === 'completed' ? (
                                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                  </svg>
                                ) : state === 'available' ? (
                                  <span className="text-lg">{skill.icon}</span>
                                ) : (
                                  <span className="text-lg opacity-50">{skill.icon}</span>
                                )}
                              </div>
                              <div className="flex-1 min-w-0">
                                <h4 className="font-semibold text-sm">{skill.title}</h4>
                                <p className="text-[var(--fs-xs)] leading-tight">{skill.description}</p>
                                {isLocked && prereqTitles.length > 0 && (
                                  <div className="mt-2 flex items-center gap-1 text-[var(--fs-xs)] text-[var(--clr-text-muted)]">
                                    <span>المتطلبات المسبقة:</span>
                                    {prereqTitles.map((t, i) => (
                                      <span key={i} className="truncate max-w-[120px]">{i > 0 && '، '}{t}</span>
                                    ))}
                                  </div>
                                )}
                                {!isLocked && (
                                  <div className="mt-2 flex items-center gap-1 text-[var(--fs-xs)] font-medium">
                                    {state === 'completed' ? 'مكتمل ✓' : state === 'available' ? 'متاح للنقر' : 'مقفل'}
                                  </div>
                                )}
                              </div>
                              <svg className={`w-4 h-4 shrink-0 transition-transform ${
                                isAvailable ? 'text-[var(--clr-accent)] rotate-45' : 'text-[var(--clr-text-muted)]'
                              }`} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12l7-7 7 7" />
                              </svg>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              </Card>
            );
          })}
        </div>

        {/* Legend */}
        <div className="mt-8 p-4 rounded-lg bg-[var(--clr-surface)] border border-[var(--clr-border)]">
          <h4 className="font-semibold text-[var(--clr-text)] mb-3">أسئلة الحالة</h4>
          <div className="flex flex-wrap gap-4 text-sm">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-[var(--clr-success)]" />
              <span className="text-[var(--clr-text-sec)]">مكتمل</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-[var(--clr-accent)]" />
              <span className="text-[var(--clr-text-sec)]">متاح للنقر</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-[var(--clr-border)]" />
              <span className="text-[var(--clr-text-sec)]">مقفل (يحتاج متطلبات مسبقة)</span>
            </div>
          </div>
        </div>
      </PageContainer>
      <Footer />
    </>
  );
};

export default SkillTreePage;
