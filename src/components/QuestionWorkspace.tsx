import { useEffect } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  Flag,
  Send,
  X,
  XCircle,
} from 'lucide-react';
import type {
  AppMode,
  MotivationPair,
  OptionKey,
  QuizQuestion,
} from '../types/quiz';
import { StimulusRenderer } from './StimulusRenderer';
import { NarratorBar } from './NarratorBar';
import { ExplanationPanel } from './ExplanationPanel';

interface QuestionWorkspaceProps {
  mode: Extract<AppMode, 'latihan' | 'tryout'>;
  questions: QuizQuestion[];
  currentIndex: number;
  answers: Record<number, OptionKey>;
  flagged: number[];
  tableScratchpad: Record<number, Record<number, 'B' | 'S'>>;
  tryOutSubmitted: boolean;
  tryOutRemainingSeconds: number;
  motivation: MotivationPair;
  navigatorOpen: boolean;
  explanationOpen: boolean;
  explanationTab: 'formal' | 'quick';
  onSelectAnswer: (questionId: number, option: OptionKey) => void;
  onToggleFlag: (questionId: number) => void;
  onScratchpadToggle: (questionId: number, rowId: number, val: 'B' | 'S') => void;
  onGoToIndex: (idx: number) => void;
  onToggleNavigator: (open: boolean) => void;
  onToggleExplanation: () => void;
  onExplanationTabChange: (tab: 'formal' | 'quick') => void;
  onRequestFinishTryOut: () => void;
  onOpenResults: () => void;
}

