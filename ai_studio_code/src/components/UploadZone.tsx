import { Upload, Video, Image as ImageIcon, X } from "lucide-react";
import { useState, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";

interface UploadZoneProps {
  onFileSelect: (file: File, base64: string) => void;
}

export default function UploadZone({ onFileSelect }: UploadZoneProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);
  const [fileType, setFileType] = useState<'image' | 'video' | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Initialize free daily usage from localStorage
  const getUsage = () => {
    const today = new Date().toDateString();
    try {
      const stored = localStorage.getItem("swingpro_usage");
      if (stored) {
        const data = JSON.parse(stored);
        if (data.date === today) {
          return data.count;
        }
      }
    } catch (e) {
      console.error(e);
    }
    return 0;
  };

  // Initialize paid/purchased extra scans credit
  const getPaidCredits = () => {
    try {
      const credits = localStorage.getItem("swingpro_paid_credits");
      return credits ? parseInt(credits, 10) : 0;
    } catch (e) {
      return 0;
    }
  };

  const [usageCount, setUsageCount] = useState<number>(getUsage());
  const [paidCredits, setPaidCredits] = useState<number>(getPaidCredits());

  const incrementLimit = () => {
    if (usageCount < 2) {
      const today = new Date().toDateString();
      const nextCount = usageCount + 1;
      localStorage.setItem("swingpro_usage", JSON.stringify({ date: today, count: nextCount }));
      setUsageCount(nextCount);
    } else if (paidCredits > 0) {
      const nextCredits = paidCredits - 1;
      localStorage.setItem("swingpro_paid_credits", nextCredits.toString());
      setPaidCredits(nextCredits);
    }
  };

  const handleFile = (file: File) => {
    // Block only if both daily free scans are used AND there are no paid credits
    if (usageCount >= 2 && paidCredits <= 0) return;

    if (file.type.startsWith("image/") || file.type.startsWith("video/")) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const base64 = e.target?.result as string;
        setPreview(base64);
        setFileType(file.type.startsWith("image/") ? 'image' : 'video');
        onFileSelect(file, base64);
        incrementLimit();
      };
      reader.readAsDataURL(file);
    }
  };

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (usageCount >= 2 && paidCredits <= 0) return;
    if (e.dataTransfer.files?.[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const reset = () => {
    setPreview(null);
    setFileType(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  // Simulated payment flow to purchase 1 extra scan credit
  const simulatePayment = () => {
    const nextCredits = paidCredits + 1;
    localStorage.setItem("swingpro_paid_credits", nextCredits.toString());
    setPaidCredits(nextCredits);
  };

  // Helper to clear limits for testing
  const resetUsageForTesting = (e: React.MouseEvent) => {
    e.stopPropagation();
    localStorage.removeItem("swingpro_usage");
    localStorage.removeItem("swingpro_paid_credits");
    setUsageCount(0);
    setPaidCredits(0);
  };

  // Check if upload is enabled (either free scans left OR paid credits available)
  const isUploadAllowed = usageCount < 2 || paidCredits > 0;

  return (
    <div className="w-full max-w-2xl mx-auto">
      <AnimatePresence mode="wait">
        {!isUploadAllowed && !preview ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="border border-brand-lime/20 rounded-2xl p-10 sm:p-16 bg-bg-card/50 flex flex-col items-center justify-center gap-6 text-center"
          >
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-brand-lime/10 flex items-center justify-center border border-brand-lime/20">
              <Upload className="w-6 h-6 sm:w-8 sm:h-8 text-brand-lime" />
            </div>

            <div>
              <p className="text-xl sm:text-2xl font-bold text-white mb-2">Daily Free Scans Used</p>
              <p className="text-slate-400 text-sm max-w-md mx-auto">
                You have used your 2 free scans for today. You can purchase a single extra scan credit for just **$1.00** via PayPal, or check back tomorrow!
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 w-full max-w-sm mt-2">
              {/* 
                TODO: Once Stripe account is configured, replace this PayPal link 
                with your Stripe Payment Link (e.g., https://buy.stripe.com/xxxxxx).
              */}
              <a
                href="https://www.paypal.me/hongwk2001/1"
                target="_blank"
                rel="noreferrer"
                className="flex-1 py-3 px-6 rounded-xl bg-brand-lime text-black font-bold hover:scale-[1.02] transition-transform duration-300 shadow-lg shadow-brand-lime/10 text-center text-xs"
              >
                Pay $1.00 via PayPal
              </a>
              <button
                onClick={simulatePayment}
                className="flex-1 py-3 px-6 rounded-xl bg-white/5 border border-white/10 text-white font-bold hover:bg-white/10 transition-colors text-center text-xs"
              >
                Simulate $1.00 Payment
              </button>
            </div>
            
            <button
              onClick={resetUsageForTesting}
              className="text-[9px] uppercase tracking-widest font-bold text-slate-500 hover:text-white mt-2"
            >
              Reset Limit (Test Mode)
            </button>
          </motion.div>
        ) : !preview ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={onDrop}
            onClick={() => fileInputRef.current?.click()}
            className={`relative group cursor-pointer border-2 border-dashed rounded-2xl p-10 sm:p-16 transition-all duration-300 flex flex-col items-center justify-center gap-6 ${
              isDragging 
                ? "border-brand-lime bg-brand-lime/5" 
                : "border-white/10 hover:border-white/20 bg-bg-card/50"
            }`}
          >
            <input
              type="file"
              ref={fileInputRef}
              onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])}
              accept="image/*,video/*"
              className="hidden"
            />
            
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-white/5 flex items-center justify-center group-hover:scale-110 transition-transform duration-300 border border-white/5">
              <Upload className="w-6 h-6 sm:w-8 sm:h-8 text-brand-lime" />
            </div>
            
            <div className="text-center">
              <p className="text-xl sm:text-2xl font-bold text-white mb-2">Initialize Analysis</p>
              <p className="text-slate-500 text-xs sm:text-sm">Drop MP4 video or high-res capture here</p>
              {paidCredits > 0 ? (
                <p className="text-brand-lime text-[10px] font-bold uppercase tracking-widest mt-2 animate-pulse">
                  Using Paid Scan Credit ({paidCredits} remaining)
                </p>
              ) : (
                <p className="text-brand-lime text-[10px] font-bold uppercase tracking-widest mt-2">
                  {2 - usageCount} of 2 daily free scans remaining
                </p>
              )}
            </div>

            <div className="flex flex-wrap justify-center gap-3 mt-4">
              <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-slate-500 bg-white/5 px-4 py-2 rounded-lg border border-white/5">
                <ImageIcon className="w-3 h-3" /> Impact Frame
              </div>
              <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-slate-500 bg-white/5 px-4 py-2 rounded-lg border border-white/5">
                <Video className="w-3 h-3" /> 4K Sequence
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative rounded-2xl overflow-hidden bg-[#000] aspect-video border border-white/10 shadow-2xl flex items-center justify-center group"
          >
            {fileType === 'video' ? (
              <video src={preview} controls className="w-full h-full object-contain" />
            ) : (
              <img src={preview} alt="Preview" className="w-full h-full object-contain" />
            )}
            
            {/* AI Overlay Mockup (Visual Polish) */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-40" viewBox="0 0 100 100" preserveAspectRatio="none">
              <line x1="50" y1="10" x2="50" y2="90" stroke="#C1FF72" strokeWidth="0.2" strokeDasharray="2" />
              <circle cx="50" cy="50" r="40" stroke="#C1FF72" strokeWidth="0.1" fill="none" />
            </svg>

            <button
              onClick={reset}
              className="absolute top-6 right-6 w-10 h-10 rounded-full bg-black/60 backdrop-blur-md border border-white/20 flex items-center justify-center text-white hover:bg-red-500 transition-colors opacity-0 group-hover:opacity-100 shadow-xl"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="absolute top-6 left-6 flex flex-col gap-2">
              <span className="px-3 py-1 bg-brand-lime text-black text-[10px] font-bold uppercase tracking-widest rounded shadow-lg">Active Overlay</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
