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
              <li>• EF SET English: C1 Advanced Certified</li>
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
                <Phone className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <a href="https://wa.me/971564317976" target="_blank" rel="noopener noreferrer" className="hover:text-emerald-400 font-semibold transition-colors">
                  +971 564317976 (WhatsApp)
                </a>
              </div>
            </div>

            <div className="pt-4">
              <a
                href="https://wa.me/971564317976?text=Hello%20Carol!%20I%20would%20like%20to%20know%20more%20about%20Be%20International%20Language%20School"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center justify-center gap-2 transition-colors shadow-md shadow-emerald-600/20"
              >
                <MessageCircle className="w-4 h-4 fill-current" />
                <span>Direct WhatsApp Chat</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} {t.footer.rights}</p>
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
