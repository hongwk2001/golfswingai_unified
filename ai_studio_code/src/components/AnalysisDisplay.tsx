import { useState } from "react";
import ReactMarkdown from "react-markdown";
import { motion } from "motion/react";
import { Youtube, BookOpen, ChevronRight, Activity } from "lucide-react";
import AdBanner from "./AdBanner";

interface AnalysisDisplayProps {
  analysis: string;
  isAnalyzing: boolean;
}

export default function AnalysisDisplay({ analysis, isAnalyzing }: AnalysisDisplayProps) {
  const [isUnlocked, setIsUnlocked] = useState<boolean>(() => {
    return localStorage.getItem("swingpro_unlocked") === "true";
  });

  const handleUnlock = () => {
    localStorage.setItem("swingpro_unlocked", "true");
    setIsUnlocked(true);
  };

  const handleLockForTesting = () => {
    localStorage.removeItem("swingpro_unlocked");
    setIsUnlocked(false);
  };

  if (isAnalyzing) {
    return (
      <div className="flex flex-col items-center justify-center p-12 gap-6 w-full max-w-3xl mx-auto">
        <div className="relative">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            className="w-20 h-20 rounded-full border-2 border-lime-400/20 border-t-lime-400"
          />
          <motion.div
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="absolute inset-0 flex items-center justify-center"
          >
            <Activity className="w-8 h-8 text-lime-400" />
          </motion.div>
        </div>
        <div className="text-center">
          <p className="text-xl font-medium text-white mb-2">Analyzing Swing Mechanics</p>
          <p className="text-white/40 animate-pulse">Tracing club path and measuring posture angles...</p>
        </div>
      </div>
    );
  }

  if (!analysis) return null;

  // Simple extraction of search queries if the AI provides them in a list at the end
  const extractQueries = (text: string) => {
    const lines = text.split('\n');
    const queries: string[] = [];
    const searchKeywords = ["search query", "youtube", "drill for", "how to"];
    
    lines.forEach(line => {
      const lower = line.toLowerCase();
      if (searchKeywords.some(key => lower.includes(key)) && line.includes('"')) {
        const matches = line.match(/"([^"]+)"/);
        if (matches && matches[1]) queries.push(matches[1]);
      }
    });

    return queries.length > 0 ? queries : [
      "Rick Shiels Pivot Drill",
      "Danny Maude Plane Swing",
      "Golf Swing Weight Transfer"
    ];
  };

  const dynamicQueries = extractQueries(analysis);

  return (
    <div className="relative w-full">
      {/* Test Controls Header */}
      <div className="flex justify-end gap-4 mb-4">
        {isUnlocked ? (
          <button
            onClick={handleLockForTesting}
            className="text-[9px] uppercase tracking-widest font-bold text-slate-500 hover:text-white border border-white/10 px-3 py-1.5 rounded-lg bg-white/5 transition-colors"
          >
            Lock Report (Test Mode)
          </button>
        ) : (
          <button
            onClick={handleUnlock}
            className="text-[9px] uppercase tracking-widest font-bold text-brand-lime hover:text-white border border-brand-lime/20 px-3 py-1.5 rounded-lg bg-brand-lime/10 transition-colors"
          >
            Unlock Report (Test Mode)
          </button>
        )}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full grid grid-cols-1 lg:grid-cols-3 gap-8 pb-32"
      >
        {/* Main Analysis Text Box */}
        <div className="lg:col-span-2 space-y-8 relative">
          <div className={`bg-bg-sidebar border border-white/5 rounded-2xl p-6 sm:p-10 prose prose-invert prose-emerald max-w-none shadow-2xl transition-all duration-500 relative ${
            !isUnlocked ? "max-h-[380px] overflow-hidden select-none pointer-events-none" : ""
          }`}>
            <ReactMarkdown
              components={{
                h1: ({ ...props }) => <h1 className="text-white font-bold text-2xl mb-8 border-b border-white/5 pb-4 italic" {...props} />,
                h2: ({ ...props }) => <h2 className="text-brand-lime font-bold mt-10 mb-5 text-xl tracking-tight" {...props} />,
                h3: ({ ...props }) => <h3 className="text-brand-lime/90 font-bold mt-8 mb-4 text-lg" {...props} />,
                li: ({ ...props }) => <li className="text-slate-400 leading-relaxed mb-3" {...props} />,
                p: ({ ...props }) => <p className="text-slate-400 leading-relaxed mb-6" {...props} />,
                strong: ({ ...props }) => <strong className="text-white font-bold" {...props} />,
              }}
            >
              {analysis}
            </ReactMarkdown>

            {/* Fade/Blur overlay for locked state */}
            {!isUnlocked && (
              <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-bg-sidebar via-bg-sidebar/85 to-transparent z-10" />
            )}
          </div>

          {/* Premium Paywall Overlay */}
          {!isUnlocked && (
            <div className="absolute inset-0 flex flex-col items-center justify-end p-8 sm:p-12 text-center z-20 pb-16">
              <div className="bg-bg-card/90 border border-brand-lime/20 backdrop-blur-xl p-8 rounded-2xl max-w-md shadow-2xl flex flex-col items-center gap-6">
                <div className="w-12 h-12 rounded-full bg-brand-lime/10 border border-brand-lime/20 flex items-center justify-center">
                  <Activity className="w-5 h-5 text-brand-lime animate-pulse" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white mb-2">Unlock Biomechanics Report</h3>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Access detailed measurements (spine angle stability, rotation speeds, hip sway) and custom drill plans recommended by Google Gemini AI.
                  </p>
                </div>
                <div className="flex flex-col gap-3 w-full">
                  <a
                    href="https://buy.stripe.com/mock-premium-report"
                    target="_blank"
                    rel="noreferrer"
                    className="w-full py-3 px-6 rounded-xl bg-brand-lime text-black font-bold hover:scale-[1.02] transition-transform duration-300 shadow-lg shadow-brand-lime/10 text-xs"
                  >
                    Unlock Full Report ($4.99)
                  </a>
                  <a
                    href="https://buy.stripe.com/mock-voluntary-coffee"
                    target="_blank"
                    rel="noreferrer"
                    className="w-full py-2.5 px-6 rounded-xl bg-white/5 border border-white/10 text-white font-semibold hover:bg-white/10 transition-colors text-xs"
                  >
                    Support App Credit ($3.00)
                  </a>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Side Panel: Drills & Ads */}
        <div className="space-y-6">
          <div className="bg-bg-sidebar border border-white/5 rounded-2xl p-8 lg:sticky lg:top-24 relative overflow-hidden">
            <h2 className="text-xs uppercase tracking-widest text-slate-500 font-bold mb-8">Drills for You</h2>
            
            <div className={`space-y-6 transition-all duration-500 ${
              !isUnlocked ? "filter blur-md select-none pointer-events-none" : ""
            }`}>
              {dynamicQueries.slice(0, 4).map((query, i) => (
                <a
                  key={i}
                  href={`https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex gap-4 items-center group cursor-pointer"
                >
                  <div className="w-24 h-16 bg-bg-card rounded border border-white/5 relative flex-shrink-0 overflow-hidden">
                    <div className="absolute inset-0 flex items-center justify-center bg-black/40 group-hover:bg-black/20 transition-colors">
                      <div className="w-6 h-6 bg-white/20 rounded-full flex items-center justify-center">
                        <div className="w-0 h-0 border-t-[4px] border-t-transparent border-l-[6px] border-l-white border-b-[4px] border-b-transparent ml-0.5"></div>
                      </div>
                    </div>
                  </div>
                  <div className="flex-1">
                    <h4 className="text-xs font-bold text-slate-300 leading-snug line-clamp-2 uppercase group-hover:text-brand-lime transition-colors">{query}</h4>
                    <p className="text-[10px] text-slate-500 mt-1 uppercase tracking-widest font-bold">YouTube • Pro Drill</p>
                  </div>
                </a>
              ))}
            </div>

            {/* Blurred drills indicator overlay */}
            {!isUnlocked && (
              <div className="absolute inset-0 bg-black/10 flex flex-col items-center justify-center p-6 text-center z-10">
                <BookOpen className="w-6 h-6 text-slate-400 mb-2" />
                <p className="text-[10px] font-bold text-white uppercase tracking-widest">Coaching Drills Locked</p>
                <p className="text-[9px] text-slate-400 mt-1 max-w-[150px]">Unlock the report to access custom video drills.</p>
              </div>
            )}

            <div className="mt-8 border-t border-white/5 pt-8">
              <p className="text-[10px] uppercase font-bold text-slate-500 mb-4 tracking-widest">Sponsored Insights</p>
              <AdBanner className="rounded-xl" format="rectangle" />
            </div>

            <div className={`mt-10 p-5 rounded-xl border border-brand-lime/20 bg-brand-lime/5 flex items-center gap-4 transition-all duration-500 ${
              !isUnlocked ? "filter blur-sm select-none pointer-events-none" : ""
            }`}>
              <div className="flex-1">
                <p className="text-[10px] uppercase font-bold text-brand-lime mb-1">Growth Plan</p>
                <p className="text-xs text-white leading-tight">Implement the 'shallow' drill during mid-session practice.</p>
              </div>
              <div className="w-8 h-8 rounded-lg bg-brand-lime/20 border border-brand-lime/30 flex items-center justify-center">
                 <ChevronRight className="w-4 h-4 text-brand-lime" />
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
