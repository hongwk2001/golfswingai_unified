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

  const handleFile = (file: File) => {
    if (file.type.startsWith("image/") || file.type.startsWith("video/")) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const base64 = e.target?.result as string;
        setPreview(base64);
        setFileType(file.type.startsWith("image/") ? 'image' : 'video');
        onFileSelect(file, base64);
      };
      reader.readAsDataURL(file);
    }
  };

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files?.[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const reset = () => {
    setPreview(null);
    setFileType(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      <AnimatePresence mode="wait">
        {!preview ? (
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
