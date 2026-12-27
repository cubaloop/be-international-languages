import React, { useState } from 'react';
import { Star, CheckCircle2, Video, Calendar, MessageCircle, Sparkles, Edit3, Save, ShieldCheck, Award, MapPin, Clock, ExternalLink } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';

interface TeacherProfilePageProps {
  onOpenBooking: () => void;
}

export const TeacherProfilePage: React.FC<TeacherProfilePageProps> = ({ onOpenBooking }) => {
  const { t, language: uiLang } = useLanguage();
  const { teacherProfile, updateTeacherProfile, isTeacher, isAdmin } = useAuth();

  const [isEditing, setIsEditing] = useState(false);
  const [editBio, setEditBio] = useState(teacherProfile.bio);
  const [editHeadline, setEditHeadline] = useState(teacherProfile.headline);
  const [editRate, setEditRate] = useState(teacherProfile.hourlyRate);
  const [editZoomLink, setEditZoomLink] = useState(teacherProfile.zoomMeetingLink || '');
  const [googleConnected, setGoogleConnected] = useState(teacherProfile.googleCalendarConnected);
  const [zoomConnected, setZoomConnected] = useState(teacherProfile.zoomConnected);

  const canEdit = isTeacher || isAdmin;

  const handleSave = () => {
    updateTeacherProfile({
      bio: editBio,
      headline: editHeadline,
      hourlyRate: Number(editRate),
      zoomMeetingLink: editZoomLink,
      googleCalendarConnected: googleConnected,
      zoomConnected: zoomConnected
    });
    setIsEditing(false);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      
      {/* Top Banner & Header */}
      <div className="relative rounded-3xl bg-gradient-to-r from-brand-900 via-indigo-950 to-slate-900 p-8 sm:p-12 text-white overflow-hidden shadow-2xl">
        <div className="absolute top-0 right-0 w-96 h-96 bg-brand-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row items-center md:items-start gap-8">
          
          {/* Avatar Photo */}
          <div className="relative w-40 h-40 sm:w-48 sm:h-48 rounded-3xl overflow-hidden border-4 border-white/20 shadow-2xl flex-shrink-0 group">
            <img
              src={teacherProfile.avatar}
              alt={teacherProfile.name}
              className="w-full h-full object-cover"
            />
            <div className="absolute top-2 right-2 px-2 py-0.5 rounded-full bg-emerald-500 text-white text-[10px] font-extrabold flex items-center gap-1 shadow">
              <span className="w-1.5 h-1.5 rounded-full bg-white animate-ping" />
              ONLINE
            </div>
          </div>

          {/* Teacher Info */}
          <div className="flex-1 text-center md:text-left space-y-3">
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-2">
              <span className="px-3 py-1 rounded-full bg-brand-500/30 border border-brand-400/30 text-brand-200 text-xs font-bold uppercase tracking-wider">
                {teacherProfile.title}
              </span>
              <span className="px-3 py-1 rounded-full bg-amber-400/20 text-amber-300 text-xs font-bold flex items-center gap-1">
                <Star className="w-3.5 h-3.5 fill-current" />
                {teacherProfile.rating} (18 Reviews)
              </span>
            </div>

            <h1 className="font-display text-3xl sm:text-4xl font-extrabold">
              {teacherProfile.name}
            </h1>

            <p className="text-sm text-brand-200 font-medium max-w-2xl">
              {teacherProfile.headline}
            </p>

            <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 text-xs text-slate-300 pt-1">
              <div className="flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-brand-400" />
                <span>{teacherProfile.location}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-brand-400" />
                <span>GST / UTC+4 Timezone</span>
              </div>
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>Verified Pedagogical Degree</span>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 pt-3">
              <button
                type="button"
                onClick={onOpenBooking}
                className="px-6 py-3 rounded-xl bg-coral-500 hover:bg-coral-600 text-white font-bold text-sm shadow-lg shadow-coral-500/25 transition-all flex items-center gap-2"
              >
                <Sparkles className="w-4 h-4" />
                <span>{uiLang === 'es' ? 'Reservar Clase de Prueba ($0)' : 'Book Free Trial Lesson'}</span>
              </button>

              <a
                href="https://wa.me/971564317976"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="w-11 h-11 rounded-full bg-[#25D366] hover:bg-[#1fb858] text-white shadow-md transition-all flex items-center justify-center hover:scale-105"
              >
                <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current" aria-hidden="true">
                  <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.46 0 .09 5.37.09 11.97c0 2.11.55 4.17 1.6 5.99L0 24l6.22-1.63a11.9 11.9 0 0 0 5.83 1.49h.01c6.6 0 11.97-5.37 11.97-11.97 0-3.2-1.25-6.2-3.51-8.41ZM12.06 21.8h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.69.97.98-3.6-.23-.37a9.85 9.85 0 0 1-1.51-5.24c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.13 1.03 6.99 2.9a9.83 9.83 0 0 1 2.9 7c0 5.45-4.44 9.82-9.94 9.82Zm5.43-7.4c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35Z" />
                </svg>
              </a>

              <a
                href="./Carol_Serra_Spanish_Teacher_CV.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-3 rounded-xl bg-white/10 hover:bg-white/20 border border-white/25 text-white font-bold text-sm transition-all flex items-center gap-2"
              >
                <Award className="w-4 h-4 text-amber-300" />
                <span>{uiLang === 'es' ? 'Descargar CV (PDF)' : 'Download CV (PDF)'}</span>
              </a>

              <a
                href="https://cubaloop.github.io/lolo-espanol-arcade/"
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm transition-all flex items-center gap-2 shadow-md"
              >
                <span>🎮 {uiLang === 'es' ? 'Juegos Lolo' : 'Lolo Games'}</span>
              </a>

              {canEdit && (
                <button
                  type="button"
                  onClick={() => setIsEditing(!isEditing)}
                  className="px-4 py-3 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs font-bold transition-colors flex items-center gap-1.5 ml-auto"
                >
                  <Edit3 className="w-4 h-4" />
                  <span>{isEditing ? 'Cancel Edit' : 'Edit Teacher Profile'}</span>
                </button>
              )}
            </div>
          </div>

        </div>
      </div>

      {/* Profile Edit Panel (Visible to Teacher / Admin) */}
      {isEditing && (
        <div className="p-6 md:p-8 rounded-3xl bg-white border-2 border-brand-500 shadow-xl space-y-6 animate-fadeIn">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <h3 className="font-display font-bold text-lg text-slate-900 flex items-center gap-2">
              <Edit3 className="w-5 h-5 text-brand-600" />
              <span>Teacher Profile Settings (Carol Serra)</span>
            </h3>
            <button
              type="button"
              onClick={handleSave}
              className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center gap-1.5 shadow-md"
            >
              <Save className="w-4 h-4" />
              <span>Save Changes</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Headline</label>
                <input
                  type="text"
                  value={editHeadline}
                  onChange={(e) => setEditHeadline(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-brand-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Biography</label>
                <textarea
                  rows={4}
                  value={editBio}
                  onChange={(e) => setEditBio(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-brand-500 resize-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Standard Hourly Rate (USD)</label>
                <input
                  type="number"
                  value={editRate}
                  onChange={(e) => setEditRate(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-brand-500"
                />
              </div>
            </div>

            {/* Sync Integrations */}
            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
                <h4 className="font-bold text-sm text-slate-900 flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-brand-600" />
                  <span>Google Calendar Sync</span>
                </h4>
                <p className="text-xs text-slate-500">
                  Automatically sync student bookings directly into Carol’s Google Calendar.
                </p>
                <button
                  type="button"
                  onClick={() => setGoogleConnected(!googleConnected)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-colors ${
                    googleConnected ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
                  }`}
                >
                  {googleConnected ? '✓ Connected (carolserra698@gmail.com)' : 'Connect Google Calendar'}
                </button>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
                <h4 className="font-bold text-sm text-slate-900 flex items-center gap-2">
                  <Video className="w-4 h-4 text-indigo-600" />
                  <span>Zoom Meeting Link</span>
                </h4>
                <input
                  type="text"
                  value={editZoomLink}
                  onChange={(e) => setEditZoomLink(e.target.value)}
                  placeholder="https://zoom.us/j/..."
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-mono"
                />
                <button
                  type="button"
                  onClick={() => setZoomConnected(!zoomConnected)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-colors ${
                    zoomConnected ? 'bg-indigo-100 text-indigo-800' : 'bg-slate-200 text-slate-700'
                  }`}
                >
                  {zoomConnected ? '✓ Zoom Integration Active' : 'Connect Zoom API'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Main Details Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left 2 Cols: About & Specialties */}
        <div className="lg:col-span-2 space-y-8">
          
          <div className="p-6 md:p-8 rounded-3xl bg-white border border-slate-200/80 shadow-sm space-y-4">
            <h3 className="font-display font-bold text-xl text-slate-900">
              {uiLang === 'es' ? 'Acerca de Carol' : 'About Carol'}
            </h3>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed whitespace-pre-line">
              {teacherProfile.bio}
            </p>
          </div>

          <div className="p-6 md:p-8 rounded-3xl bg-white border border-slate-200/80 shadow-sm space-y-4">
            <h3 className="font-display font-bold text-xl text-slate-900">
              {t.teacher.skillsTitle}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {teacherProfile.specialties.map((spec, i) => (
                <div key={i} className="p-3.5 rounded-2xl bg-brand-50/60 border border-brand-100 text-xs font-bold text-brand-900 flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-brand-600 flex-shrink-0" />
                  <span>{spec}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Academic Background */}
          <div className="p-6 md:p-8 rounded-3xl bg-white border border-slate-200/80 shadow-sm space-y-4">
            <h3 className="font-display font-bold text-xl text-slate-900 flex items-center gap-2">
              <Award className="w-5 h-5 text-coral-500" />
              <span>{uiLang === 'es' ? 'Formación y Acreditaciones Oficiales' : 'Degrees & Official Certifications'}</span>
            </h3>
            <div className="space-y-3">
              {teacherProfile.qualifications.map((q, idx) => (
                <div key={idx} className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs sm:text-sm text-slate-800 font-medium flex items-start gap-3">
                  <span className="w-2 h-2 rounded-full bg-brand-600 mt-2 flex-shrink-0" />
                  <span>{q}</span>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Right Col: Pricing & Fast Booking Card */}
        <div className="space-y-6">
          <div className="p-6 rounded-3xl bg-white border border-slate-200/80 shadow-lg space-y-6 sticky top-24">
            <div className="text-center pb-4 border-b border-slate-100">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Lesson Pricing</span>
              <div className="text-4xl font-extrabold text-slate-900 mt-1">
                ${teacherProfile.hourlyRate} <span className="text-sm font-normal text-slate-500">/ 50 min</span>
              </div>
              <p className="text-xs text-emerald-600 font-bold mt-1">
                First Trial Session: $0 (Free Diagnostic)
              </p>
            </div>

            <div className="space-y-3 text-xs text-slate-600">
              <div className="flex items-center justify-between">
                <span>Trial-to-Subscription:</span>
                <span className="font-bold text-emerald-600">92% Satisfaction</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Response Time:</span>
                <span className="font-bold text-slate-900">&lt; 5 minutes</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Language Mastery:</span>
                <span className="font-bold text-brand-600">English (C1) & Spanish (Native)</span>
              </div>
            </div>

            <button
              type="button"
              onClick={onOpenBooking}
              className="w-full py-4 rounded-2xl bg-brand-600 hover:bg-brand-700 text-white font-bold text-sm shadow-xl shadow-brand-500/25 transition-all flex items-center justify-center gap-2"
            >
              <Sparkles className="w-4 h-4" />
              <span>{uiLang === 'es' ? 'Agendar con Carol' : 'Book with Carol'}</span>
            </button>

            <a
              href="https://wa.me/971564317976?text=Hi%20Carol!%20I%20am%20ready%20to%20start%20classes"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3 rounded-xl border border-emerald-300 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 font-bold text-xs flex items-center justify-center gap-2 transition-colors"
            >
              <MessageCircle className="w-4 h-4 fill-current text-emerald-600" />
              <span>Direct WhatsApp Inquiry</span>
            </a>
          </div>
        </div>

      </div>

    </div>
  );
};
