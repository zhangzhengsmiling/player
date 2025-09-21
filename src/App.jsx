import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import MusicPlayer from './pages/music/MusicPlayer';
import './App.css';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Navigate to="/music" replace />} />
        <Route path="/music" element={<MusicPlayer />} />
      </Routes>
    </Router>
  );
}

export default App;
