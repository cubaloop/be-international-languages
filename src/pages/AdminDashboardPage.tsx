import React, { useState } from 'react';
import { ShieldCheck, Plus, Trash2, Video, Calendar, Users, DollarSign, Clock, CheckCircle2, RotateCcw, Save, Search, Lock } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';

export const AdminDashboardPage: React.FC = () => {
  const { t, language: uiLang } = useLanguage();
  const { isAdmin, loginAsAdmin, logout, teacherProfile, updateTeacherProfile } = useAuth();
  const { stats, bookings, lessons, addLesson, deleteLesson, updateBookingStatus, resetStatsToZero } = useData();

  // Admin login fallback if not authenticated
  const [adminUser, setAdminUser] = useState('admin');
  const [adminPass, setAdminPass] = useState('admin123');
  const [loginErr, setLoginErr] = useState('');

  const [activeTab, setActiveTab] = useState<'stats' | 'bookings' | 'library' | 'teacher'>('stats');

  // New Lesson Form State
  const [newTitle, setNewTitle] = useState('');
  const [newTitleEs, setNewTitleEs] = useState('');
  const [newDesc, setNewDesc] = useState('');
  const [newDescEs, setNewDescEs] = useState('');
  const [newLang, setNewLang] = useState<'English' | 'Spanish'>('English');
  const [newLevel, setNewLevel] = useState<'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2'>('B1');
  const [newCategory, setNewCategory] = useState('Business English');
  const [newDuration, setNewDuration] = useState('20 min');
  const [newVideoUrl, setNewVideoUrl] = useState('https://www.youtube.com/embed/dQw4w9WgXcQ');
  const [newThumbnail, setNewThumbnail] = useState('https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=80');
  const [newResource, setNewResource] = useState('Worksheet_Practice_Guide.pdf');

  if (!isAdmin) {
    return (
      <div className="max-w-md mx-auto my-16 p-8 rounded-3xl bg-white border border-slate-200 shadow-xl space-y-6">
        <div className="text-center space-y-2">
          <div className="w-14 h-14 rounded-2xl bg-slate-900 text-white flex items-center justify-center mx-auto shadow-md">
            <Lock className="w-7 h-7" />
          </div>
          <h2 className="font-display text-2xl font-bold text-slate-900">Admin Portal Login</h2>
          <p className="text-xs text-slate-500">Enter master credentials to access school administration</p>
        </div>

        {loginErr && (
          <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 font-bold">
            {loginErr}
          </div>
        )}

        <form
          onSubmit={(e) => {
            e.preventDefault();
            const ok = loginAsAdmin(adminUser, adminPass);
            if (!ok) setLoginErr('Invalid credentials (Use: admin / admin123)');
          }}
          className="space-y-4"
        >
          <div>
            <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Username</label>
            <input
              type="text"
              value={adminUser}
              onChange={(e) => setAdminUser(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-brand-500"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Password</label>
            <input
              type="password"
              value={adminPass}
              onChange={(e) => setAdminPass(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-brand-500"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm shadow-md transition-all"
          >
            Access Dashboard
          </button>
        </form>
      </div>
    );
  }

  const handleCreateLesson = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle) return;

    addLesson({
      title: newTitle,
      titleEs: newTitleEs || newTitle,
      description: newDesc || 'Interactive language lesson for practical mastery.',
      descriptionEs: newDescEs || 'Lección interactiva para dominio práctico.',
      language: newLang,
      level: newLevel,
      category: newCategory,
      categoryEs: newCategory,
      duration: newDuration,
      videoUrl: newVideoUrl,
      thumbnail: newThumbnail,
      resourceName: newResource,
      downloadableResourceUrl: '#',
      keyTakeaways: ['Core vocabulary & active structures', 'Practical conversation drills', 'Retention exercises'],
      keyTakeawaysEs: ['Vocabulario clave y estructuras activas', 'Ejercicios prácticos de conversación', 'Dinámicas de retención']
    });

    // Reset inputs
    setNewTitle('');
    setNewTitleEs('');
    setNewDesc('');
    setNewDescEs('');
    alert(uiLang === 'es' ? '¡Nueva clase agregada con éxito a la biblioteca!' : 'New lesson successfully uploaded to library!');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      
      {/* Admin Top Header */}
      <div className="p-6 md:p-8 rounded-3xl bg-slate-900 text-white shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="px-3 py-0.5 rounded-full bg-brand-500 text-white text-[10px] font-extrabold uppercase tracking-wider">
              School Master Control
            </span>
            <span className="text-xs text-slate-400">Be International Language School</span>
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold">
            {t.admin.title}
          </h1>
          <p className="text-xs text-slate-400">
            {t.admin.subtitle}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => {
              if (confirm('Reset all platform statistics back to 0?')) {
                resetStatsToZero();
              }
            }}
            title="Reset platform statistics to zero"
            className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold flex items-center gap-1.5 border border-slate-700 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Stats to 0</span>
          </button>

          <button
            type="button"
            onClick={logout}
            className="px-4 py-2 rounded-xl bg-red-600/80 hover:bg-red-600 text-white text-xs font-bold transition-colors"
          >
            Logout
          </button>
        </div>
      </div>

      {/* Analytics Metric Cards (Initialized Cleanly at 0) */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-2xl bg-white border border-slate-200/80 shadow-sm space-y-2">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-bold uppercase tracking-wider">{t.admin.statRevenue}</span>
            <DollarSign className="w-5 h-5 text-emerald-500" />
          </div>
          <div className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            ${stats.totalRevenue} <span className="text-xs text-slate-400 font-normal">USD</span>
          </div>
          <div className="text-[11px] text-slate-500 font-medium">Real-time billing monitor</div>
        </div>

        <div className="p-5 rounded-2xl bg-white border border-slate-200/80 shadow-sm space-y-2">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-bold uppercase tracking-wider">{t.admin.statStudents}</span>
            <Users className="w-5 h-5 text-brand-500" />
          </div>
          <div className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            {stats.activeStudents}
          </div>
          <div className="text-[11px] text-slate-500 font-medium">Enrolled learners</div>
        </div>

        <div className="p-5 rounded-2xl bg-white border border-slate-200/80 shadow-sm space-y-2">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-bold uppercase tracking-wider">{t.admin.statBookings}</span>
            <Calendar className="w-5 h-5 text-indigo-500" />
          </div>
          <div className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            {bookings.length}
          </div>
          <div className="text-[11px] text-slate-500 font-medium">Trial & regular sessions</div>
        </div>

        <div className="p-5 rounded-2xl bg-white border border-slate-200/80 shadow-sm space-y-2">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-bold uppercase tracking-wider">{t.admin.statHours}</span>
            <Clock className="w-5 h-5 text-amber-500" />
          </div>
          <div className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            {stats.totalHoursTaught}h
          </div>
          <div className="text-[11px] text-slate-500 font-medium">Class hours delivered</div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-slate-200 pb-2">
        <button
          onClick={() => setActiveTab('stats')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
            activeTab === 'stats' ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
          }`}
        >
          {t.admin.tabBookings} ({bookings.length})
        </button>

        <button
          onClick={() => setActiveTab('library')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
            activeTab === 'library' ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
          }`}
        >
          {t.admin.tabLibrary} ({lessons.length})
        </button>

        <button
          onClick={() => setActiveTab('teacher')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
            activeTab === 'teacher' ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
          }`}
        >
          {t.admin.tabTeachers}
        </button>
      </div>

      {/* Tab 1: Bookings Management */}
      {activeTab === 'stats' && (
        <div className="p-6 rounded-3xl bg-white border border-slate-200/80 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-slate-900 text-base">Registered Sessions & Leads</h3>
            <span className="text-xs text-slate-500">Live sync with teacher Zoom & WhatsApp</span>
          </div>

          {bookings.length === 0 ? (
            <div className="text-center py-12 text-slate-400 text-xs">
              {t.admin.noData}
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-400 font-bold uppercase tracking-wider">
                    <th className="pb-3">Student</th>
                    <th className="pb-3">Track</th>
                    <th className="pb-3">Date & Time</th>
                    <th className="pb-3">Zoom Meeting Link</th>
                    <th className="pb-3">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {bookings.map((b) => (
                    <tr key={b.id} className="hover:bg-slate-50 transition-colors">
                      <td className="py-3.5 font-bold text-slate-900">
                        {b.studentName}
                        <div className="text-[11px] font-normal text-slate-500">{b.studentEmail} • {b.studentPhone}</div>
                      </td>
                      <td className="py-3.5">
                        <span className="px-2 py-0.5 rounded-full bg-brand-50 text-brand-700 font-bold">
                          {b.language} ({b.lessonType})
                        </span>
                      </td>
                      <td className="py-3.5 font-medium text-slate-700">
                        {b.date} @ {b.time}
                      </td>
                      <td className="py-3.5">
                        <a
                          href={b.zoomLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-brand-600 hover:underline font-mono text-[11px]"
                        >
                          {b.zoomLink}
                        </a>
                      </td>
                      <td className="py-3.5">
                        <select
                          value={b.status}
                          onChange={(e: any) => updateBookingStatus(b.id, e.target.value)}
                          className="px-2 py-1 rounded-lg border border-slate-200 text-xs font-bold"
                        >
                          <option value="confirmed">Confirmed</option>
                          <option value="completed">Completed</option>
                          <option value="cancelled">Cancelled</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* Tab 2: Class Library Uploader */}
      {activeTab === 'library' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Uploader Form */}
          <div className="lg:col-span-5 p-6 rounded-3xl bg-white border border-slate-200/80 shadow-sm space-y-4">
            <h3 className="font-bold text-slate-900 text-base flex items-center gap-2">
              <Plus className="w-5 h-5 text-brand-600" />
              <span>{t.admin.addLessonBtn}</span>
            </h3>

            <form onSubmit={handleCreateLesson} className="space-y-3 text-xs">
              <div>
                <label className="block font-bold text-slate-500 uppercase mb-1">Lesson Title (English)</label>
                <input
                  type="text"
                  required
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="e.g. Master Conditional Sentences for IELTS"
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:ring-2 focus:ring-brand-500"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-500 uppercase mb-1">Título de la Lección (Español)</label>
                <input
                  type="text"
                  value={newTitleEs}
                  onChange={(e) => setNewTitleEs(e.target.value)}
                  placeholder="e.g. Oraciones Condicionales para IELTS"
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:ring-2 focus:ring-brand-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block font-bold text-slate-500 uppercase mb-1">Language</label>
                  <select
                    value={newLang}
                    onChange={(e: any) => setNewLang(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 font-bold"
                  >
                    <option value="English">English</option>
                    <option value="Spanish">Spanish</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-slate-500 uppercase mb-1">Level</label>
                  <select
                    value={newLevel}
                    onChange={(e: any) => setNewLevel(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 font-bold"
                  >
                    <option value="A1">A1 Beginner</option>
                    <option value="A2">A2 Elementary</option>
                    <option value="B1">B1 Intermediate</option>
                    <option value="B2">B2 Upper Inter.</option>
                    <option value="C1">C1 Advanced</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-500 uppercase mb-1">Video Embed URL (YouTube/Vimeo)</label>
                <input
                  type="text"
                  value={newVideoUrl}
                  onChange={(e) => setNewVideoUrl(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 font-mono"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-500 uppercase mb-1">Worksheet PDF Name</label>
                <input
                  type="text"
                  value={newResource}
                  onChange={(e) => setNewResource(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 mt-2 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-bold text-xs shadow-md"
              >
                Publish Lesson to Library
              </button>
            </form>
          </div>

          {/* Current Library Lessons List */}
          <div className="lg:col-span-7 p-6 rounded-3xl bg-white border border-slate-200/80 shadow-sm space-y-4">
            <h3 className="font-bold text-slate-900 text-base">Library Catalog ({lessons.length} classes)</h3>
            
            <div className="space-y-3">
              {lessons.map((les) => (
                <div
                  key={les.id}
                  className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-4"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-0.5 rounded-full bg-brand-100 text-brand-800 font-bold text-[10px]">
                        {les.language} • {les.level}
                      </span>
                      <span className="text-xs text-slate-500">{les.duration}</span>
                    </div>
                    <div className="font-bold text-slate-900 text-xs sm:text-sm">{les.title}</div>
                    <div className="text-[11px] text-slate-500 truncate max-w-sm">{les.resourceName}</div>
                  </div>

                  <button
                    type="button"
                    onClick={() => deleteLesson(les.id)}
                    className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition-colors"
                    title="Delete Lesson"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>

        </div>
      )}

      {/* Tab 3: Teacher Settings & Integrations */}
      {activeTab === 'teacher' && (
        <div className="p-6 md:p-8 rounded-3xl bg-white border border-slate-200/80 shadow-sm space-y-6">
          <div className="flex items-center gap-4">
            <img src={teacherProfile.avatar} alt="Carol Serra" className="w-16 h-16 rounded-2xl object-cover border-2 border-brand-500" />
            <div>
              <h3 className="font-bold text-slate-900 text-lg">{teacherProfile.name}</h3>
              <p className="text-xs text-brand-600 font-bold">{teacherProfile.title}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
            <div className="p-4 rounded-2xl bg-emerald-50/50 border border-emerald-200 space-y-2 text-xs">
              <span className="font-bold text-emerald-900 flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                Google Calendar Auto-Sync Active
              </span>
              <p className="text-slate-600">All booked sessions generate Google Calendar invites automatically.</p>
            </div>

            <div className="p-4 rounded-2xl bg-indigo-50/50 border border-indigo-200 space-y-2 text-xs">
              <span className="font-bold text-indigo-900 flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-indigo-600" />
                Zoom Meeting Rooms Connected
              </span>
              <p className="text-slate-600">Room URL: <code className="font-mono bg-white px-1 rounded">{teacherProfile.zoomMeetingLink}</code></p>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
