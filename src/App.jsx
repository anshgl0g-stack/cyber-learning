import { useEffect, useMemo, useState } from 'react'
import { learningPath } from './data/learningPath'
import { lessonsContent } from './data/lessonsContent'
import { additionalLessons } from './data/additionalLessons'
import { legacyLessonAssessments } from './data/legacyLessonAssessments'
import { xpConfig, careerPaths, bossMissions, mentorTips, teachMeAnotherWay } from './data/features'
import Activity from './components/Activity'
import './App.css'

  const pages = [
    ['home', 'لوحة التعلم', '⌂'],
    ['curriculum', 'المناهج', '▦'],
    ['world', 'عالم الأمن', '◎'],
    ['labs', 'المختبرات', '⚗'],
    ['map', 'خريطة المعرفة', '◇'],
    ['portfolio', 'ملف تقدمي', '📒'],
    ['office', 'المكتب السيبراني', '🏢'],
    ['careers', 'المسارات المهنية', '💼'],
    ['missions', 'مهمات الرؤساء', '👹'],
    ['review', 'المراجعة المتباعدة', '🔄'],
  ]

function readProgress() {
  try {
    const stored = JSON.parse(localStorage.getItem('cyber-progress'))
    return {
      completed: Array.isArray(stored?.completed) ? stored.completed : [],
      lastLesson: stored?.lastLesson || null,
      activities: stored?.activities || {},
      lessonSteps: stored?.lessonSteps || {},
      xp: stored?.xp || 0,
      rank: stored?.rank || xpConfig.ranks[0],
      badges: Array.isArray(stored?.badges) ? stored.badges : [],
      notes: stored?.notes || {},
      reviews: stored?.reviews || {},
      bossMissions: stored?.bossMissions || {},
      labProgress: stored?.labProgress || {},
    }
  } catch {
    return { completed: [], lastLesson: null, activities: {}, lessonSteps: {} }
  }
}

function saveProgress(progress) {
  try {
    localStorage.setItem('cyber-progress', JSON.stringify(progress))
  } catch {
    // The platform remains usable when browser storage is unavailable.
  }
}

function getRank(xp) {
  let rank = xpConfig.ranks[0]
  xpConfig.thresholds.forEach((threshold, index) => {
    if (xp >= threshold) rank = xpConfig.ranks[index]
  })
  return rank
}

function awardXP(current, amount) {
  const xp = current.xp + amount
  const rank = getRank(xp)
  return { ...current, xp, rank }
}

function completedLessonsOfLevel(levelId) {
  return learningPath.lessons.filter((lesson) => lesson.level === levelId)
}

function earnBadges(current) {
  const completed = current.completed
  const count = completed.length
  const already = new Set(current.badges)
  const next = [...current.badges]

  const add = (id) => { if (!already.has(id)) { next.push(id); already.add(id) } }

  if (count >= 1) add('first-steps')
  if (count >= 5) add('steady')
  if (count >= 10) add('dedicated')

  learningPath.levels.forEach((level) => {
    const levelLessons = completedLessonsOfLevel(level.id)
    const allDone = levelLessons.length > 0 && levelLessons.every((lesson) => completed.includes(lesson.id))
    if (allDone) add(`level-${level.id}`)
  })

  const firstThree = learningPath.lessons.slice(0, 3)
  if (
    firstThree.every((lesson) => completed.includes(lesson.id)) &&
    firstThree.every((lesson) => {
      const res = current.activities[lesson.id] || {}
      return Boolean(res.activity?.correct && res.challenge?.correct)
    })
  ) {
    add('perfect')
  }

  return next
}

function Icon({ children }) {
  return <span className="nav-icon" aria-hidden="true">{children}</span>
}

