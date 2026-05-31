import { useState } from 'react';
import { Info, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import UploadZone from '../components/UploadZone';
import AnalysisDisplay from '../components/AnalysisDisplay';
import AdBanner from '../components/AdBanner';
import { analyzeSwing } from '../lib/gemini';

export default function AnalysisPage() {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysis, setAnalysis] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleFileSelect = async (file: File, base64: string) => {
    setIsAnalyzing(true);
    setError(null);
    setAnalysis(null);

    try {
      const result = await analyzeSwing(base64, file.type);
      setAnalysis(result || "Analysis failed to generate text.");
    } catch (err) {
      console.error(err);
      setError("Analysis failed. Please check your internet connection and try again.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <>
      {/* Left Sidebar: Stats (Only visible when analysis exists) */}
      {analysis && (
        <aside className="w-72 border-r border-white/5 p-6 flex flex-col gap-6 bg-bg-sidebar overflow-y-auto hidden lg:flex shrink-0">
          <h2 className="text-xs uppercase tracking-widest text-slate-500 font-bold">Swing Metrics</h2>
          <div className="grid grid-cols-1 gap-4">
            <div className="bg-bg-card p-4 rounded-xl border border-white/5 shadow-sm">
              <p className="text-xs text-slate-500 mb-1">Swing Path</p>
              <p className="text-2xl font-bold text-white tracking-tight">AI Tracking...</p>
            </div>
            <div className="bg-bg-card p-4 rounded-xl border border-white/5 shadow-sm">
              <p className="text-xs text-slate-500 mb-1">Impact Velocity</p>
              <p className="text-2xl font-bold text-white italic">Captured</p>
            </div>
            <div className="bg-bg-card p-4 rounded-xl border border-white/10">
              <p className="text-xs font-bold text-brand-lime mb-1 uppercase tracking-tighter">Coach Intelligence</p>
              <p className="text-xs text-slate-400 leading-relaxed">System is calculating precise joint angles and clubhead acceleration curves.</p>
            </div>

            <div className="mt-4">
              <AdBanner className="w-full" />
            </div>
          </div>
        </aside>
      )}

      {/* Center: Main Viewport */}
      <section className={`flex-1 flex flex-col relative bg-[#050505] p-4 sm:p-6 lg:p-10 overflow-y-auto ${!analysis ? 'justify-center items-center performance-grid' : ''}`}>
        {!analysis && !isAnalyzing && (
          <div className="text-center mb-8 sm:mb-12 space-y-4 sm:space-y-6 max-w-2xl">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-lime/10 border border-brand-lime/20 text-brand-lime text-[10px] font-mono uppercase tracking-[0.2em]"
            >
              <Sparkles className="w-3 h-3" /> Core Vision Engine 3.0
            </motion.div>
            <motion.h2 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-4xl md:text-7xl font-bold tracking-tighter text-white"
            >
              Refine Your <br/><span className="text-brand-lime italic">Swing Path</span>
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-slate-500 text-base sm:text-lg"
            >
              Upload your video or image for a professional frame-by-frame biomechanical breakdown.
            </motion.p>
          </div>
        )}

        <UploadZone onFileSelect={handleFileSelect} />

        {error && (
          <div className="mt-8 p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-red-500 text-xs flex items-center gap-3">
            <Info className="w-4 h-4" /> {error}
          </div>
        )}

        <AnalysisDisplay analysis={analysis || ""} isAnalyzing={isAnalyzing} />
      </section>
    </>
  );
}
