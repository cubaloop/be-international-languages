import React from 'react';
import { Home, BookOpen, Calendar, Compass, User } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { useAuth } from '../../context/AuthContext';

interface MobileBottomNavProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onOpenBooking: () => void;
  onOpenDiagnostic: () => void;
  onOpenLogin: () => void;
}

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({
  activeTab,
  setActiveTab,
  onOpenBooking,
  onOpenDiagnostic,
  onOpenLogin
}) => {
  const { language: uiLang } = useLanguage();
  const { currentUser, isAdmin, isTeacher } = useAuth();

  const handleProfileClick = () => {
    if (!currentUser) {
      onOpenLogin();
    } else if (isAdmin) {
      setActiveTab('admin');
    } else if (isTeacher) {
      setActiveTab('teacher');
    } else {
      setActiveTab('student');
    }
  };

  return (
    <nav aria-label="Mobile Navigation" className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 dark:bg-slate-900/95 backdrop-blur-lg border-t border-slate-200/90 dark:border-slate-800 px-2 py-1.5 shadow-[0_-4px_20px_rgba(0,0,0,0.08)]">
      <div className="flex items-center justify-around">
        
        {/* Casa / Home */}
        <button
          onClick={() => {
            setActiveTab('home');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className={`flex flex-col items-center justify-center py-1 px-2.5 rounded-xl transition-all ${
            activeTab === 'home' ? 'text-brand-600 dark:text-brand-400 font-bold' : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white'
          }`}
        >
          <Home className={`w-5 h-5 ${activeTab === 'home' ? 'stroke-[2.5px]' : ''}`} />
          <span className="text-[10px] mt-0.5">{uiLang === 'es' ? 'Casa' : 'Home'}</span>
        </button>

        {/* Clases / Library */}
        <button
          onClick={() => {
            setActiveTab('library');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className={`flex flex-col items-center justify-center py-1 px-2.5 rounded-xl transition-all ${
            activeTab === 'library' ? 'text-brand-600 dark:text-brand-400 font-bold' : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white'
          }`}
        >
          <BookOpen className={`w-5 h-5 ${activeTab === 'library' ? 'stroke-[2.5px]' : ''}`} />
          <span className="text-[10px] mt-0.5">{uiLang === 'es' ? 'Clases' : 'Classes'}</span>
        </button>

        {/* Action Center: Agendar (Floating pill) */}
        <button
          onClick={onOpenBooking}
          className="flex flex-col items-center justify-center -top-3 relative"
        >
          <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-brand-600 via-brand-500 to-indigo-600 text-white flex items-center justify-center shadow-lg shadow-brand-500/35 active:scale-95 transition-transform ring-4 ring-white dark:ring-slate-900">
            <Calendar className="w-6 h-6" />
          </div>
          <span className="text-[10px] font-extrabold text-brand-600 dark:text-brand-400 mt-0.5">
            {uiLang === 'es' ? 'Agendar' : 'Book'}
          </span>
        </button>

        {/* Test Diagnóstico */}
        <button
          onClick={onOpenDiagnostic}
          className="flex flex-col items-center justify-center py-1 px-2.5 rounded-xl text-slate-500 dark:text-slate-400 hover:text-coral-600 dark:hover:text-coral-400 transition-all"
        >
          <Compass className="w-5 h-5" />
          <span className="text-[10px] mt-0.5">{uiLang === 'es' ? 'Test' : 'Diagnostic'}</span>
        </button>

        {/* Usuario / Profile */}
        <button
          onClick={handleProfileClick}
          className={`flex flex-col items-center justify-center py-1 px-2.5 rounded-xl transition-all ${
            activeTab === 'student' || activeTab === 'admin' ? 'text-brand-600 dark:text-brand-400 font-bold' : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white'
          }`}
        >
          <User className={`w-5 h-5 ${activeTab === 'student' || activeTab === 'admin' ? 'stroke-[2.5px]' : ''}`} />
          <span className="text-[10px] mt-0.5">{uiLang === 'es' ? 'Usuario' : 'Profile'}</span>
        </button>
      </div>
    </nav>
  );
};
