import { motion } from "motion/react";
import { History, CheckCircle2 } from "lucide-react";

export default function DevLog() {
  const logs = [
    {
      date: "2026-05-11",
      title: "Navigation Architecture Update",
      content: "Implemented new navigation system and routing for multi-page support. Integrated elegant dark theme constants.",
      type: "feat"
    },
    {
      date: "2026-05-09",
      title: "Mobile Optimization",
      content: "Enhanced responsiveness for smaller screens. Fluid layout adjustments and touch-target improvements.",
      type: "fix"
    },
    {
      date: "2026-05-07",
      title: "Initial AI Vision Release",
      content: "First deployment of SwingPro AI featuring Gemini 1.5 Pro analysis engine. Basic video processing active.",
      type: "release"
    }
  ];

  return (
    <div className="max-w-4xl mx-auto py-12 px-6">
      <div className="flex items-center gap-4 mb-12">
        <History className="text-brand-lime w-8 h-8" />
        <h1 className="text-4xl font-bold tracking-tight text-white italic">Development <span className="text-brand-lime">Log</span></h1>
      </div>

      <div className="space-y-8 relative before:absolute before:left-3 before:top-2 before:bottom-2 before:w-px before:bg-white/5">
        {logs.map((log, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1 }}
            className="pl-12 relative group"
          >
            <div className="absolute left-0 top-1.5 w-6 h-6 rounded-full bg-bg-main border border-white/10 flex items-center justify-center group-hover:border-brand-lime transition-colors">
              <CheckCircle2 className="w-3 h-3 text-slate-500 group-hover:text-brand-lime transition-colors" />
            </div>
            
            <div className="bg-bg-sidebar border border-white/5 rounded-2xl p-6 shadow-xl">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                <h3 className="text-lg font-bold text-white tracking-tight">{log.title}</h3>
                <span className="text-[10px] font-mono font-bold text-slate-500 uppercase tracking-widest">{log.date}</span>
              </div>
              <p className="text-slate-400 text-sm leading-relaxed">{log.content}</p>
              
              <div className="mt-4 flex gap-2">
                <span className="px-2 py-0.5 rounded bg-brand-lime/10 border border-brand-lime/20 text-[8px] font-bold text-brand-lime uppercase tracking-widest">
                  {log.type}
                </span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
