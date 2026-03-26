import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { HomePage } from './pages/HomePage';
import { ModeSelectPage } from './pages/ModeSelectPage';
import { ExamPage } from './pages/ExamPage';
import { ResultPage } from './pages/ResultPage';
import { HistoryPage } from './pages/HistoryPage';
import { StudyResources } from './components/StudyResources';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/mode-select/:paperId" element={<ModeSelectPage />} />
        <Route path="/exam/:paperId" element={<ExamPage />} />
        <Route path="/result/:paperId" element={<ResultPage />} />
        <Route path="/review" element={<HistoryPage />} />
        <Route path="/study-resources" element={<StudyResources />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
