import React, { useState } from 'react';
import { Sparkles, ArrowRight, CheckCircle2, MessageCircle, Compass, GraduationCap, Globe, BookOpen, Star, ShieldCheck, Video, Clock, Award, Users, ChevronRight, Zap, Play, Volume2, Mic, Check } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';

interface HomePageProps {
  onOpenBooking: () => void;
  onOpenDiagnostic: () => void;
  onNavigateTab: (tab: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  onOpenBooking,
  onOpenDiagnostic,
  onNavigateTab
}) => {
  const { t, language: uiLang } = useLanguage();
  const { teacherProfile } = useAuth();
  const [heroTab, setHeroTab] = useState<'English' | 'Spanish'>('English');

  return (
    <div className="space-y-20 sm:space-y-28 transition-colors duration-200">
      
      {/* ===================== HERO SECTION ===================== */}
      <section className="relative pt-8 sm:pt-14 overflow-hidden">
        
        {/* Ambient Glows */}
        <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[700px] h-[380px] bg-gradient-to-tr from-brand-400/15 via-indigo-500/15 to-coral-400/15 dark:from-brand-600/10 dark:via-indigo-600/10 dark:to-coral-600/10 rounded-full blur-3xl pointer-events-none -z-10" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-6">
            
            {/* Top Pill Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-50 dark:bg-brand-950/60 border border-brand-200/80 dark:border-brand-800 shadow-sm animate-pulse-subtle">
              <Sparkles className="w-4 h-4 text-coral-500" />
              <span className="text-xs font-extrabold uppercase tracking-wider text-brand-900 dark:text-brand-300">
                {t.hero.badge}
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-950 dark:text-white tracking-tight leading-[1.15]">
              {t.hero.titleStart}{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-600 via-brand-500 to-indigo-600 dark:from-brand-400 dark:via-brand-300 dark:to-indigo-400">
                {t.hero.titleHighlight1}
              </span>{' '}
              {t.hero.titleAnd}{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-coral-500 via-coral-600 to-rose-600 dark:from-coral-400 dark:to-rose-400">
                {t.hero.titleHighlight2}
              </span>{' '}
              {t.hero.titleEnd}
            </h1>

            {/* Subtitle */}
            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed font-normal">
              {t.hero.subtitle}
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={onOpenBooking}
                className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-gradient-to-r from-brand-600 via-brand-500 to-indigo-600 hover:from-brand-700 hover:to-indigo-700 text-white font-bold text-base shadow-3d hover:shadow-3d-hover hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-2.5 group"
              >
                <Sparkles className="w-5 h-5 text-coral-300 group-hover:rotate-12 transition-transform" />
                <span>{t.hero.ctaPrimary}</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                type="button"
                onClick={onOpenDiagnostic}
                className="w-full sm:w-auto px-6 py-4 rounded-2xl bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 border-2 border-slate-200 dark:border-slate-700 hover:border-brand-500 text-slate-800 dark:text-slate-100 font-bold text-sm shadow-card-light dark:shadow-none hover:shadow-card-light-hover transition-all flex items-center justify-center gap-2"
              >
                <Compass className="w-4 h-4 text-coral-500" />
                <span>{t.hero.ctaSecondary}</span>
              </button>
            </div>

            {/* WhatsApp Quick Link (Icon-Only Standard) */}
            <div className="pt-1 flex items-center justify-center gap-3 text-xs text-slate-500 dark:text-slate-400">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
              <span>Dubai & Abu Dhabi (UTC+4)</span>
              <a
                href="https://wa.me/971564317976"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#25D366] hover:bg-[#1fb858] text-white shadow-sm transition-transform hover:scale-105"
              >
                <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
                  <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.46 0 .09 5.37.09 11.97c0 2.11.55 4.17 1.6 5.99L0 24l6.22-1.63a11.9 11.9 0 0 0 5.83 1.49h.01c6.6 0 11.97-5.37 11.97-11.97 0-3.2-1.25-6.2-3.51-8.41ZM12.06 21.8h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.69.97.98-3.6-.23-.37a9.85 9.85 0 0 1-1.51-5.24c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.13 1.03 6.99 2.9a9.83 9.83 0 0 1 2.9 7c0 5.45-4.44 9.82-9.94 9.82Zm5.43-7.4c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35Z" />
                </svg>
              </a>
            </div>
          </div>

          {/* ================= MODERN BEHANCE-INSPIRED HERO CARD ================= */}
          <div className="mt-12 lg:mt-16 max-w-5xl mx-auto">
            <div className="relative rounded-3xl p-6 sm:p-8 bg-white dark:bg-slate-800/90 border border-slate-200/90 dark:border-slate-700 shadow-3d hover:shadow-3d-hover transition-all duration-300">
              
              {/* Top Selector Bar */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pb-6 border-b border-slate-100 dark:border-slate-700">
                <div className="flex items-center gap-2 bg-slate-100 dark:bg-slate-900 p-1.5 rounded-2xl">
                  <button
                    type="button"
                    onClick={() => setHeroTab('English')}
                    className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
                      heroTab === 'English'
                        ? 'bg-brand-600 text-white shadow-md'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    <span>🇬🇧</span>
                    <span>English Track (ESL & Business)</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setHeroTab('Spanish')}
                    className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
                      heroTab === 'Spanish'
                        ? 'bg-brand-600 text-white shadow-md'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    <span>🇪🇸</span>
                    <span>Spanish Track (ELE & Immersion)</span>
                  </button>
                </div>

                <div className="flex items-center gap-2 text-xs font-bold text-slate-500 dark:text-slate-400">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
                  <span>1-on-1 Personalized Coaching</span>
                </div>
              </div>

              {/* Main Interactive Preview Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-6 items-center">
                
                {/* Left: Simulation & Audio Wave Card */}
                <div className="lg:col-span-7 space-y-4">
                  <div className="p-5 rounded-2xl bg-gradient-to-br from-brand-50 via-white to-indigo-50/40 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 border border-brand-100 dark:border-slate-700 shadow-card-light space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="px-3 py-1 rounded-full bg-brand-100 dark:bg-brand-900/60 text-brand-800 dark:text-brand-300 text-[11px] font-extrabold uppercase">
                        {heroTab === 'English' ? 'Live Scenario: Executive Negotiation' : 'Simulación: Entrevista Laboral en Español'}
                      </span>
                      <span className="text-xs font-bold text-brand-600 dark:text-brand-400 flex items-center gap-1">
                        <Volume2 className="w-4 h-4" /> 80% Speaking
                      </span>
                    </div>

                    <div className="p-4 rounded-xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 shadow-sm space-y-2">
                      <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                        {heroTab === 'English'
                          ? '“Could you walk me through a complex project where you led cross-functional teams under tight deadlines?”'
                          : '“¿Podrías explicarme una situación donde tuviste que negociar con clientes internacionales bajo presión?”'}
                      </p>
                      
                      {/* Audio waveform visualization */}
                      <div className="flex items-center gap-1 pt-2">
                        {[40, 65, 30, 85, 95, 50, 70, 90, 45, 60, 80, 100, 75, 55, 90, 40, 70, 85, 50, 30, 60, 90, 45].map((h, i) => (
                          <span
                            key={i}
                            className="w-1 bg-brand-500 rounded-full animate-pulse"
                            style={{ height: `${h * 0.28}px`, animationDelay: `${i * 0.08}s` }}
                          />
                        ))}
                        <span className="text-[11px] font-mono text-slate-400 ml-2">01:45</span>
                      </div>
                    </div>

                    {/* Notion & AI Drill preview chip */}
                    <div className="flex items-center justify-between text-xs text-slate-600 dark:text-slate-400 pt-1">
                      <span className="flex items-center gap-1.5">
                        <Check className="w-4 h-4 text-emerald-500 font-bold" />
                        Interactive STAR feedback generated
                      </span>
                      <span className="font-bold text-brand-600 dark:text-brand-400 cursor-pointer hover:underline" onClick={onOpenBooking}>
                        Try in Trial Lesson →
                      </span>
                    </div>
                  </div>
                </div>

                {/* Right: Teacher Quick Snapshot */}
                <div className="lg:col-span-5 space-y-3">
                  <div className="p-5 rounded-2xl bg-slate-900 text-white shadow-card-light space-y-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={teacherProfile.avatar}
                        alt="Carol Serra"
                        className="w-14 h-14 rounded-2xl object-cover border-2 border-brand-400"
                      />
                      <div>
                        <div className="font-bold text-base text-white">Carol Serra</div>
                        <div className="text-xs text-brand-300">Lead Pedagogist & Language Coach</div>
                        <div className="text-[11px] text-amber-400 font-bold flex items-center gap-1 mt-0.5">
                          <Star className="w-3.5 h-3.5 fill-current" /> 5.0 (Dubai & Abu Dhabi)
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2 text-center text-xs">
                      <div className="p-2.5 rounded-xl bg-slate-800/80 border border-slate-700">
                        <div className="text-slate-400 text-[10px] uppercase font-bold">First Session</div>
                        <div className="text-emerald-400 font-extrabold text-sm">$0 Free Trial</div>
                      </div>
                      <div className="p-2.5 rounded-xl bg-slate-800/80 border border-slate-700">
                        <div className="text-slate-400 text-[10px] uppercase font-bold">Level Roadmap</div>
                        <div className="text-brand-300 font-extrabold text-sm">12 Weeks</div>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={onOpenBooking}
                      className="w-full py-3 rounded-xl bg-coral-500 hover:bg-coral-600 text-white font-bold text-xs shadow-lg shadow-coral-500/25 transition-all flex items-center justify-center gap-1.5"
                    >
                      <Sparkles className="w-4 h-4" />
                      <span>{uiLang === 'es' ? 'Agendar Diagnóstico Gratuito' : 'Book Free Diagnostic'}</span>
                    </button>
                  </div>
                </div>

              </div>

            </div>
          </div>

          {/* Stats Ribbon (3D shadow cards) */}
          <div className="max-w-4xl mx-auto mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-5 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 shadow-card-light dark:shadow-none hover:shadow-card-light-hover hover:-translate-y-1 transition-all duration-300 flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-brand-50 dark:bg-brand-950 text-brand-600 dark:text-brand-400 flex items-center justify-center flex-shrink-0 font-display font-extrabold text-xl shadow-inner">
                80%
              </div>
              <div>
                <div className="font-bold text-slate-900 dark:text-white text-sm">Active Speaking Time</div>
                <div className="text-xs text-slate-500 dark:text-slate-400">You talk from minute 1</div>
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 shadow-card-light dark:shadow-none hover:shadow-card-light-hover hover:-translate-y-1 transition-all duration-300 flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-coral-50 dark:bg-coral-950 text-coral-600 dark:text-coral-400 flex items-center justify-center flex-shrink-0 font-display font-extrabold text-xl shadow-inner">
                C1
              </div>
              <div>
                <div className="font-bold text-slate-900 dark:text-white text-sm">Dual Fluency Mastery</div>
                <div className="text-xs text-slate-500 dark:text-slate-400">C1 English & Native Spanish</div>
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 shadow-card-light dark:shadow-none hover:shadow-card-light-hover hover:-translate-y-1 transition-all duration-300 flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-emerald-50 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 flex items-center justify-center flex-shrink-0 font-display font-extrabold text-xl shadow-inner">
                50m
              </div>
              <div>
                <div className="font-bold text-slate-900 dark:text-white text-sm">Trial Diagnostic Session</div>
                <div className="text-xs text-slate-500 dark:text-slate-400">With 12-week roadmap</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===================== TEACHER SPOTLIGHT: CAROL SERRA ===================== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-gradient-to-br from-slate-900 via-brand-950 to-indigo-950 text-white p-8 sm:p-12 lg:p-16 relative overflow-hidden shadow-3d hover:shadow-3d-hover transition-all duration-300">
          
          <div className="absolute -right-20 -bottom-20 w-96 h-96 bg-brand-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            
            {/* Left Col: High-Res Real Photo */}
            <div className="lg:col-span-5 flex flex-col items-center">
              <div className="relative w-full max-w-sm aspect-[3/4] rounded-3xl overflow-hidden border-4 border-white/20 shadow-2xl group">
                <img
                  src={teacherProfile.avatar}
                  alt="Carol Serra - Lead Teacher"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                />
                
                {/* Floating Rating Pill */}
                <div className="absolute bottom-4 left-4 right-4 p-3.5 rounded-2xl bg-slate-900/90 backdrop-blur-md border border-white/20 shadow-lg flex items-center justify-between text-xs">
                  <div>
                    <div className="font-bold text-white flex items-center gap-1">
                      <Star className="w-4 h-4 text-amber-400 fill-current" />
                      <span>5.0 (Top Rated Tutor)</span>
                    </div>
                    <div className="text-[11px] text-slate-300">Dubai & Abu Dhabi Certified</div>
                  </div>
                  <div className="px-2.5 py-1 rounded-full bg-brand-500 text-white font-extrabold text-[10px] uppercase">
                    B.Ed & TESOL
                  </div>
                </div>
              </div>
            </div>

            {/* Right Col: Teacher Bio & Credentials */}
            <div className="lg:col-span-7 space-y-6">
              
              <div className="space-y-2">
                <span className="px-3.5 py-1 rounded-full bg-brand-500/20 border border-brand-400/40 text-brand-300 text-xs font-bold uppercase tracking-wider">
                  {t.teacher.tagline}
                </span>
                <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white">
                  Carol Serra
                </h2>
                <p className="text-brand-300 text-sm font-semibold">
                  {t.teacher.badge} • {t.teacher.experience}
                </p>
              </div>

              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                {t.teacher.bioLong}
              </p>

              {/* Verified Credentials List */}
              <div className="space-y-2.5 pt-2">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                  {t.teacher.credentialsTitle}
                </h4>
                <div className="space-y-2 text-xs sm:text-sm text-slate-200">
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                    <span>{t.teacher.cred1}</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                    <span>{t.teacher.cred2}</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                    <span>{t.teacher.cred3}</span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-center gap-3 pt-4">
                <button
                  type="button"
                  onClick={onOpenBooking}
                  className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-coral-500 hover:bg-coral-600 text-white font-bold text-sm shadow-lg shadow-coral-500/25 transition-all flex items-center justify-center gap-2"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>{t.teacher.bookWithCarol}</span>
                </button>

                <a
                  href="https://wa.me/971564317976?text=Hello%20Carol!%20I%20saw%20your%20profile%20at%20Be%20International%20and%20would%20like%20to%20book%20a%20lesson"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold text-sm transition-all flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-4 h-4 fill-current text-emerald-400" />
                  <span>{t.teacher.chatWhatsApp}</span>
                </a>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ===================== FEATURES SECTION (3D Shadow Cards) ===================== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-14">
          <span className="text-xs font-bold uppercase tracking-wider text-brand-600 dark:text-brand-400">
            {t.features.tagline}
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
            {t.features.title}
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            {t.features.desc}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          
          <div className="p-6 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 shadow-card-light dark:shadow-none hover:shadow-card-light-hover hover:-translate-y-2 transition-all duration-300 space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-brand-50 dark:bg-brand-950 text-brand-600 dark:text-brand-400 flex items-center justify-center shadow-inner">
              <GraduationCap className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-slate-900 dark:text-white text-base">{t.features.card1Title}</h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">{t.features.card1Desc}</p>
          </div>

          <div className="p-6 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 shadow-card-light dark:shadow-none hover:shadow-card-light-hover hover:-translate-y-2 transition-all duration-300 space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 flex items-center justify-center shadow-inner">
              <Globe className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-slate-900 dark:text-white text-base">{t.features.card2Title}</h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">{t.features.card2Desc}</p>
          </div>

          <div className="p-6 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 shadow-card-light dark:shadow-none hover:shadow-card-light-hover hover:-translate-y-2 transition-all duration-300 space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-amber-50 dark:bg-amber-950 text-amber-600 dark:text-amber-400 flex items-center justify-center shadow-inner">
              <Zap className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-slate-900 dark:text-white text-base">{t.features.card3Title}</h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">{t.features.card3Desc}</p>
          </div>

          <div className="p-6 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 shadow-card-light dark:shadow-none hover:shadow-card-light-hover hover:-translate-y-2 transition-all duration-300 space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-coral-50 dark:bg-coral-950 text-coral-600 dark:text-coral-400 flex items-center justify-center shadow-inner">
              <Award className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-slate-900 dark:text-white text-base">{t.features.card4Title}</h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">{t.features.card4Desc}</p>
          </div>

        </div>
      </section>

      {/* ===================== DIAGNOSTIC TEST BANNER ===================== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-r from-brand-600 via-indigo-600 to-slate-900 text-white flex flex-col md:flex-row items-center justify-between gap-8 shadow-3d hover:shadow-3d-hover transition-all duration-300">
          <div className="space-y-3 max-w-xl">
            <span className="px-3 py-1 rounded-full bg-white/20 text-xs font-bold uppercase tracking-wider">
              {t.diagnostic.tagline}
            </span>
            <h3 className="font-display text-2xl sm:text-3xl font-extrabold">
              {t.diagnostic.title}
            </h3>
            <p className="text-sm text-brand-100 leading-relaxed">
              {t.diagnostic.desc}
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenDiagnostic}
            className="px-8 py-4 rounded-2xl bg-white hover:bg-slate-100 text-brand-900 font-extrabold text-sm shadow-xl hover:scale-105 active:scale-95 transition-all flex items-center gap-2.5 flex-shrink-0"
          >
            <Compass className="w-5 h-5 text-coral-500" />
            <span>{uiLang === 'es' ? 'Comenzar Evaluación Gratis' : 'Start Free Placement Test'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>

      {/* ===================== VIDEO LIBRARY PREVIEW ===================== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 mb-8">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-brand-600 dark:text-brand-400">
              {t.library.tagline}
            </span>
            <h2 className="font-display text-3xl font-extrabold text-slate-900 dark:text-white mt-1">
              {t.library.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigateTab('library')}
            className="text-brand-600 dark:text-brand-400 hover:underline font-bold text-sm flex items-center gap-1"
          >
            <span>{uiLang === 'es' ? 'Ver toda la biblioteca' : 'Explore all masterclasses'}</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Card 1 */}
          <div className="p-6 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 shadow-card-light dark:shadow-none hover:shadow-card-light-hover hover:-translate-y-1.5 transition-all duration-300 space-y-4">
            <div className="relative aspect-video rounded-2xl overflow-hidden bg-slate-900 shadow-inner">
              <img
                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80"
                alt="STAR method lesson"
                className="w-full h-full object-cover opacity-80"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <button
                  onClick={() => onNavigateTab('library')}
                  className="w-12 h-12 rounded-full bg-brand-600 text-white flex items-center justify-center shadow-lg hover:scale-110 transition-transform"
                >
                  <Video className="w-6 h-6" />
                </button>
              </div>
              <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-black/70 backdrop-blur-md text-white text-[11px] font-bold">
                🇬🇧 English • B2
              </span>
            </div>
            <div>
              <h3 className="font-bold text-slate-900 dark:text-white text-base">
                {uiLang === 'es' ? 'Dominando la Técnica STAR para Entrevistas de Trabajo' : 'Mastering the STAR Technique for English Job Interviews'}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">22 min • Includes Downloadable PDF Worksheet</p>
            </div>
          </div>

          {/* Card 2 */}
          <div className="p-6 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 shadow-card-light dark:shadow-none hover:shadow-card-light-hover hover:-translate-y-1.5 transition-all duration-300 space-y-4">
            <div className="relative aspect-video rounded-2xl overflow-hidden bg-slate-900 shadow-inner">
              <img
                src="https://images.unsplash.com/photo-1543269865-cbf427effbad?auto=format&fit=crop&w=800&q=80"
                alt="Spanish past tenses"
                className="w-full h-full object-cover opacity-80"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <button
                  onClick={() => onNavigateTab('library')}
                  className="w-12 h-12 rounded-full bg-brand-600 text-white flex items-center justify-center shadow-lg hover:scale-110 transition-transform"
                >
                  <Video className="w-6 h-6" />
                </button>
              </div>
              <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-black/70 backdrop-blur-md text-white text-[11px] font-bold">
                🇪🇸 Spanish • B1
              </span>
            </div>
            <div>
              <h3 className="font-bold text-slate-900 dark:text-white text-base">
                {uiLang === 'es' ? 'Español Conversacional: El Secreto de los Pasados' : 'Conversational Spanish: Essential Past Tenses'}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">18 min • Visual storytelling method by Carol</p>
            </div>
          </div>
        </div>
      </section>

      {/* ===================== LOLO ESPAÑOL ARCADE SHOWCASE ===================== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-gradient-to-r from-[#168A5C] via-[#1AA6A0] to-[#0E5948] text-white p-6 sm:p-10 shadow-2xl flex flex-col md:flex-row items-center gap-6 md:gap-10">
          <div className="w-32 h-32 sm:w-40 sm:h-40 rounded-full bg-[#FFFDF8] p-1.5 border-4 border-white/40 shadow-xl shrink-0">
            <img
              src="./assets/images/lolo_welcome.jpg"
              alt="Lolo Mascot"
              className="w-full h-full object-contain rounded-full"
            />
          </div>
          <div className="flex-1 text-center md:text-left space-y-3">
            <span className="inline-block px-3 py-1 rounded-full bg-white/20 text-[11px] font-extrabold uppercase tracking-wider">
              {uiLang === 'es' ? 'Nuevo · Juegos Interactivos ELE' : 'New · Interactive Spanish Games'}
            </span>
            <h2 className="font-display text-2xl sm:text-4xl font-extrabold">
              {uiLang === 'es' ? '¡Aprende español jugando con Lolo!' : 'Play & Learn Spanish with Lolo!'}
            </h2>
            <p className="text-sm sm:text-base text-white/90 max-w-2xl">
              {uiLang === 'es'
                ? 'Ruleta mágica (Wordwall), Quiz rápido con cofres (Kahoot!/Blooket), Flashcards con voz (Quizlet) y Mapa Cultural (Genially) para niños, adultos y preparación DELE.'
                : 'Spin wheels (Wordwall), gold-quest quizzes (Kahoot!/Blooket), voice flashcards (Quizlet) & cultural escape maps (Genially) for kids, adults & DELE prep.'}
            </p>
            <div className="pt-2">
              <a
                href="https://cubaloop.github.io/lolo-espanol-arcade/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#FFFDF8] text-[#14201B] font-extrabold text-sm shadow-lg hover:scale-105 transition-transform"
              >
                <span>🎮 {uiLang === 'es' ? 'Abrir Lolo Español Arcade' : 'Open Lolo Español Arcade'}</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};
