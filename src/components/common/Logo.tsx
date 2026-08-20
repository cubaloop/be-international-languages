import React from 'react';

interface LogoProps {
  className?: string;
  isDark?: boolean;
  showTagline?: boolean;
}

export const Logo: React.FC<LogoProps> = ({ className = '', isDark = false, showTagline = true }) => {
  return (
    <div className={`flex items-center gap-3 select-none ${className}`}>
      {/* Modern 3D/Geometric Brand Icon */}
      <div className="relative w-10 h-10 flex-shrink-0 flex items-center justify-center">
        <div className="absolute inset-0 bg-gradient-to-tr from-brand-600 via-brand-500 to-indigo-600 rounded-xl shadow-md shadow-brand-500/20 transform rotate-3 transition-transform hover:rotate-6"></div>
        <div className="absolute inset-0.5 bg-gradient-to-br from-white/20 to-transparent rounded-[10px]"></div>
        
        {/* Vector stylized Globe & Wings */}
        <svg viewBox="0 0 24 24" className="w-6 h-6 text-white relative z-10" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="9" className="stroke-white/80" />
          <path d="M3.6 9h16.8" />
          <path d="M3.6 15h16.8" />
          <path d="M11.5 3a17 17 0 0 0 0 18" />
          <path d="M12.5 3a17 17 0 0 1 0 18" />
          <path d="M8 12h8" strokeWidth="3" className="stroke-coral-400" />
        </svg>
      </div>

      {/* Typography */}
      <div className="flex flex-col">
        <div className="flex items-center gap-1.5 leading-none">
          <span className={`font-display font-extrabold text-xl tracking-tight ${isDark ? 'text-white' : 'text-slate-900'}`}>
            BE <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-600 to-indigo-600">INTERNATIONAL</span>
          </span>
        </div>
        {showTagline && (
          <span className={`text-[10px] uppercase font-bold tracking-widest mt-0.5 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
            Languages School
          </span>
        )}
      </div>
    </div>
  );
};
