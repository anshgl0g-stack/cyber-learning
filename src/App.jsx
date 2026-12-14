import { Routes, Route, Navigate } from 'react-router-dom';
import HomePage from './pages/HomePage';
import LearningPathPage from './pages/LearningPathPage';
import LessonPage from './pages/LessonPage';
import LabPage from './pages/LabPage';
import ProgressPage from './pages/ProgressPage';
import NotFoundPage from './pages/NotFoundPage';

function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/learning-path" element={<LearningPathPage />} />
        <Route path="/lesson/:slug" element={<LessonPage />} />
        <Route path="/lab" element={<LabPage />} />
        <Route path="/progress" element={<ProgressPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </div>
  );
}

export default App;