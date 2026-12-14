import { createContext, useContext, useState, useEffect, useCallback } from 'react';

const ProgressContext = createContext(null);

const STORAGE_KEY = 'cyber-learning-progress';

const initialProgress = {
  completedLessons: [],
  lessonProgress: {},
  quizScores: {},
  labResults: {},
  startedAt: null,
  lastActiveAt: null,
};

export const ProgressProvider = ({ children }) => {
  const [progress, setProgress] = useState(initialProgress);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        setProgress({ ...initialProgress, ...parsed });
      }
    } catch (error) {
      console.warn('Failed to load progress from localStorage:', error);
    } finally {
      setIsLoaded(true);
    }
  }, []);

  // Save to localStorage whenever progress changes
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
    markLessonComplete,
    markLessonIncomplete,
    updateLessonProgress,
    setQuizScore,
    setLabResult,
    isLessonComplete,
    getLessonProgress,
    getQuizScore,
    getLabResult,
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