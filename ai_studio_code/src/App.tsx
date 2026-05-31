import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Target } from 'lucide-react';
import NavigationBar from './components/NavigationBar';
import AnalysisPage from './pages/Analysis';
import DevLog from './pages/DevLog';
import SampleResults from './pages/SampleResults';

export default function App() {
  return (
    <Router>
      <div className="h-screen flex flex-col bg-bg-main overflow-hidden">
        {/* Header */}
        <header className="h-16 border-b border-white/10 px-4 md:px-8 flex items-center justify-between bg-bg-header shrink-0 z-50">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-brand-lime rounded-full flex items-center justify-center shadow-lg shadow-brand-lime/10">
              <Target className="text-black w-5 h-5 stroke-[2.5]" />
            </div>
            <span className="text-xl font-bold tracking-tight text-white italic">SWING<span className="text-brand-lime italic">AI</span></span>
          </div>
          
          <div className="flex items-center gap-6">
            <div className="w-8 h-8 rounded-full border border-white/20 bg-slate-800"></div>
          </div>
        </header>

        {/* Global Navigation - As requested by user */}
        <NavigationBar />

        <main className="flex-1 flex overflow-hidden">
          <Routes>
            <Route path="/" element={<AnalysisPage />} />
            <Route path="/dev-log" element={<DevLog />} />
            <Route path="/samples" element={<SampleResults />} />
          </Routes>
        </main>

        {/* Footer Control Bar */}
        <footer className="h-12 bg-bg-sidebar border-t border-white/5 px-8 flex items-center justify-between shrink-0">
          <div className="flex gap-6">
            <span className="text-[10px] font-bold text-slate-600 uppercase tracking-widest">SwingPro AI Labs v.2.4</span>
            <span className="text-[10px] font-bold text-slate-600 uppercase tracking-widest hidden sm:inline">300 FPS Capture Precision</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-1.5 h-1.5 bg-brand-lime rounded-full animate-pulse"></div>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">System Ready</span>
          </div>
        </footer>
      </div>
    </Router>
  );
}


