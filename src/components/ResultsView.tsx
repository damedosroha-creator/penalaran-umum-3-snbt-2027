import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Eye,
  MinusCircle,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import type { MotivationPair, OptionKey, QuizQuestion } from '../types/quiz';
import { calculateIrtReport } from '../utils/irt';

interface ResultsViewProps {
  questions: QuizQuestion[];
  answers: Record<number, OptionKey>;
  flagged: number[];
  motivation: MotivationPair;
  onReviewQuestion: (index: number) => void;
  onBackToCover: () => void;
  onRequestReset: () => void;
}

type ReviewFilter = 'all' | 'correct' | 'wrong' | 'empty' | 'flagged';

function ScoreGauge({ score }: { score: number }) {
  const clamped = Math.max(200, Math.min(800, score));
  const pct = (clamped - 200) / 600;
  const r = 74;
  const circ = 2 * Math.PI * r;
  const arcLen = circ * 0.72;
  const dashOffset = arcLen * (1 - pct);

  return (
    <div className="relative flex flex-col items-center justify-center">
      <svg
        width="208"
        height="182"
        viewBox="0 0 208 182"
        aria-label={`Skor IRT ${clamped} dari rentang 200 sampai 800`}
        role="img"
      >
        <defs>
          <linearGradient id="irtGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#0052D4" />
            <stop offset="100%" stopColor="#06B6D4" />
          </linearGradient>
        </defs>
        <g transform="rotate(140 104 98)">
          <circle
            cx="104"
            cy="98"
            r={r}
            fill="none"
            stroke="#E2E8F0"
            strokeWidth="14"
            strokeLinecap="round"
            strokeDasharray={`${arcLen} ${circ}`}
          />
          <circle
            cx="104"
            cy="98"
            r={r}
            fill="none"
            stroke="url(#irtGrad)"
            strokeWidth="14"
            strokeLinecap="round"
            strokeDasharray={`${arcLen} ${circ}`}
            strokeDashoffset={dashOffset}
            className="transition-all duration-700"
          />
        </g>
        <text
          x="104"
          y="96"
          textAnchor="middle"
          fontSize="42"
          fontWeight="800"
          fill="#0A192F"
          fontFamily="IBM Plex Mono, monospace"
        >
          {clamped}
        </text>
        <text
          x="104"
          y="118"
          textAnchor="middle"
          fontSize="11.5"
          fontWeight="600"
          fill="#64748B"
        >
          SKALA IRT 200–800
        </text>
        <text
          x="44"
          y="172"
          textAnchor="middle"
          fontSize="11"
          fontWeight="600"
          fill="#64748B"
          fontFamily="IBM Plex Mono, monospace"
        >
          200
        </text>
        <text
          x="164"
          y="172"
          textAnchor="middle"
          fontSize="11"
          fontWeight="600"
          fill="#64748B"
          fontFamily="IBM Plex Mono, monospace"
        >
          800
        </text>
      </svg>
    </div>
  );
}