function formatTimer(seconds: number): string {
  const safe = Math.max(0, seconds);
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function QuestionWorkspace({
  mode,
  questions,
  currentIndex,
  answers,
  flagged,
  tableScratchpad,
  tryOutSubmitted,
  tryOutRemainingSeconds,
  motivation,
  navigatorOpen,
  explanationOpen,
  explanationTab,
  onSelectAnswer,
  onToggleFlag,
  onScratchpadToggle,
  onGoToIndex,
  onToggleNavigator,
  onToggleExplanation,
  onExplanationTabChange,
  onRequestFinishTryOut,
  onOpenResults,
}: QuestionWorkspaceProps) {
  const question = questions[currentIndex];
  const selectedAnswer = answers[question.id];
  const isFlagged = flagged.includes(question.id);
  const allowExplanations = mode === 'latihan' || tryOutSubmitted;
  const answeredCount = questions.filter((q) => answers[q.id]).length;
  const progressPct = Math.round((answeredCount / questions.length) * 100);
  const isTryOutActive = mode === 'tryout' && !tryOutSubmitted;
  const isTimerLow = isTryOutActive && tryOutRemainingSeconds <= 300;

  // Keyboard shortcuts for quick navigation & selecting A-E
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT')
      ) {
        return;
      }
      if (e.metaKey || e.ctrlKey || e.altKey) return;

      const upper = e.key.toUpperCase();
      if (['A', 'B', 'C', 'D', 'E'].includes(upper) && !tryOutSubmitted) {
        onSelectAnswer(question.id, upper as OptionKey);
      } else if (e.key === 'ArrowRight' && currentIndex < questions.length - 1) {
        onGoToIndex(currentIndex + 1);
      } else if (e.key === 'ArrowLeft' && currentIndex > 0) {
        onGoToIndex(currentIndex - 1);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [currentIndex, questions.length, question.id, tryOutSubmitted, onSelectAnswer, onGoToIndex]);

  return (
    <main className="relative flex-1 academic-grid-bg">
      <div className="mx-auto max-w-5xl px-4 py-5 sm:px-6 sm:py-7">
        {/* Unique motivational quote shown prominently on mobile/tablet */}
        <p className="mb-3 text-xs font-medium text-[#0284C7] lg:hidden">
          {motivation.header}
        </p>

        {/* Sub-toolbar: Mode, Progress, Timer & Flag */}
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-sm font-medium text-slate-600">
            <span className="font-bold text-[#0A192F]">
              {mode === 'tryout'
                ? tryOutSubmitted
                  ? 'Tinjauan Try Out'
                  : 'Mode Try Out'
                : 'Mode Latihan'}
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-mono font-semibold text-[#0052D4] tabular-nums">
              Soal {question.id}/{questions.length}
            </span>
            <span aria-hidden="true">·</span>
            <span>{question.category}</span>
            <span className="hidden sm:inline" aria-hidden="true">·</span>
            <span className="hidden sm:inline text-slate-500">
              {question.formatLabel}
            </span>
          </div>

          <div className="flex items-center gap-2">
            {isTryOutActive && (
              <div
                className={`inline-flex h-9 items-center gap-1.5 rounded-lg border px-3 font-mono text-xs sm:text-sm font-bold tabular-nums ${
                  isTimerLow
                    ? 'border-red-300 bg-red-50 text-red-700'
                    : 'border-slate-200 bg-white text-[#0A192F]'
                }`}
                aria-label={`Sisa waktu ${formatTimer(tryOutRemainingSeconds)}`}
              >
                <Clock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                {formatTimer(tryOutRemainingSeconds)}
              </div>
            )}

            <button
              type="button"
              onClick={() => onToggleFlag(question.id)}
              aria-pressed={isFlagged}
              className={`inline-flex h-9 items-center gap-1.5 rounded-lg border px-3 text-xs font-semibold transition-colors whitespace-nowrap ${
                isFlagged
                  ? 'border-amber-400 bg-amber-50 text-amber-800'
                  : 'border-slate-200 bg-white text-slate-700 hover:border-amber-300'
              }`}
            >
              <Flag className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              {isFlagged ? 'Ditandai' : 'Tandai'}
            </button>
          </div>
        </div>

        {/* Thin Progress Bar */}
        <div className="mb-5">
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-200/80">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#0052D4] to-[#06B6D4] transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>
          <div className="mt-1.5 flex items-center justify-between text-[11.5px] text-slate-500">
            <span className="font-mono tabular-nums">
              Terjawab: {answeredCount} dari {questions.length} ({progressPct}%)
            </span>
            {flagged.length > 0 && (
              <span className="font-medium text-amber-700">
                Ditandai untuk ditinjau: {flagged.length}
              </span>
            )}
          </div>
        </div>

        {/* Multilingual Narrator Bar */}
        <div className="mb-5">
          <NarratorBar
            question={question}
            allowExplanations={allowExplanations}
            explanationOpen={explanationOpen}
            explanationTab={explanationTab}
          />
        </div>

        {/* Question Card inside Animated Colorful Light-Wave Outline */}
        <div className="mechanical-wave-box">
          <article className="mechanical-wave-box-inner p-5 sm:p-7">
            <div className="mb-4 flex items-center justify-between gap-2 border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <span className="font-display text-lg font-extrabold text-[#0A192F] tabular-nums">
                  No. {question.id}
                </span>
                <span className="text-slate-300" aria-hidden="true">/</span>
                <span className="text-xs font-medium text-slate-500">
                  {question.formatLabel}
                </span>
              </div>
              {selectedAnswer && (
                <span className="text-xs font-semibold text-[#0052D4]">
                  Terpilih: {selectedAnswer}
                </span>
              )}
            </div>

            {/* Stimulus */}
            <StimulusRenderer
              questionId={question.id}
              stimulus={question.stimulus}
              scratchpad={tableScratchpad[question.id]}
              onScratchpadToggle={(rowId, val) =>
                onScratchpadToggle(question.id, rowId, val)
              }
            />

            {/* Question Stem */}
            <h2 className="mt-6 text-base sm:text-[17.5px] font-bold leading-snug text-[#0A192F]">
              {question.questionText}
            </h2>

            {/* Interactive A–E Options */}
            <div
              className="mt-5 space-y-2.5"
              role="radiogroup"
              aria-label={`Pilihan jawaban soal nomor ${question.id}`}
            >
              {question.options.map((opt) => {
                const isSelected = selectedAnswer === opt.key;
                const showReviewState = allowExplanations && (explanationOpen || tryOutSubmitted);
                const isCorrectKey = opt.key === question.correctAnswer;

                let stateClasses =
                  'border-slate-200 bg-white text-[#0A192F] hover:border-[#0052D4]/60 hover:bg-[#F4F7FC]';
                let letterClasses = 'bg-slate-100 text-[#0A192F]';

                if (showReviewState && isCorrectKey) {
                  stateClasses = 'border-emerald-500 bg-emerald-50/75 text-[#0A192F]';
                  letterClasses = 'bg-emerald-600 text-white';
                } else if (showReviewState && isSelected && !isCorrectKey) {
                  stateClasses = 'border-red-400 bg-red-50/75 text-[#0A192F]';
                  letterClasses = 'bg-red-600 text-white';
                } else if (isSelected) {
                  stateClasses =
                    'border-[#0052D4] bg-[#0052D4]/[0.06] text-[#0A192F] shadow-xs';
                  letterClasses = 'bg-[#0052D4] text-white';
                }

                return (
                  <button
                    key={opt.key}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    disabled={tryOutSubmitted}
                    onClick={() => onSelectAnswer(question.id, opt.key)}
                    className={`flex min-h-[52px] w-full items-start gap-3.5 rounded-xl border px-4 py-3 text-left transition-all ${stateClasses} ${
                      tryOutSubmitted ? 'cursor-default' : 'cursor-pointer'
                    }`}
                  >
                    <span
                      className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg font-mono text-xs font-bold transition-colors ${letterClasses}`}
                    >
                      {opt.key}
                    </span>
                    <span className="flex-1 text-[15px] leading-relaxed">
                      {opt.text}
                    </span>
                    {showReviewState && isCorrectKey && (
                      <CheckCircle2
                        className="mt-1 h-4 w-4 shrink-0 text-emerald-600"
                        aria-label="Kunci benar"
                      />
                    )}
                    {showReviewState && isSelected && !isCorrectKey && (
                      <XCircle
                        className="mt-1 h-4 w-4 shrink-0 text-red-600"
                        aria-label="Jawaban salah"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Pembahasan (hidden completely during active try out!) */}
            {allowExplanations ? (
              <ExplanationPanel
                question={question}
                selectedAnswer={selectedAnswer}
                isOpen={explanationOpen}
                activeTab={explanationTab}
                onToggleOpen={onToggleExplanation}
                onTabChange={onExplanationTabChange}
              />
            ) : (
              <p className="mt-5 text-xs text-slate-500">
                Mode Try Out aktif: kunci jawaban dan pembahasan disembunyikan hingga Anda
                mengakhiri pengerjaan.
              </p>
            )}
          </article>
        </div>

        {/* Bottom Navigation Bar */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            disabled={currentIndex === 0}
            onClick={() => onGoToIndex(currentIndex - 1)}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-[#0A192F] hover:border-[#0052D4] hover:text-[#0052D4] disabled:opacity-40 transition-colors whitespace-nowrap"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Sebelumnya
          </button>

          <div className="flex flex-wrap items-center gap-2.5">
            {mode === 'tryout' && !tryOutSubmitted && (
              <button
                type="button"
                onClick={onRequestFinishTryOut}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#0A192F] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#112A4A] transition-colors whitespace-nowrap"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                Akhiri Try Out
              </button>
            )}

            {mode === 'latihan' && (
              <button
                type="button"
                onClick={onOpenResults}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#0052D4]/40 bg-[#0052D4]/5 px-4 py-2.5 text-sm font-semibold text-[#0052D4] hover:bg-[#0052D4]/10 transition-colors whitespace-nowrap"
              >
                Lihat Skor IRT
              </button>
            )}

            {tryOutSubmitted && (
              <button
                type="button"
                onClick={onOpenResults}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#0052D4] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#003EA3] transition-colors whitespace-nowrap"
              >
                Kembali ke Hasil
              </button>
            )}

            {currentIndex < questions.length - 1 && (
              <button
                type="button"
                onClick={() => onGoToIndex(currentIndex + 1)}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#0052D4] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#003EA3] transition-colors whitespace-nowrap"
              >
                Berikutnya
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Question Navigator Drawer */}
      {navigatorOpen && (
        <div
          className="fixed inset-0 z-40 flex justify-end bg-[#061020]/50 backdrop-blur-xs"
          onClick={() => onToggleNavigator(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Navigasi daftar nomor soal"
        >
          <div
            className="flex h-full w-full max-w-sm flex-col bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
              <div>
                <h2 className="font-display text-base font-bold text-[#0A192F]">
                  Navigasi Soal (1–{questions.length})
                </h2>
                <p className="text-xs text-slate-500">
                  Terjawab {answeredCount} · Ditandai {flagged.length}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onToggleNavigator(false)}
                aria-label="Tutup panel navigasi soal"
                className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-[#0A192F]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5">
              <div className="grid grid-cols-5 gap-2.5">
                {questions.map((q, idx) => {
                  const ans = answers[q.id];
                  const isCurrent = idx === currentIndex;
                  const qFlagged = flagged.includes(q.id);
                  const showOutcome = tryOutSubmitted;

                  let cls =
                    'border-slate-200 bg-white text-slate-700 hover:border-[#0052D4]';
                  if (showOutcome) {
                    if (!ans) {
                      cls = 'border-slate-200 bg-slate-100 text-slate-500';
                    } else if (ans === q.correctAnswer) {
                      cls = 'border-emerald-500 bg-emerald-500 text-white';
                    } else {
                      cls = 'border-red-500 bg-red-500 text-white';
                    }
                  } else if (ans) {
                    cls = 'border-[#0052D4] bg-[#0052D4] text-white';
                  }

                  return (
                    <button
                      key={q.id}
                      type="button"
                      onClick={() => {
                        onGoToIndex(idx);
                        onToggleNavigator(false);
                      }}
                      aria-label={`Buka soal nomor ${q.id}${
                        ans ? `, terjawab ${ans}` : ', belum terjawab'
                      }${qFlagged ? ', ditandai' : ''}`}
                      className={`relative flex h-11 items-center justify-center rounded-xl border font-mono text-sm font-bold tabular-nums transition-all ${cls} ${
                        isCurrent ? 'ring-2 ring-[#06B6D4] ring-offset-2' : ''
                      }`}
                    >
                      {q.id}
                      {qFlagged && (
                        <Flag
                          className="absolute -right-1 -top-1 h-3.5 w-3.5 fill-amber-400 text-amber-600"
                          aria-hidden="true"
                        />
                      )}
                    </button>
                  );
                })}
              </div>

              <div className="mt-6 space-y-2 border-t border-slate-200 pt-4 text-xs text-slate-600">
                <div className="flex items-center gap-2.5">
                  <span className="h-4 w-4 rounded-sm bg-[#0052D4]" aria-hidden="true" />
                  <span>Sudah terjawab</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <span className="h-4 w-4 rounded-sm border border-slate-300 bg-white" aria-hidden="true" />
                  <span>Belum terjawab</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Flag className="h-4 w-4 fill-amber-400 text-amber-600" aria-hidden="true" />
                  <span>Ditandai untuk ditinjau</span>
                </div>
              </div>
            </div>

            {mode === 'tryout' && !tryOutSubmitted && (
              <div className="border-t border-slate-200 p-4">
                <button
                  type="button"
                  onClick={() => {
                    onToggleNavigator(false);
                    onRequestFinishTryOut();
                  }}
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-[#0A192F] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#112A4A] transition-colors"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  Akhiri Try Out
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </main>
  );
}
