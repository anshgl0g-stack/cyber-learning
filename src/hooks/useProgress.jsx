import { createContext, useContext, useState, useEffect, useCallback } from 'react';

const ProgressContext = createContext(null);

const STORAGE_KEY = 'cyber-learning-progress';
const STORAGE_VERSION = 2;

const initialProgress = {
  version: STORAGE_VERSION,
  completedLessons: [],
  lessonProgress: {},
  quizScores: {},
  labResults: {},
  curriculumProgress: {},
  moduleProgress: {},
  caseProgress: {},
  socProgress: {},
  terminalProgress: {},
  skillProgress: {},
  startedAt: null,
  lastActiveAt: null,
};

const migrateProgress = (stored) => {
  if (!stored || typeof stored !== 'object') return initialProgress;
  if (stored.version === STORAGE_VERSION) return stored;

  // Migration from v1 (or missing version) to v2: preserve all existing fields,
  // add new empty progress maps without resetting anything.
  return {
    ...initialProgress,
    ...stored,
    version: STORAGE_VERSION,
    completedLessons: Array.isArray(stored.completedLessons) ? stored.completedLessons : [],
    lessonProgress: stored.lessonProgress && typeof stored.lessonProgress === 'object' ? stored.lessonProgress : {},
    quizScores: stored.quizScores && typeof stored.quizScores === 'object' ? stored.quizScores : {},
    labResults: stored.labResults && typeof stored.labResults === 'object' ? stored.labResults : {},
    startedAt: stored.startedAt || null,
    lastActiveAt: stored.lastActiveAt || null,
  };
};

