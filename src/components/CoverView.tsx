import { useState } from 'react';
import { ArrowRight, Clock, BookOpenCheck, RotateCcw } from 'lucide-react';
import type { MotivationPair } from '../types/quiz';

interface CoverViewProps {
  motivation: MotivationPair;
  hasSavedProgress: boolean;
  answeredCount: number;
  totalQuestions: number;
  tryOutSubmitted: boolean;
  onStartLatihan: () => void;
  onStartTryOut: () => void;
  onOpenResults: () => void;
  onRequestReset: () => void;
}

const COVER_IMAGE_PATH =
  '/src/assets/images/hero_academic_futuristic_1798381114670.jpg';

export function CoverView({
  motivation,
  hasSavedProgress,
  answeredCount,
  totalQuestions,
  tryOutSubmitted,
  onStartLatihan,
  onStartTryOut,
  onOpenResults,
  onRequestReset,
}: CoverViewProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <main className="relative flex flex-1 items-center academic-grid-bg">
      <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 lg:py-12">
        {/* Unique header motivation visible on mobile/tablet where top bar hides it */}
        <p className="mb-4 text-xs font-medium text-[#0284C7] lg:hidden">
          {motivation.header}
        </p>

        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left column: Identity, Display Title & Primary CTAs */}
          <div className="flex flex-col justify-center lg:col-span-7">
            <div className="text-xs sm:text-sm font-semibold tracking-wide text-[#0052D4]">
              MISTER JONAS <span className="mx-1.5 text-slate-300" aria-hidden="true">·</span> SNBT 2027
            </div>

            <h1 className="mt-3 font-display text-[clamp(2.2rem,5vw,3.9rem)] font-extrabold leading-[1.06] tracking-tight text-[#0A192F] [text-wrap:balance]">
              PENALARAN UMUM GACOR MISTER JONAS 3
            </h1>

            <p className="mt-4 font-display text-sm sm:text-base font-semibold tracking-[0.06em] text-[#0284C7]">
              MASTERING GENERAL REASONING FOR SNBT 2027
            </p>

            <p className="mt-4 max-w-xl text-[15.5px] leading-[1.7] text-slate-600">
              Platform latihan dan simulasi try out Penalaran Umum tingkat lanjut dengan
              stimulus analitis terstruktur, pembahasan dua mode, narator suara
              multibahasa, serta estimasi skor IRT 200–800.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm font-medium text-slate-500">
              <span>{totalQuestions} Soal HOTS</span>
              <span aria-hidden="true">·</span>
              <span>30 Menit Try Out</span>
              <span aria-hidden="true">·</span>
              <span>Pembahasan Formal & Cara Cepat</span>
            </div>

            {/* Action Buttons */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <button
                type="button"
                onClick={onStartLatihan}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#0052D4] px-7 py-3 text-sm font-bold tracking-wide text-white shadow-lg shadow-[#0052D4]/20 hover:bg-[#003EA3] transition-all whitespace-nowrap"
              >
                <BookOpenCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
                MULAI LATIHAN
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onStartTryOut}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-[#0A192F]/20 bg-white px-7 py-3 text-sm font-bold tracking-wide text-[#0A192F] hover:border-[#0052D4] hover:text-[#0052D4] transition-all whitespace-nowrap"
              >
                <Clock className="h-4 w-4 shrink-0" aria-hidden="true" />
                MULAI TRY OUT
              </button>
            </div>

            {/* Saved Progress Bar */}
            {hasSavedProgress && (
              <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-slate-200 pt-4 text-xs sm:text-sm text-slate-600">
                <span>
                  Progres tersimpan:{' '}
                  <strong className="font-mono text-[#0A192F] tabular-nums">
                    {answeredCount}/{totalQuestions}
                  </strong>{' '}
                  soal terjawab
                </span>
                {tryOutSubmitted && (
                  <button
                    type="button"
                    onClick={onOpenResults}
                    className="font-semibold text-[#0052D4] underline underline-offset-4 hover:text-[#003EA3]"
                  >
                    Lihat Skor IRT
                  </button>
                )}
                <button
                  type="button"
                  onClick={onRequestReset}
                  className="inline-flex items-center gap-1 font-semibold text-red-600 hover:text-red-700"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  Reset Progres
                </button>
              </div>
            )}
          </div>

          {/* Right column: Futuristic Academic Visual inside animated wave border */}
          <div className="flex flex-col justify-center lg:col-span-5">
            <div className="mechanical-wave-box">
              <div className="mechanical-wave-box-inner relative overflow-hidden aspect-[4/3] lg:aspect-auto lg:h-[420px]">
                {!imgError ? (
                  <img
                    src={COVER_IMAGE_PATH}
                    alt="Arsitektur akademik futuristik bernuansa putih, biru navy, dan cyan"
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#0A192F] via-[#0052D4] to-[#06B6D4] p-8 text-center text-white">
                    <div className="font-display text-3xl font-extrabold tracking-tight">
                      SNBT 2027
                    </div>
                    <p className="mt-2 text-sm text-cyan-100">
                      Penalaran Umum Tingkat Lanjut
                    </p>
                  </div>
                )}

                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#061020]/75 via-[#061020]/15 to-transparent"
                  aria-hidden="true"
                />

                <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                  <div className="text-xs font-medium text-cyan-200">
                    Mister Jonas · Edisi Ketiga
                  </div>
                  <div className="mt-1 font-display text-lg font-bold leading-snug">
                    Analitis, Terstruktur, Siap Ujian
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
