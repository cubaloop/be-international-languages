import React from 'react';
import { Mail, Phone, MapPin, Globe, Sparkles, MessageCircle } from 'lucide-react';
import { Logo } from '../common/Logo';
import { useLanguage } from '../../context/LanguageContext';

export const Footer: React.FC = () => {
  const { t, language: uiLang } = useLanguage();

  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-28 md:pb-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-slate-800">
          
          {/* Col 1: Brand Info */}
          <div className="space-y-4">
            <Logo isDark showTagline />
            <p className="text-xs text-slate-400 leading-relaxed">
              {t.footer.desc}
            </p>
            <div className="flex items-center gap-2 pt-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-800 border border-slate-700 text-[11px] font-semibold text-brand-300">
                <Sparkles className="w-3 h-3 text-coral-400" />
                Dubai & Abu Dhabi Base (GST)
              </span>
            </div>
          </div>

          {/* Col 2: Programs */}
          <div>
            <h4 className="font-display text-white font-bold text-sm tracking-wider uppercase mb-4">
              {t.footer.languages}
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-400">
              <li className="hover:text-white transition-colors cursor-pointer">🇬🇧 Business English & Corporate Simulations</li>
              <li className="hover:text-white transition-colors cursor-pointer">🇬🇧 Job Interview Preparation (STAR Method)</li>
              <li className="hover:text-white transition-colors cursor-pointer">🇬🇧 Accent Softening & Natural Cadence</li>
              <li className="hover:text-white transition-colors cursor-pointer">🇪🇸 Spanish for Expats & Nomads</li>
              <li className="hover:text-white transition-colors cursor-pointer">🇪🇸 DELE & SIELE Certification Prep</li>
              <li className="hover:text-white transition-colors cursor-pointer">🌍 12-Week Accelerated Fluency Roadmaps</li>
            </ul>
          </div>

          {/* Col 3: Academic Credentials */}
          <div>
            <h4 className="font-display text-white font-bold text-sm tracking-wider uppercase mb-4">
              {uiLang === 'es' ? 'Acreditaciones' : 'Academic Credentials'}
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-400">
              <li>• Bachelor's Degree in Foreign Languages (Pedagogical Specialization)</li>
              <li>• Certified DELE Examiner (Instituto Cervantes)</li>
              <li>• EF SET English: C2 Proficient (80/100)</li>
              <li>• World TESOL Academy: 120-hour Accredited TESOL/TEFL</li>
              <li>• Modern EdTech & AI Drill Integrations</li>
              <li>• Personalized Notion Student Hub</li>
            </ul>
          </div>

          {/* Col 4: Direct Contact */}
          <div>
            <h4 className="font-display text-white font-bold text-sm tracking-wider uppercase mb-4">
              {t.footer.contact}
            </h4>
            <div className="space-y-3 text-xs text-slate-400">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-brand-400 flex-shrink-0 mt-0.5" />
                <span>{t.footer.location}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-brand-400 flex-shrink-0" />
                <a href="mailto:carolserra698@gmail.com" className="hover:text-white transition-colors">
                  carolserra698@gmail.com
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <a
                  href="https://wa.me/971564317976"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                  className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#25D366] hover:bg-[#1fb858] text-white shadow-md transition-transform hover:scale-105"
                >
                  <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current" aria-hidden="true">
                    <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.46 0 .09 5.37.09 11.97c0 2.11.55 4.17 1.6 5.99L0 24l6.22-1.63a11.9 11.9 0 0 0 5.83 1.49h.01c6.6 0 11.97-5.37 11.97-11.97 0-3.2-1.25-6.2-3.51-8.41ZM12.06 21.8h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.69.97.98-3.6-.23-.37a9.85 9.85 0 0 1-1.51-5.24c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.13 1.03 6.99 2.9a9.83 9.83 0 0 1 2.9 7c0 5.45-4.44 9.82-9.94 9.82Zm5.43-7.4c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35Z" />
                  </svg>
                </a>
              </div>
            </div>

            <div className="pt-4">
              <a
                href="https://cubaloop.github.io/lolo-espanol-arcade/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 px-4 rounded-xl bg-emerald-700 hover:bg-emerald-600 text-white font-bold text-xs flex items-center justify-center gap-2 transition-colors shadow-md"
              >
                <span>🎮 Lolo Español Arcade</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div className="flex flex-col sm:flex-row items-center gap-2">
            <p>© {new Date().getFullYear()} {t.footer.rights}</p>
            <span className="hidden sm:inline">•</span>
            <span className="text-slate-400 font-medium">Developed by <span className="text-sky-400 font-semibold">Tecnoemprende</span></span>
          </div>
          <div className="flex items-center gap-4">
            <span className="hover:text-slate-400 cursor-pointer">Privacy Policy</span>
            <span>•</span>
            <span className="hover:text-slate-400 cursor-pointer">Terms of Service</span>
            <span>•</span>
            <span className="hover:text-slate-400 cursor-pointer">Zoom / Google Calendar Integration</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
