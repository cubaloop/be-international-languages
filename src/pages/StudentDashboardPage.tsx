import React from 'react';
import { Calendar, Video, Clock, Compass, BookOpen, MessageCircle, Sparkles, CheckCircle2, User } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';

interface StudentDashboardPageProps {
  onOpenBooking: () => void;
  onOpenDiagnostic: () => void;
  onNavigateTab: (tab: string) => void;
}

export const StudentDashboardPage: React.FC<StudentDashboardPageProps> = ({
  onOpenBooking,
  onOpenDiagnostic,
  onNavigateTab
}) => {
  const { t, language: uiLang } = useLanguage();
  const { currentUser } = useAuth();
  const { bookings, diagnosticResults } = useData();

  // Filter bookings for this student (or show all if guest/test mode)
  const studentBookings = bookings.filter((b) =>
    currentUser ? b.studentEmail === currentUser.email || b.studentName === currentUser.name : true
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      
      {/* Student Welcome Header */}
      <div className="p-6 md:p-8 rounded-3xl bg-gradient-to-r from-brand-900 via-indigo-900 to-slate-900 text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center text-white text-2xl font-bold">
            <User className="w-8 h-8" />
          </div>
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-brand-300">
              {uiLang === 'es' ? 'Portal del Estudiante' : 'Student Portal'}
            </span>
            <h1 className="font-display text-2xl sm:text-3xl font-extrabold">
              {currentUser ? currentUser.name : 'Guest Learner'}
            </h1>
            <p className="text-xs text-slate-300 mt-0.5">
              Target: {currentUser?.targetLanguage || 'English'} • Level Goal: {currentUser?.targetLevel || 'C1 Advanced'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onOpenBooking}
            className="px-5 py-3 rounded-xl bg-coral-500 hover:bg-coral-600 text-white font-bold text-xs shadow-lg shadow-coral-500/25 transition-all flex items-center gap-2"
          >
            <Sparkles className="w-4 h-4" />
            <span>{t.student.bookNow}</span>
          </button>

          <a
            href="https://wa.me/971564317976?text=Hi%20Carol!%20I%20am%20in%20the%20student%20portal%20and%20have%20a%20question"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors"
            title="Chat on WhatsApp"
          >
            <MessageCircle className="w-5 h-5 fill-current text-emerald-400" />
          </a>
        </div>
      </div>

      {/* Grid of Sections */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left 2 Cols: Bookings / Classes History */}
        <div className="lg:col-span-2 space-y-6">
          <div className="p-6 md:p-8 rounded-3xl bg-white border border-slate-200/80 shadow-sm space-y-6">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <h2 className="font-display text-xl font-bold text-slate-900 flex items-center gap-2">
                <Calendar className="w-5 h-5 text-brand-600" />
                <span>{t.student.myClasses}</span>
              </h2>
              <span className="text-xs font-bold text-slate-400">
                {studentBookings.length} {uiLang === 'es' ? 'Sesiones' : 'Sessions'}
              </span>
            </div>

            {studentBookings.length === 0 ? (
              <div className="text-center py-10 space-y-4">
                <div className="w-14 h-14 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center mx-auto">
                  <Calendar className="w-7 h-7" />
                </div>
                <div>
                  <p className="text-sm text-slate-600 font-medium">{t.student.noClasses}</p>
                  <p className="text-xs text-slate-400 mt-1">Book a free 50-minute trial to get your personalized roadmap.</p>
                </div>
                <button
                  type="button"
                  onClick={onOpenBooking}
                  className="px-6 py-2.5 rounded-xl bg-brand-600 text-white font-bold text-xs shadow-md"
                >
                  {t.hero.ctaPrimary}
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                {studentBookings.map((b) => (
                  <div
                    key={b.id}
                    className="p-5 rounded-2xl bg-slate-50 border border-slate-200 hover:border-brand-300 transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="px-2.5 py-0.5 rounded-full bg-brand-100 text-brand-800 text-[10px] font-extrabold uppercase">
                          {b.language} • {b.lessonType}
                        </span>
                        <span className="text-xs text-emerald-600 font-bold flex items-center gap-1">
                          <CheckCircle2 className="w-3.5 h-3.5" /> {b.status.toUpperCase()}
                        </span>
                      </div>

                      <h4 className="font-bold text-slate-900 text-sm">
                        Instructor: {b.teacherName}
                      </h4>
                      <p className="text-xs text-slate-500">
                        {b.date} @ {b.time} ({b.durationMinutes} min)
                      </p>
                    </div>

                    <div className="flex items-center gap-2 w-full sm:w-auto">
                      <a
                        href={b.zoomLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 sm:flex-initial px-4 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow-sm transition-colors"
                      >
                        <Video className="w-4 h-4" />
                        <span>{uiLang === 'es' ? 'Entrar a Zoom' : 'Join Zoom'}</span>
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right Col: Diagnostics & Study Tools */}
        <div className="space-y-6">
          
          {/* Diagnostic History Card */}
          <div className="p-6 rounded-3xl bg-white border border-slate-200/80 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-slate-900 text-sm flex items-center gap-2">
                <Compass className="w-4 h-4 text-coral-500" />
                <span>{t.student.diagnosticHistory}</span>
              </h3>
              <button
                type="button"
                onClick={onOpenDiagnostic}
                className="text-[11px] text-brand-600 font-bold hover:underline"
              >
                + New Test
              </button>
            </div>

            {diagnosticResults.length === 0 ? (
              <p className="text-xs text-slate-500 py-2">
                {uiLang === 'es' ? 'Aún no has realizado el test de diagnóstico.' : 'No diagnostic assessments recorded yet.'}
              </p>
            ) : (
              <div className="space-y-3">
                {diagnosticResults.slice(0, 3).map((res) => (
                  <div key={res.id} className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs space-y-1">
                    <div className="flex justify-between font-bold text-slate-900">
                      <span>{res.language} Assessment</span>
                      <span className="text-brand-600">{res.estimatedLevel}</span>
                    </div>
                    <p className="text-[11px] text-slate-500">{res.date} • {res.percentage}% Score</p>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Notion Hub Link */}
          <div className="p-6 rounded-3xl bg-gradient-to-br from-indigo-50 to-brand-50 border border-indigo-100 space-y-3">
            <div className="flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-indigo-600" />
              <h3 className="font-bold text-slate-900 text-sm">Notion Student Hub</h3>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              Access your personalized flashcards, grammar roadmaps, and AI interactive prompt drills assigned by Carol.
            </p>
            <button
              type="button"
              onClick={() => alert(uiLang === 'es' ? 'Abriendo tu Notion Student Portal personalizado...' : 'Opening your personal Notion Student Portal...')}
              className="w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-sm transition-colors"
            >
              Open Notion Hub
            </button>
          </div>

        </div>

      </div>

    </div>
  );
};