export function ResultsView({
  questions,
  answers,
  flagged,
  motivation,
  onReviewQuestion,
  onBackToCover,
  onRequestReset,
}: ResultsViewProps) {
  const [filter, setFilter] = useState<ReviewFilter>('all');
  const report = useMemo(
    () => calculateIrtReport(questions, answers),
    [questions, answers]
  );

  const filteredQuestions = useMemo(() => {
    return questions
      .map((q, index) => ({ q, index }))
      .filter(({ q }) => {
        const ans = answers[q.id];
        if (filter === 'correct') return ans === q.correctAnswer;
        if (filter === 'wrong') return Boolean(ans) && ans !== q.correctAnswer;
        if (filter === 'empty') return !ans;
        if (filter === 'flagged') return flagged.includes(q.id);
        return true;
      });
  }, [questions, answers, flagged, filter]);

  return (
    <main className="flex-1 academic-grid-bg">
      <div className="mx-auto max-w-5xl px-4 py-7 sm:px-6 sm:py-10">
        <p className="mb-3 text-xs font-medium text-[#0284C7] lg:hidden">
          {motivation.header}
        </p>

        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="text-xs font-semibold text-[#0052D4]">
              Laporan Evaluasi · Penalaran Umum SNBT 2027
            </div>
            <h1 className="mt-1 font-display text-2xl sm:text-3xl font-extrabold text-[#0A192F]">
              Hasil & Estimasi Skor IRT 3PL
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={onBackToCover}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-[#0A192F] hover:border-[#0052D4] hover:text-[#0052D4] transition-colors whitespace-nowrap"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Beranda
            </button>
            <button
              type="button"
              onClick={onRequestReset}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-2 text-sm font-semibold text-red-700 hover:bg-red-100 transition-colors whitespace-nowrap"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              Ulangi dari Awal
            </button>
          </div>
        </div>

        {/* Score Overview Card */}
        <div className="mechanical-wave-box">
          <div className="mechanical-wave-box-inner grid grid-cols-1 gap-6 p-6 md:grid-cols-12 md:items-center">
            <div className="flex justify-center md:col-span-4">
              <ScoreGauge score={report.irtScore} />
            </div>

            <div className="space-y-4 md:col-span-8">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h2 className="font-display text-xl font-bold text-[#0A192F]">
                  {report.levelLabel}
                </h2>
                <span className="font-mono text-xs font-semibold text-slate-500 tabular-nums">
                  Estimasi kemampuan θ = {report.theta.toFixed(3)} · Akurasi mentah{' '}
                  {report.rawPct}%
                </span>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div className="rounded-xl bg-emerald-50/80 border border-emerald-200/70 p-3.5 text-center">
                  <div className="flex items-center justify-center gap-1.5 text-xs font-semibold text-emerald-700">
                    <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                    Benar
                  </div>
                  <div className="mt-1 font-mono text-2xl font-bold text-emerald-800 tabular-nums">
                    {report.correctCount}
                  </div>
                </div>
                <div className="rounded-xl bg-red-50/80 border border-red-200/70 p-3.5 text-center">
                  <div className="flex items-center justify-center gap-1.5 text-xs font-semibold text-red-700">
                    <XCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    Salah
                  </div>
                  <div className="mt-1 font-mono text-2xl font-bold text-red-800 tabular-nums">
                    {report.wrongCount}
                  </div>
                </div>
                <div className="rounded-xl bg-slate-100/90 border border-slate-200 p-3.5 text-center">
                  <div className="flex items-center justify-center gap-1.5 text-xs font-semibold text-slate-600">
                    <MinusCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    Kosong
                  </div>
                  <div className="mt-1 font-mono text-2xl font-bold text-slate-800 tabular-nums">
                    {report.unansweredCount}
                  </div>
                </div>
              </div>

              <p className="text-sm leading-relaxed text-slate-700">
                {report.analysisSummary}
              </p>
              <p className="text-sm font-medium leading-relaxed text-[#0052D4]">
                {report.recommendation}
              </p>
              <p className="text-xs leading-relaxed text-slate-500">
                {report.isSimulatedDisclaimer}
              </p>
            </div>
          </div>
        </div>

        {/* Competency Breakdown */}
        <section className="mt-7 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
          <h2 className="font-display text-lg font-bold text-[#0A192F]">
            Analisis per Kompetensi Penalaran
          </h2>
          <div className="mt-4 space-y-4">
            {report.breakdown.map((b) => (
              <div key={b.category}>
                <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
                  <span className="font-semibold text-[#0A192F]">{b.category}</span>
                  <span className="font-mono text-xs font-semibold text-slate-600 tabular-nums">
                    {b.correct}/{b.total} benar · {b.accuracyPct}%
                  </span>
                </div>
                <div className="mt-1.5 h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#0A192F] via-[#0052D4] to-[#06B6D4] transition-all duration-500"
                    style={{ width: `${b.accuracyPct}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Question Review List */}
        <section className="mt-7 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-display text-lg font-bold text-[#0A192F]">
              Tinjau Soal & Pembahasan
            </h2>
            <div className="flex flex-wrap items-center gap-1 rounded-lg bg-slate-100 p-1">
              {(
                [
                  ['all', 'Semua'],
                  ['correct', 'Benar'],
                  ['wrong', 'Salah'],
                  ['empty', 'Kosong'],
                  ['flagged', 'Ditandai'],
                ] as [ReviewFilter, string][]
              ).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setFilter(key)}
                  className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                    filter === key
                      ? 'bg-white text-[#0A192F] shadow-xs'
                      : 'text-slate-600 hover:text-[#0A192F]'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          {filteredQuestions.length === 0 ? (
            <p className="mt-5 text-sm text-slate-500">
              Tidak ada soal pada kategori filter ini.
            </p>
          ) : (
            <div className="mt-4 divide-y divide-slate-100">
              {filteredQuestions.map(({ q, index }) => {
                const ans = answers[q.id];
                const isRight = ans === q.correctAnswer;
                return (
                  <div
                    key={q.id}
                    className="flex flex-wrap items-center justify-between gap-3 py-3"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-x-2 text-xs text-slate-500">
                        <span className="font-mono font-bold text-[#0A192F]">
                          No. {q.id}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{q.category}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono">
                          b={q.irt.b.toFixed(2)}
                        </span>
                      </div>
                      <p className="mt-0.5 truncate text-sm font-medium text-[#0A192F]">
                        {q.questionText}
                      </p>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      <span
                        className={`text-xs font-bold font-mono tabular-nums ${
                          !ans
                            ? 'text-slate-500'
                            : isRight
                            ? 'text-emerald-700'
                            : 'text-red-700'
                        }`}
                      >
                        {!ans
                          ? `Kosong (Kunci ${q.correctAnswer})`
                          : isRight
                          ? `${ans} · Benar`
                          : `${ans} → Kunci ${q.correctAnswer}`}
                      </span>
                      <button
                        type="button"
                        onClick={() => onReviewQuestion(index)}
                        className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 text-xs font-semibold text-[#0052D4] hover:border-[#0052D4] transition-colors whitespace-nowrap"
                      >
                        <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                        Bahasan
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
