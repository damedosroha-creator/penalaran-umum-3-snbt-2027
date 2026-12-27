import type { QuizQuestion } from '../types/quiz';

export type NarrationTarget =
  | 'stimulus'
  | 'question'
  | 'options'
  | 'formal'
  | 'quick';

/**
 * Cleans symbols, mathematical shorthand, and markup into natural Indonesian
 * or English text suitable for Web Speech API synthesis.
 */
export function sanitizeForSpeech(text: string): string {
  return text
    .replace(/\*\*/g, '')
    .replace(/`/g, '')
    .replace(/→|⇒/g, ' menghasilkan ')
    .replace(/≡/g, ' setara dengan ')
    .replace(/∧/g, ' dan ')
    .replace(/∨/g, ' atau ')
    .replace(/¬/g, ' tidak ')
    .replace(/∀x/g, ' untuk semua ')
    .replace(/∃x/g, ' ada sebagian ')
    .replace(/≤/g, ' kurang dari atau sama dengan ')
    .replace(/≥/g, ' lebih dari atau sama dengan ')
    .replace(/÷/g, ' dibagi ')
    .replace(/×/g, ' dikali ')
    .replace(/−/g, ' dikurang ')
    .replace(/%/g, ' persen ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function buildNarrationText(
  question: QuizQuestion,
  target: NarrationTarget
): string {
  switch (target) {
    case 'stimulus':
      return sanitizeForSpeech(question.spokenStimulus);
    case 'question':
      return sanitizeForSpeech(question.spokenQuestion || question.questionText);
    case 'options':
      return sanitizeForSpeech(
        question.options
          .map((opt) => `Pilihan ${opt.key}: ${opt.text}.`)
          .join(' ')
      );
    case 'formal': {
      const f = question.formal;
      const parts = [
        `Pembahasan formal soal nomor ${question.id}.`,
        f.analisisStimulus,
        'Informasi penting:',
        ...f.informasiPenting,
        'Langkah penalaran:',
        ...f.langkahPenalaran,
        f.alasanBenar,
        f.kesimpulan,
      ];
      return sanitizeForSpeech(parts.join(' '));
    }
    case 'quick': {
      const q = question.quick;
      const parts = [
        `Pembahasan cara cepat soal nomor ${question.id}.`,
        q.trikCepat,
        'Langkah eliminasi:',
        ...q.teknikEliminasi,
        q.ringkasan,
      ];
      return sanitizeForSpeech(parts.join(' '));
    }
  }
}

export function pickPreferredVoice(
  voices: SpeechSynthesisVoice[],
  language: 'id' | 'en'
): SpeechSynthesisVoice | undefined {
  const prefix = language === 'en' ? 'en' : 'id';
  const exactLocale = language === 'en' ? 'en-US' : 'id-ID';
  return (
    voices.find((v) => v.lang.toLowerCase() === exactLocale.toLowerCase()) ||
    voices.find((v) => v.lang.toLowerCase().startsWith(prefix)) ||
    (language === 'id'
      ? voices.find((v) => v.lang.toLowerCase().startsWith('ms'))
      : undefined) ||
    undefined
  );
}

export function isSpeechSupported(): boolean {
  return (
    typeof window !== 'undefined' &&
    'speechSynthesis' in window &&
    typeof window.SpeechSynthesisUtterance !== 'undefined'
  );
}
