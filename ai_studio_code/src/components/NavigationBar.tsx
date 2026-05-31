export default function NavigationBar() {
  const isActive = (href: string) => {
    if (typeof window === 'undefined') return false;
    const currentHref = window.location.href;
    
    // Logic based on user's requirements
    if (href.includes('index.html')) {
      return currentHref.includes('index.html') || currentHref.endsWith('/') || currentHref.includes('/golfswingai');
    }
    return currentHref.includes(href);
  };

  const navLinks = [
    { name: "Home", href: "https://jigsawpuzzlehelper.com/golfswingai/index.html" },
    { name: "Dev Log", href: "https://jigsawpuzzlehelper.com/golfswingai/dev_log.html" },
    { name: "Sample Results", href: "https://jigsawpuzzlehelper.com/golfswingai/results.html" },
  ];

  return (
    <nav className="nav-bar h-12 border-b border-white/5 bg-[#0E0E0F] flex items-center px-4 md:px-8 shrink-0 overflow-x-auto z-40 relative">
      <div className="nav-container flex gap-8">
        {navLinks.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className={`nav-link text-[10px] font-bold uppercase tracking-[0.2em] transition-all whitespace-nowrap h-12 flex items-center relative group ${
              isActive(link.href)
                ? "text-brand-lime"
                : "text-slate-500 hover:text-slate-300"
            }`}
          >
            {link.name}
            {isActive(link.href) && (
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-lime" />
            )}
          </a>
        ))}
        <a
          href="https://swingpro-ai-206752517500.us-west2.run.app/"
          target="_blank"
          rel="noopener noreferrer"
          className="nav-link text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500 hover:text-white transition-colors whitespace-nowrap flex items-center gap-1.5 h-12"
        >
          Start Analysis
          <svg className="w-3 h-3 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
          </svg>
        </a>
      </div>
    </nav>
  );
}
