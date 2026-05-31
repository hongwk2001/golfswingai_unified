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
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full mt-12 grid grid-cols-1 lg:grid-cols-3 gap-8 pb-32"
    >
      {/* Main Analysis Text Box */}
      <div className="lg:col-span-2 space-y-8">
        <div className="bg-bg-sidebar border border-white/5 rounded-2xl p-6 sm:p-10 prose prose-invert prose-emerald max-w-none shadow-2xl">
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
        </div>
      </div>

      {/* Side Panel: Drills & Ads */}
      <div className="space-y-6">
        <div className="bg-bg-sidebar border border-white/5 rounded-2xl p-8 lg:sticky lg:top-24">
          <h2 className="text-xs uppercase tracking-widest text-slate-500 font-bold mb-8">Drills for You</h2>
          
          <div className="space-y-6">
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

          <div className="mt-8 border-t border-white/5 pt-8">
            <p className="text-[10px] uppercase font-bold text-slate-500 mb-4 tracking-widest">Sponsored Insights</p>
            <AdBanner className="rounded-xl" format="rectangle" />
          </div>

          <div className="mt-10 p-5 rounded-xl border border-brand-lime/20 bg-brand-lime/5 flex items-center gap-4">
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
  );
}
