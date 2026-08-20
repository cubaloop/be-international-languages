import React from 'react';
import { Sparkles, ArrowRight, CheckCircle2, MessageCircle, Compass, GraduationCap, Globe, BookOpen, Star, ShieldCheck, Video, Clock, Award, Users, ChevronRight, Zap } from 'lucide-react';
import { FlagBanner3D } from '../components/3d/FlagBanner3D';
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

  return (
    <div className="space-y-20 sm:space-y-28">
      
      {/* ===================== HERO SECTION ===================== */}
      <section className="relative pt-6 sm:pt-10 overflow-hidden">
        
        {/* Ambient Gradient Glows */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[350px] bg-gradient-to-tr from-brand-400/20 via-indigo-500/20 to-coral-400/20 rounded-full blur-3xl pointer-events-none -z-10" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-6">
            
            {/* Top Pill Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-50 border border-brand-200/80 shadow-sm animate-pulse-subtle">
              <Sparkles className="w-4 h-4 text-coral-500" />
              <span className="text-xs font-extrabold uppercase tracking-wider text-brand-900">
                {t.hero.badge}
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-950 tracking-tight leading-[1.15]">
              {t.hero.titleStart}{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-600 via-brand-500 to-indigo-600">
                {t.hero.titleHighlight1}
              </span>{' '}
              {t.hero.titleAnd}{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-coral-500 via-coral-600 to-rose-600">
                {t.hero.titleHighlight2}
              </span>{' '}
              {t.hero.titleEnd}
            </h1>

            {/* Subtitle */}
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
              {t.hero.subtitle}
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={onOpenBooking}
                className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-gradient-to-r from-brand-600 via-brand-500 to-indigo-600 hover:from-brand-700 hover:to-indigo-700 text-white font-bold text-base shadow-xl shadow-brand-500/25 hover:shadow-2xl hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-2.5 group"
              >
                <Sparkles className="w-5 h-5 text-coral-300 group-hover:rotate-12 transition-transform" />
                <span>{t.hero.ctaPrimary}</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                type="button"
                onClick={onOpenDiagnostic}
                className="w-full sm:w-auto px-6 py-4 rounded-2xl bg-white hover:bg-slate-50 border-2 border-slate-200 hover:border-brand-500 text-slate-800 font-bold text-sm shadow-sm transition-all flex items-center justify-center gap-2"
              >
                <Compass className="w-4 h-4 text-coral-500" />
                <span>{t.hero.ctaSecondary}</span>
              </button>
            </div>

            {/* WhatsApp Quick Link */}
            <div className="pt-1 flex items-center justify-center gap-2 text-xs text-slate-500">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
              <span>Online from Dubai (UTC+4) •</span>
              <a
                href="https://wa.me/971564317976?text=Hello%20Carol!%20I%20want%20to%20know%20more%20about%20Be%20International%20Language%20School"
                target="_blank"
                rel="noopener noreferrer"
                className="text-emerald-700 hover:text-emerald-800 font-bold flex items-center gap-1 underline underline-offset-2"
              >
                <MessageCircle className="w-3.5 h-3.5 fill-current" />
                {t.hero.whatsappCta}
              </a>
            </div>
          </div>

          {/* ================= 3D INTERACTIVE FLAGS CANVAS ================= */}
          <div className="mt-10 lg:mt-14 max-w-5xl mx-auto rounded-3xl p-2 bg-gradient-to-b from-white/90 to-slate-100/70 border border-slate-200/90 shadow-2xl backdrop-blur-xl relative group">
            <div className="rounded-2xl overflow-hidden bg-slate-950 shadow-inner relative">
              <FlagBanner3D className="h-[360px] sm:h-[420px]" />
              
              {/* Overlay Badges */}
              <div className="absolute top-4 left-4 flex flex-wrap gap-2 pointer-events-none">
                <span className="px-3 py-1 rounded-full bg-black/60 backdrop-blur-md text-white border border-white/20 text-[11px] font-bold flex items-center gap-1.5">
                  🇬🇧 🇺🇸 English (ESL & Business)
                </span>
                <span className="px-3 py-1 rounded-full bg-black/60 backdrop-blur-md text-white border border-white/20 text-[11px] font-bold flex items-center gap-1.5">
                  🇪🇸 🇲🇽 🇨🇴 Español (ELE & Immersion)
                </span>
              </div>

              <div className="absolute top-4 right-4 hidden sm:flex pointer-events-none">
                <span className="px-3 py-1 rounded-full bg-emerald-500/90 backdrop-blur-md text-white text-[11px] font-extrabold flex items-center gap-1.5 shadow-lg">
                  🇦🇪 Dubai Base (GST / UTC+4)
                </span>
              </div>
            </div>
          </div>

          {/* Stats Ribbon */}
          <div className="max-w-4xl mx-auto mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-5 rounded-2xl bg-white border border-slate-200/80 shadow-sm flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center flex-shrink-0 font-display font-extrabold text-xl">
                80%
              </div>
              <div>
                <div className="font-bold text-slate-900 text-sm">Active Speaking Time</div>
                <div className="text-xs text-slate-500">You talk from minute 1</div>
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-white border border-slate-200/80 shadow-sm flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-coral-50 text-coral-600 flex items-center justify-center flex-shrink-0 font-display font-extrabold text-xl">
                C1
              </div>
              <div>
                <div className="font-bold text-slate-900 text-sm">Dual Fluency Mastery</div>
                <div className="text-xs text-slate-500">C1 English & Native Spanish</div>
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-white border border-slate-200/80 shadow-sm flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center flex-shrink-0 font-display font-extrabold text-xl">
                50m
              </div>
              <div>
                <div className="font-bold text-slate-900 text-sm">Trial Diagnostic Session</div>
                <div className="text-xs text-slate-500">With 12-week roadmap</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===================== TEACHER SPOTLIGHT: CAROL SERRA ===================== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-gradient-to-br from-slate-900 via-brand-950 to-indigo-950 text-white p-8 sm:p-12 lg:p-16 relative overflow-hidden shadow-2xl">
          
          {/* Subtle 3D background shapes */}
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

      {/* ===================== FEATURES SECTION ===================== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-14">
          <span className="text-xs font-bold uppercase tracking-wider text-brand-600">
            {t.features.tagline}
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900">
            {t.features.title}
          </h2>
          <p className="text-sm text-slate-600">
            {t.features.desc}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          
          <div className="p-6 rounded-3xl bg-white border border-slate-200/80 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-brand-50 text-brand-600 flex items-center justify-center">
              <GraduationCap className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-slate-900 text-base">{t.features.card1Title}</h3>
            <p className="text-xs text-slate-600 leading-relaxed">{t.features.card1Desc}</p>
          </div>

          <div className="p-6 rounded-3xl bg-white border border-slate-200/80 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
              <Globe className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-slate-900 text-base">{t.features.card2Title}</h3>
            <p className="text-xs text-slate-600 leading-relaxed">{t.features.card2Desc}</p>
          </div>

          <div className="p-6 rounded-3xl bg-white border border-slate-200/80 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center">
              <Zap className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-slate-900 text-base">{t.features.card3Title}</h3>
            <p className="text-xs text-slate-600 leading-relaxed">{t.features.card3Desc}</p>
          </div>

          <div className="p-6 rounded-3xl bg-white border border-slate-200/80 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-coral-50 text-coral-600 flex items-center justify-center">
              <Award className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-slate-900 text-base">{t.features.card4Title}</h3>
            <p className="text-xs text-slate-600 leading-relaxed">{t.features.card4Desc}</p>
          </div>

        </div>
      </section>

      {/* ===================== DIAGNOSTIC TEST BANNER ===================== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-r from-brand-600 via-indigo-600 to-slate-900 text-white flex flex-col md:flex-row items-center justify-between gap-8 shadow-xl">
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
            <span className="text-xs font-bold uppercase tracking-wider text-brand-600">
              {t.library.tagline}
            </span>
            <h2 className="font-display text-3xl font-extrabold text-slate-900 mt-1">
              {t.library.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigateTab('library')}
            className="text-brand-600 hover:text-brand-700 font-bold text-sm flex items-center gap-1"
          >
            <span>{uiLang === 'es' ? 'Ver toda la biblioteca' : 'Explore all masterclasses'}</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Card 1 */}
          <div className="p-6 rounded-3xl bg-white border border-slate-200/80 shadow-sm hover:shadow-md transition-all space-y-4">
            <div className="relative aspect-video rounded-2xl overflow-hidden bg-slate-900">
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
              <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-black/60 text-white text-[11px] font-bold">
                🇬🇧 English • B2
              </span>
            </div>
            <div>
              <h3 className="font-bold text-slate-900 text-base">
                {uiLang === 'es' ? 'Dominando la Técnica STAR para Entrevistas de Trabajo' : 'Mastering the STAR Technique for English Job Interviews'}
              </h3>
              <p className="text-xs text-slate-500 mt-1">22 min • Includes Downloadable PDF Worksheet</p>
            </div>
          </div>

          {/* Card 2 */}
          <div className="p-6 rounded-3xl bg-white border border-slate-200/80 shadow-sm hover:shadow-md transition-all space-y-4">
            <div className="relative aspect-video rounded-2xl overflow-hidden bg-slate-900">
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
              <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-black/60 text-white text-[11px] font-bold">
                🇪🇸 Spanish • B1
              </span>
            </div>
            <div>
              <h3 className="font-bold text-slate-900 text-base">
                {uiLang === 'es' ? 'Español Conversacional: El Secreto de los Pasados' : 'Conversational Spanish: Essential Past Tenses'}
              </h3>
              <p className="text-xs text-slate-500 mt-1">18 min • Visual storytelling method by Carol</p>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};
