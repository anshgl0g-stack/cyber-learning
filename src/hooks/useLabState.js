import { useState, useCallback } from 'react';
import { labIndicators, getTotalCount, getCorrectCount } from '../data/labIndicators';
import { useProgress } from './useProgress.jsx';

const LAB_ID = 'phishing-investigation';

export const useLabState = () => {
  const { setLabResult, getLabResult } = useProgress();
  
  const [selections, setSelections] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const [results, setResults] = useState(null);
  const [attemptCount, setAttemptCount] = useState(0);

  const savedResult = getLabResult(LAB_ID);
  
  // Initialize attempt count from saved data
  if (savedResult && savedResult.attemptCount) {
    setAttemptCount(savedResult.attemptCount);
  }

  const handleSelectionChange = useCallback((indicatorId, checked) => {
    if (submitted) return;
    setSelections(prev => ({
      ...prev,
      [indicatorId]: checked
    }));
  }, [submitted]);

  const evaluateAnswers = useCallback(() => {
    let correctClassifications = 0;
    let correctSuspicious = 0;
    let missedSuspicious = 0;
    let rejectedTraps = 0;

    labIndicators.forEach(indicator => {
      const userSelected = selections[indicator.id] || false;
      const isCorrect = indicator.correct;
      
      // Correct classification: user selection matches correct answer
      if (userSelected === isCorrect) {
        correctClassifications++;
        if (isCorrect) correctSuspicious++;
        else rejectedTraps++;
      } else {
        if (isCorrect) missedSuspicious++;
      }
    });

    const totalIncorrect = getTotalCount() - correctClassifications;
    const score = Math.round((correctClassifications / getTotalCount()) * 100);

    return {
      score,
      totalCorrect: correctClassifications,
      totalIncorrect,
      correctSuspicious,
      missedSuspicious,
      rejectedTraps
    };
  }, [selections]);

  const handleSubmit = useCallback(() => {
    if (submitted) return;
    if (Object.values(selections).filter(Boolean).length === 0) return;

    const evaluation = evaluateAnswers();
    const newAttemptCount = attemptCount + 1;
    
    const labResult = {
      labId: LAB_ID,
      score: evaluation.score,
      totalCorrect: evaluation.totalCorrect,
      totalIncorrect: evaluation.totalIncorrect,
      correctSuspicious: evaluation.correctSuspicious,
      missedSuspicious: evaluation.missedSuspicious,
      rejectedTraps: evaluation.rejectedTraps,
      attemptCount: newAttemptCount,
      bestScore: Math.max(evaluation.score, savedResult?.bestScore || 0),
      latestScore: evaluation.score,
      selections: { ...selections },
      completedAt: new Date().toISOString()
    };

    setResults(evaluation);
    setSubmitted(true);
    setShowResults(true);
    setAttemptCount(newAttemptCount);
    setLabResult(LAB_ID, labResult);
  }, [selections, attemptCount, evaluateAnswers, savedResult, setLabResult]);

  const handleRetry = useCallback(() => {
    setSelections({});
    setSubmitted(false);
    setShowResults(false);
    setResults(null);
  }, []);

  const handleBack = useCallback(() => {
    // Navigation handled by parent
  }, []);

  return {
    selections,
    submitted,
    showResults,
    results,
    attemptCount,
    bestScore: savedResult?.bestScore || 0,
    handleSelectionChange,
    handleSubmit,
    handleRetry,
    handleBack,
    labIndicators
  };
};

export default useLabState;