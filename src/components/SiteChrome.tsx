import {
  Grid3X3,
  Maximize2,
  Minimize2,
  RotateCcw,
} from 'lucide-react';
import type { AppMode, MotivationPair } from '../types/quiz';

interface HeaderProps {
  mode: AppMode;
  motivation: MotivationPair;
  isFullscreen: boolean;
  onGoHome: () => void;
  onToggleFullscreen: () => void;
  onRequestReset: () => void;
  onToggleNavigator?: () => void;
  answeredCount?: number;
  totalQuestions?: number;
}

export function SiteHeader({
  mode,
  motivation,
  isFullscreen,
  onGoHome,
  onToggleFullscreen,
  onRequestReset,
  onToggleNavigator,
  answeredCount = 0,
  totalQuestions = 30,
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-2.5 sm:px-6">
        {/* Zone 1: Single-line brand mark */}
        <button
          type="button"
          onClick={onGoHome}
          className="font-display text-sm sm:text-base font-extrabold tracking-tight text-[#0A192F] hover:text-[#0052D4] transition-colors whitespace-nowrap shrink-0 text-left"
        >
          Mister Jonas 3
        </button>

        {/* Zone 2: Unique motivational header quote (desktop/tablet) */}
        <p className="hidden lg:block min-w-0 truncate text-xs font-medium text-slate-600">
          {motivation.header}
        </p>

        {/* Zone 3: Real functional actions */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          {(mode === 'latihan' || mode === 'tryout') && onToggleNavigator && (
            <button
              type="button"
              onClick={onToggleNavigator}
              aria-label="Buka daftar nomor soal"
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 sm:px-3 text-xs font-semibold text-[#0A192F] hover:border-[#0052D4]/50 hover:text-[#0052D4] transition-colors whitespace-nowrap shrink-0"
            >
              <Grid3X3 className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="font-mono tabular-nums">
                {answeredCount}/{totalQuestions}
              </span>
            </button>
          )}

          <button
            type="button"
            onClick={onToggleFullscreen}
            aria-label={isFullscreen ? 'Keluar layar penuh' : 'Masuk layar penuh'}
            title={isFullscreen ? 'Keluar layar penuh' : 'Layar penuh'}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 sm:px-3 text-xs font-semibold text-[#0A192F] hover:border-[#0052D4]/50 hover:text-[#0052D4] transition-colors whitespace-nowrap shrink-0"
          >
            {isFullscreen ? (
              <Minimize2 className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
            )}
            <span className="hidden sm:inline">
              {isFullscreen ? 'Keluar Fullscreen' : 'Fullscreen'}
            </span>
          </button>

          {mode !== 'cover' && (
            <button
              type="button"
              onClick={onRequestReset}
              aria-label="Reset progres pengerjaan"
              title="Reset progres"
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-red-200 bg-red-50/70 px-2.5 sm:px-3 text-xs font-semibold text-red-700 hover:bg-red-100 transition-colors whitespace-nowrap shrink-0"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Reset Progres</span>
            </button>
          )}
        </div>
      </div>

      {/* Subtle shimmer bar along header base */}
      <div className="wave-accent-track opacity-80" aria-hidden="true">
        <div className="wave-accent-strip" />
      </div>
    </header>
  );
}

interface FooterProps {
  motivation: MotivationPair;
  slideLabel: string;
}

export function SiteFooter({ motivation, slideLabel }: FooterProps) {
  return (
    <footer className="mt-auto border-t border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p className="text-xs sm:text-[13px] font-medium leading-relaxed text-slate-600">
          “{motivation.footer}”
        </p>
        <div className="flex items-center gap-2 text-xs text-slate-400 whitespace-nowrap shrink-0">
          <span>{slideLabel}</span>
          <span aria-hidden="true">·</span>
          <span>Mister Jonas</span>
        </div>
      </div>
    </footer>
  );
}