export const ProgressProvider = ({ children }) => {
  const [progress, setProgress] = useState(initialProgress);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        setProgress(migrateProgress(parsed));
      } else {
        setProgress(initialProgress);
      }
    } catch (error) {
      console.warn('Failed to load progress from localStorage:', error);
      setProgress(initialProgress);
    } finally {
      setIsLoaded(true);
    }
  }, []);

  useEffect(() => {
    if (isLoaded) {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
      } catch (error) {
        console.warn('Failed to save progress to localStorage:', error);
      }
    }
  }, [progress, isLoaded]);

  const markLessonComplete = useCallback((lessonId) => {
    setProgress((prev) => {
      if (prev.completedLessons.includes(lessonId)) return prev;
      return {
        ...prev,
        completedLessons: [...prev.completedLessons, lessonId],
        lastActiveAt: new Date().toISOString(),
        startedAt: prev.startedAt || new Date().toISOString(),
      };
    });
  }, []);

  const markLessonIncomplete = useCallback((lessonId) => {
    setProgress((prev) => ({
      ...prev,
      completedLessons: prev.completedLessons.filter((id) => id !== lessonId),
      lastActiveAt: new Date().toISOString(),
    }));
  }, []);

  const updateLessonProgress = useCallback((lessonId, progressData) => {
    setProgress((prev) => ({
      ...prev,
      lessonProgress: {
        ...prev.lessonProgress,
        [lessonId]: { ...prev.lessonProgress[lessonId], ...progressData },
      },
      lastActiveAt: new Date().toISOString(),
    }));
  }, []);

  const setQuizScore = useCallback((lessonId, score, total) => {
    setProgress((prev) => ({
      ...prev,
      quizScores: {
        ...prev.quizScores,
        [lessonId]: { score, total, percentage: Math.round((score / total) * 100), completedAt: new Date().toISOString() },
      },
      lastActiveAt: new Date().toISOString(),
    }));
  }, []);

  const setLabResult = useCallback((labId, result) => {
    setProgress((prev) => ({
      ...prev,
      labResults: {
        ...prev.labResults,
        [labId]: { ...result, completedAt: new Date().toISOString() },
      },
      lastActiveAt: new Date().toISOString(),
    }));
  }, []);

  const setCurriculumProgress = useCallback((curriculumId, progressData) => {
    setProgress((prev) => ({
      ...prev,
      curriculumProgress: {
        ...prev.curriculumProgress,
        [curriculumId]: { ...prev.curriculumProgress[curriculumId], ...progressData },
      },
      lastActiveAt: new Date().toISOString(),
    }));
  }, []);

  const setModuleProgress = useCallback((moduleId, progressData) => {
    setProgress((prev) => ({
      ...prev,
      moduleProgress: {
        ...prev.moduleProgress,
        [moduleId]: { ...prev.moduleProgress[moduleId], ...progressData },
      },
      lastActiveAt: new Date().toISOString(),
    }));
  }, []);

  const setCaseProgress = useCallback((caseId, progressData) => {
    setProgress((prev) => ({
      ...prev,
      caseProgress: {
        ...prev.caseProgress,
        [caseId]: { ...prev.caseProgress[caseId], ...progressData },
      },
      lastActiveAt: new Date().toISOString(),
    }));
  }, []);

  const setSOCProgress = useCallback((scenarioId, progressData) => {
    setProgress((prev) => ({
      ...prev,
      socProgress: {
        ...prev.socProgress,
        [scenarioId]: { ...prev.socProgress[scenarioId], ...progressData },
      },
      lastActiveAt: new Date().toISOString(),
    }));
  }, []);

  const setTerminalProgress = useCallback((exerciseId, progressData) => {
    setProgress((prev) => ({
      ...prev,
      terminalProgress: {
        ...prev.terminalProgress,
        [exerciseId]: { ...prev.terminalProgress[exerciseId], ...progressData },
      },
      lastActiveAt: new Date().toISOString(),
    }));
  }, []);

  const setSkillProgress = useCallback((skillId, progressData) => {
    setProgress((prev) => ({
      ...prev,
      skillProgress: {
        ...prev.skillProgress,
        [skillId]: { ...prev.skillProgress[skillId], ...progressData },
      },
      lastActiveAt: new Date().toISOString(),
    }));
  }, []);

  const isLessonComplete = useCallback((lessonId) => {
    return progress.completedLessons.includes(lessonId);
  }, [progress.completedLessons]);

  const getLessonProgress = useCallback((lessonId) => {
    return progress.lessonProgress[lessonId] || { completedSections: [], currentSection: 0 };
  }, [progress.lessonProgress]);

  const getQuizScore = useCallback((lessonId) => {
    return progress.quizScores[lessonId] || null;
  }, [progress.quizScores]);

  const getLabResult = useCallback((labId) => {
    return progress.labResults[labId] || null;
  }, [progress.labResults]);

  const getCurriculumProgress = useCallback((curriculumId) => {
    return progress.curriculumProgress[curriculumId] || null;
  }, [progress.curriculumProgress]);

  const getModuleProgress = useCallback((moduleId) => {
    return progress.moduleProgress[moduleId] || null;
  }, [progress.moduleProgress]);

  const getCaseProgress = useCallback((caseId) => {
    return progress.caseProgress[caseId] || null;
  }, [progress.caseProgress]);

  const getSOCProgress = useCallback((scenarioId) => {
    return progress.socProgress[scenarioId] || null;
  }, [progress.socProgress]);

  const getTerminalProgress = useCallback((exerciseId) => {
    return progress.terminalProgress[exerciseId] || null;
  }, [progress.terminalProgress]);

  const getSkillProgress = useCallback((skillId) => {
    return progress.skillProgress[skillId] || null;
  }, [progress.skillProgress]);

  const getOverallProgress = useCallback((totalLessons) => {
    if (totalLessons === 0) return 0;
    return Math.round((progress.completedLessons.length / totalLessons) * 100);
  }, [progress.completedLessons.length]);

  const getCompletedCount = useCallback(() => {
    return progress.completedLessons.length;
  }, [progress.completedLessons.length]);

  const resetProgress = useCallback(() => {
    setProgress(initialProgress);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (error) {
      console.warn('Failed to clear progress from localStorage:', error);
    }
  }, []);

  const value = {
    progress,
    isLoaded,
    version: STORAGE_VERSION,
    markLessonComplete,
    markLessonIncomplete,
    updateLessonProgress,
    setQuizScore,
    setLabResult,
    setCurriculumProgress,
    setModuleProgress,
    setCaseProgress,
    setSOCProgress,
    setTerminalProgress,
    setSkillProgress,
    isLessonComplete,
    getLessonProgress,
    getQuizScore,
    getLabResult,
    getCurriculumProgress,
    getModuleProgress,
    getCaseProgress,
    getSOCProgress,
    getTerminalProgress,
    getSkillProgress,
    getOverallProgress,
    getCompletedCount,
    resetProgress,
  };

  return (
    <ProgressContext.Provider value={value}>
      {children}
    </ProgressContext.Provider>
  );
};

export const useProgress = () => {
  const context = useContext(ProgressContext);
  if (!context) {
    throw new Error('useProgress must be used within a ProgressProvider');
  }
  return context;
};

export default ProgressContext;
