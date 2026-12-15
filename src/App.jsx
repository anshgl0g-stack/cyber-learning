import { Routes, Route, Navigate } from 'react-router-dom';
import HomePage from './pages/HomePage';
import CurriculaPage from './pages/CurriculaPage';
import CurriculumPage from './pages/CurriculumPage';
import LearningPathPage from './pages/LearningPathPage';
import LessonPage from './pages/LessonPage';
import ProgressPage from './pages/ProgressPage';
import SkillTreePage from './pages/SkillTreePage';
import CaseFilesPage from './pages/CaseFilesPage';
import CaseDetailPage from './pages/CaseDetailPage';
import LabCatalogPage from './pages/LabCatalogPage';
import NotFoundPage from './pages/NotFoundPage';

function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/curricula" element={<CurriculaPage />} />
        <Route path="/curriculum/:id" element={<CurriculumPage />} />
        <Route path="/learning-path" element={<LearningPathPage />} />
        <Route path="/skill-tree" element={<SkillTreePage />} />
        <Route path="/case-files" element={<CaseFilesPage />} />
        <Route path="/case-files/:id" element={<CaseDetailPage />} />
        <Route path="/lesson/:slug" element={<LessonPage />} />
        <Route path="/lab" element={<LabCatalogPage />} />
        <Route path="/lab/:caseId" element={<CaseDetailPage />} />
        <Route path="/progress" element={<ProgressPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </div>
  );
}

export default App;