export default function App() {
  const [activePage, setActivePage] = useState(() => {
    const route = location.hash.slice(1)
    return route.startsWith('lesson/') ? 'lesson' : route || 'home'
  })
  const [progress, setProgress] = useState(readProgress)
  const [mobileNav, setMobileNav] = useState(false)
  const [lessonId, setLessonId] = useState(() => location.hash.startsWith('#lesson/') ? location.hash.split('/')[1] : null)

  useEffect(() => {
    const onHash = () => {
      const hash = location.hash.slice(1)
      if (hash.startsWith('lesson/')) {
        setLessonId(hash.split('/')[1])
        setActivePage('lesson')
      } else {
        setActivePage(hash || 'home')
        setLessonId(null)
      }
      setMobileNav(false)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  const navigate = (page) => {
    location.hash = page
  }

  const openLesson = (id) => {
    location.hash = `lesson/${id}`
  }

  const completedCount = progress.completed.length
  const overallProgress = Math.round((completedCount / learningPath.lessons.length) * 100)

  const markLesson = (id) => {
    setProgress((current) => {
      const completed = current.completed.includes(id)
        ? current.completed
        : [...current.completed, id]
      let next = awardXP({ ...current, completed, lastLesson: id }, xpConfig.lessonComplete)
      if (!next.reviews[id]) {
        next.reviews[id] = { nextReview: Date.now() + 7 * 24 * 60 * 60 * 1000, interval: 7, ease: 2.5 }
      }
      next.badges = earnBadges(next)
      saveProgress(next)
      return next
    })
  }

  const saveLessonStep = (id, step) => {
    setProgress((current) => {
      const next = { ...current, lessonSteps: { ...current.lessonSteps, [id]: step } }
      saveProgress(next)
      return next
    })
  }

  const saveActivityResult = (lessonId, key, result) => {
    setProgress((current) => {
      const saved = current.activities[lessonId] || {}
      const previous = saved[key] || {}
      const justCorrect = Boolean(result.correct && !previous.correct)
      let next = {
        ...current,
        activities: {
          ...current.activities,
          [lessonId]: {
            ...saved,
            [key]: {
              correct: Boolean(previous.correct || result.correct),
              attempts: Math.max(previous.attempts || 0, result.attempts || 0),
            },
          },
        },
      }
      if (justCorrect) {
        const amount = key === 'challenge' ? xpConfig.challengeCorrect : xpConfig.activityCorrect
        next = awardXP(next, amount)
        next.badges = earnBadges(next)
      }
      saveProgress(next)
      return next
    })
  }

  const saveLabResult = (labId, result) => {
    setProgress((current) => {
      const previous = current.labProgress[labId] || {}
      const justDone = Boolean(result.done && !previous.done)
      const next = {
        ...current,
        labProgress: {
          ...current.labProgress,
          [labId]: { ...previous, done: Boolean(previous.done || result.done), score: result.score || 0 },
        },
      }
      if (justDone) {
        next.xp = (next.xp || 0) + 30
        next.rank = getRank(next.xp)
        next.badges = earnBadges(next)
      }
      saveProgress(next)
      return next
    })
  }

  return (
    <div className="app-shell">
      <aside className={`sidebar ${mobileNav ? 'open' : ''}`}>
        <button className="brand" onClick={() => navigate('home')} aria-label="العودة إلى لوحة التعلم">
          <span className="brand-mark">CS</span>
          <span>
            <strong>CYBER LEARN</strong>
            <small>منصة الأمن السيبراني</small>
          </span>
        </button>
        <nav className="main-nav" aria-label="التنقل الرئيسي">
          {pages.map(([id, label, symbol]) => (
            <button
              key={id}
              className={activePage === id ? 'active' : ''}
              onClick={() => navigate(id)}
            >
              <Icon>{symbol}</Icon>
              <span>{label}</span>
            </button>
          ))}
        </nav>
        <div className="sidebar-progress">
          <div className="progress-top">
            <span>التقدم الإجمالي</span>
            <strong>{overallProgress}%</strong>
          </div>
          <div className="progress-track"><span style={{ width: `${overallProgress}%` }} /></div>
          <small>{completedCount} من {learningPath.lessons.length} دروس مكتملة</small>
        </div>
      </aside>

      {mobileNav && <button className="nav-backdrop" aria-label="إغلاق القائمة" onClick={() => setMobileNav(false)} />}

      <main className="main-content">
        <header className="topbar">
          <button className="menu-button" onClick={() => setMobileNav((open) => !open)} aria-label="فتح القائمة">☰</button>
          <div className="breadcrumb">
            <span>منصة التعلم</span>
            <b>/</b>
            <strong>{activePage === 'lesson' ? 'مشغل الدرس' : pages.find(([id]) => id === activePage)?.[1] || 'لوحة التعلم'}</strong>
          </div>
          <div className="top-actions">
            <button className="icon-button" aria-label="الإشعارات">🔔<span /></button>
            <div className="learner-avatar" aria-label="المتعلم">م</div>
          </div>
        </header>

        {activePage === 'lesson'
          ? <LessonPlayer key={lessonId} lessonId={lessonId} progress={progress} onComplete={markLesson} onSaveStep={saveLessonStep} onActivityResult={saveActivityResult} onBack={() => navigate('curriculum')} />
          : activePage === 'curriculum'
            ? <Curriculum progress={progress} openLesson={openLesson} />
            : activePage === 'labs'
              ? <Labs progress={progress} saveLabResult={saveLabResult} />
              : activePage === 'world'
                ? <CyberWorld progress={progress} openLesson={openLesson} />
                : activePage === 'map'
                  ? <KnowledgeMap openLesson={openLesson} />
                  : activePage === 'portfolio'
                    ? <Portfolio progress={progress} />
                    : activePage === 'office'
                      ? <Office />
                      : activePage === 'careers'
                        ? <Careers progress={progress} openLesson={openLesson} />
                        : activePage === 'missions'
                          ? <Missions progress={progress} openLesson={openLesson} />
                          : activePage === 'review'
                            ? <Repetition progress={progress} openLesson={openLesson} />
                            : <Dashboard progress={progress} overallProgress={overallProgress} openLesson={openLesson} navigate={navigate} />}
      </main>
    </div>
  )
}

function Dashboard({ progress, overallProgress, openLesson, navigate }) {
  const lastLesson = learningPath.lessons.find((lesson) => lesson.id === progress.lastLesson)
  const nextLesson = learningPath.lessons.find((lesson) => !progress.completed.includes(lesson.id)) || learningPath.lessons[0]

  return (
    <div className="page dashboard-page">
      <section className="welcome-banner">
        <div>
          <span className="eyebrow">مسار الأمن السيبراني</span>
          <h1>مرحبًا بك في رحلتك التعليمية</h1>
          <p>تابع تقدمك، واستكمل دروسك، وطوّر مهاراتك خطوة بخطوة.</p>
        </div>
        <div className="daily-ring" style={{ '--progress': `${overallProgress * 3.6}deg` }}>
          <div><strong>{overallProgress}%</strong><span>التقدم</span></div>
        </div>
      </section>

      <section className="stats-grid" aria-label="إحصاءات التعلم">
        <article className="stat-card"><span className="stat-icon blue">◫</span><div><small>الدروس المكتملة</small><strong>{progress.completed.length}</strong></div></article>
        <article className="stat-card"><span className="stat-icon green">✓</span><div><small>الرتبة الحالية</small><strong>{progress.rank}</strong></div></article>
        <article className="stat-card"><span className="stat-icon violet">◷</span><div><small>نقاط الخبرة (XP)</small><strong>{progress.xp}</strong></div></article>
        <article className="stat-card"><span className="stat-icon amber">☆</span><div><small>الشهادات المحققة</small><strong>{progress.badges.length}</strong></div></article>
      </section>

      <div className="dashboard-grid">
        <section className="panel continue-panel">
          <div className="panel-heading"><div><span className="eyebrow">الدرس القادم</span><h2>{lastLesson?.title || 'ابدأ رحلتك'}</h2></div><button className="text-button" onClick={() => navigate('curriculum')}>عرض المنهج ←</button></div>
          <div className="lesson-preview">
            <div className="lesson-number">{nextLesson.order}</div>
            <div className="lesson-preview-copy"><span>{nextLesson.duration}</span><h3>{nextLesson.title}</h3><p>{nextLesson.description}</p></div>
            <button className="primary-button" onClick={() => openLesson(nextLesson.id)}>متابعة الدرس</button>
          </div>
        </section>

        <section className="panel path-panel">
          <div className="panel-heading"><div><span className="eyebrow">مسارك التعليمي</span><h2>{learningPath.title}</h2></div></div>
          <div className="mini-path">
            {learningPath.lessons.slice(0, 4).map((lesson) => {
              const done = progress.completed.includes(lesson.id)
              return <button key={lesson.id} onClick={() => openLesson(lesson.id)}><span className={done ? 'done' : ''}>{done ? '✓' : lesson.order}</span><div><strong>{lesson.title}</strong><small>{lesson.duration}</small></div></button>
            })}
          </div>
        </section>
      </div>
    </div>
  )
}

function Curriculum({ progress, openLesson }) {
  return (
    <div className="page">
      <div className="page-heading"><div><span className="eyebrow">المناهج</span><h1>{learningPath.title}</h1><p>{learningPath.description}</p></div><div className="header-badge">{learningPath.totalLessons} دروس</div></div>
      {learningPath.levels.map((level) => <section className="curriculum-level" key={level.id}>
        <div className="level-heading"><span>المستوى {level.id}</span><h2>{level.title}</h2><small>الدروس {level.range[0]}–{level.range[1]}</small></div>
        <div className="curriculum-list">
        {learningPath.lessons.filter((lesson) => lesson.level === level.id).map((lesson) => {
          const done = progress.completed.includes(lesson.id)
          return (
            <article className="curriculum-card" key={lesson.id}>
              <button className="lesson-open" onClick={() => openLesson(lesson.id)} aria-label={`فتح ${lesson.title}`}>
                <span className={`lesson-index ${done ? 'done' : ''}`}>{done ? '✓' : lesson.order}</span>
                <div className="curriculum-copy"><small>الدرس {lesson.order} · {lesson.duration}</small><h2>{lesson.title}</h2><p>{lesson.description}</p><div className="tag-row">{lesson.objectives.slice(0, 3).map((item) => <span key={item}>{item}</span>)}</div></div>
                <span className="open-arrow">←</span>
              </button>
            </article>
          )
        })}
        </div>
      </section>)}
    </div>
  )
}

function LessonPlayer({ lessonId, progress, onComplete, onSaveStep, onActivityResult, onBack }) {
  const lesson = learningPath.lessons.find((item) => item.id === lessonId) || learningPath.lessons[0]
  const existingContent = lessonsContent[lesson.id]
  const moduleContent = additionalLessons.find((item) => item.id === lesson.id)
  const content = existingContent || (moduleContent && {
    sections: [
      { id: 'scenario', title: 'الموقف', content: safeParagraph(moduleContent.story) },
      { id: 'concept', title: 'المفهوم', content: safeParagraph(moduleContent.explanation) },
      { id: 'example', title: 'مثال تطبيقي', content: safeParagraph(moduleContent.example) },
    ],
    summary: moduleContent.summary,
    keyTakeaways: moduleContent.objectives,
  })
  const assessments = moduleContent || legacyLessonAssessments[lesson.id]
  const [section, setSection] = useState(() => Math.min(progress.lessonSteps?.[lesson.id] || 0, (content?.sections.length || 1) - 1))
  const [altView, setAltView] = useState(false)
  const isDone = progress.completed.includes(lesson.id)
  const sectionCount = content?.sections.length || 1

  const currentSection = content?.sections[section]
  const lessonResults = progress.activities[lesson.id] || {}
  const canComplete = Boolean(lessonResults.activity?.correct && lessonResults.challenge?.correct)
  const moveTo = (value) => {
    const next = Math.max(0, Math.min(value, sectionCount - 1))
    setSection(next)
    onSaveStep(lesson.id, next)
  }

  return (
    <div className="lesson-layout">
      <aside className="lesson-sidebar">
        <button className="back-button" onClick={onBack}>→ العودة للمناهج</button>
        <span className="eyebrow">محتوى الدرس</span>
        <h2>{lesson.title}</h2>
        <div className="lesson-progress"><span style={{ width: `${((section + 1) / sectionCount) * 100}%` }} /></div>
        <small>{section + 1} من {sectionCount} أجزاء</small>
        <div className="section-list">
          {content?.sections.map((item, index) => <button key={item.id} className={index === section ? 'active' : ''} onClick={() => moveTo(index)}><span>{index + 1}</span>{item.title}</button>)}
        </div>
      </aside>
      <article className="lesson-reader">
        {currentSection ? (
          <>
            <div className="lesson-tools" style={{ display:'flex',gap:10,marginBottom:14,alignItems:'center',flexWrap:'wrap' }}>
              <span className="eyebrow" style={{ margin:0 }}>نصيحة المرشد: {mentorTips[lesson.id.length % mentorTips.length]}</span>
              {teachMeAnotherWay[lesson.id] && (
                <button className="secondary-button" onClick={() => setAltView((v) => !v)} style={{ fontSize:'12px',padding:'0 10px' }}>
                  {altView ? 'إخفاء الطريقة البديلة' : 'علمني بطريقة أخرى'}
                </button>
              )}
            </div>
            <span className="eyebrow">الجزء {section + 1}</span>
            <h1>{currentSection.title}</h1>
            {section === 0 && <div className="objectives-card"><strong>أهداف الدرس</strong><ul>{lesson.objectives.map((objective) => <li key={objective}>{objective}</li>)}</ul></div>}
            {altView && teachMeAnotherWay[lesson.id] && <div className="objectives-card" style={{ borderColor:'#d8b4fe',background:'#faf5ff' }}><strong>شرح بديل</strong><p>{teachMeAnotherWay[lesson.id]}</p></div>}
            <div className="lesson-html" dangerouslySetInnerHTML={{ __html: altView ? safeParagraph(teachMeAnotherWay[lesson.id] || '').replace(/^<p>(.*)<\/p>$/,'$1') : currentSection.content }} />
            {section === sectionCount - 1 && content?.keyTakeaways && <div className="takeaways"><h3>الخلاصة</h3><ul>{content.keyTakeaways.map((item) => <li key={item}>{item}</li>)}</ul></div>}
          </>
        ) : <p>محتوى الدرس غير متاح حاليًا.</p>}
        {section === sectionCount - 1 && assessments && (
          <div className="lesson-assessments">
            <Activity activity={assessments.activity} activityId="activity" savedResult={lessonResults.activity} onResult={(key, result) => onActivityResult(lesson.id, key, result)} />
            <Activity activity={assessments.challenge} activityId="challenge" savedResult={lessonResults.challenge} onResult={(key, result) => onActivityResult(lesson.id, key, result)} />
          </div>
        )}
        <div className="lesson-notes" style={{ marginTop:24 }}>
          <h3 style={{ margin:'0 0 8px',fontSize:'15px',fontFamily:'Cairo,sans-serif' }}>ملاحظاتك الشخصية</h3>
          <textarea value={progress.notes[lesson.id] || ''} onChange={(e) => setProgress((cur) => { const next = { ...cur, notes: { ...cur.notes, [lesson.id]: e.target.value } }; saveProgress(next); return next; }) } />
        </div>
        <footer className="lesson-footer">
          <button className="secondary-button" onClick={() => moveTo(section - 1)} disabled={section === 0}>السابق</button>
          {section < sectionCount - 1
            ? <button className="primary-button" onClick={() => moveTo(section + 1)}>الجزء التالي ←</button>
            : <button className="primary-button" disabled={!canComplete && !isDone} onClick={() => onComplete(lesson.id)}>{isDone ? 'مكتمل ✓' : canComplete ? 'إتمام الدرس ✓' : 'أكمل النشاط والتحدي أولًا'}</button>}
        </footer>
      </article>
    </div>
  )
}

function safeParagraph(value) {
  const escaped = value.replace(/[&<>"']/g, (character) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[character])
  return `<p>${escaped}</p>`
}

function Labs({ progress, saveLabResult }) {
  const [selected, setSelected] = useState('password')
  const [password, setPassword] = useState('')
  const [phishAns, setPhishAns] = useState(null)
  const [headersAns, setHeadersAns] = useState(null)
  const score = useMemo(() => {
    let value = 0
    if (password.length >= 12) value++
    if (/[A-Z]/.test(password) && /[a-z]/.test(password)) value++
    if (/\d/.test(password)) value++
    if (/[^A-Za-z0-9]/.test(password)) value++
    return value
  }, [password])
  const labProgress = progress.labProgress || {}
  const isDone = (id) => Boolean(labProgress[id]?.done)

  const labs = [
    ['password', 'مختبر قوة كلمات المرور', 'تحقق من قوة كلمة مرور داخل المتصفح دون إرسالها إلى أي خادم.', 'strong'],
    ['phishing', 'مختبر كشف التصيد', 'حدد العناصر المشبوهة في رسالة بريد إلكتروني تجريبية.', 'high'],
    ['headers', 'مختبر ترويسات الأمان', 'حدد الترويسات التي تعزز الحماية وتلك التي تكشف معلومات.', 'medium'],
  ]

  const completeLab = (id, done, scoreVal) => {
    if (isDone(id)) return
    saveLabResult(id, { done, score: scoreVal })
  }

  return (
    <div className="page">
      <div className="page-heading"><div><span className="eyebrow">التدريب العملي</span><h1>المختبرات</h1><p>ممارسات آمنة ومحدودة النطاق تعزز مفاهيم الأمن السيبراني.</p></div></div>
      <div className="labs-layout">
        <aside className="lab-list">{labs.map(([id, title, desc, level]) => <button key={id} className={selected === id ? 'active' : ''} onClick={() => setSelected(id)} disabled={false}><span>{isDone(id) ? '✓ ' : ''}{title}</span><small>{desc}</small><em>{level}</em></button>)}</aside>
        <section className="lab-workspace">
          {selected === 'password' ? (
            <>
              <div className="lab-header"><span>المختبر المحمي</span><h2>فحص قوة كلمة المرور</h2></div>
              <p style={{ marginBottom: 12, color: 'var(--muted)', fontSize: 13 }}>اكتب كلمة تجريبية لتقييم قوتها محليًا؛ لا تُرسل أو تُخزن.</p>
              <label>اكتب كلمة تجريبية</label>
              <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="كلمة مرور تجريبية" />
              <div className="strength-bars">{[1, 2, 3, 4].map((n) => <span key={n} className={password && n <= score ? `active level-${score}` : ''} />)}</div>
              <p className="lab-result">{password ? (score >= 4 ? 'قوة عالية — استخدم مدير كلمات مرور لتوليدها وتخزينها.' : 'قوة متوسطة إلى ضعيفة — زد الطول والتنوع.') : 'أدخل قيمة تجريبية؛ لا يتم إرسالها أو تخزينها.'}</p>
              {isDone('password') ? <p style={{ marginTop: 10, color: '#16a34a', fontSize: 12 }}>مكتمل — تمت إضافة النقاط.</p> : <button className="primary-button" style={{ marginTop: 12, fontSize: 13 }} disabled={!password || score < 4} onClick={() => completeLab('password', true, score)}>إكمال المختبر</button>}
            </>
          ) : selected === 'phishing' ? (
            <>
              <div className="lab-header"><span>محاكاة آمنة</span><h2>كشف التصيد الإلكتروني</h2></div>
              <p style={{ marginBottom: 10, color: 'var(--muted)', fontSize: 13 }}>أي مما يلي هو strongest مؤشر على أن الرسالة محاولة تصيد؟</p>
              {['الرابط يستخدم نطاق paypal.com الرسمي', 'المرسل يكتب من soporte@paypal-security.com ويطلب رمز التحقق', 'الرسالة خالية من الأخطاء الإملائية', 'المرسل colleague connu'].map((opt, i) => <button key={i} type="button" onClick={() => setPhishAns(i)} className={phishAns === i ? 'selected' : ''} style={{ display: 'block', textAlign: 'right', padding: '8px 12px', margin: '6px 0', border: '1px solid var(--border)', borderRadius: 8, background: '#fff', cursor: 'pointer' }}>{opt}</button>)}
              {phishAns === 1 && <p style={{ marginTop: 10, color: '#176b35', fontSize: 13 }}>صحيحة — المرسل المشبوه وطلب رمز التحقق مؤشر خطر.</p>}
              {phishAns !== null && phishAns !== 1 && <p style={{ marginTop: 10, color: '#a93228', fontSize: 13 }}>غير صحيحة — راجع مرسل الرسالة وطلب البيانات الحساسة.</p>}
              {isDone('phishing') ? <p style={{ marginTop: 10, color: '#16a34a', fontSize: 12 }}>مكتمل — تمت إضافة النقاط.</p> : <button className="primary-button" style={{ marginTop: 12, fontSize: 13 }} disabled={phishAns === null} onClick={() => completeLab('phishing', phishAns === 1, phishAns === 1 ? 1 : 0)}>إكمال المختبر</button>}
            </>
          ) : (
            <>
              <div className="lab-header"><span>مرجع آمن</span><h2>ترويسات الحماية</h2></div>
              <p style={{ marginBottom: 10, color: 'var(--muted)', fontSize: 13 }}>أي الترويسة التالية تكشف عن إصدار الخادم ويجب إزالتها أو إخفاؤها؟</p>
              {['Content-Security-Policy', 'Strict-Transport-Security', 'Server: Apache/2.4.41 (يكشف الإصدار)', 'X-Frame-Options'].map((opt, i) => <button key={i} type="button" onClick={() => setHeadersAns(i)} className={headersAns === i ? 'selected' : ''} style={{ display: 'block', textAlign: 'right', padding: '8px 12px', margin: '6px 0', border: '1px solid var(--border)', borderRadius: 8, background: '#fff', cursor: 'pointer' }}>{opt}</button>)}
              {headersAns === 2 && <p style={{ marginTop: 10, color: '#176b35', fontSize: 13 }}>صحيحة — إخفاء إصدار الخادم يقلل معلومات المهاجم.</p>}
              {headersAns !== null && headersAns !== 2 && <p style={{ marginTop: 10, color: '#a93228', fontSize: 13 }}>غير صحيحة — الترويسة التي تكشف الإصدار هي Server.</p>}
              {isDone('headers') ? <p style={{ marginTop: 10, color: '#16a34a', fontSize: 12 }}>مكتمل — تمت إضافة النقاط.</p> : <button className="primary-button" style={{ marginTop: 12, fontSize: 13 }} disabled={headersAns === null} onClick={() => completeLab('headers', headersAns === 2, headersAns === 2 ? 1 : 0)}>إكمال المختبر</button>}
            </>
          )}
        </section>
      </div>
    </div>
  )
}

function CyberWorld({ progress, openLesson }) {
  return (
    <div className="page">
      <div className="page-heading"><div><span className="eyebrow">رحلة التعلم</span><h1>عالم الأمن السيبراني</h1><p>تقدّم عبر الدروس واستكشف المستويات الحالية للمنصة.</p></div></div>
      <div className="cyber-map">
        {learningPath.lessons.map((lesson, index) => {
          const done = progress.completed.includes(lesson.id)
          const available = index === 0 || progress.completed.includes(learningPath.lessons[index - 1].id)
          return <button key={lesson.id} className={`${done ? 'done' : ''} ${available ? 'available' : 'locked'}`} onClick={() => available && openLesson(lesson.id)} disabled={!available}><span className="world-node">{done ? '✓' : lesson.order}</span><strong>{lesson.title}</strong><small>{done ? 'مكتمل' : available ? 'متاح الآن' : 'مقفل'}</small></button>
        })}
      </div>
    </div>
  )
}

function KnowledgeMap({ openLesson }) {
  const concepts = ['الأمن السيبراني', 'ثالوث CIA', 'المصادقة', 'كلمات المرور', 'MFA', 'التصيد', 'التهديدات', 'الهندسة الاجتماعية']
  return (
    <div className="page">
      <div className="page-heading"><div><span className="eyebrow">التعلم المترابط</span><h1>خريطة المعرفة</h1><p>استعرض المفاهيم الأساسية وعلاقاتها داخل المنهج.</p></div></div>
      <div className="concept-map">
        <button className="concept core" onClick={() => openLesson(learningPath.lessons[0].id)}><strong>الأمن السيبراني</strong><small>المفهوم المركزي</small></button>
        {concepts.slice(1).map((concept, index) => <button key={concept} className={`concept concept-${index + 1}`} onClick={() => openLesson(learningPath.lessons[index % learningPath.lessons.length].id)}><strong>{concept}</strong></button>)}
      </div>
      <section className="terms-grid">
        {learningPath.lessons[0].terminology.map((term) => <article key={term.en}><strong>{term.en}</strong><p>{term.ar}</p></article>)}
      </section>
    </div>
  )
}

function Portfolio({ progress }) {
  const completed = progress.completed
  const total = learningPath.lessons.length
  const earned = new Set(progress.badges)
  const allBadges = xpConfig.badges
  return (
    <div className="page">
      <div className="page-heading"><div><span className="eyebrow">ملفك التعلمي</span><h1>ملف التقدم الشخصي</h1><p>عرض رتبتك، نقاطك، وشهاداتك المحققة.</p></div></div>
      <section className="stats-grid">
        <article className="stat-card"><span className="stat-icon blue">◫</span><div><small>الرتبة</small><strong>{progress.rank}</strong></div></article>
        <article className="stat-card"><span className="stat-icon green">✓</span><div><small>نقاط XP</small><strong>{progress.xp}</strong></div></article>
        <article className="stat-card"><span className="stat-icon violet">◷</span><div><small>الدروس المكتملة</small><strong>{completed.length} من {total}</strong></div></article>
        <article className="stat-card"><span className="stat-icon amber">☆</span><div><small>الشهادات</small><strong>{progress.badges.length} من {allBadges.length}</strong></div></article>
      </section>
      <section style={{ marginTop: 24 }}>
        <h2 style={{ fontFamily: 'Cairo,sans-serif', marginBottom: 12 }}>الشهادات</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(200px,1fr))', gap: 12 }}>
          {allBadges.map((badge) => {
            const done = earned.has(badge.id)
            return <article key={badge.id} className="panel" style={{ padding: 14, display: 'flex', gap: 10, alignItems: 'center' }}>
              <span style={{ fontSize: 24 }}>{done ? '🏅' : '🔒'}</span>
              <div><strong style={{ display: 'block', fontFamily: 'Cairo,sans-serif' }}>{badge.title}</strong><small style={{ color: 'var(--muted)', display: 'block' }}>{badge.desc}</small><small>{done ? 'محققة' : 'غير محققة'}</small></div>
            </article>
          })}
        </div>
      </section>
      <section style={{ marginTop: 24 }}>
        <h2 style={{ fontFamily: 'Cairo,sans-serif', marginBottom: 12 }}>التقدم حسب المستوى</h2>
        {learningPath.levels.map((level) => {
          const levelLessons = completedLessonsOfLevel(level.id)
          const done = levelLessons.filter((l) => completed.includes(l.id)).length
          return <article key={level.id} className="panel" style={{ marginBottom: 10, padding: 14 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}><strong>{level.title}</strong><span>{done} من {levelLessons.length}</span></div>
            <div className="progress-track"><span style={{ width: `${(done / levelLessons.length) * 100}%` }} /></div>
          </article>
        })}
      </section>
    </div>
  )
}

function Office() {
  const tools = [
    ['فحص قوة كلمة المرور', 'اختبر قوة كلمة مرور محليًا بدون إرسالها إلى أي خادم.'],
    ['مرجع التشفير', 'نظرة سريعة على أنواع التشفير واستخداماتها الدفاعية.'],
    ['قائمة فحص التهديدات', 'قائمة للاستخدام الذاتي قبل نشر أي خدمة أو نظام.'],
    ['أدوات الحماية الموصى بها', 'قائمة بأدوات مفتوحة المصدر وموثوقة للاستخدام الشخصي.'],
  ]
  return (
    <div className="page">
      <div className="page-heading"><div><span className="eyebrow">مساحة العمل</span><h1>المكتب السيبراني</h1><p>أدوات ومراجع آمنة للاستخدام الذاتي والتعلم العملي.</p></div></div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(260px,1fr))', gap: 14 }}>
        {tools.map(([title, desc]) => <article key={title} className="panel" style={{ marginBottom: 12, padding: 16 }}>
          <strong style={{ fontFamily: 'Cairo,sans-serif', display: 'block' }}>{title}</strong><p style={{ margin: '6px 0 0', color: 'var(--muted)', fontSize: 13 }}>{desc}</p>
        </article>)}
      </div>
    </div>
  )
}

function Careers({ progress, openLesson }) {
  const completed = new Set(progress.completed)
  return (
    <div className="page">
      <div className="page-heading"><div><span className="eyebrow">اتجاهات مهنية</span><h1>المسارات المهنية</h1><p>اختر مسارًا واستعرض الدروس المقترحة وتقدمك فيه.</p></div></div>
      <div style={{ display: 'grid', gap: 14 }}>
        {careerPaths.map((path) => {
          const done = path.lessons.filter((id) => completed.has(id)).length
          return <article key={path.id} className="panel" style={{ marginBottom: 10, padding: 0 }}>
            <div className="panel" style={{ padding: 16, display: 'flex', gap: 12, alignItems: 'center', border: 'none' }}>
              <span style={{ fontSize: 30 }}>{path.icon}</span>
              <div style={{ flex: 1 }}><strong style={{ fontFamily: 'Cairo,sans-serif', display: 'block' }}>{path.title}</strong><p style={{ margin: '4px 0 0', color: 'var(--muted)', fontSize: 13 }}>{path.description}</p><small style={{ color: 'var(--muted)' }}>{done} من {path.lessons.length} درس</small></div>
              <div style={{ width: 70 }}><span style={{ width: '100%', height: 6, background: '#edf0f4', borderRadius: '3px', display: 'block' }}><span style={{ display: 'block', height: '100%', background: '#2563eb', borderRadius: '3px', width: `${(done / path.lessons.length) * 100}%` }} /></span></div>
            </div>
            <div style={{ padding: 12, display: 'flex', gap: 6, flexWrap: 'wrap' }}>
              {path.lessons.map((id) => {
                const lesson = learningPath.lessons.find((l) => l.id === id)
                return <button key={id} onClick={() => lesson && openLesson(lesson.id)} style={{ padding: '6px 10px', borderRadius: 6, border: '1px solid var(--border)', background: completed.has(id) ? '#dcfce7' : '#fff', fontSize: 11, color: completed.has(id) ? '#16a34a' : '#3e4a5a', cursor: 'pointer' }}>{lesson ? lesson.order : id}</button>
              })}
            </div>
          </article>
        })}
      </div>
    </div>
  )
}

function Missions({ progress }) {
  const completed = new Set(progress.completed)
  const doneMissions = new Set(Object.keys(progress.bossMissions || {}))
  return (
    <div className="page">
      <div className="page-heading"><div><span className="eyebrow">تحديات ختامية</span><h1>مهمات الرؤساء</h1><p>إثبات الإتقان عبر مهمة لكل مستوى بعد إكمال دروسه.</p></div></div>
      <div style={{ display: 'grid', gap: 14 }}>
        {bossMissions.map((mission) => {
          const levelLessons = completedLessonsOfLevel(mission.level)
          const levelDone = levelLessons.length > 0 && levelLessons.every((l) => completed.has(l.id))
          const missionDone = doneMissions.has(mission.id)
          return <article key={mission.id} className="panel" style={{ padding: 18, marginBottom: 10 }}>
            <div style={{ display: 'flex', gap: 10, alignItems: 'center', marginBottom: 10 }}>
              <span style={{ fontSize: 30 }}>{mission.icon}</span>
              <div style={{ flex: 1 }}><strong style={{ fontFamily: 'Cairo,sans-serif', display: 'block' }}>{mission.title}</strong><small style={{ color: levelDone ? '#16a34a' : 'var(--muted)', display: 'block' }}>{levelDone ? 'متاح' : `مقفل — أكمل دروس المستوى ${mission.level}`}</small></div>
              {missionDone && <span style={{ color: '#16a34a', fontWeight: 800 }}>مكتملة ✓</span>}
            </div>
            <p style={{ margin: '0 0 10px', color: 'var(--muted)', fontSize: 13 }}>{mission.scenario}</p>
            <div style={{ display: 'grid', gap: 8 }}>
              {mission.tasks.map((task, ti) => <article key={ti} style={{ border: '1px solid var(--border)', borderRadius: 8, padding: 10 }}>
                <strong style={{ fontFamily: 'Cairo,sans-serif', display: 'block', fontSize: 13 }}>{task.q}</strong>
                <div style={{ display: 'grid', gap: 6, marginTop: 6 }}>
                  {task.options.map((opt, oi) => <button key={oi} onClick={() => alert(opt === task.options[task.answer] ? 'إجابة صحيحة ✓' : 'حاول مرة أخرى')} style={{ textAlign: 'right', padding: '6px 10px', border: '1px solid var(--border)', borderRadius: 6, background: '#fff', cursor: 'pointer', fontSize: 12 }}>{opt}</button>)}
                </div>
              </article>)}
            </div>
            {!levelDone && <p style={{ marginTop: 10, fontSize: 12, color: '#d97706' }}>يجب إكمال دروس المستوى {mission.level} قبل بدء المهمة.</p>}
          </article>
        })}
      </div>
    </div>
  )
}

function Repetition({ progress, openLesson }) {
  const due = progress.completed.map((id) => learningPath.lessons.find((l) => l.id === id)).filter(Boolean)
  return (
    <div className="page">
      <div className="page-heading"><div><span className="eyebrow">تذكير بالمراجعة</span><h1>المراجعة المتباعدة</h1><p>راجع الدروس التي حان وقت تثبيت معرفتك بها قبل أن تنساها.</p></div></div>
      {due.length === 0 ? <div className="empty-lab"><span>✅</span><h2>لا توجد مراجعات مستحقة الآن</h2><p>عند إكمال الدروس، تُجدول مراجعات تلقائيًا تدريجيًا.</p></div> : (
        <div style={{ display: 'grid', gap: 12 }}>
          {due.map((lesson) => <article key={lesson.id} className="curriculum-card">
            <button className="lesson-open" onClick={() => openLesson(lesson.id)} style={{ width: '100%', background: '#fff' }}>
              <span className="lesson-index">{lesson.order}</span>
              <div className="curriculum-copy"><strong>{lesson.title}</strong><small>المستوى {lesson.level} · مراجعة</small></div>
              <span className="open-arrow">←</span>
            </button>
          </article>)}
        </div>
      )}
    </div>
  )
}
