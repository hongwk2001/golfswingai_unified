import { useEffect } from 'react';

interface AdBannerProps {
  className?: string;
  style?: React.CSSProperties;
  format?: 'auto' | 'fluid' | 'rectangle';
}

declare global {
  interface Window {
    adsbygoogle: any[];
  }
}

export default function AdBanner({ className = "", style, format = 'auto' }: AdBannerProps) {
  const clientId = import.meta.env.VITE_GOOGLE_ADSENSE_CLIENT_ID;
  const slotId = import.meta.env.VITE_GOOGLE_AD_SLOT_ID;

  useEffect(() => {
    if (clientId && slotId) {
      try {
        (window.adsbygoogle = window.adsbygoogle || []).push({});
      } catch (e) {
        console.error("Adsbygoogle error:", e);
      }
    }
  }, [clientId, slotId]);

  if (!clientId || !slotId) {
    // Placeholder for development mode
    return (
      <div 
        className={`bg-white/5 border border-white/10 rounded-xl flex items-center justify-center text-[10px] font-mono text-white/20 uppercase tracking-widest min-h-[100px] ${className}`}
        style={style}
      >
        Advertisement Space
      </div>
    );
  }

  return (
    <div className={`overflow-hidden ${className}`}>
      <ins
        className="adsbygoogle"
        style={style || { display: 'block' }}
        data-ad-client={clientId}
        data-ad-slot={slotId}
        data-ad-format={format}
        data-full-width-responsive="true"
      />
    </div>
  );
}
