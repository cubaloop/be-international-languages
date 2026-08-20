import React, { useState } from 'react';
import { X, Lock, User, GraduationCap, ShieldCheck, ArrowRight } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { useAuth } from '../../context/AuthContext';

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (role: string) => void;
}

export const LoginModal: React.FC<LoginModalProps> = ({ isOpen, onClose, onSuccess }) => {
  const { language: uiLang } = useLanguage();
  const { loginAsAdmin, loginAsStudent, loginAsTeacher } = useAuth();

  const [tab, setTab] = useState<'student' | 'admin' | 'teacher'>('student');

  // Student State
  const [studentName, setStudentName] = useState('');
  const [studentEmail, setStudentEmail] = useState('');
  const [targetLang, setTargetLang] = useState<'English' | 'Spanish'>('English');
  const [currentLevel, setCurrentLevel] = useState('A2');

  // Admin State
  const [adminUser, setAdminUser] = useState('admin');
  const [adminPass, setAdminPass] = useState('admin123');
  const [adminError, setAdminError] = useState('');

  if (!isOpen) return null;

  const handleStudentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    loginAsStudent(
      studentName || 'Student Learner',
      studentEmail || 'student@be-international.com',
      targetLang,
      currentLevel,
      'C1'
    );
    onSuccess('student');
    onClose();
  };

  const handleAdminSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const ok = loginAsAdmin(adminUser, adminPass);
    if (ok) {
      setAdminError('');
      onSuccess('admin');
      onClose();
    } else {
      setAdminError(uiLang === 'es' ? 'Credenciales incorrectas (Usa: admin / admin123)' : 'Invalid credentials (Use: admin / admin123)');
    }
  };

  const handleTeacherLogin = () => {
    loginAsTeacher();
    onSuccess('teacher');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-sm overflow-y-auto animate-fadeIn">
      <div className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl border border-slate-100 overflow-hidden my-8">
        
        {/* Header */}
        <div className="bg-slate-900 p-6 text-white relative">
          <button
            onClick={onClose}
            className="absolute top-5 right-5 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <h3 className="font-display text-xl font-bold">
            {uiLang === 'es' ? 'Acceso al Portal' : 'Portal Sign In'}
          </h3>
          <p className="text-xs text-slate-400 mt-1">
            {uiLang === 'es' ? 'Selecciona tu tipo de cuenta para ingresar' : 'Select your account role to continue'}
          </p>

          {/* Role Tabs */}
          <div className="flex bg-slate-800/90 p-1 rounded-xl mt-4 text-xs font-semibold">
            <button
              type="button"
              onClick={() => setTab('student')}
              className={`flex-1 py-2 rounded-lg transition-all ${
                tab === 'student' ? 'bg-brand-600 text-white shadow-sm' : 'text-slate-400 hover:text-white'
              }`}
            >
              {uiLang === 'es' ? 'Estudiante' : 'Student'}
            </button>
            <button
              type="button"
              onClick={() => setTab('teacher')}
              className={`flex-1 py-2 rounded-lg transition-all ${
                tab === 'teacher' ? 'bg-brand-600 text-white shadow-sm' : 'text-slate-400 hover:text-white'
              }`}
            >
              {uiLang === 'es' ? 'Profesora (Carol)' : 'Teacher (Carol)'}
            </button>
            <button
              type="button"
              onClick={() => setTab('admin')}
              className={`flex-1 py-2 rounded-lg transition-all ${
                tab === 'admin' ? 'bg-brand-600 text-white shadow-sm' : 'text-slate-400 hover:text-white'
              }`}
            >
              Admin
            </button>
          </div>
        </div>

        {/* Form Body */}
        <div className="p-6">
          {tab === 'student' && (
            <form onSubmit={handleStudentSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">
                  {uiLang === 'es' ? 'Nombre Completo' : 'Full Name'}
                </label>
                <input
                  type="text"
                  required
                  value={studentName}
                  onChange={(e) => setStudentName(e.target.value)}
                  placeholder="e.g. Maria Gonzalez"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-500 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">
                  {uiLang === 'es' ? 'Correo Electrónico' : 'Email Address'}
                </label>
                <input
                  type="email"
                  required
                  value={studentEmail}
                  onChange={(e) => setStudentEmail(e.target.value)}
                  placeholder="maria@example.com"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-500 text-sm"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">
                    {uiLang === 'es' ? 'Idioma Objetivo' : 'Target Language'}
                  </label>
                  <select
                    value={targetLang}
                    onChange={(e: any) => setTargetLang(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-500 text-xs font-semibold"
                  >
                    <option value="English">🇬🇧 English</option>
                    <option value="Spanish">🇪🇸 Spanish</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">
                    {uiLang === 'es' ? 'Nivel Actual' : 'Current Level'}
                  </label>
                  <select
                    value={currentLevel}
                    onChange={(e) => setCurrentLevel(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-500 text-xs font-semibold"
                  >
                    <option value="A1">A1 Beginner</option>
                    <option value="A2">A2 Elementary</option>
                    <option value="B1">B1 Intermediate</option>
                    <option value="B2">B2 Upper Inter.</option>
                    <option value="C1">C1 Advanced</option>
                  </select>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 mt-2 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-bold text-sm shadow-md shadow-brand-500/25 transition-all flex items-center justify-center gap-2"
              >
                <span>{uiLang === 'es' ? 'Ingresar como Estudiante' : 'Enter Student Portal'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          )}

          {tab === 'teacher' && (
            <div className="space-y-4 text-center py-2">
              <div className="w-16 h-16 rounded-full overflow-hidden mx-auto border-2 border-brand-500 shadow-md">
                <img src="/assets/images/carol-serra.jpg" alt="Carol Serra" className="w-full h-full object-cover" />
              </div>
              <div>
                <h4 className="font-bold text-slate-900 text-base">Carol Serra</h4>
                <p className="text-xs text-brand-600 font-semibold">Lead Language Educator & Pedagogist</p>
                <p className="text-xs text-slate-500 mt-1">Access teacher schedule, edit bio, and Zoom sync settings.</p>
              </div>

              <button
                type="button"
                onClick={handleTeacherLogin}
                className="w-full py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm shadow-md shadow-indigo-500/25 transition-all flex items-center justify-center gap-2"
              >
                <GraduationCap className="w-4 h-4" />
                <span>{uiLang === 'es' ? 'Ingresar al Panel de Carol' : 'Open Carol’s Teacher Panel'}</span>
              </button>
            </div>
          )}

          {tab === 'admin' && (
            <form onSubmit={handleAdminSubmit} className="space-y-4">
              <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900 font-medium">
                🔑 <strong>Credentials:</strong> User: <code className="bg-amber-100 px-1 py-0.5 rounded font-mono">admin</code> | Pass: <code className="bg-amber-100 px-1 py-0.5 rounded font-mono">admin123</code>
              </div>

              {adminError && (
                <div className="p-2.5 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 font-semibold">
                  {adminError}
                </div>
              )}

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">
                  Admin Username
                </label>
                <input
                  type="text"
                  required
                  value={adminUser}
                  onChange={(e) => setAdminUser(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-500 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">
                  Password
                </label>
                <input
                  type="password"
                  required
                  value={adminPass}
                  onChange={(e) => setAdminPass(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-500 text-sm"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 mt-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm shadow-md transition-all flex items-center justify-center gap-2"
              >
                <ShieldCheck className="w-4 h-4 text-brand-400" />
                <span>{uiLang === 'es' ? 'Acceder como Administrador' : 'Login to Admin Dashboard'}</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
