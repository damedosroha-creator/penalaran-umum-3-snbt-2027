import { useCallback, useEffect, useRef, useState } from 'react';
import { Pause, Play, Square, Volume2 } from 'lucide-react';
import type { QuizQuestion } from '../types/quiz';
import {
  buildNarrationText,
  isSpeechSupported,
  pickPreferredVoice,
  type NarrationTarget,
} from '../utils/speech';

interface NarratorBarProps {
  question: QuizQuestion;
  allowExplanations: boolean;
  explanationOpen: boolean;
  explanationTab: 'formal' | 'quick';
}

const RATES = [0.75, 1, 1.25, 1.5];

const TARGET_LABELS: Record<NarrationTarget, string> = {
  stimulus: 'Stimulus',
  question: 'Naskah Soal',
  options: 'Pilihan Jawaban',
  formal: 'Pembahasan Formal',
  quick: 'Cara Cepat',
};

export function NarratorBar({
  question,
  allowExplanations,
  explanationOpen,
  explanationTab,
}: NarratorBarProps) {
  const [target, setTarget] = useState<NarrationTarget>('stimulus');
  const [rate, setRate] = useState<number>(1);
  const [status, setStatus] = useState<'idle' | 'playing' | 'paused'>('idle');
  const [notice, setNotice] = useState<string>('');
  const supported = isSpeechSupported();
  const activeUtteranceRef = useRef<SpeechSynthesisUtterance | null>(null);

  const stopSpeech = useCallback(() => {
    if (!supported) return;
    window.speechSynthesis.cancel();
    activeUtteranceRef.current = null;
    setStatus('idle');
  }, [supported]);

  // Stop speech when switching questions or hiding explanations
  useEffect(() => {
    stopSpeech();
    setNotice('');
  }, [question.id, allowExplanations, stopSpeech]);

  // Sync default target smoothly if user switches explanation tab while open
  useEffect(() => {
    if (allowExplanations && explanationOpen && (target === 'formal' || target === 'quick')) {
      setTarget(explanationTab);
    }
  }, [allowExplanations, explanationOpen, explanationTab, target]);

  // Stop on unmount
  useEffect(() => {
    return () => {
      if (isSpeechSupported()) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const handlePlay = () => {
    if (!supported) {
      setNotice('Browser ini belum mendukung fitur pembacaan suara (Web Speech API).');
      return;
    }

    if (status === 'paused') {
      window.speechSynthesis.resume();
      setStatus('playing');
      return;
    }

    const effectiveTarget: NarrationTarget =
      !allowExplanations && (target === 'formal' || target === 'quick')
        ? 'question'
        : target;

    const text = buildNarrationText(question, effectiveTarget);
    if (!text) return;

    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = question.language === 'en' ? 'en-US' : 'id-ID';
    utterance.rate = rate;

    const voices = window.speechSynthesis.getVoices();
    const preferred = pickPreferredVoice(voices, question.language);
    if (preferred) {
      utterance.voice = preferred;
      setNotice('');
    } else {
      setNotice(
        `Suara khusus ${question.language === 'en' ? 'Bahasa Inggris' : 'Bahasa Indonesia'} tidak terdeteksi; memakai suara bawaan browser.`
      );
    }

    utterance.onend = () => {
      setStatus('idle');
      activeUtteranceRef.current = null;
    };
    utterance.onerror = () => {
      setStatus('idle');
      activeUtteranceRef.current = null;
    };

    activeUtteranceRef.current = utterance;
    setStatus('playing');
    window.speechSynthesis.speak(utterance);
  };

  const handlePause = () => {
    if (!supported || status !== 'playing') return;
    window.speechSynthesis.pause();
    setStatus('paused');
  };

  const availableTargets: NarrationTarget[] = allowExplanations
    ? ['stimulus', 'question', 'options', 'formal', 'quick']
    : ['stimulus', 'question', 'options'];

  return (
    <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 py-2.5">
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex items-center gap-2 min-w-0">
          <Volume2 className="h-4 w-4 shrink-0 text-[#0052D4]" aria-hidden="true" />
          <label htmlFor="narrator-target" className="text-xs font-semibold text-[#0A192F] whitespace-nowrap">
            Narator ({question.language === 'en' ? 'EN' : 'ID'})
          </label>
          <select
            id="narrator-target"
            value={
              availableTargets.includes(target) ? target : 'stimulus'
            }
            onChange={(e) => {
              stopSpeech();
              setTarget(e.target.value as NarrationTarget);
            }}
            className="h-9 rounded-lg border border-slate-200 bg-white px-2.5 text-xs font-medium text-[#0A192F] focus:border-[#0052D4] focus:outline-none"
          >
            {availableTargets.map((t) => (
              <option key={t} value={t}>
                {TARGET_LABELS[t]}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <label htmlFor="narrator-rate" className="sr-only">
            Kecepatan suara
          </label>
          <select
            id="narrator-rate"
            value={rate}
            onChange={(e) => {
              const next = Number(e.target.value);
              setRate(next);
              if (status !== 'idle') stopSpeech();
            }}
            aria-label="Kecepatan suara narator"
            className="h-9 rounded-lg border border-slate-200 bg-white px-2 font-mono text-xs font-medium text-slate-700 focus:border-[#0052D4] focus:outline-none tabular-nums"
          >
            {RATES.map((r) => (
              <option key={r} value={r}>
                {r % 1 === 0 ? r.toFixed(1) : r}x
              </option>
            ))}
          </select>

          <div className="flex items-center gap-1.5">
            {status === 'playing' ? (
              <button
                type="button"
                onClick={handlePause}
                className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#0A192F] px-3 text-xs font-semibold text-white hover:bg-[#112A4A] transition-colors whitespace-nowrap"
              >
                <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                Jeda
              </button>
            ) : (
              <button
                type="button"
                onClick={handlePlay}
                disabled={!supported}
                className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#0052D4] px-3 text-xs font-semibold text-white hover:bg-[#003EA3] disabled:opacity-50 transition-colors whitespace-nowrap"
              >
                <Play className="h-3.5 w-3.5" aria-hidden="true" />
                {status === 'paused' ? 'Lanjut' : 'Putar'}
              </button>
            )}

            <button
              type="button"
              onClick={stopSpeech}
              disabled={status === 'idle'}
              aria-label="Hentikan narator"
              className="inline-flex h-9 items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 disabled:opacity-40 transition-colors whitespace-nowrap"
            >
              <Square className="h-3 w-3" aria-hidden="true" />
              Stop
            </button>
          </div>
        </div>
      </div>

      {notice && (
        <p className="mt-2 text-xs text-slate-500">{notice}</p>
      )}
    </div>
  );
}
