import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import App from './App.tsx';
import { PaperPreview } from './pages/PaperPreview.tsx';
import { Foundations } from './pages/Foundations.tsx';
import { Reading } from './pages/Reading.tsx';
import { Receipts } from './pages/Receipts.tsx';
import { Projects } from './pages/Projects.tsx';
import { Work } from './pages/Work.tsx';
import { Papers } from './pages/Papers.tsx';
import { Origin } from './pages/Origin.tsx';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<App />} />
      <Route path="/paper/:paperId" element={<PaperPreview />} />
      <Route path="/foundations" element={<Foundations />} />
      <Route path="/reading" element={<Reading />} />
      <Route path="/receipts" element={<Receipts />} />
      <Route path="/projects" element={<Projects />} />
      <Route path="/work" element={<Work />} />
      <Route path="/papers" element={<Papers />} />
      <Route path="/origin" element={<Origin />} />
    </Routes>
  </BrowserRouter>
);
