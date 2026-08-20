import React, { useState } from 'react';
import { Globe, User, LogOut, Sparkles, MessageCircle, Menu, X, Shield, GraduationCap, BookOpen, Compass, CalendarCheck } from 'lucide-react';
import { Logo } from '../common/Logo';
import { useLanguage } from '../../context/LanguageContext';
import { useAuth } from '../../context/AuthContext';

interface NavbarProps {
  onOpenBooking: () => void;
  onOpenDiagnostic: () => void;
  onOpenLogin: () => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenBooking,
  onOpenDiagnostic,
  onOpenLogin,
  activeTab,
  setActiveTab
}) => {
  const { t, language, toggleLanguage } = useLanguage();
  const { currentUser, logout, isAdmin, isTeacher, isStudent } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-white/85 backdrop-blur-md border-b border-slate-200/80 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Brand Logo */}
          <div
            onClick={() => {
              setActiveTab('home');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="cursor-pointer"
          >
            <Logo />
          </div>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            <button
              onClick={() => setActiveTab('home')}
              className={`px-3.5 py-2 rounded-xl text-sm font-semibold transition-all ${
                activeTab === 'home' ? 'text-brand-700 bg-brand-50 font-bold' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
              }`}
            >
              {t.nav.home}
            </button>

            <button
              onClick={() => setActiveTab('library')}
              className={`px-3.5 py-2 rounded-xl text-sm font-semibold transition-all flex items-center gap-1.5 ${
                activeTab === 'library' ? 'text-brand-700 bg-brand-50 font-bold' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
              }`}
            >
              <BookOpen className="w-4 h-4 text-brand-600" />
              <span>{t.nav.library}</span>
            </button>

            <button
              onClick={() => setActiveTab('teacher')}
              className={`px-3.5 py-2 rounded-xl text-sm font-semibold transition-all ${
                activeTab === 'teacher' ? 'text-brand-700 bg-brand-50 font-bold' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
              }`}
            >
              {t.nav.teachers}
            </button>

            <button
              onClick={onOpenDiagnostic}
              className="px-3.5 py-2 rounded-xl text-sm font-semibold text-slate-600 hover:text-brand-600 hover:bg-brand-50/50 transition-all flex items-center gap-1.5"
            >
              <Compass className="w-4 h-4 text-coral-500" />
              <span>{t.nav.diagnostic}</span>
            </button>

            {/* Portal Link if logged in */}
            {currentUser && (
              <button
                onClick={() => {
                  if (isAdmin) setActiveTab('admin');
                  else if (isTeacher) setActiveTab('teacher');
                  else setActiveTab('student');
                }}
                className={`px-3.5 py-2 rounded-xl text-sm font-bold transition-all flex items-center gap-1.5 ${
                  activeTab === 'admin' || activeTab === 'student'
                    ? 'bg-slate-900 text-white'
                    : 'text-slate-800 bg-slate-100 hover:bg-slate-200'
                }`}
              >
                {isAdmin ? <Shield className="w-4 h-4 text-brand-400" /> : isTeacher ? <GraduationCap className="w-4 h-4 text-brand-600" /> : <User className="w-4 h-4" />}
                <span>{isAdmin ? 'Admin' : isTeacher ? 'Carol (Teacher)' : t.nav.dashboard}</span>
              </button>
            )}
          </nav>

          {/* Right Action Bar */}
          <div className="flex items-center gap-2 sm:gap-3">
            
            {/* Language Switcher Button */}
            <button
              onClick={toggleLanguage}
              title="Switch Language / Cambiar Idioma"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 hover:border-slate-300 bg-slate-50 hover:bg-white text-xs font-bold text-slate-700 shadow-sm transition-all"
            >
              <Globe className="w-3.5 h-3.5 text-brand-600" />
              <span>{language === 'es' ? 'ES' : 'EN'}</span>
              <span className="text-[10px] text-slate-400 font-normal">| {language === 'es' ? 'EN' : 'ES'}</span>
            </button>

            {/* Direct WhatsApp Quick Link */}
            <a
              href="https://wa.me/971564317976?text=Hello%20Carol!%20I%20am%20interested%20in%20classes%20at%20Be%20International"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border border-emerald-200 text-xs font-bold transition-colors"
            >
              <MessageCircle className="w-3.5 h-3.5 fill-current text-emerald-600" />
              <span>WhatsApp</span>
            </a>

            {/* Auth / Login */}
            {currentUser ? (
              <button
                onClick={logout}
                title={t.nav.logout}
                className="p-2 rounded-xl text-slate-500 hover:text-red-600 hover:bg-red-50 border border-slate-200 transition-colors"
              >
                <LogOut className="w-4 h-4" />
              </button>
            ) : (
              <button
                onClick={onOpenLogin}
                className="hidden sm:flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-300 hover:border-slate-400 text-slate-800 text-xs font-bold transition-all"
              >
                <User className="w-3.5 h-3.5" />
                <span>{t.nav.login}</span>
              </button>
            )}

            {/* Primary Booking CTA */}
            <button
              onClick={onOpenBooking}
              className="flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-xl bg-gradient-to-r from-brand-600 to-indigo-600 hover:from-brand-700 hover:to-indigo-700 text-white font-bold text-xs sm:text-sm shadow-md shadow-brand-500/25 hover:shadow-lg active:scale-95 transition-all"
            >
              <Sparkles className="w-3.5 h-3.5 text-coral-300 animate-pulse" />
              <span>{t.nav.bookLesson}</span>
            </button>

            {/* Mobile Menu Toggle Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-xl text-slate-600 hover:bg-slate-100 transition-colors"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-slate-200 px-4 pt-2 pb-6 space-y-2 animate-fadeIn">
          <button
            onClick={() => {
              setActiveTab('home');
              setMobileMenuOpen(false);
            }}
            className="w-full text-left py-2.5 px-3 rounded-xl font-bold text-sm text-slate-800 hover:bg-slate-50"
          >
            {t.nav.home}
          </button>
          <button
            onClick={() => {
              setActiveTab('library');
              setMobileMenuOpen(false);
            }}
            className="w-full text-left py-2.5 px-3 rounded-xl font-bold text-sm text-slate-800 hover:bg-slate-50 flex items-center gap-2"
          >
            <BookOpen className="w-4 h-4 text-brand-600" />
            <span>{t.nav.library}</span>
          </button>
          <button
            onClick={() => {
              setActiveTab('teacher');
              setMobileMenuOpen(false);
            }}
            className="w-full text-left py-2.5 px-3 rounded-xl font-bold text-sm text-slate-800 hover:bg-slate-50"
          >
            {t.nav.teachers}
          </button>
          <button
            onClick={() => {
              onOpenDiagnostic();
              setMobileMenuOpen(false);
            }}
            className="w-full text-left py-2.5 px-3 rounded-xl font-bold text-sm text-coral-600 hover:bg-coral-50 flex items-center gap-2"
          >
            <Compass className="w-4 h-4" />
            <span>{t.nav.diagnostic}</span>
          </button>
          
          <div className="pt-2 border-t border-slate-100 flex flex-col gap-2">
            {!currentUser ? (
              <button
                onClick={() => {
                  onOpenLogin();
                  setMobileMenuOpen(false);
                }}
                className="w-full py-2.5 rounded-xl border border-slate-200 text-slate-800 font-bold text-sm text-center"
              >
                {t.nav.login}
              </button>
            ) : (
              <button
                onClick={() => {
                  if (isAdmin) setActiveTab('admin');
                  else if (isTeacher) setActiveTab('teacher');
                  else setActiveTab('student');
                  setMobileMenuOpen(false);
                }}
                className="w-full py-2.5 rounded-xl bg-slate-900 text-white font-bold text-sm text-center"
              >
                {isAdmin ? 'Admin Dashboard' : isTeacher ? 'Carol’s Teacher Panel' : 'My Student Dashboard'}
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
