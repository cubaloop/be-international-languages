import React, { useState } from 'react';
import { X, Calendar, Clock, Video, CheckCircle2, ShieldCheck, Sparkles, CreditCard, ArrowRight, User, Mail, Phone, MessageSquare } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultLanguage?: 'English' | 'Spanish';
  defaultType?: 'trial' | 'regular' | 'package';
}

export const BookingModal: React.FC<BookingModalProps> = ({
  isOpen,
  onClose,
  defaultLanguage = 'English',
  defaultType = 'trial'
}) => {
  const { t, language: uiLang } = useLanguage();
  const { currentUser, teacherProfile } = useAuth();
  const { addBooking } = useData();

  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [selectedLanguage, setSelectedLanguage] = useState<'English' | 'Spanish'>(defaultLanguage);
  const [lessonType, setLessonType] = useState<'trial' | 'regular' | 'package'>(defaultType);
  const [selectedDate, setSelectedDate] = useState<string>(() => {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    return d.toISOString().split('T')[0];
  });
  const [selectedTime, setSelectedTime] = useState<string>('16:00 (GST / Dubai)');

  const [name, setName] = useState(currentUser?.name || '');
  const [email, setEmail] = useState(currentUser?.email || '');
  const [phone, setPhone] = useState('+971 ');
  const [goal, setGoal] = useState('');
  const [cardNumber, setCardNumber] = useState('•••• •••• •••• 4242');

  const [createdBooking, setCreatedBooking] = useState<any>(null);

  if (!isOpen) return null;

  const timeSlots = [
    '09:00 (GST / Dubai)',
    '11:00 (GST / Dubai)',
    '14:00 (GST / Dubai)',
    '16:00 (GST / Dubai)',
    '18:30 (GST / Dubai)',
    '20:00 (GST / Dubai)'
  ];

  const prices = {
    trial: 0,
    regular: 18,
    package: 64
  };

  const handleConfirm = (e: React.FormEvent) => {
    e.preventDefault();

    const zoomLink = teacherProfile.zoomMeetingLink || 'https://zoom.us/j/84920194812';

    const booking = addBooking({
      studentName: name || 'Student',
      studentEmail: email || 'student@be-international.com',
      studentPhone: phone,
      teacherId: teacherProfile.id,
      teacherName: teacherProfile.name,
      language: selectedLanguage,
      lessonType: lessonType,
      date: selectedDate,
      time: selectedTime,
      durationMinutes: 50,
      status: 'confirmed',
      price: prices[lessonType],
      paid: true,
      zoomLink: zoomLink,
      notes: goal
    });

    setCreatedBooking(booking);
    setStep(4);
  };

  const handleReset = () => {
    setStep(1);
    setCreatedBooking(null);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-sm overflow-y-auto animate-fadeIn">
      <div className="relative w-full max-w-xl bg-white rounded-3xl shadow-2xl border border-slate-100 overflow-hidden my-8">
        
        {/* Modal Header */}
        <div className="bg-gradient-to-r from-brand-900 via-brand-800 to-indigo-900 p-6 text-white relative">
          <button
            onClick={handleReset}
            className="absolute top-5 right-5 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
          
          <div className="flex items-center gap-2 mb-2">
            <span className="px-3 py-1 rounded-full bg-brand-500/30 border border-brand-400/40 text-[11px] font-bold uppercase tracking-wider text-brand-200 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-coral-400" />
              {uiLang === 'es' ? 'Reserva con Carol Serra' : 'Booking with Carol Serra'}
            </span>
          </div>

          <h3 className="font-display text-2xl font-bold">{t.booking.title}</h3>
          <p className="text-sm text-brand-200/90 mt-1">{t.booking.subtitle}</p>

          {/* Stepper */}
          {step < 4 && (
            <div className="flex items-center gap-2 mt-5">
              {[1, 2, 3].map((s) => (
                <div
                  key={s}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    s === step ? 'w-8 bg-coral-400' : s < step ? 'w-4 bg-brand-400' : 'w-4 bg-white/20'
                  }`}
                />
              ))}
            </div>
          )}
        </div>

        {/* Modal Body */}
        <div className="p-6 md:p-8">
          {step === 1 && (
            <div className="space-y-6">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2.5">
                  {t.booking.selectSubject}
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedLanguage('English')}
                    className={`p-4 rounded-2xl border-2 text-left flex items-center gap-3 transition-all ${
                      selectedLanguage === 'English'
                        ? 'border-brand-600 bg-brand-50/50 text-brand-900 shadow-sm'
                        : 'border-slate-200 hover:border-slate-300 text-slate-700'
                    }`}
                  >
                    <span className="text-2xl">🇬🇧</span>
                    <div>
                      <div className="font-bold text-sm">English Track</div>
                      <div className="text-xs text-slate-500">ESL & Business</div>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setSelectedLanguage('Spanish')}
                    className={`p-4 rounded-2xl border-2 text-left flex items-center gap-3 transition-all ${
                      selectedLanguage === 'Spanish'
                        ? 'border-brand-600 bg-brand-50/50 text-brand-900 shadow-sm'
                        : 'border-slate-200 hover:border-slate-300 text-slate-700'
                    }`}
                  >
                    <span className="text-2xl">🇪🇸</span>
                    <div>
                      <div className="font-bold text-sm">Spanish Track</div>
                      <div className="text-xs text-slate-500">ELE & Conversational</div>
                    </div>
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2.5">
                  {t.booking.lessonType}
                </label>
                <div className="space-y-2.5">
                  {/* Trial */}
                  <label
                    onClick={() => setLessonType('trial')}
                    className={`flex items-center justify-between p-4 rounded-2xl border-2 cursor-pointer transition-all ${
                      lessonType === 'trial'
                        ? 'border-emerald-500 bg-emerald-50/40 text-emerald-950 shadow-sm'
                        : 'border-slate-200 hover:border-slate-300 text-slate-700'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-5 h-5 rounded-full border-2 flex items-center justify-center border-emerald-500">
                        {lessonType === 'trial' && <div className="w-2.5 h-2.5 rounded-full bg-emerald-500"></div>}
                      </div>
                      <div>
                        <div className="font-bold text-sm text-slate-900 flex items-center gap-2">
                          {uiLang === 'es' ? 'Clase de Prueba & Diagnóstico' : 'Trial & Diagnostic Lesson'}
                          <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700 text-[10px] font-extrabold uppercase">
                            FREE PROMO
                          </span>
                        </div>
                        <div className="text-xs text-slate-500 mt-0.5">50 min • Level diagnostic + 12-week roadmap</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="text-lg font-extrabold text-emerald-600">$0</span>
                    </div>
                  </label>

                  {/* Regular */}
                  <label
                    onClick={() => setLessonType('regular')}
                    className={`flex items-center justify-between p-4 rounded-2xl border-2 cursor-pointer transition-all ${
                      lessonType === 'regular'
                        ? 'border-brand-600 bg-brand-50/40 text-brand-950 shadow-sm'
                        : 'border-slate-200 hover:border-slate-300 text-slate-700'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-5 h-5 rounded-full border-2 flex items-center justify-center border-brand-600">
                        {lessonType === 'regular' && <div className="w-2.5 h-2.5 rounded-full bg-brand-600"></div>}
                      </div>
                      <div>
                        <div className="font-bold text-sm text-slate-900">
                          {uiLang === 'es' ? 'Sesión Regular 1 a 1' : 'Standard 1-on-1 Lesson'}
                        </div>
                        <div className="text-xs text-slate-500 mt-0.5">50 min • Interactive practice + Notion drills</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="text-lg font-extrabold text-brand-700">$18</span>
                    </div>
                  </label>

                  {/* Package */}
                  <label
                    onClick={() => setLessonType('package')}
                    className={`flex items-center justify-between p-4 rounded-2xl border-2 cursor-pointer transition-all ${
                      lessonType === 'package'
                        ? 'border-indigo-600 bg-indigo-50/40 text-indigo-950 shadow-sm'
                        : 'border-slate-200 hover:border-slate-300 text-slate-700'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-5 h-5 rounded-full border-2 flex items-center justify-center border-indigo-600">
                        {lessonType === 'package' && <div className="w-2.5 h-2.5 rounded-full bg-indigo-600"></div>}
                      </div>
                      <div>
                        <div className="font-bold text-sm text-slate-900 flex items-center gap-2">
                          {uiLang === 'es' ? 'Paquete 4 Clases Intensivas' : 'Intensive 4-Lesson Pack'}
                          <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 text-[10px] font-extrabold uppercase">
                            SAVE 10%
                          </span>
                        </div>
                        <div className="text-xs text-slate-500 mt-0.5">4 x 50 min • Priority scheduling & AI tools</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="text-lg font-extrabold text-indigo-700">$64</span>
                    </div>
                  </label>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setStep(2)}
                className="w-full py-4 rounded-2xl bg-brand-600 hover:bg-brand-700 text-white font-bold text-sm flex items-center justify-center gap-2 shadow-lg shadow-brand-500/25 transition-all"
              >
                <span>{uiLang === 'es' ? 'Continuar a Fecha y Hora' : 'Continue to Date & Time'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2 flex items-center gap-1.5">
                  <Calendar className="w-4 h-4 text-brand-600" />
                  {t.booking.selectDate}
                </label>
                <input
                  type="date"
                  value={selectedDate}
                  min={new Date().toISOString().split('T')[0]}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className="w-full px-4 py-3.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-500 text-slate-800 font-medium text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2 flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-brand-600" />
                  {t.booking.selectTime}
                </label>
                <div className="grid grid-cols-2 gap-2.5">
                  {timeSlots.map((slot) => (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setSelectedTime(slot)}
                      className={`py-3 px-3 rounded-xl border text-xs font-semibold transition-all ${
                        selectedTime === slot
                          ? 'border-brand-600 bg-brand-600 text-white shadow-md shadow-brand-500/25'
                          : 'border-slate-200 bg-slate-50 hover:bg-white text-slate-700'
                      }`}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="w-1/3 py-3.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 font-semibold text-sm transition-colors"
                >
                  {uiLang === 'es' ? 'Atrás' : 'Back'}
                </button>
                <button
                  type="button"
                  onClick={() => setStep(3)}
                  className="w-2/3 py-3.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-bold text-sm flex items-center justify-center gap-2 shadow-md shadow-brand-500/25 transition-all"
                >
                  <span>{uiLang === 'es' ? 'Tus Datos' : 'Student Info'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <form onSubmit={handleConfirm} className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5 flex items-center gap-1">
                  <User className="w-3.5 h-3.5 text-slate-400" />
                  {t.booking.yourName}
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Alex Johnson"
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-500 text-sm"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5 flex items-center gap-1">
                    <Mail className="w-3.5 h-3.5 text-slate-400" />
                    {t.booking.yourEmail}
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="alex@gmail.com"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-500 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5 flex items-center gap-1">
                    <Phone className="w-3.5 h-3.5 text-emerald-500" />
                    {t.booking.yourPhone}
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+971 50 123 4567"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-500 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5 flex items-center gap-1">
                  <MessageSquare className="w-3.5 h-3.5 text-slate-400" />
                  {t.booking.currentGoal}
                </label>
                <textarea
                  rows={2}
                  value={goal}
                  onChange={(e) => setGoal(e.target.value)}
                  placeholder={uiLang === 'es' ? 'Ej. Preparar entrevista de trabajo en inglés / Soltura para viajar' : 'e.g. Job interview prep / Conversational fluency for expat living'}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-500 text-sm resize-none"
                />
              </div>

              {/* Payment details summary */}
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span>{selectedLanguage} • {lessonType === 'trial' ? 'Trial Session (50 min)' : lessonType === 'regular' ? '1-on-1 (50 min)' : '4-Lesson Pack'}</span>
                  <span>{selectedDate} @ {selectedTime}</span>
                </div>
                <div className="flex items-center justify-between font-bold text-slate-900 border-t border-slate-200/60 pt-2 text-sm">
                  <span>Total Amount:</span>
                  <span className="text-base text-brand-700">${prices[lessonType]} USD</span>
                </div>
                {lessonType !== 'trial' && (
                  <div className="flex items-center gap-2 pt-1">
                    <CreditCard className="w-4 h-4 text-slate-400" />
                    <input
                      type="text"
                      disabled
                      value={cardNumber}
                      className="bg-transparent text-xs text-slate-500 font-mono"
                    />
                    <span className="text-[10px] text-emerald-600 font-bold ml-auto flex items-center gap-1">
                      <ShieldCheck className="w-3 h-3" /> Secure Mock Checkout
                    </span>
                  </div>
                )}
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="w-1/3 py-3.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 font-semibold text-sm transition-colors"
                >
                  {uiLang === 'es' ? 'Atrás' : 'Back'}
                </button>
                <button
                  type="submit"
                  className="w-2/3 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/25 transition-all"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>{t.booking.confirmBtn}</span>
                </button>
              </div>
            </form>
          )}

          {step === 4 && createdBooking && (
            <div className="text-center space-y-5 py-2">
              <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto ring-8 ring-emerald-50">
                <CheckCircle2 className="w-9 h-9" />
              </div>

              <div>
                <h4 className="text-xl font-bold text-slate-900">{t.booking.successTitle}</h4>
                <p className="text-sm text-slate-600 mt-1">{t.booking.successDesc}</p>
              </div>

              {/* Booking Summary Box */}
              <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 text-left space-y-3 text-sm">
                <div className="flex justify-between border-b border-slate-200 pb-2">
                  <span className="text-slate-500 font-medium">{uiLang === 'es' ? 'Profesor(a):' : 'Instructor:'}</span>
                  <span className="font-bold text-slate-900">{createdBooking.teacherName}</span>
                </div>
                <div className="flex justify-between border-b border-slate-200 pb-2">
                  <span className="text-slate-500 font-medium">{uiLang === 'es' ? 'Fecha y Hora:' : 'Date & Time:'}</span>
                  <span className="font-bold text-slate-900">{createdBooking.date} @ {createdBooking.time}</span>
                </div>
                <div className="flex justify-between border-b border-slate-200 pb-2">
                  <span className="text-slate-500 font-medium">{uiLang === 'es' ? 'Idioma:' : 'Language:'}</span>
                  <span className="font-bold text-brand-600">{createdBooking.language} Track</span>
                </div>

                <div className="pt-2">
                  <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1 flex items-center gap-1.5">
                    <Video className="w-3.5 h-3.5 text-brand-600" />
                    {t.booking.zoomLinkText}
                  </div>
                  <div className="p-2.5 rounded-xl bg-white border border-slate-200 flex items-center justify-between text-xs font-mono text-slate-700">
                    <span className="truncate mr-2">{createdBooking.zoomLink}</span>
                    <a
                      href={createdBooking.zoomLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3 py-1 rounded-lg bg-brand-600 hover:bg-brand-700 text-white font-sans font-bold flex-shrink-0 transition-colors"
                    >
                      {t.booking.joinZoomBtn}
                    </a>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <a
                  href={`https://calendar.google.com/calendar/render?action=TEMPLATE&text=Language+Lesson+with+Carol+Serra&dates=${createdBooking.date.replace(/-/g, '')}T120000Z/${createdBooking.date.replace(/-/g, '')}T130000Z&details=Be+International+Language+School+Lesson.+Zoom:+${encodeURIComponent(createdBooking.zoomLink)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-3 px-4 rounded-xl border border-slate-300 hover:bg-slate-50 text-slate-800 font-semibold text-xs flex items-center justify-center gap-2 transition-colors"
                >
                  <Calendar className="w-4 h-4 text-brand-600" />
                  {t.booking.addToCalendar}
                </a>

                <button
                  type="button"
                  onClick={handleReset}
                  className="flex-1 py-3 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs transition-colors"
                >
                  {uiLang === 'es' ? 'Cerrar y Ver Mi Panel' : 'Done & View Dashboard'}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
