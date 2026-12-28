import React, { useState } from 'react';
import { Video, BookOpen, Download, CheckCircle2, Play, Sparkles, Filter, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useData } from '../context/DataContext';
import { Lesson } from '../types';

interface LibraryPageProps {
  onOpenBooking: () => void;
}

export const LibraryPage: React.FC<LibraryPageProps> = ({ onOpenBooking }) => {
  const { t, language: uiLang } = useLanguage();
  const { lessons } = useData();

  const [filterLang, setFilterLang] = useState<'All' | 'English' | 'Spanish'>('All');
  const [filterLevel, setFilterLevel] = useState<string>('All');
  const [activeLesson, setActiveLesson] = useState<Lesson | null>(null);

  const filteredLessons = lessons.filter((l) => {
    const matchLang = filterLang === 'All' || l.language === filterLang;
    const matchLevel = filterLevel === 'All' || l.level === filterLevel;
    return matchLang && matchLevel;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <span className="px-3.5 py-1 rounded-full bg-brand-50 border border-brand-200 text-brand-700 text-xs font-bold uppercase tracking-wider">
          {t.library.tagline}
        </span>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900">
          {t.library.title}
        </h1>
        <p className="text-sm sm:text-base text-slate-600">
          {t.library.desc}
        </p>
      </div>

      {/* Filter Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-2xl bg-white border border-slate-200/80 shadow-sm">
        
        {/* Language Pills */}
        <div className="flex items-center gap-2">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider mr-1 flex items-center gap-1">
            <Filter className="w-3.5 h-3.5" /> Filter:
          </span>
          <button
            onClick={() => setFilterLang('All')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
              filterLang === 'All' ? 'bg-brand-600 text-white shadow-sm' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            {t.library.filterAll}
          </button>
          <button
            onClick={() => setFilterLang('English')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
              filterLang === 'English' ? 'bg-brand-600 text-white shadow-sm' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            <span>🇬🇧</span>
            <span>{t.library.filterEnglish}</span>
          </button>
          <button
            onClick={() => setFilterLang('Spanish')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
              filterLang === 'Spanish' ? 'bg-brand-600 text-white shadow-sm' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            <span>🇪🇸</span>
            <span>{t.library.filterSpanish}</span>
          </button>
        </div>

        {/* Level Dropdown */}
        <div className="flex items-center gap-2">
          <select
            value={filterLevel}
            onChange={(e) => setFilterLevel(e.target.value)}
            className="px-3 py-1.5 rounded-xl border border-slate-200 bg-slate-50 text-xs font-bold text-slate-700 focus:outline-none focus:ring-2 focus:ring-brand-500"
          >
            <option value="All">{t.library.allLevels}</option>
            <option value="A1">Level A1 Beginner</option>
            <option value="A2">Level A2 Elementary</option>
            <option value="B1">Level B1 Intermediate</option>
            <option value="B2">Level B2 Upper Inter.</option>
            <option value="C1">Level C1 Advanced</option>
          </select>
        </div>
      </div>

      {/* Grid of Lessons */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredLessons.map((lesson) => {
          const title = uiLang === 'es' ? lesson.titleEs : lesson.title;
          const desc = uiLang === 'es' ? lesson.descriptionEs : lesson.description;
          const takeaways = uiLang === 'es' ? lesson.keyTakeawaysEs : lesson.keyTakeaways;

          return (
            <div
              key={lesson.id}
              className="rounded-3xl bg-white border border-slate-200/80 shadow-sm hover:shadow-lg transition-all overflow-hidden flex flex-col justify-between group"
            >
              <div>
                {/* Thumbnail & Video Trigger */}
                <div className="relative aspect-video bg-slate-900 overflow-hidden">
                  <img
                    src={lesson.thumbnail}
                    alt={title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 opacity-85"
                  />
                  <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                    <button
                      onClick={() => setActiveLesson(lesson)}
                      className="w-12 h-12 rounded-full bg-brand-600/90 text-white flex items-center justify-center shadow-lg hover:scale-110 active:scale-95 transition-all"
                    >
                      <Play className="w-5 h-5 fill-current ml-0.5" />
                    </button>
                  </div>

                  {/* Badges */}
                  <div className="absolute top-3 left-3 flex gap-2">
                    <span className="px-2.5 py-0.5 rounded-full bg-black/70 backdrop-blur-md text-white text-[11px] font-bold">
                      {lesson.language === 'English' ? '🇬🇧 EN' : '🇪🇸 ES'} • {lesson.level}
                    </span>
                  </div>

                  <span className="absolute bottom-3 right-3 px-2 py-0.5 rounded-md bg-black/70 text-white text-[10px] font-mono">
                    {lesson.duration}
                  </span>
                </div>

                {/* Content */}
                <div className="p-6 space-y-3">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-brand-600">
                    {uiLang === 'es' ? lesson.categoryEs : lesson.category}
                  </span>
                  
                  <h3 className="font-bold text-slate-900 text-base line-clamp-2">
                    {title}
                  </h3>

                  <details className="text-xs text-slate-600 rounded-xl bg-slate-50 px-3 py-2 border border-slate-100">
                    <summary className="cursor-pointer font-semibold text-slate-700 select-none">
                      {uiLang === 'es' ? 'Ver detalles de la clase' : 'Lesson details'}
                    </summary>
                    <p className="mt-2 leading-relaxed">{desc}</p>
                  </details>

                  {/* Takeaways */}
                  <div className="space-y-1.5 pt-2 border-t border-slate-100">
                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
                      {t.library.keyTakeaways}
                    </span>
                    {takeaways?.slice(0, 2).map((pt, idx) => (
                      <div key={idx} className="flex items-start gap-1.5 text-xs text-slate-700">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 flex-shrink-0 mt-0.5" />
                        <span className="line-clamp-1">{pt}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="p-6 pt-0 flex items-center justify-between gap-3 border-t border-slate-50 mt-4">
                <button
                  type="button"
                  onClick={() => setActiveLesson(lesson)}
                  className="flex-1 py-2.5 px-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold flex items-center justify-center gap-1.5 transition-colors"
                >
                  <Video className="w-3.5 h-3.5" />
                  <span>{t.library.watchLesson}</span>
                </button>

                {lesson.resourceName && (
                  <a
                    href={lesson.downloadableResourceUrl || '#'}
                    onClick={(e) => {
                      e.preventDefault();
                      alert(uiLang === 'es' ? `Descargando: ${lesson.resourceName}` : `Downloading resource: ${lesson.resourceName}`);
                    }}
                    title={t.library.downloadPdf}
                    className="p-2.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 transition-colors"
                  >
                    <Download className="w-4 h-4 text-brand-600" />
                  </a>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Video Modal Player */}
      {activeLesson && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fadeIn">
          <div className="relative w-full max-w-4xl bg-white rounded-3xl overflow-hidden shadow-2xl border border-slate-100">
            <div className="bg-slate-900 p-4 text-white flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full bg-brand-600 text-white text-xs font-bold">
                  {activeLesson.language} • {activeLesson.level}
                </span>
                <h3 className="font-bold text-sm truncate max-w-md">
                  {uiLang === 'es' ? activeLesson.titleEs : activeLesson.title}
                </h3>
              </div>
              <button
                onClick={() => setActiveLesson(null)}
                className="p-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Video embed */}
            <div className="relative aspect-video bg-black">
              <iframe
                src={`${activeLesson.videoUrl}?autoplay=1`}
                title={activeLesson.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full border-0"
              />
            </div>

            {/* Modal Bottom Details */}
            <div className="p-6 flex flex-col sm:flex-row items-center justify-between gap-4 bg-slate-50">
              <div className="text-xs text-slate-600">
                <span className="font-bold text-slate-900">Want live 1-on-1 feedback on this topic?</span> Practice with Carol Serra in a personalized session.
              </div>

              <button
                type="button"
                onClick={() => {
                  setActiveLesson(null);
                  onOpenBooking();
                }}
                className="px-5 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-bold text-xs flex items-center gap-2 shadow-md flex-shrink-0"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>{uiLang === 'es' ? 'Agendar Clase Práctica' : 'Book Practice Session'}</span>
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
