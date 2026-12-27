import { BookOpen, ChevronDown, ChevronUp, Zap, CheckCircle2, XCircle } from 'lucide-react';
import type { OptionKey, QuizQuestion } from '../types/quiz';

interface ExplanationPanelProps {
  question: QuizQuestion;
  selectedAnswer?: OptionKey;
  isOpen: boolean;
  activeTab: 'formal' | 'quick';
  onToggleOpen: () => void;
  onTabChange: (tab: 'formal' | 'quick') => void;
}

export function ExplanationPanel({
  question,
  selectedAnswer,
  isOpen,
  activeTab,
  onToggleOpen,
  onTabChange,
}: ExplanationPanelProps) {
  const isCorrect = selectedAnswer === question.correctAnswer;

  return (
    <div className="mt-5">
      <button
        type="button"
        onClick={onToggleOpen}
        aria-expanded={isOpen}
        className={`inline-flex min-h-[44px] w-full sm:w-auto items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-bold tracking-wide transition-all whitespace-nowrap ${
          isOpen
            ? 'bg-[#0A192F] text-white hover:bg-[#112A4A]'
            : 'bg-gradient-to-r from-[#0052D4] to-[#0284C7] text-white shadow-sm hover:brightness-110'
        }`}
      >
        <BookOpen className="h-4 w-4 shrink-0" aria-hidden="true" />
        {isOpen ? 'TUTUP PEMBAHASAN' : 'BUKA PEMBAHASAN'}
        {isOpen ? (
          <ChevronUp className="h-4 w-4 shrink-0" aria-hidden="true" />
        ) : (
          <ChevronDown className="h-4 w-4 shrink-0" aria-hidden="true" />
        )}
      </button>

      {isOpen && (
        <div className="mt-4 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          {/* Answer status & mode switcher */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-[#F8FAFC] px-4 py-3 sm:px-5">
            <div className="flex items-center gap-2.5 text-sm font-semibold">
              {selectedAnswer ? (
                isCorrect ? (
                  <>
                    <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" aria-hidden="true" />
                    <span className="text-emerald-700">
                      Jawaban Anda Benar ({selectedAnswer})
                    </span>
                  </>
                ) : (
                  <>
                    <XCircle className="h-4 w-4 text-red-600 shrink-0" aria-hidden="true" />
                    <span className="text-red-700">
                      Kurang Tepat ({selectedAnswer}) · Kunci: {question.correctAnswer}
                    </span>
                  </>
                )
              ) : (
                <span className="text-[#0A192F]">
                  Kunci Jawaban: <span className="font-mono text-[#0052D4]">{question.correctAnswer}</span>
                </span>
              )}
            </div>

            <div
              className="flex items-center gap-1 rounded-lg bg-slate-200/70 p-1"
              role="tablist"
              aria-label="Mode pembahasan"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'formal'}
                onClick={() => onTabChange('formal')}
                className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-bold transition-colors whitespace-nowrap ${
                  activeTab === 'formal'
                    ? 'bg-white text-[#0A192F] shadow-xs'
                    : 'text-slate-600 hover:text-[#0A192F]'
                }`}
              >
                <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                Pembahasan Formal
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'quick'}
                onClick={() => onTabChange('quick')}
                className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-bold transition-colors whitespace-nowrap ${
                  activeTab === 'quick'
                    ? 'bg-white text-[#0052D4] shadow-xs'
                    : 'text-slate-600 hover:text-[#0A192F]'
                }`}
              >
                <Zap className="h-3.5 w-3.5" aria-hidden="true" />
                Cara Cepat
              </button>
            </div>
          </div>

          {/* Content */}
          <div className="p-4 sm:p-6 space-y-5 text-[15px] leading-relaxed text-[#0A192F]/90">
            {activeTab === 'formal' ? (
              <>
                <section>
                  <h4 className="text-xs font-bold tracking-wide text-[#0052D4]">
                    1. Analisis Stimulus
                  </h4>
                  <p className="mt-1.5">{question.formal.analisisStimulus}</p>
                </section>

                <section>
                  <h4 className="text-xs font-bold tracking-wide text-[#0052D4]">
                    2. Informasi Penting
                  </h4>
                  <ul className="mt-1.5 list-disc space-y-1 pl-5 text-slate-700">
                    {question.formal.informasiPenting.map((info, i) => (
                      <li key={i}>{info}</li>
                    ))}
                  </ul>
                </section>

                <section>
                  <h4 className="text-xs font-bold tracking-wide text-[#0052D4]">
                    3. Langkah Penalaran Bertahap
                  </h4>
                  <ol className="mt-1.5 list-decimal space-y-1.5 pl-5 text-slate-700">
                    {question.formal.langkahPenalaran.map((step, i) => (
                      <li key={i}>{step}</li>
                    ))}
                  </ol>
                </section>

                <section className="rounded-xl bg-[#F4F7FC] p-4">
                  <h4 className="text-xs font-bold tracking-wide text-emerald-700">
                    4. Mengapa Opsi {question.correctAnswer} Benar
                  </h4>
                  <p className="mt-1.5 text-[#0A192F]">{question.formal.alasanBenar}</p>
                </section>

                <section>
                  <h4 className="text-xs font-bold tracking-wide text-[#0052D4]">
                    5. Evaluasi Seluruh Pilihan Jawaban
                  </h4>
                  <div className="mt-2 divide-y divide-slate-100 rounded-xl border border-slate-200 overflow-hidden">
                    {question.options.map((opt) => {
                      const right = opt.key === question.correctAnswer;
                      return (
                        <div
                          key={opt.key}
                          className={`flex items-start gap-3 px-3.5 py-2.5 text-sm ${
                            right ? 'bg-emerald-50/70' : 'bg-white'
                          }`}
                        >
                          <span
                            className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md font-mono text-xs font-bold ${
                              right
                                ? 'bg-emerald-600 text-white'
                                : 'bg-slate-200 text-slate-700'
                            }`}
                          >
                            {opt.key}
                          </span>
                          <p className="text-slate-700">
                            {question.formal.alasanOpsiSalah[opt.key]}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </section>

                <section className="border-t border-slate-200 pt-3.5">
                  <p className="text-sm font-bold text-[#0A192F]">
                    Kesimpulan: {question.formal.kesimpulan}
                  </p>
                </section>
              </>
            ) : (
              <>
                <section>
                  <h4 className="text-xs font-bold tracking-wide text-[#0284C7]">
                    Kata Kunci Utama
                  </h4>
                  <p className="mt-1.5 text-sm font-medium text-slate-700">
                    {question.quick.kataKunci.join(' · ')}
                  </p>
                </section>

                <section className="rounded-xl bg-[#06B6D4]/8 p-4 border border-[#06B6D4]/20">
                  <h4 className="text-xs font-bold tracking-wide text-[#0284C7]">
                    Strategi Cepat & Trik Penalaran
                  </h4>
                  <p className="mt-1.5 text-[#0A192F] font-medium">
                    {question.quick.trikCepat}
                  </p>
                </section>

                <section>
                  <h4 className="text-xs font-bold tracking-wide text-[#0284C7]">
                    Eliminasi Kilat
                  </h4>
                  <ul className="mt-1.5 list-disc space-y-1 pl-5 text-slate-700">
                    {question.quick.teknikEliminasi.map((step, i) => (
                      <li key={i}>{step}</li>
                    ))}
                  </ul>
                </section>

                <section className="border-t border-slate-200 pt-3.5">
                  <p className="text-sm font-bold text-[#0052D4]">
                    Ringkasan Eksekusi: {question.quick.ringkasan}
                  </p>
                </section>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
