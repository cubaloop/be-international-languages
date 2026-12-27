import React, { useState } from 'react';
import { Globe, User, LogOut, Sparkles, Menu, X, Shield, GraduationCap, BookOpen, Compass, Sun, Moon, Gamepad2, ExternalLink } from 'lucide-react';
import { Logo } from '../common/Logo';
import { WhatsAppButton } from '../common/WhatsAppButton';
import { useLanguage } from '../../context/LanguageContext';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';

const LOLO_ARCADE_URL = 'https://cubaloop.github.io/lolo-espanol-arcade/';

interface NavbarProps {
  onOpenBooking: () => void;
  onOpenDiagnostic: () => void;
  onOpenLogin: () => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

/**
 * Minimalist Universal Header:
 * Exclusively 1) Brand Logo, 2) Icon-Only WhatsApp Button, 3) Hamburger Menu ☰.
 * All links, language/theme switchers, booking CTA & admin login reside inside the drawer.
 */
export const Navbar: React.FC<NavbarProps> = ({
  onOpenBooking,
  onOpenDiagnostic,
  onOpenLogin,
  activeTab,
  setActiveTab
}) => {
  const { t, language, toggleLanguage } = useLanguage();
  const { currentUser, logout, isAdmin, isTeacher } = useAuth();
  const { isDark, toggleTheme } = useTheme();
  const [drawerOpen, setDrawerOpen] = useState(false);

  const navigate = (tab: string) => {
    setActiveTab(tab);
    setDrawerOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border-b border-slate-200/80 dark:border-slate-800 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <button
            type="button"
            onClick={() => navigate('home')}
            className="focus:outline-none text-left"
          >
            <Logo isDark={isDark} />
          </button>

          <div className="flex items-center gap-3">
            <WhatsAppButton phoneNumber="971564317976" floating={false} />
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open menu"
              className="w-11 h-11 rounded-full border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-100 flex items-center justify-center hover:border-brand-500 transition-colors"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Universal Slide-Over Drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div className="fixed inset-0 bg-black/45 backdrop-blur-sm" onClick={() => setDrawerOpen(false)} />
          <aside className="relative w-80 max-w-[88vw] h-full bg-white dark:bg-slate-900 border-l border-slate-200 dark:border-slate-800 p-5 flex flex-col justify-between overflow-y-auto shadow-2xl">
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <Logo isDark={isDark} />
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  aria-label="Close menu"
                  className="w-9 h-9 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-1.5">
                <button
                  onClick={() => navigate('home')}
                  className={`w-full text-left py-2.5 px-3 rounded-xl font-bold text-sm transition-colors ${activeTab === 'home' ? 'bg-brand-600 text-white' : 'text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'}`}
                >
                  {t.nav.home}
                </button>
                <button
                  onClick={() => navigate('library')}
                  className={`w-full text-left py-2.5 px-3 rounded-xl font-bold text-sm flex items-center gap-2 transition-colors ${activeTab === 'library' ? 'bg-brand-600 text-white' : 'text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'}`}
                >
                  <BookOpen className="w-4 h-4" />
                  <span>{t.nav.library}</span>
                </button>
                <button
                  onClick={() => navigate('teacher')}
                  className={`w-full text-left py-2.5 px-3 rounded-xl font-bold text-sm transition-colors ${activeTab === 'teacher' ? 'bg-brand-600 text-white' : 'text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'}`}
                >
                  {t.nav.teachers}
                </button>
                <button
                  onClick={() => { onOpenDiagnostic(); setDrawerOpen(false); }}
                  className="w-full text-left py-2.5 px-3 rounded-xl font-bold text-sm text-coral-600 hover:bg-coral-50 dark:hover:bg-coral-950/30 flex items-center gap-2"
                >
                  <Compass className="w-4 h-4" />
                  <span>{t.nav.diagnostic}</span>
                </button>
                <a
                  href={LOLO_ARCADE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full text-left py-2.5 px-3 rounded-xl font-bold text-sm text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/40 hover:bg-emerald-100 flex items-center justify-between"
                >
                  <span className="flex items-center gap-2">
                    <Gamepad2 className="w-4 h-4" />
                    {language === 'es' ? 'Juegos Lolo Español' : 'Lolo Spanish Games'}
                  </span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

              {/* Theme & Language Controls */}
              <div className="grid grid-cols-2 gap-2 pt-3 border-t border-slate-100 dark:border-slate-800">
                <button
                  onClick={toggleTheme}
                  className="flex items-center justify-center gap-2 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-bold"
                >
                  {isDark ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
                  <span>{isDark ? 'Light' : 'Dark'}</span>
                </button>
                <button
                  onClick={toggleLanguage}
                  className="flex items-center justify-center gap-2 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-bold"
                >
                  <Globe className="w-4 h-4 text-brand-600" />
                  <span>{language === 'es' ? 'ES | EN' : 'EN | ES'}</span>
                </button>
              </div>
            </div>

            <div className="space-y-2.5 pt-4 border-t border-slate-100 dark:border-slate-800">
              <button
                onClick={() => { onOpenBooking(); setDrawerOpen(false); }}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-brand-600 to-indigo-600 text-white font-bold text-sm flex items-center justify-center gap-2 shadow-md"
              >
                <Sparkles className="w-4 h-4" />
                <span>{t.nav.bookLesson}</span>
              </button>

              {!currentUser ? (
                <button
                  onClick={() => { onOpenLogin(); setDrawerOpen(false); }}
                  className="w-full py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 font-bold text-xs flex items-center justify-center gap-1.5"
                >
                  <User className="w-3.5 h-3.5" />
                  <span>{t.nav.login}</span>
                </button>
              ) : (
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => navigate(isAdmin ? 'admin' : isTeacher ? 'teacher' : 'student')}
                    className="flex-1 py-2.5 rounded-xl bg-slate-900 dark:bg-brand-600 text-white font-bold text-xs flex items-center justify-center gap-1.5"
                  >
                    {isAdmin ? <Shield className="w-3.5 h-3.5" /> : <GraduationCap className="w-3.5 h-3.5" />}
                    <span>{isAdmin ? 'Admin' : isTeacher ? 'Carol Panel' : t.nav.dashboard}</span>
                  </button>
                  <button
                    onClick={() => { logout(); setDrawerOpen(false); }}
                    aria-label="Logout"
                    className="p-2.5 rounded-xl border border-red-200 text-red-600"
                  >
                    <LogOut className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
          </aside>
        </div>
      )}
    </header>
  );
};
