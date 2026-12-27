/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { QUIZ_QUESTIONS, TRYOUT_DURATION_SECONDS } from './data/questions';
import { getMotivationForSlide } from './data/motivations';
import type { OptionKey, QuizProgressState } from './types/quiz';
import { clearProgress, createInitialProgress, loadProgress, saveProgress } from './utils/storage';
import { SiteFooter, SiteHeader } from './components/SiteChrome';
import { CoverView } from './components/CoverView';
import { QuestionWorkspace } from './components/QuestionWorkspace';
import { ResultsView } from './components/ResultsView';
import { ConfirmModal } from './components/ConfirmModal';

export default function App() {
  const [state, setState] = useState<QuizProgressState>(() => {
    const loaded = loadProgress();
    const params = new URLSearchParams(window.location.search);
    if (params.get('autostart') === '1' && loaded.mode === 'cover') {
      return { ...loaded, mode: 'latihan' };
    }
    return loaded;
  });

  const [navigatorOpen, setNavigatorOpen] = useState(false);
  const [explanationOpen, setExplanationOpen] = useState(false);
  const [explanationTab, setExplanationTab] = useState<'formal' | 'quick'>('formal');
  const [resetModalOpen, setResetModalOpen] = useState(false);
  const [finishModalOpen, setFinishModalOpen] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  // Persist progress automatically to localStorage
  useEffect(() => {
    saveProgress(state);
  }, [state]);

  // Keep fullscreen state synced with browser Fullscreen API
  useEffect(() => {
    const onFullscreenChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', onFullscreenChange);
  }, []);

  // Countdown timer during active Try Out
  useEffect(() => {
    if (state.mode !== 'tryout' || state.tryOutSubmitted) return;
    const timer = window.setInterval(() => {
      setState((prev) => {
        if (prev.mode !== 'tryout' || prev.tryOutSubmitted) return prev;
        if (prev.tryOutRemainingSeconds <= 1) {
          return {
            ...prev,
            tryOutRemainingSeconds: 0,
            tryOutSubmitted: true,
            mode: 'results',
          };
        }
        return {
          ...prev,
          tryOutRemainingSeconds: prev.tryOutRemainingSeconds - 1,
        };
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [state.mode, state.tryOutSubmitted]);

  const handleToggleFullscreen = useCallback(async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Ignore if environment denies fullscreen permission
    }
  }, []);

  const handleStartLatihan = () => {
    setExplanationOpen(false);
    setState((prev) => ({
      ...prev,
      mode: 'latihan',
    }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStartTryOut = () => {
    setExplanationOpen(false);
    setState((prev) => {
      if (prev.tryOutSubmitted) {
        return {
          ...createInitialProgress(),
          mode: 'tryout',
          tryOutStartedAt: Date.now(),
          tryOutRemainingSeconds: TRYOUT_DURATION_SECONDS,
        };
      }
      return {
        ...prev,
        mode: 'tryout',
        tryOutStartedAt: prev.tryOutStartedAt ?? Date.now(),
        tryOutRemainingSeconds:
          prev.tryOutRemainingSeconds > 0
            ? prev.tryOutRemainingSeconds
            : TRYOUT_DURATION_SECONDS,
      };
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectAnswer = useCallback((questionId: number, option: OptionKey) => {
    setState((prev) => ({
      ...prev,
      answers: {
        ...prev.answers,
        [questionId]: option,
      },
    }));
  }, []);

  const handleToggleFlag = useCallback((questionId: number) => {
    setState((prev) => {
      const exists = prev.flagged.includes(questionId);
      return {
        ...prev,
        flagged: exists
          ? prev.flagged.filter((id) => id !== questionId)
          : [...prev.flagged, questionId],
      };
    });
  }, []);

  const handleScratchpadToggle = useCallback(
    (questionId: number, rowId: number, val: 'B' | 'S') => {
      setState((prev) => {
        const currentRowMap = prev.tableScratchpad[questionId] ?? {};
        const nextRowMap = { ...currentRowMap };
        if (nextRowMap[rowId] === val) {
          delete nextRowMap[rowId];
        } else {
          nextRowMap[rowId] = val;
        }
        return {
          ...prev,
          tableScratchpad: {
            ...prev.tableScratchpad,
            [questionId]: nextRowMap,
          },
        };
      });
    },
    []
  );

  const handleGoToIndex = useCallback((idx: number) => {
    const safeIdx = Math.max(0, Math.min(QUIZ_QUESTIONS.length - 1, idx));
    setExplanationOpen(false);
    setState((prev) => ({
      ...prev,
      currentIndex: safeIdx,
    }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleConfirmFinishTryOut = () => {
    setFinishModalOpen(false);
    setExplanationOpen(false);
    setState((prev) => ({
      ...prev,
      tryOutSubmitted: true,
      mode: 'results',
    }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleConfirmReset = () => {
    setResetModalOpen(false);
    setNavigatorOpen(false);
    setExplanationOpen(false);
    setExplanationTab('formal');
    clearProgress();
    setState(createInitialProgress());
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleReviewQuestion = (index: number) => {
    setExplanationOpen(true);
    setState((prev) => ({
      ...prev,
      mode: 'tryout',
      tryOutSubmitted: true,
      currentIndex: index,
    }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const answeredCount = QUIZ_QUESTIONS.filter((q) => state.answers[q.id]).length;
  const hasSavedProgress =
    answeredCount > 0 || state.flagged.length > 0 || state.tryOutSubmitted;

  const motivationKey =
    state.mode === 'cover'
      ? 'cover'
      : state.mode === 'results'
      ? 'results'
      : `q${QUIZ_QUESTIONS[state.currentIndex]?.id ?? 1}`;
  const motivation = getMotivationForSlide(motivationKey);

  const slideLabel =
    state.mode === 'cover'
      ? 'Cover'
      : state.mode === 'results'
      ? 'Hasil IRT'
      : `Slide ${QUIZ_QUESTIONS[state.currentIndex]?.id ?? 1}/${QUIZ_QUESTIONS.length}`;

  return (
    <div className="flex min-h-screen flex-col bg-[#F4F7FC] text-[#0A192F]">
      <SiteHeader
        mode={state.mode}
        motivation={motivation}
        isFullscreen={isFullscreen}
        onGoHome={() => {
          setState((prev) => ({ ...prev, mode: 'cover' }));
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onToggleFullscreen={handleToggleFullscreen}
        onRequestReset={() => setResetModalOpen(true)}
        onToggleNavigator={
          state.mode === 'latihan' || state.mode === 'tryout'
            ? () => setNavigatorOpen((prev) => !prev)
            : undefined
        }
        answeredCount={answeredCount}
        totalQuestions={QUIZ_QUESTIONS.length}
      />

      {state.mode === 'cover' && (
        <CoverView
          motivation={motivation}
          hasSavedProgress={hasSavedProgress}
          answeredCount={answeredCount}
          totalQuestions={QUIZ_QUESTIONS.length}
          tryOutSubmitted={state.tryOutSubmitted}
          onStartLatihan={handleStartLatihan}
          onStartTryOut={handleStartTryOut}
          onOpenResults={() => {
            setState((prev) => ({ ...prev, mode: 'results' }));
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onRequestReset={() => setResetModalOpen(true)}
        />
      )}

      {(state.mode === 'latihan' || state.mode === 'tryout') && (
        <QuestionWorkspace
          mode={state.mode}
          questions={QUIZ_QUESTIONS}
          currentIndex={state.currentIndex}
          answers={state.answers}
          flagged={state.flagged}
          tableScratchpad={state.tableScratchpad}
          tryOutSubmitted={state.tryOutSubmitted}
          tryOutRemainingSeconds={state.tryOutRemainingSeconds}
          motivation={motivation}
          navigatorOpen={navigatorOpen}
          explanationOpen={explanationOpen}
          explanationTab={explanationTab}
          onSelectAnswer={handleSelectAnswer}
          onToggleFlag={handleToggleFlag}
          onScratchpadToggle={handleScratchpadToggle}
          onGoToIndex={handleGoToIndex}
          onToggleNavigator={setNavigatorOpen}
          onToggleExplanation={() => setExplanationOpen((prev) => !prev)}
          onExplanationTabChange={setExplanationTab}
          onRequestFinishTryOut={() => setFinishModalOpen(true)}
          onOpenResults={() => {
            setState((prev) => ({ ...prev, mode: 'results' }));
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        />
      )}

      {state.mode === 'results' && (
        <ResultsView
          questions={QUIZ_QUESTIONS}
          answers={state.answers}
          flagged={state.flagged}
          motivation={motivation}
          onReviewQuestion={handleReviewQuestion}
          onBackToCover={() => {
            setState((prev) => ({ ...prev, mode: 'cover' }));
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onRequestReset={() => setResetModalOpen(true)}
        />
      )}

      <SiteFooter motivation={motivation} slideLabel={slideLabel} />

      {/* Confirmation: Reset Progres */}
      <ConfirmModal
        open={resetModalOpen}
        title="Reset Seluruh Progres?"
        message="Semua jawaban, tanda tinjauan, coret-coret tabel, dan sisa waktu try out yang tersimpan akan dihapus permanen. Anda akan memulai kembali dari awal."
        confirmLabel="Ya, Reset Progres"
        cancelLabel="Batal"
        variant="danger"
        onConfirm={handleConfirmReset}
        onCancel={() => setResetModalOpen(false)}
      />

      {/* Confirmation: Akhiri Try Out */}
      <ConfirmModal
        open={finishModalOpen}
        title="Akhiri Try Out Sekarang?"
        message={`Anda telah menjawab ${answeredCount} dari ${QUIZ_QUESTIONS.length} soal${
          QUIZ_QUESTIONS.length - answeredCount > 0
            ? ` (${QUIZ_QUESTIONS.length - answeredCount} soal masih kosong)`
            : ''
        }. Setelah diakhiri, skor IRT 200–800 akan dihitung dan seluruh pembahasan akan dibuka.`}
        confirmLabel="Akhiri & Lihat Skor"
        cancelLabel="Lanjut Mengerjakan"
        variant="primary"
        onConfirm={handleConfirmFinishTryOut}
        onCancel={() => setFinishModalOpen(false)}
      />
    </div>
  );
}
