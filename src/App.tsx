import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { HomePage } from './pages/HomePage';
import { SymptomTracker } from './pages/SymptomTracker';
import { DailyInsights } from './pages/DailyInsights';
import { DoctorReport } from './pages/DoctorReport';
import { Community } from './pages/Community';
import { ContentLibrary } from './pages/ContentLibrary';

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-[#fcfcfc] text-[#333] font-sans overflow-x-hidden selection:bg-teal-100">
        <Navbar />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/tracker" element={<SymptomTracker />} />
          <Route path="/insights" element={<DailyInsights />} />
          <Route path="/report" element={<DoctorReport />} />
          <Route path="/community" element={<Community />} />
          <Route path="/library" element={<ContentLibrary />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
