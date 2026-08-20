import React, { useState } from 'react';
import { X, CheckCircle2, AlertCircle, Award, Sparkles, ArrowRight, RotateCcw, BrainCircuit } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { useData } from '../../context/DataContext';
import { englishDiagnosticQuestions, spanishDiagnosticQuestions } from '../../data/initialData';

interface DiagnosticModalProps {
  isOpen: boolean;
  onClose: () => void;
  onBookTrial: () => void;
}

export const DiagnosticModal: React.FC<DiagnosticModalProps> = ({
  isOpen,
  onClose,
  onBookTrial
}) => {
  const { t, language: uiLang } = useLanguage();
  const { saveDiagnosticResult } = useData();

  const [selectedLanguage, setSelectedLanguage] = useState<'English' | 'Spanish' | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [showExplanation, setShowExplanation] = useState(false);
  const [isFinished, setIsFinished] = useState(false);
  const [savedResult, setSavedResult] = useState<any>(null);

  if (!isOpen) return null;

  const questions = selectedLanguage === 'Spanish' ? spanishDiagnosticQuestions : englishDiagnosticQuestions;
  const currentQ = questions[currentIndex];

  const handleStart = (lang: 'English' | 'Spanish') => {
    setSelectedLanguage(lang);
    setCurrentIndex(0);
    setSelectedOption(null);
    setScore(0);
    setShowExplanation(false);
    setIsFinished(false);
  };

  const handleSelectOption = (idx: number) => {
    if (showExplanation) return;
    setSelectedOption(idx);
  };

  const handleConfirmAnswer = () => {
    if (selectedOption === null) return;
    
    const isCorrect = selectedOption === currentQ.correctAnswer;
    if (isCorrect) {
      setScore((prev) => prev + 1);
    }
    setShowExplanation(true);
  };

  const handleNextQuestion = () => {
    setShowExplanation(false);
    setSelectedOption(null);

    if (currentIndex + 1 < questions.length) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      // Calculate final level
      const finalScore = score + (selectedOption === currentQ.correctAnswer ? 0 : 0); // already updated
      const percentage = Math.round((score / questions.length) * 100);

      let estimatedLevel = 'A1 Beginner';
      let track = 'Foundational Immersion & Grammar Deconstruction';
      let feedbackText = 'Great starting point! Focus on building high-frequency vocabulary and daily speaking habits.';

      if (score === 5) {
        estimatedLevel = 'C1 Advanced';
        track = 'Executive Business Mastery & Accent Softening';
        feedbackText = 'Exceptional linguistic precision and nuanced comprehension. Ready for high-stakes professional simulations.';
      } else if (score >= 4) {
        estimatedLevel = 'B2 Upper Intermediate';
        track = 'Professional Fluency & Spontaneous Discussion';
        feedbackText = 'Strong core grammar and good expression. Focus on idioms, complex connectors, and eliminating pauses.';
      } else if (score >= 3) {
        estimatedLevel = 'B1 Intermediate';
        track = 'Conversational Expansion & Past Tense Mastery';
        feedbackText = 'Solid understanding of basics. Need more speaking immersion to transition from translating in your head to natural flow.';
      } else if (score >= 2) {
        estimatedLevel = 'A2 Elementary';
        track = 'Structured Foundations & Conversational Confidence';
        feedbackText = 'Good basic grasp. Ready to expand vocabulary and master compound tenses.';
      }

      const res = saveDiagnosticResult({
        language: selectedLanguage!,
        score: score,
        totalQuestions: questions.length,
        percentage: percentage,
        estimatedLevel: estimatedLevel,
        recommendedTrack: track,
        feedback: feedbackText
      });

      setSavedResult(res);
      setIsFinished(true);
    }
  };

  const handleReset = () => {
    setSelectedLanguage(null);
    setCurrentIndex(0);
    setSelectedOption(null);
    setScore(0);
    setShowExplanation(false);
    setIsFinished(false);
    setSavedResult(null);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-sm overflow-y-auto animate-fadeIn">
      <div className="relative w-full max-w-xl bg-white rounded-3xl shadow-2xl border border-slate-100 overflow-hidden my-8">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-brand-900 via-indigo-900 to-slate-900 p-6 text-white relative">
          <button
            onClick={onClose}
            className="absolute top-5 right-5 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-2 mb-2">
            <span className="px-3 py-1 rounded-full bg-brand-500/30 border border-brand-400/40 text-[11px] font-bold uppercase tracking-wider text-brand-200 flex items-center gap-1.5">
              <BrainCircuit className="w-3.5 h-3.5 text-coral-400" />
              {t.diagnostic.tagline}
            </span>
          </div>

          <h3 className="font-display text-2xl font-bold">{t.diagnostic.title}</h3>
          <p className="text-sm text-slate-300 mt-1">{t.diagnostic.desc}</p>
        </div>

        {/* Modal Body */}
        <div className="p-6 md:p-8">
          {!selectedLanguage && (
            <div className="space-y-6 text-center py-4">
              <p className="text-slate-600 font-medium text-sm">
                {t.diagnostic.selectLanguage}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <button
                  type="button"
                  onClick={() => handleStart('English')}
                  className="p-6 rounded-2xl border-2 border-slate-200 hover:border-brand-600 hover:bg-brand-50/40 text-left transition-all group flex flex-col justify-between"
                >
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-3xl">🇬🇧</span>
                    <span className="px-2.5 py-1 rounded-full bg-brand-100 text-brand-700 text-xs font-bold">
                      5 Questions
                    </span>
                  </div>
                  <div>
                    <h4 className="font-bold text-base text-slate-900 group-hover:text-brand-600">
                      {t.diagnostic.startEnglish}
                    </h4>
                    <p className="text-xs text-slate-500 mt-1">
                      Grammar, business phrasing & natural structures (A1 - C1).
                    </p>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => handleStart('Spanish')}
                  className="p-6 rounded-2xl border-2 border-slate-200 hover:border-brand-600 hover:bg-brand-50/40 text-left transition-all group flex flex-col justify-between"
                >
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-3xl">🇪🇸</span>
                    <span className="px-2.5 py-1 rounded-full bg-brand-100 text-brand-700 text-xs font-bold">
                      5 Preguntas
                    </span>
                  </div>
                  <div>
                    <h4 className="font-bold text-base text-slate-900 group-hover:text-brand-600">
                      {t.diagnostic.startSpanish}
                    </h4>
                    <p className="text-xs text-slate-500 mt-1">
                      Subjuntivo, tiempos pasados y soltura conversacional.
                    </p>
                  </div>
                </button>
              </div>
            </div>
          )}

          {selectedLanguage && !isFinished && (
            <div className="space-y-6">
              {/* Progress & Question Counter */}
              <div className="flex items-center justify-between text-xs font-bold text-slate-500 uppercase tracking-wider">
                <span className="flex items-center gap-1.5 text-brand-600 font-extrabold">
                  {selectedLanguage} Test • Level {currentQ.level}
                </span>
                <span>
                  {t.diagnostic.question} {currentIndex + 1} {t.diagnostic.of} {questions.length}
                </span>
              </div>

              {/* Progress bar */}
              <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-brand-600 to-indigo-600 transition-all duration-300 rounded-full"
                  style={{ width: `${((currentIndex + 1) / questions.length) * 100}%` }}
                />
              </div>

              {/* Question Text */}
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
                <p className="text-base font-bold text-slate-900 leading-snug">
                  {currentQ.question}
                </p>
              </div>

              {/* Options */}
              <div className="space-y-2.5">
                {currentQ.options.map((opt, idx) => {
                  let styleClass = 'border-slate-200 hover:border-slate-300 bg-white text-slate-800';

                  if (showExplanation) {
                    if (idx === currentQ.correctAnswer) {
                      styleClass = 'border-emerald-500 bg-emerald-50 text-emerald-950 font-bold';
                    } else if (idx === selectedOption) {
                      styleClass = 'border-red-500 bg-red-50 text-red-950 line-through';
                    } else {
                      styleClass = 'border-slate-100 bg-slate-50 text-slate-400 opacity-60';
                    }
                  } else if (selectedOption === idx) {
                    styleClass = 'border-brand-600 bg-brand-50 text-brand-900 font-bold ring-2 ring-brand-500/20';
                  }

                  return (
                    <button
                      key={idx}
                      type="button"
                      disabled={showExplanation}
                      onClick={() => handleSelectOption(idx)}
                      className={`w-full p-4 rounded-2xl border text-left text-sm transition-all flex items-start gap-3 ${styleClass}`}
                    >
                      <span className="w-6 h-6 rounded-full border border-current flex-shrink-0 flex items-center justify-center text-xs font-bold">
                        {String.fromCharCode(65 + idx)}
                      </span>
                      <span>{opt}</span>
                    </button>
                  );
                })}
              </div>

              {/* Explanation Card */}
              {showExplanation && (
                <div className={`p-4 rounded-2xl text-xs space-y-1 animate-fadeIn ${
                  selectedOption === currentQ.correctAnswer ? 'bg-emerald-50 border border-emerald-200 text-emerald-900' : 'bg-amber-50 border border-amber-200 text-amber-900'
                }`}>
                  <div className="font-bold flex items-center gap-1.5">
                    {selectedOption === currentQ.correctAnswer ? (
                      <>
                        <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                        <span>Correct! Well done.</span>
                      </>
                    ) : (
                      <>
                        <AlertCircle className="w-4 h-4 text-amber-600" />
                        <span>Takeaway Note:</span>
                      </>
                    )}
                  </div>
                  <p className="text-slate-700 font-medium">
                    {uiLang === 'es' ? currentQ.explanationEs : currentQ.explanation}
                  </p>
                </div>
              )}

              {/* Action Button */}
              <div className="pt-2">
                {!showExplanation ? (
                  <button
                    type="button"
                    disabled={selectedOption === null}
                    onClick={handleConfirmAnswer}
                    className="w-full py-4 rounded-2xl bg-brand-600 hover:bg-brand-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold text-sm shadow-md shadow-brand-500/25 transition-all"
                  >
                    {t.diagnostic.submitAnswer}
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleNextQuestion}
                    className="w-full py-4 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm flex items-center justify-center gap-2 shadow-lg transition-all"
                  >
                    <span>{currentIndex + 1 === questions.length ? t.diagnostic.viewResult : 'Next Question'}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          )}

          {isFinished && savedResult && (
            <div className="text-center space-y-6 py-2">
              <div className="w-16 h-16 rounded-full bg-brand-100 text-brand-600 flex items-center justify-center mx-auto ring-8 ring-brand-50">
                <Award className="w-9 h-9" />
              </div>

              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  {t.diagnostic.resultTitle}
                </span>
                <h4 className="text-3xl font-extrabold text-slate-900 mt-1">
                  {savedResult.estimatedLevel}
                </h4>
                <p className="text-xs text-brand-600 font-bold mt-1">
                  Score: {savedResult.score}/{savedResult.totalQuestions} ({savedResult.percentage}% Accuracy)
                </p>
              </div>

              {/* Assessment Breakdown Box */}
              <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 text-left space-y-3 text-sm">
                <div>
                  <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                    {t.diagnostic.recommendedTitle}
                  </span>
                  <div className="font-bold text-slate-900 text-base mt-0.5">
                    {savedResult.recommendedTrack}
                  </div>
                </div>

                <p className="text-xs text-slate-600 leading-relaxed border-t border-slate-200/80 pt-2">
                  {savedResult.feedback}
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <button
                  type="button"
                  onClick={handleReset}
                  className="py-3.5 px-4 rounded-xl border border-slate-300 hover:bg-slate-50 text-slate-700 font-semibold text-xs flex items-center justify-center gap-1.5 transition-colors"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>{uiLang === 'es' ? 'Repetir Test' : 'Retake Test'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onBookTrial();
                  }}
                  className="flex-1 py-3.5 px-4 rounded-xl bg-coral-500 hover:bg-coral-600 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-lg shadow-coral-500/25 transition-all"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>{t.diagnostic.bookRecommendation}</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
